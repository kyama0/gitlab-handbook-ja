---
title: "アーカイブ案 2：ClickHouse への直接接続"
owning-stage: "~devops::data stores"
description: "Siphon の ClickHouse レプリカにアーカイブ行を保持し、古いパーティションを削除します。アプリケーションは ClickHouse からアーカイブ行を読み取ります。"
creation-date: "2026-11-30"
authors: [ "@panoskanell" ]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/data_retention_policy_framework/archival/option-2-clickhouse-direct/"
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
lastmod: "2026-12-18T10:47:42Z"
translated_at: "2026-12-20T10:04:15+09:00"
translator: codex
stale: false
---

{{< engineering/design-document-header >}}

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

[データ保持 ADR 001](../decisions/001-archival-architecture.md)で検討した案の 1 つです。[技術調査](https://gitlab.com/gitlab-org/gitlab/-/work_items/639065)では方式 C としてエンドツーエンドで検証しました。

外部データラッパーは使いません。アプリケーションが `ClickHouse::Client` を通じて ClickHouse に直接問い合わせます。

## アーキテクチャ

GitLab.com では、GitLab の変更データキャプチャサービスである Siphon が、メインデータベースの多くのテーブルをすでに ClickHouse に複製しています。Postgres からパーティションを削除した後も、そのパーティションのアーカイブ行はレプリカに残ります。

```mermaid
flowchart LR
    App[Rails and Sidekiq]
    OLTP[(OLTP Postgres:<br/>hot partitions)]
    Siphon[Siphon:<br/>CDC through NATS]
    CH[(ClickHouse:<br/>siphon_ tables)]

    App -->|hot rows| OLTP
    App -->|archived rows, ClickHouse::Client| CH
    OLTP -.->|logical replication| Siphon
    Siphon -.->|batched inserts| CH
```

- **Siphon** はメインデータベースから論理レプリケーションのストリームを読み取り、NATS 経由で変更をバッチにまとめて ClickHouse に挿入します。GitLab.com のように利用可能なレプリカがある場合、初回スナップショットはレプリカから読み取るため、プライマリに負荷をかけません。
- **ClickHouse** は各テーブルを、バージョン列と削除フラグを持つ `ReplacingMergeTree` として保存します。ClickHouse Cloud では保存先にオブジェクトストレージを使用します。

## データのアーカイブ

アーカイバーもコピー処理も必要ありません。

1. **レプリケーション：** Siphon がテーブルを継続的に複製し、挿入、更新、削除をすべて反映します。
1. **保持：** 保持するパーティション数をパーティション分割戦略で宣言します。現在、整数の範囲分割では保持を設定できないため、新しいオプションが必要です。たとえば技術調査の概念実証では `drop_partitions_behind: 1` を追加しました。パーティションマネージャーは古いパーティションを切り離し、通常の保持期間を経て削除します。削除したパーティションは再作成しません。
1. **パーティションを削除しても行は残る：** パーティションの切り離しと削除は DDL 操作なので、論理レプリケーションでは伝わりません。レプリケーションスロットは Siphon が受け取りを確認するまで WAL を保持するため、削除直前に書き込まれた行も複製されます。パーティションを切り離した時点で読み取り先が ClickHouse に変わるため、パーティションマネージャーは、対象パーティションのすべての変更を Siphon が ClickHouse に書き込んでから切り離します。[Siphon の処理完了を待つ](#waiting-for-siphon)を参照してください。

パーティションを削除すると Postgres からアーカイブ行を再現できなくなるため、復旧には ClickHouse のバックアップを使います。スナップショットを取り直すときは、アーカイブされていない行だけを消去する必要があります。現在の `gitlab:siphon:clean_clickhouse` はテーブル全体を空にするため、変更が必要です。

### Siphon の処理完了を待つ {#waiting-for-siphon}

パーティションの削除は元に戻せないため、パーティションマネージャーは、そのパーティションに対するすべての変更が ClickHouse に届くまで待ちます。パーティションマネージャーは定期実行されるので、処理を止めて待機する必要はありません。複数回の実行にまたがって待ちます。

1. **ロック：** パーティションの保持期間が過ぎたら、パーティションマネージャーは書き込みを禁止して WAL の位置を記録します。
1. **待機：** 以降の実行のたびに、ロック後にそのテーブルに加えた変更を Siphon が ClickHouse に取り込んだか確認します。それまではパーティションを接続したままにし、引き続き Postgres から読み取ります。
1. **切り離し：** 取り込みを確認したら、パーティションマネージャーはパーティションを切り離し、通常の保持期間を経て削除します。

パーティションをロックし、WAL の位置 `L` を記録します。Siphon のレプリケーションスロットで確認済みの位置が `L` を超えたら、その時刻 `T` を記録します。`T` に余裕時間を加えた時刻より後に、そのテーブルのいずれかのパーティションで生成された CDC パッケージが取り込み済み（`event_type = 1`）になったことを `siphon_internal_events` で確認してから切り離します。技術的な詳細は Issue の具体化と実装の段階で詰めることができます。

## データの取得

案 2 では Postgres を透過的に置き換えることはできず、アプリケーションコードが読み取りのたびに保存先を選びます。保存先を意識せずに読み取る必要が生じた場合は、[案 3](option-3-clickhouse-pg-clickhouse.md)で同じ ClickHouse テーブルを使って対応できます。

アプリケーションは各行の保存先を判定し、読み取りを振り分けます。

1. **アーカイブ範囲の境界：** 行のパーティションキーが、接続中の最も古いパーティションの下限より小さければ、その行はアーカイブ済みです。
1. **読み取り経路：** モデルはホットデータの行には Postgres の関連付けを返し、アーカイブ行には ClickHouse から取得した行を返します。ClickHouse のクエリでは各行の最新バージョンを残して削除済みの行を除外し、その結果を読み取り専用のモデルインスタンスに対応付けます。
1. **キーが必要：** 行のパーティションキー、または `merge_request_diff_id` などの親キーがある場合に限り、読み取り先が ClickHouse になります。範囲による絞り込み、一覧、集計など、その他のクエリは Postgres のみを読み取り、ホットデータの行だけを返します。一覧には表示されないアーカイブ行があることを UI でどう示すかは、各機能の担当チームが決めます。
1. **対応範囲：** アーカイブ行を取得する可能性がある読み取り経路には、すべてこの振り分けを組み込む必要があります。技術調査では「Changes」タブの差分読み込みと、差分をページ単位のバッチで取得する処理に組み込みました。それ以外の呼び出し元は引き続き Postgres のみを読み取ります。

ClickHouse に接続できない場合、アーカイブの読み取りは失敗しますが、ホットデータは引き続き読み取れます。

## スキーマ管理

Siphon の既存ルールでは、複製対象の Postgres テーブルに列を追加するたびに ClickHouse 側でマイグレーションを行う必要があります。アーカイブの導入で制約が 1 つ加わります。列を変更するたびに、ClickHouse の行からモデルへの対応付けにも反映する必要があります。

バックグラウンドマイグレーションが適用されるのはホットデータの行だけです。アーカイブ行をバックフィルするには、[行の更新](https://docs.gitlab.com/development/database/clickhouse/clickhouse_table_design_with_siphon/#updating-rows)の説明に従い、バージョンを上げて ClickHouse に再挿入します。

## Cells

組織を別のセルに移すときは、組織移行ツールがその組織のホットデータの行を Postgres 経由でコピーし、移行先のセルで Siphon が複製します。アーカイブ行は ClickHouse にしかないため、移行ツールが ClickHouse 間でコピーする際に、対象組織の行のうち、Postgres ですでに切り離したパーティションの行に絞ってコピーします。移行ツールのマニフェストは Postgres スキーマと組織 ID から生成できます。Siphon が複製しないテーブル向けに、ClickHouse 用の組織移行ツール（[siphon#370](https://gitlab.com/gitlab-org/analytics-section/siphon/-/work_items/370)）を計画しています。このツールが扱うテーブルは同じ構造ですが、アーカイブ行にも対応させる必要があります。GitLab.com でアーカイブを実施するには、この拡張が必要です。

## 利点と欠点

### 利点

- **コピー処理が不要：** Siphon が継続的に複製するため、保持ポリシーの適用時にはパーティションを削除するだけです。アーカイバーや検証処理を開発・運用する必要がありません。
- **GitLab.com で稼働済み：** Siphon と ClickHouse はすでに稼働しており、多くのテーブルを複製しています。
- **高速な検索：** ClickHouse は主キーによる検索と、グループまたはプロジェクト単位の検索が高速で、GitLab の主なアクセスパターンと合致します。その他のクエリは遅くなる可能性がありますが、アーカイブの読み取りでは許容できます。
- **ストレージ：** ClickHouse Cloud ではオブジェクトストレージを使用します。
- **メインデータベースに追加するのは論理レプリケーションのみ**なので、マネージド Postgres でも動作します。
- **リソース単位で読み取り先を選択：** Postgres からは引き続きパーティション単位でデータを取り除きますが、ClickHouse には全行が残ります。そのため、アプリケーションは各テーブルのパーティション範囲を個別に調べる代わりに、マージリクエストとその子要素すべてをひとまとめにするなど、最上位リソースごとに読み取り先を決められます。

### 欠点

- **カスケード削除後もアーカイブ行が残る：** 親を削除すると Postgres の `ON DELETE CASCADE` が子テーブルに適用されますが、その対象はホットデータの行だけです。アーカイブ済みの子は残るため、別途クリーンアップ処理が必要です。
- **プライマリ上のレプリケーションスロット：** 論理デコードがメインデータベースのプライマリに負荷をかけます。また、Siphon が変更を NATS に永続化するまでスロットはプライマリ上に WAL を保持します。負荷は小さいもののゼロではなく、スロットの遅延に対するアラートが必要です。
- **任意のコンポーネント：** GitLab Self-Managed では Siphon と ClickHouse の導入は任意です（[ClickHouse](https://docs.gitlab.com/orbit/self-managed/clickhouse/)、[データレプリケーション](https://docs.gitlab.com/orbit/self-managed/data-replication/)）。GitLab Dedicated では大半のインスタンスで有効です。保持ポリシーに従ってパーティションを削除する前に、アプリケーションが両方を利用できることを確認する必要があります。利用できない環境ではデータを Postgres に残します。
- **読み取り経路の個別実装：** 呼び出し元ごとに読み取り先を選ぶ必要があります。選択処理がない場合は、何の通知もなく Postgres のみから読み取ります。
- **アーカイブ済みかどうかの判定とパーティション削除の競合：** アプリケーションはキーとパーティション範囲を比較してから Postgres に問い合わせます。その間にパーティションが切り離されると、クエリはエラーにならず 0 行を返します。

## 参考資料

- 概念実証のブランチ：[GitLab](https://gitlab.com/gitlab-org/gitlab/-/tree/637762-poc2-clickhouse-archive)
- [Siphon を使う ClickHouse テーブルの設計](https://docs.gitlab.com/development/database/clickhouse/clickhouse_table_design_with_siphon/)
