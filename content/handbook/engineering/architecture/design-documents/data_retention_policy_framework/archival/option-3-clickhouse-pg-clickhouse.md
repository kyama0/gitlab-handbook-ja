---
title: "アーカイブ案 3：pg_clickhouse 経由の ClickHouse 接続"
owning-stage: "~devops::data stores"
description: "Siphon の ClickHouse レプリカにアーカイブ行を保持し、軽量な Postgres ノード上の pg_clickhouse を使って Postgres 経由で読み取ります。"
creation-date: "2026-11-30"
authors: [ "@panoskanell" ]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/data_retention_policy_framework/archival/option-3-clickhouse-pg-clickhouse/"
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
lastmod: "2026-12-18T10:47:42Z"
translated_at: "2026-12-20T10:04:54+09:00"
translator: codex
stale: false
---

{{< engineering/design-document-header >}}

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

[データ保持 ADR 001](../decisions/001-archival-architecture.md)で検討した案の 1 つです。[案 2](option-2-clickhouse-direct.md)の保存方式と、[案 1](option-1-pg-lake-iceberg.md)の透過的な読み取りを組み合わせます。技術調査では実装していません。

## アーキテクチャ

案 2 と同じく、アーカイブ行は Siphon の ClickHouse レプリカに保存します。[pg_clickhouse](https://github.com/ClickHouse/pg_clickhouse)は RDS などのマネージド Postgres にインストールできないため、GitLab が運用する軽量な Postgres ノードで実行します。メインデータベースは `postgres_fdw` 経由でこれらのノードに接続します。

```mermaid
flowchart LR
    App[Rails and Sidekiq]

    subgraph Main[Main Postgres: postgres_fdw only]
        View[[Table view]]
        Hot[(Hot partitions)]
        Cold[(Cold table:<br/>archived foreign partition)]
        View --> Hot
        View --> Cold
    end

    Thin[Thin Postgres nodes:<br/>pg_clickhouse]
    Siphon[Siphon:<br/>CDC through NATS]
    CH[(ClickHouse:<br/>siphon_ tables)]

    App --> View
    Cold -->|postgres_fdw| Thin
    Thin -->|pg_clickhouse| CH
    Hot -.->|logical replication| Siphon
    Siphon -.->|batched inserts| CH
```

- **軽量ノード：** 標準の Postgres に pg_clickhouse を組み込み、外部テーブルと、アーカイブ範囲に絞り込んだビューだけを配置します。ノードにはデータを保存しないので、レプリカは読み取り能力の拡張にのみ使います。
- **ClickHouse ビュー：** pg_clickhouse は各行の最新バージョンを返し、削除済みの行を除外するビューを読み取ります。そのため、Postgres からは Siphon が管理する行の各バージョンが個別に見えることはありません。

## データのアーカイブ

1. **レプリケーション：** Siphon がテーブルを継続的に複製し、挿入、更新、削除をすべて反映します。
1. **保持：** 保持するパーティション数をパーティション分割戦略で宣言します。現在、整数の範囲分割では保持を設定できないため、新しいオプションが必要です。たとえば技術調査の概念実証では `drop_partitions_behind: 1` を追加しました。パーティションマネージャーは古いパーティションを切り離し、通常の保持期間を経て削除します。削除したパーティションは再作成しません。
1. **パーティションを削除しても行は残る：** パーティションの切り離しと削除は DDL 操作なので、論理レプリケーションでは伝わりません。レプリケーションスロットは Siphon が受け取りを確認するまで WAL を保持するため、削除直前に書き込まれた行も複製されます。パーティションを切り離した時点で読み取り先が ClickHouse に変わるため、パーティションマネージャーは、対象パーティションのすべての変更を Siphon が ClickHouse に書き込んでから切り離します。[Siphon の処理完了を待つ](#waiting-for-siphon)を参照してください。
1. **アーカイブ範囲：** Postgres は外部パーティションに対してパーティション境界を強制せず、Siphon のテーブルにはホットデータの行も含まれます。そのため、軽量ノードはアーカイブ範囲に絞り込んだビューを通じて ClickHouse を読み取ります。パーティションを削除するたびに、パーティションマネージャーはまず軽量ノードでその範囲を広げ、次に 1 つのトランザクションでヒープパーティションを切り離してコールドテーブルの範囲を広げます。2 段階の処理の合間には、パーティションキーで絞り込まないクエリが同じ行を 2 回読み取るため、主キーで重複を除く必要があります。切り替えに失敗した場合は、軽量ノードの範囲を元に戻します。

パーティションを削除すると Postgres からアーカイブ行を再現できなくなるため、復旧には ClickHouse のバックアップを使います。スナップショットを取り直すときは、アーカイブされていない行だけを消去する必要があります。現在の `gitlab:siphon:clean_clickhouse` はテーブル全体を空にするため、変更が必要です。

### Siphon の処理完了を待つ {#waiting-for-siphon}

パーティションの削除は元に戻せないため、パーティションマネージャーは、そのパーティションに対するすべての変更が ClickHouse に届くまで待ちます。パーティションマネージャーは定期実行されるので、処理を止めて待機する必要はありません。複数回の実行にまたがって待ちます。

1. **ロック：** パーティションの保持期間が過ぎたら、パーティションマネージャーは書き込みを禁止して WAL の位置を記録します。
1. **待機：** 以降の実行のたびに、ロック後にそのテーブルに加えた変更を Siphon が ClickHouse に取り込んだか確認します。それまではパーティションを接続したままにし、引き続き Postgres から読み取ります。
1. **切り離し：** 取り込みを確認したら、パーティションマネージャーはパーティションを切り離し、通常の保持期間を経て削除します。

パーティションをロックし、WAL の位置 `L` を記録します。Siphon のレプリケーションスロットで確認済みの位置が `L` を超えたら、その時刻 `T` を記録します。`T` に余裕時間を加えた時刻より後に、そのテーブルのいずれかのパーティションで生成された CDC パッケージが取り込み済み（`event_type = 1`）になったことを `siphon_internal_events` で確認してから切り離します。技術的な詳細は Issue の具体化と実装の段階で詰めることができます。

## データの取得

案 1 と同じく、モデルがビューを読み取るのでアプリケーションコードの変更は不要です。Postgres はパーティションキーで読み取り対象を絞り込むため、ホットデータを検索するクエリが軽量ノードに届くことはありません。

アーカイブを読み取る際には、2 段の外部データラッパーを経由します。`postgres_fdw` が軽量ノードにクエリを送り、pg_clickhouse がそのクエリを ClickHouse の SQL に変換します。両方のラッパーが絞り込み条件を読み取り先に渡さないと、検索時に必要な量を大きく上回るデータを読み取ることになります。pg_clickhouse はローカルテーブルとの結合を Postgres で実行し、読み取り先に委ねられない処理も Postgres で実行します。

## スキーマ管理

列を変更するときは、Postgres テーブル、Siphon の ClickHouse テーブルとそのビュー、軽量ノードの外部テーブル、メインデータベースのコールドテーブルとビューのすべてに変更を反映する必要があります。案 1 と同様、外部テーブルに定義した列がその下の層にない間はアーカイブを読み取れないため、列は下位層から順に追加し、上位層から順に削除します。

バックグラウンドマイグレーションが適用されるのはホットデータの行だけです。アーカイブ行をバックフィルするには、[行の更新](https://docs.gitlab.com/development/database/clickhouse/clickhouse_table_design_with_siphon/#updating-rows)の説明に従い、バージョンを上げて ClickHouse に再挿入します。

## Cells

[案 2](option-2-clickhouse-direct.md#cells)と同じです。軽量ノードとメインデータベースがアーカイブ用に保持するのは ClickHouse を参照するビューと外部テーブルだけなので、そこから移行するデータはありません。

## 利点と欠点

### 利点

- **開発者が保存先を意識せずに済む：** モデルはホットテーブルとコールドテーブルを参照するビューを読み取るため、アプリケーションコードの変更は不要です。Postgres がパーティションキーに基づいて各クエリの送信先を決めます。
- **パーティションをアーカイブするたびにオブジェクトを作る必要がない：** アーカイブ対象のテーブルにつき 1 テーブルを用意し、アーカイブ時には範囲を広げるだけです。
- **メインデータベースで必要なのは `postgres_fdw` と論理レプリケーションのみ**なので、RDS などのマネージド Postgres でも動作する見込みです（未検証）。
- **読み取り能力の拡張：** 軽量なレプリカを追加できます。
- **コピー処理が不要：** Siphon が継続的に複製するため、保持ポリシーの適用時にはパーティションを削除するだけです。アーカイバーや検証処理を開発・運用する必要がありません。
- **GitLab.com で稼働済み：** Siphon と ClickHouse はすでに稼働しており、多くのテーブルを複製しています。
- **高速な検索：** ClickHouse は主キーによる検索と、グループまたはプロジェクト単位の検索が高速で、GitLab の主なアクセスパターンと合致します。
- **ストレージ：** ClickHouse Cloud ではオブジェクトストレージを使用します。
- **案 2 からのデータ移行が不要：** 両案で同じ ClickHouse テーブルを使うため、案 2 から後で案 3 に移るには、軽量ノードとビューを追加するだけです。

### 欠点

- **新しいコンポーネント：** 軽量ノードの運用と監視に加え、チャートおよび Linux パッケージに組み込む作業が必要です。
- **パーティションの絞り込みに制約がある：** サブクエリや結合の実行計画によっては、アーカイブパーティションを対象から除外できない可能性があります。pg_clickhouse では未検証です。
- **スキーマの同期：** 列の変更をメインデータベースのホットテーブル、コールドテーブル、ビュー、軽量ノードの外部テーブルとビュー、Siphon の ClickHouse テーブルとビューに反映する必要があります。
- **成熟度：** pg_clickhouse はまだ 1.0 に達しておらず（2026 年 11 月時点で v0.11）、読み取り先に処理を委ねられない型、関数、集約があります。
- **カスケード削除後もアーカイブ行が残る：** 親を削除すると Postgres の `ON DELETE CASCADE` が子テーブルに適用されますが、その対象はホットデータの行だけです。アーカイブ済みの子は残るため、別途クリーンアップ処理が必要です。
- **外部データラッパー（FDW）利用時の性能特性が不明：** ステートメントのタイムアウトや接続プールの枯渇が起きる可能性があります。
- **プライマリ上のレプリケーションスロット：** 論理デコードがメインデータベースのプライマリに負荷をかけます。また、Siphon が変更を NATS に永続化するまでスロットはプライマリ上に WAL を保持します。負荷は小さいもののゼロではなく、スロットの遅延に対するアラートが必要です。
- **任意のコンポーネント：** GitLab Self-Managed では Siphon と ClickHouse の導入は任意です（[ClickHouse](https://docs.gitlab.com/orbit/self-managed/clickhouse/)、[データレプリケーション](https://docs.gitlab.com/orbit/self-managed/data-replication/)）。GitLab Dedicated では大半のインスタンスで有効です。保持ポリシーに従ってパーティションを削除する前に、アプリケーションが両方を利用できることを確認する必要があります。利用できない環境ではデータを Postgres に残します。
- **2 段の経路：** アーカイブを読み取るたびに 2 つの外部データラッパーのそれぞれで遅延が生じます。また、両方が絞り込み条件を読み取り先に渡す必要があります。
- **未検証：** 技術調査ではこの案のどの部分も実装していません。
