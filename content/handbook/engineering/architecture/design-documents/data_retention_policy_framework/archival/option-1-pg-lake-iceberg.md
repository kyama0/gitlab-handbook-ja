---
title: "アーカイブ案 1：pg_lake と DuckDB"
owning-stage: "~devops::data stores"
description: "軽量な pg_lake ノードで非アクティブなパーティションを Iceberg にアーカイブし、メインデータベースから postgres_fdw 経由で読み取ります。"
creation-date: "2026-11-30"
authors: [ "@panoskanell" ]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/data_retention_policy_framework/archival/option-1-pg-lake-iceberg/"
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
lastmod: "2026-12-18T10:47:42Z"
translated_at: "2026-12-20T10:03:17+09:00"
translator: codex
stale: false
---

{{< engineering/design-document-header >}}

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

[データ保持 ADR 001](../decisions/001-archival-architecture.md)で検討した案の 1 つです。[技術調査](https://gitlab.com/gitlab-org/gitlab/-/work_items/639065)では方式 B としてエンドツーエンドで検証しました。

## アーキテクチャ

pg_lake を実行する軽量な Postgres ノードの `archive` データベースに、アーカイブ対象のテーブルごとに Iceberg テーブルを 1 つ用意し、非アクティブなパーティションをそこにコピーします。データの保存先はオブジェクトストレージです。メインデータベースは `postgres_fdw` を通じて、アーカイブを対象テーブルの外部パーティションとして読み取ります。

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

    subgraph Primary[Archive primary pod]
        PrimaryPG[Postgres + pg_lake]
        PrimaryDuck[pgduck_server sidecar:<br/>DuckDB]
        PrimaryPG -->|Unix socket| PrimaryDuck
    end

    subgraph Replicas[Archive replica pods]
        ReplicaPG[Postgres + pg_lake]
        ReplicaDuck[pgduck_server sidecar:<br/>DuckDB]
        ReplicaPG -->|Unix socket| ReplicaDuck
    end

    S3[(Object storage:<br/>Iceberg)]

    App --> View
    Cold -->|reads| ReplicaPG
    PrimaryPG -.->|replication| ReplicaPG
    ReplicaDuck -->|reads| S3
    PrimaryDuck -->|archiver writes| S3
```

- **軽量ノード：** プライマリ 1 台がアーカイバーからの書き込みを受け、ストリーミングレプリカが読み取りを処理します。ノードが保持するのは Iceberg のメタデータとファイルキャッシュのみで、データはオブジェクトストレージにあります。
- **アーカイブデータベース：** 軽量ノードのプライマリに `archive` データベースを置き、専用のマイグレーションを `db/archive` に配置します。Main、CI、Sec はそれぞれ、アーカイブ範囲に限定した外部パーティションを 1 つ持つコールドテーブルを通じてこのデータベースを読み取ります。
- **DuckDB サイドカー：** pg_lake は `pgduck_server` に Unix ソケット経由で接続するだけで、起動や監視は行いません。各軽量ノードは専用のサイドカーコンテナで `pgduck_server` を実行します。そのため、クラッシュ時やメモリ不足の際にはサイドカーが単独で再起動します。メモリと CPU には専用の上限を設けます（DuckDB のデフォルトはシステムメモリの 80%）。S3 の認証情報も Postgres コンテナの外に置きます。
- **軽量ノードのロール：** `archive_owner`（マイグレーション、アーカイバー）、`archive_reader`（`postgres_fdw`）、`archive_replicator`（レプリカ）。

## データのアーカイブ

1. **利用の有効化：** 担当チームがマイグレーションを作成し、ホットテーブルとコールドテーブルを参照するビューと、書き込みをホットテーブルに振り分ける `INSTEAD OF` トリガーを定義します。モデルはこのビューを読み取り、`archived_to :<archive_table>` を宣言します。非アクティブなパーティションはモデルのパーティション分割戦略で決まります。
1. **アーカイバー：** Sidekiq ワーカーがパーティションへの書き込みをロックし、メインデータベースのレプリカから Iceberg へ、再開可能なバッチに分けて `COPY` でデータを転送します。その後、外部パーティション経由で行数とチェックサムを検証し、パーティションをアーカイブ済みとして記録します。1 バッチが Iceberg の 1 コミットに対応するため、失敗しても最後にコミットしたバッチの次から再開できます。
1. **パーティションマネージャー：** 記録済みのヒープパーティションを切り離し、アーカイブ範囲を広げます。この*切り替え*を 1 トランザクションで行い、通常の保持期間を経てヒープを削除します。

アーカイバー自身はパーティションを切り離しません。パーティションマネージャーはアーカイブと検証が完了したパーティションだけを切り離します。コピーしてから切り替えるまでの間は、同じ行がホットパーティションとアーカイブの両方にあるため、パーティションキーで絞り込まないクエリでは主キーで重複を除く必要があります。

WAL に記録するのは Iceberg のメタデータだけです。技術調査では、軽量ノードのプライマリで生成された WAL の量はアーカイブデータの約 0.1～0.3% でした。

## データの取得

モデルがビューを読み取るため、アプリケーションコードの変更は不要です。Postgres はパーティションキーで読み取り対象を絞り込みます。キーがアーカイブ範囲外なら検索は軽量ノードに届かず、範囲内なら外部パーティションのみを読み取ります。`postgres_fdw` は絞り込み条件を読み取り先に渡し、Iceberg はパーティションと各ファイルの列統計に基づいて不要なファイルを読み飛ばします。

軽量ノードに接続できない場合でも、アーカイブパーティションを読み飛ばすクエリは引き続き動作します。読み飛ばせないクエリは、ホットデータの行を読み取る場合でも、不完全なデータを返さずに失敗します。

## スキーマ管理

列を変更するときは、メインデータベースのホットテーブル、コールドテーブル、アーカイブ用の外部テーブル、ビューと、アーカイブデータベースの Iceberg テーブルのすべてに変更を反映する必要があります。2 つのデータベースのマイグレーションは別々に実行します。外部テーブルに定義した列が Iceberg テーブルにない間はアーカイブを読み取れません。そのため、列の追加はアーカイブ側から始め、削除はアーカイブ側を最後にします。列が一致するまではアーカイバーがアーカイブを拒否するため、マイグレーションの適用漏れによってアーカイブが破損することはありません。

Iceberg 自体では 1 か所で列を変更します。新しい列に対して古いファイルは `NULL` を返します。

## Cells

組織を別のセルに移すときは、その組織のアーカイブ行も移す必要があります。各セルの軽量ノードは独自の Iceberg カタログを保持し、各ファイルには複数の組織の行が混在します。セル間でバケットを共有すると分離が失われ、一方のセルでのコンパクションや削除によって他方のセルで正常に読み取れなくなります。そこで、移行元セルの軽量ノードからその組織のアーカイブ行を読み取り、移行先セルの軽量ノード経由で書き込んでから、移行元の行を削除します。現在この処理に対応した組織移行ツールはありません。私たちが開発と保守を担う必要があり、専用の ADR も必要です。

## 利点と欠点

### 利点

- **開発者が保存先を意識せずに済む：** モデルはホットテーブルとコールドテーブルを参照するビューを読み取るため、アプリケーションコードの変更は不要です。Postgres がパーティションキーに基づいて各クエリの送信先を決めます。
- **パーティションをアーカイブするたびにオブジェクトを作る必要がない：** アーカイブ対象のテーブルにつき 1 テーブルを用意し、アーカイブ時には範囲を広げるだけです。
- **メインデータベースで必要なのは `postgres_fdw` のみ**なので、RDS などのマネージド Postgres でも動作する見込みです（未検証）。
- **読み取り能力の拡張：** 軽量なレプリカを追加できます。
- **ClickHouse に依存しない**ため、ClickHouse を導入していない GitLab Self-Managed インスタンスでも動作します。
- **最初からオブジェクトストレージに保存：** ディスクの容量設計やシャーディングは不要です。他のエンジンでも読み取れるオープンな形式を使います。

### 欠点

- **新しいコンポーネント：** 軽量ノードの運用と監視に加え、チャートおよび Linux パッケージに組み込む作業が必要です。
- **パーティションの絞り込みに制約がある：** サブクエリや結合の実行計画ではアーカイブパーティションを対象から除外できません（[pg_lake#605](https://github.com/Snowflake-Labs/pg_lake/pull/605)）。
- **スキーマの同期：** 列の変更をメインデータベースのホットテーブル、コールドテーブル、ビューと、アーカイブデータベースの Iceberg テーブルに反映する必要があります。
- **コピー処理が必要：** アーカイバーと検証処理のコードが新たに加わり、運用と保守が必要です。
- **カスケード削除後もアーカイブ行が残る：** 親を削除すると Postgres の `ON DELETE CASCADE` が子テーブルに適用されますが、その対象はホットデータの行だけです。アーカイブ済みの子は残るため、別途クリーンアップ処理が必要です。
- **外部データラッパー（FDW）利用時の性能特性が不明：** ステートメントのタイムアウトや接続プールの枯渇が起きる可能性があります。

## 実装上の課題

1. 他のパーティション分割方式の検証。技術調査で検証したのは整数の範囲分割のみです。時刻の範囲分割ではタイムスタンプの境界を広げる処理が必要です。リスト分割とスライディングリスト分割では、アーカイブパーティションの範囲を広げる代わりに値のリストを拡張する必要があります。
1. パーティションを絞り込めないクエリ経路とそのコストの把握。この問題に直面したチームは、独自の Rails モデルを使ってホットテーブルとコールドテーブルを別々に照会できます。
1. プロジェクト削除時などにアーカイブ行を削除する処理。
1. 本番運用への準備。スケジューリング、メトリクス、アラート、パッケージ化、GitLab.com 規模のパーティションのコピー所要時間の確認が必要です。
1. RDS などのマネージド Postgres での検証。

## 参考資料

- 概念実証のマージリクエスト：[GitLab](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269642)、
  [Caproni](https://gitlab.com/gitlab-org/gitlab-caproni/-/merge_requests/417)、
  [GitLab チャート](https://gitlab.com/gitlab-org/charts/gitlab/-/merge_requests/5596)
