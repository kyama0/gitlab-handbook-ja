---
title: "データ保持 ADR 001：アーカイブのアーキテクチャ"
owning-stage: "~devops::data stores"
description: "非アクティブなパーティションをメインデータベースから取り外す方法、アーカイブデータの保存先、GitLab がそのデータを読み取る方法を説明します。"
status: accepted
creation-date: "2026-11-30"
authors: [ "@panoskanell" ]
coaches: [ "@ahegyi" ]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/data_retention_policy_framework/decisions/001-archival-architecture/"
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
lastmod: "2026-12-18T10:47:42Z"
translated_at: "2026-12-20T10:02:19+09:00"
translator: codex
stale: false
---

{{< engineering/design-document-header >}}

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

**ステータス：** 承認済み

## 背景

[ポリシーフレームワーク](../_index.md#exclude)では、`exclude.reason: needs_archival` を指定してテーブルを保持ポリシーの適用対象から除外できますが、対象のテーブルをアーカイブする仕組みはまだありません（[エピック 23943](https://gitlab.com/groups/gitlab-org/-/epics/23943)）。アーカイブした行を読み取る機会はまれですが、いつでも読み取れる状態を保つ必要があります。

どの案も、次の要件を満たす必要があります。

1. 自社運用の Postgres（GitLab.com）と RDS などのマネージド Postgres の両方で動作すること。そのため、メインデータベースが依存できる拡張機能は `postgres_fdw` だけです。
1. ホットデータを扱う Patroni ノードに余分な負荷をかけないこと。
1. アーカイブデータを Postgres データベースのディスクの外に保存すること。

採用した案に必要なコンポーネントがインスタンスで稼働していれば、GitLab.com、GitLab Dedicated、GitLab Self-Managed のいずれでも動作する必要があります。アーカイブを実行するかどうかはアプリケーション内の 1 か所で判定するため、各機能のコードにインスタンス種別による分岐はありません。

**アーカイブできるのはパーティション分割したテーブルだけです。** どの案でもパーティション全体をアーカイブするため、どの行がアーカイブ済みかを一貫した方法で判定できます。チームはまずテーブルをパーティション分割します。分割していないテーブルでアーカイブを有効にするとエラーになります。

各案を次の観点から比較します。

- **透過性：** アプリケーションコードが行の保存先を把握する必要があるか。
- **運用コスト：** どのコンポーネントを追加で運用する必要があり、それらは GitLab.com ですでに稼働しているか。
- **セルフマネージド環境への対応：** GitLab Self-Managed と GitLab Dedicated でも動作するか。
- **成熟度：** 各案が依存するコンポーネントがどの程度成熟しているか。

[技術調査](https://gitlab.com/gitlab-org/gitlab/-/work_items/639065)では、Caproni の `merge_request_diff_files` を使い、案 1 と案 2 をエンドツーエンドで検証しました。案 3 は実装していません。

## 選択肢

| | [1. pg_lake と DuckDB](../archival/option-1-pg-lake-iceberg.md) | [2. ClickHouse への直接接続](../archival/option-2-clickhouse-direct.md) | [3. pg_clickhouse 経由の ClickHouse 接続](../archival/option-3-clickhouse-pg-clickhouse.md) |
| --- | --- | --- | --- |
| **アーキテクチャ** | pg_lake を実行する軽量な Postgres ノードと、オブジェクトストレージ上の Iceberg | GitLab.com ですでに稼働している Siphon と ClickHouse | 案 2 に、pg_clickhouse を実行する軽量な Postgres ノードを追加 |
| **データのアーカイブ** | Sidekiq のアーカイバーが非アクティブなパーティションをコピーして検証し、パーティションマネージャーが切り替える | Siphon が継続的に複製し、パーティションマネージャーが古いパーティションを削除する | 案 2 に加え、パーティションマネージャーが軽量ノードとメインデータベースの双方でアーカイブ範囲を広げる |
| **データの取得** | 透過的。Postgres がビュー経由で各クエリの送信先を決める | アプリケーションで決定。読み取り経路ごとに Postgres か ClickHouse を選ぶ。キーのない読み取りはホットデータの行のみを返す | 透過的。Postgres がビュー経由で送信先を決め、2 段の外部データラッパーを経由する |
| **スキーマ管理の対象** | 2 つのデータベースにまたがるホットテーブル、コールドテーブル、ビュー、Iceberg テーブル | Postgres テーブルと Siphon の ClickHouse テーブル | 案 2 の対象に加え、コールドテーブル、ビュー、外部テーブル |
| **メインデータベースに必要なもの** | `postgres_fdw` | 論理レプリケーション（Siphon） | `postgres_fdw` と論理レプリケーション（Siphon） |
| **Cells** | Iceberg 用の組織移行ツールを私たちが新たに開発し、保守する必要がある | 計画中の ClickHouse 用組織移行ツールをアーカイブ行にも対応させる必要がある | 案 2 と同じ |
| **検証状況** | エンドツーエンドで検証済み | エンドツーエンドで検証済み | 未検証 |

## 決定

**[案 2 の ClickHouse への直接接続](../archival/option-2-clickhouse-direct.md)を採用します。** 保存先を意識しない読み取りとクエリの振り分けが必要になった場合は、pg_clickhouse が成熟した時点で[案 3](../archival/option-3-clickhouse-pg-clickhouse.md)に移行します。両案で同じ ClickHouse テーブルを使うため、データ移行は不要です。

GitLab Dedicated と GitLab Self-Managed では、ClickHouse と Siphon をインストールするとアーカイブが動作します。保持ポリシーに従ってパーティションを削除する前に、アプリケーション内の共通処理で、ClickHouse が設定済みであり、Siphon がパーティションの全行を ClickHouse に複製済みであることを確認します。

引き続き検討が必要なのは **pg_clickhouse の成熟度**です。案 3 に移行できる時期はその成熟度で決まります。

## 採用による影響

### 利点

- **コピー処理が不要：** Siphon が継続的に複製するため、保持ポリシーの適用時にはパーティションを削除するだけです。アーカイバーや検証処理を開発・運用する必要がありません。
- **GitLab.com で稼働済み：** Siphon と ClickHouse はすでに稼働しており、多くのテーブルを複製しています。
- **メインデータベースに追加するのは論理レプリケーションのみ**なので、マネージド Postgres でも動作します。
- **リソース単位で読み取り先を選択：** Postgres からは引き続きパーティション単位でデータを取り除きますが、ClickHouse には全行が残ります。そのため、アプリケーションは各テーブルのパーティション範囲を個別に調べる代わりに、マージリクエストとその子要素すべてをひとまとめにするなど、最上位リソースごとに読み取り先を決められます。

### 欠点

- **読み取り経路の個別実装：** 呼び出し元ごとに読み取り先を選ぶ必要があります。選択処理がない場合は、何の通知もなく Postgres のみから読み取ります。
- **アーカイブ済みかどうかの判定とパーティション削除の競合：** アプリケーションはキーとパーティション範囲を比較してから Postgres に問い合わせます。その間にパーティションが切り離されると、クエリはエラーにならず 0 行を返します。
- **カスケード削除後もアーカイブ行が残る：** 親を削除すると Postgres の `ON DELETE CASCADE` が子テーブルに適用されますが、その対象はホットデータの行だけです。アーカイブ済みの子は残るため、別途クリーンアップ処理が必要です。
- **プライマリ上のレプリケーションスロット：** 論理デコードがメインデータベースのプライマリに負荷をかけます。また、Siphon が変更を NATS に永続化するまでスロットはプライマリ上に WAL を保持します。負荷は小さいもののゼロではなく、スロットの遅延に対するアラートが必要です。

次の段階として案 3 に進む余地は残っています。移行すれば最初の 2 つの欠点は解消されます。

## その他の案

### パーティションごとの Parquet（技術調査の方式 A）

アーカイブするパーティションごとに Parquet のパスと外部テーブルを 1 つずつ用意します。両側でパーティションごとに DDL が必要で、スキーマの変更にも対応できないため、不採用としました。

### メインノードでの pg_lake の実行

DuckDB がメモリ、CPU、ディスク、ネットワークをめぐって OLTP と競合し、すべての Patroni ノードに DuckDB が必要で、クエリのたびにフックが実行されるため、不採用としました。RDS などのマネージド Postgres にもインストールできません。

### メインノードでの pg_clickhouse の実行

RDS などのマネージド Postgres にインストールできないため、不採用としました。案 3 では軽量ノードで実行します。

### アプリケーションで DuckDB を使う読み取り経路

Rails が組み込みの DuckDB で S3 上の Iceberg を読み取る方式です。すべての Puma プロセスと Sidekiq プロセスに S3 の認証情報、Iceberg カタログ、個別のメモリとキャッシュが必要になり、どのデプロイにもネイティブ拡張を同梱する必要があるため、不採用としました。

### ClickHouse の手前に置く HTTP プロキシ

HTTP でクエリを受け取り、ClickHouse 向けに最適化した検索に変換するサービスです。Postgres は `postgres_fdw` 経由で HTTP を呼び出せないため、呼び出しはアプリケーション側で行う必要があります。また、クエリ変換のために多くのコードを独自に実装する必要があるため、不採用としました。

### Iceberg への継続的な同期

pg_lake の Iceberg テーブルは外部テーブルなので、Postgres の論理レプリケーションでは書き込めません。書き込めたとしてもトランザクションごとに 1 ファイルが生成されます。pg_lake 独自の同期方式では pg_incremental と pg_cron を使い、ヒープテーブルと同じ場所で実行する必要があります。ステージングテーブル、あるいはマネージド Postgres が提供していない拡張機能が必要になるため、不採用としました。

## 参考資料

- [技術調査：Postgres からオブジェクトストレージ上のアーカイブデータを照会する](https://gitlab.com/gitlab-org/gitlab/-/work_items/637762)
- [技術調査：POC 1 v2、軽量な pg_lake ノードと ClickHouse](https://gitlab.com/gitlab-org/gitlab/-/work_items/639065)
- [Webhook ログをオブジェクトストレージにアーカイブする方法の検討](https://gitlab.com/groups/gitlab-org/-/work_items/25038)
