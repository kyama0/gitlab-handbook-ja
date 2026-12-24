---
title: "OCI を利用した PMDB のオフライン同期"
description: "オフラインの GitLab インスタンスが OCI アーティファクトレジストリから Package Metadata Database を同期する仕組みを説明します。"
status: proposed
creation-date: "2026-12-10"
authors: [ "@andunn" ]
coaches: []
dris: [ "@nilieskou" ]
approvers: [ "@nilieskou", "@onaaman", "@jburnitz" ]
owning-stage: "~devops::security factory"
participating-stages: [ "~devops::gitlab dedicated" ]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/pmdb_offline_sync_oci/"
translator: codex
upstream_sha: 3648f36ca0cbccf725678428a8d1e6a5fb123053
lastmod: "2026-12-24T08:52:35-05:00"
translated_at: "2026-12-24T21:09:31.346Z"
stale: false
---

{{< engineering/design-document-header >}}

## 概要

オフラインの GitLab インスタンスは、アクセス可能なアーティファクトレジストリ（AR）から Package Metadata Database（PMDB）を同期します。
AR に格納するのは、PMDB 配信サービス（PDS）が配信するものと同じ v3 ファイルです。1 つの Blob に 1 ファイルを格納し、各ファイルには、ドキュメントに記載されたダウンロードスクリプトがそのファイルに付けるのと同じ名前を付けます。
ライセンス、アドバイザリ、マルウェアアドバイザリの同期ルールと仕組みは、1 つの例外を除き、同梱ディレクトリからの同期と同じです。変わるのは同期元だけです。
すでに同期したインスタンスが新しいスナップショットを読み込むのは、AR にチェックポイント以前の差分がない場合か、差分タグの数にして 300 個を超える遅れがある場合に限られます。同梱ディレクトリからの同期では、チェックポイントより新しいスナップショットをすべて読み込みます（[ADR 001](decisions/001_artifact_registry_as_a_source_adapter.md)の決定事項 5）。
この点はオンライン同期に合わせています。

PMDB はアドバイザリ、ライセンス、マルウェアアドバイザリ、パッケージバージョンを v3 データセットとして非公開バケットにエクスポートします。これらを読み取る手段は PDS だけです。

## 用語集

- **アーティファクトレジストリ（AR）**：Open Container Initiative（OCI）アーティファクトを格納し、標準の OCI HTTP API を通じて配信するサーバーです。
  PMDB ではパッケージのエコシステムを「レジストリ」（`registry_id`）と呼ぶため、本書では AR を単に「レジストリ」とは呼びません。
- **エコシステム**：purl のタイプです。パスでは PDS の命名に従い、たとえば `npm`、purl タイプが `gem` なら `rubygem` と書きます。
- **OCI アーティファクトマニフェスト**：1 つのアーティファクトに含まれる Blob と、各 Blob のダイジェスト、サイズ、ファイル名を列挙した JSON です。
  差分の一覧とは異なります。
- **差分マニフェスト**：PDS がデータセットごとに保持する `manifest.json` ファイルで、全エコシステムの差分を列挙します。
  OCI アーティファクトマニフェストとは異なります。
- **パッカー**：PDS が配信するデータを使い、仕様に沿ったアーティファクトを AR に書き込むツールです。
  [Courier](https://gitlab.com/gitlab-com/public-sector/exhibits/diode/courier)はその一例です。
- **差分**：前回のエクスポート以降の変更を格納し、タイムスタンプを名前に付けた 1 つのファイルです。
- **スナップショット**：ある `until` タイムスタンプ時点のデータセット全体をシャードに分割したものです。パッケージバージョンの場合は年ごとに 1 つあります。
- **タグ**：1 つのアーティファクト（差分またはスナップショット）に名前を付ける OCI タグです。
- **オンライン同期**：ネットワークに接続されたインスタンスが PDS からデータを同期することです。
- **同梱ディレクトリからの同期**：オフラインインスタンスが同梱ディレクトリ `vendor/package_metadata` からデータを同期する既存の方式です。
- **AR 同期**：本書で追加する、AR からデータを同期する方式です。
- **オフライン AR**：隔離ネットワーク側の AR で、接続側の AR をミラーします。

## 背景

ネットワークに接続されたインスタンスは、5 分ごとに PDS から v3 データセットを同期します。
オフラインインスタンスで利用できるのは、同梱ディレクトリからの同期だけです。運用担当者がスクリプトで v3 ファイルをダウンロードし、Sidekiq を実行するすべてのノードの `vendor/package_metadata` に配置します。

隔離ネットワークで Self-Managed を利用する公共部門のお客様から、接続ネットワークから隔離ネットワークにデータを移すには OCI アーティファクト形式が望ましいという声が寄せられています。
隔離環境向けのツールでは、すでにこの方式でネットワークの境界を越えてコンテンツを転送しています。
[Zarf](https://docs.zarf.dev/)は隔離環境向けのパッケージを OCI アーティファクトとして公開します。[Hauler](https://docs.hauler.dev/docs/intro)は隔離環境向けのコンテンツを OCI アーティファクトとして格納し、内蔵の AR から配信します。[Helm](https://helm.sh/docs/topics/registries/)は AR からチャートをインストールします。
PMDB のデータも同じ経路に載せれば、別の転送手段は不要です。

- Helm チャートでデプロイした環境では、Sidekiq ノードに `vendor/package_metadata` ディレクトリがありません。ファイルを格納する共有ボリュームと、そこにファイルを配置するジョブが必要です。
  [Helm チャートでインストールしたインスタンスの設定手順](https://docs.gitlab.com/topics/offline/package-metadata-database/#instances-installed-with-the-helm-chart)には、そのボリュームを Sidekiq の Pod にマウントする方法はありますが、ファイルを配置する方法の記載はありません。
- GitLab Dedicated for Government（GDG）には PMDB を同期する手段がありません。
  PDS を呼び出すと Federal Risk and Authorization Management Program（FedRAMP）の境界を越えることになり、同梱ディレクトリを使うにはホストへのアクセスが必要です。

### 目標

#### フェーズ 1（MVC）

- インスタンスが、設定された AR からライセンス、アドバイザリ、マルウェアアドバイザリ、パッケージバージョンを同期できるようにします。
  ライセンス、アドバイザリ、マルウェアアドバイザリには、スナップショットに関するルールを除き、同梱ディレクトリからの同期と同じルールを適用します。
  パッケージバージョンについては、[同梱ディレクトリからパッケージバージョンを同期する取り組み](https://gitlab.com/gitlab-org/gitlab/-/work_items/639701)を拡張し、本書の[ルール案](#known-gap-package-versions)を適用します。
  その取り組みが進められなくなった場合は、パッケージバージョンの対応を後のフェーズに移します。
- ADR 002 のアーティファクト仕様では、すべてのリポジトリ名、タグ名、Blob 名が PDS の配信ファイルだけで決まります。どのパッカーでも同じアーティファクトを生成できます。
- スナップショットのシャードの Blob 数が、その `checkpoint.json` の `shards` の値と一致しない場合、コネクタはそのスナップショットを拒否します。これにより、不完全なスナップショットの読み込みを防ぎます。
- コネクタは AR 内の差分タグを差分マニフェストと照合し、[差分の欠落](#a-missed-delta)で述べるとおり、差分が欠けていれば警告をログに記録します。
- Linux パッケージ（Omnibus）と GitLab Helm チャートが `package_metadata.oci.url` と、それと同じ階層の設定項目を出力します。

フェーズ 1 が完了すると、外部ツールが PDS の配信データから OCI ファイルを作成し、そのファイルを格納した AR から、隔離環境の Self-Managed インスタンスが PMDB を同期できるようになります。

#### フェーズ 2

各項目の進捗は[エピック 24983 の後続作業の節](https://gitlab.com/groups/gitlab-org/-/epics/24983#follow-on)で追跡します。

- AR 内の差分タグの保持方針を追加します。[作業アイテム 647525](https://gitlab.com/gitlab-org/gitlab/-/work_items/647525)で追跡します。
  パッカーはすでに古いスナップショットタグを削除し、新しいスナップショットで古いものを置き換えるたびに、新しいスナップショット以前の差分タグも削除します（ADR 002）。この作業の対象は、スナップショットの置き換え時以外に差分を整理することです。
- 管理者が UI で同期状況を確認できるようにします。[作業アイテム 394747](https://gitlab.com/gitlab-org/gitlab/-/work_items/394747)で追跡します。
  対象はすべての同期方式（オンライン、同梱ディレクトリ、AR）です。チェックポイント、そのチェックポイントが最新かどうか、フェーズ 1 でコネクタがログに記録する差分欠落の警告を表示します。
- 同期状況の表示をもとに、管理者が再同期を強制できるようにします。
- 差分タグ 300 個というしきい値をデータセットごとに変更・設定できるようにします。
  PDS ではすべてのデータセットに同じしきい値を使いますが（[ADR 001](decisions/001_artifact_registry_as_a_source_adapter.md)）、差分タグが増える速さはデータセットによって異なります。
- 全タグを列挙する代わりに、`last=delta-<checkpoint>` を使ってチェックポイントより後のタグを列挙します。
  差分タグは固定長の `delta-<unix seconds>` 形式なので、辞書順に並べると時系列順になります。
  コネクタはスナップショットの判定のため、引き続き最も古い差分タグを読み取ります。また、スナップショットを読み込んだ直後のチェックポイントに対応する差分タグは存在しません。
  フェーズ 1 ではすべてのタグを列挙し、タイムスタンプで絞り込みます。リポジトリのタグ数が AR の列挙上限を下回る限り、この方法で正しく動作するため（ADR 002）、この変更は列挙範囲を狭めるだけです。
- [未解決の課題](#open-questions)の結論に沿って GDG の対応を進めます。

### 対象外

- この設計では、アーティファクトの公開やパッケージ化を GitLab は行いません。
  パッケージ化には外部ツールを使います。
- GitLab は転送ツールを提供しません。
  各サイトが利用する AR の転送経路でアーティファクトを運びます。
- 同梱ディレクトリからの同期がディレクトリ内のデータを適用するのと同様に、AR 同期は検出した差分タグを適用します。データの完全性に責任を持つのは、データを AR にコピーする側です。
  コネクタは差分マニフェストとの照合で差分の欠落を検出すると、警告をログに記録します（[差分の欠落](#a-missed-delta)）。フェーズ 2 では、UI に同期状況の表示と強制再同期を追加します。
- Courier を含め、パッケージ化に用いるツールは対象外です。フェーズ 1 にはパッカーの参照実装も含まれません。
  この設計で定めるのは、パッカーの出力が従う仕様までです。
- AR を同期元とする場合は v2 データを読み取りません。
- v3 で CVE の補足データが公開されるまで、AR からはこのデータを同期しません（[エピック 25039](https://gitlab.com/groups/gitlab-org/-/epics/25039)）。
  `package_metadata.oci.url` を設定しても、CVE の補足データの同期元は従来どおりです。同梱ディレクトリが存在すればそれを使い、なければ Google Cloud のバケットを使います。
- すべての同期元を対象とする同期の健全性レポートは、別の変更で扱います。

## 提案

`SyncConfiguration::Location` がストレージの種類を示し、v3 同期サービスがその種類に対応するコネクタを選びます。
コネクタは `data_after(checkpoint)` が呼ばれると、データファイルをチェックポイント順に返します。
AR は 3 つ目のコネクタになります。ライセンス、アドバイザリ、マルウェアアドバイザリについては、この呼び出し以降の取り込み処理は変わりません。
チェックポイントは引き続きカーソルとして機能し、同期を停止した差分またはスナップショットのアーカイブのタイムスタンプを記録します。

外部ツールが PDS の配信データを仕様に沿ってパッケージ化します。
フェーズ 1 では GitLab はパッカーを提供しません。

コネクタは ADR 002 で定義したアーティファクトを読み取ります。

## 設計と実装の詳細

### 設計上の決定

- [001：アーティファクトレジストリを同期元のアダプターとして扱う](decisions/001_artifact_registry_as_a_source_adapter.md)
- [002：アーティファクト仕様を PDS に合わせる](decisions/002_artifact_contract_follows_pds.md)

### 現行方式と AR 方式の比較

`V3SyncService` は `Location` が返すストレージの種類に応じてコネクタを選びます。
AR 列の動作は同梱ディレクトリ（`OfflineV3`）に準じます。異なる箇所には、その理由を最後の列に示します。

| | PDS | 同梱ディレクトリ | AR | AR の動作が異なる理由 |
|---|---|---|---|---|
| 選択条件 | その他の場合 | ディレクトリが存在する場合 | `package_metadata.oci.url` が設定されている場合（ディレクトリが存在する場合も含む） | AR は設定で明示的に選択するのに対し、ディレクトリはその存在によって検出するため |
| スナップショット | PDS が指示したとき | チェックポイントより新しいとき | スナップショットがチェックポイントより新しく、かつ AR にチェックポイント以前の差分がない場合（最も古い差分がチェックポイントより新しいか、差分が 1 つもない場合）。または、チェックポイントより新しい差分タグが 300 個を超え、かつスナップショットより新しい差分タグが 300 個以下の場合 | 同梱ディレクトリからの同期とは異なり、差分を優先するオンライン同期に合わせ、PDS と同じしきい値を使うため |
| 差分 | カーソルより後の差分のうち PDS が返すもの | チェックポイントより新しいファイルすべて。スナップショットの読み込みが完了するまでは適用しない | チェックポイントより新しい差分タグすべて。スナップショットの読み込み後はそれより新しいものだけ。読み込みが完了するまでは適用しない | |
| チェックポイント | アーカイブのタイムスタンプ | 同左 | 同左 | |
| v3 データが存在する前 | 該当なし | v2 のライセンスとアドバイザリを同期する。マルウェアアドバイザリは v3 のみ | v3 スナップショットがパッケージ化されるまで何も同期しない | AR には v3 のみを格納するため |
| 古い差分 | バケットにすべて保持 | 運用担当者がコピーしたもの | コネクタはインスタンスのチェックポイントより新しい差分がすべて AR にあることを前提とする。`use_all` の応答、リセットエントリ、または `MAX_DELTAS=0` での実行によって新しいスナップショットが古いものを置き換えるたびに、パッカーは新しいスナップショット以前の差分を削除する。ただしパッケージバージョンを除く | |
| 古いスナップショット | PDS は現行のスナップショットを 1 つ配信 | 1 つ。ツリー内の `full_dataset` は 1 つだけ | 1 つ。パッカーは検査後に古いスナップショットタグを削除し、コネクタは最新のものを読み取る | 毎日スナップショットを残すと、リポジトリごとに毎日データセット全体のコピーが 1 つずつ増えるため |
| パッケージバージョン | 年単位 | 現時点では読み込まない。実装中（[作業アイテム 639701](https://gitlab.com/gitlab-org/gitlab/-/work_items/639701)） | 年単位 | フェーズ 1 の対象。以下の既知の課題を参照 |

アドバイザリに AR 経由の同期を使うのは、フィーチャーフラグ `sync_v3_advisories` が有効な場合だけです。このフラグはデフォルトで有効です。

### 既知の課題：パッケージバージョン {#known-gap-package-versions}

同梱ディレクトリからパッケージバージョンを同期する変更がマージされるまでは、この節の内容は暫定的なものです。
パッケージバージョンを利用するのは依存関係ファイアウォールだけなので、急ぐ必要はありません。その作業が固まった段階で以下のルールを見直します。

現在、パッケージバージョンの同期処理は他と異なります。
年単位で読み込み、処理が完了した年は再度読み込みません。
パッケージバージョンをすべて読み込むのに 8 時間を超える場合があるため、AR は差分を保持し、フェーズ 1 で年単位の再読み込みを行うのは強制再同期のときだけです。
現在、この処理は `data_after` を呼び出さず、差分は PDS からのみ取得します。
[同梱のオフラインディレクトリからパッケージバージョンの差分を適用する変更](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281214)で、同梱ディレクトリの差分を `data_after` 経由で再適用する処理を追加します。AR コネクタもこの処理を利用します。
フェーズ 1 では[作業アイテム 639701](https://gitlab.com/gitlab-org/gitlab/-/work_items/639701)が扱う同梱ディレクトリのパッケージバージョン対応を拡張します。対象は[年単位の読み込み](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281184)、[差分の再適用](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281214)、[ダウンロードスクリプト](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280813)です。
以下は、その作業の担当者にレビューを依頼するルール案です。
同梱ディレクトリからのパッケージバージョン同期は実装中であり、すべて利用可能になった時点でパッケージバージョンの OCI ルールを見直します。

- AR はオンライン同期と同じ経路を使い、独自の再開ルールを設けません。そのため、処理が完了した年は確定します。
  年単位の読み込みでは、[同梱ディレクトリに対応する変更](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281184)と同様に、同期元に対象年のデータの一覧とシャード内のファイルを要求します。AR コネクタは両方を最新の `snapshot-<year>-<until>` タグから取得して返します。
  フェーズ 1 のパッカーはパッケージバージョンの差分タグを削除しないため、カーソルまでさかのぼって差分を取得できます。パッケージバージョンは自動で再読み込みしません。復旧には[完全性と復旧](#completeness-and-recovery)で説明する強制再同期を使います。
  ADR 001 の決定事項 5 にあるスナップショットの判定を、そのままパッケージバージョンに適用することはできません。ある年の処理が完了するとカーソルはその年のスナップショットの対象期間の終点まで戻りますが、AR にはすでに同じ年の新しいスナップショットがある場合があります。そのため、正常な AR でも両方の判定条件が成立します。
  パッケージバージョンの自動再読み込みは、フェーズ 2 の保持方針とあわせて導入します。その際、どの時点で差分をカーソルまでさかのぼれなくなるかを定義する必要があります。
  差分タグ 300 個のしきい値は、ライセンス、アドバイザリ、マルウェアアドバイザリに適用します。
  現時点では、パッケージバージョンは `use_all` に対応していません。オフライン AR は接続側の AR をミラーするため、保持方針も接続側の AR に従います。
- AR は同梱ディレクトリ用のパッケージバージョン同期処理を通じて、年単位の読み込みと差分の再適用にデータを供給し、共有カーソルを進めます。
  同梱ディレクトリの差分に対応する変更で再適用を実装するまでは、`bulk_delta?` に `storage_type == :pds` という条件があります。
- 現時点では `done` の年を `pending` に戻す処理がないため、強制再同期には新しいコードが必要です。
  `SnapshotYear.due` が対象とするのは `pending`、`loading`、処理時期に達した `missing` の行だけです。`SnapshotYears.ensure_pending` は存在しない行を挿入するだけで、`SnapshotYears.finish_replays` は `replaying` を `done` に変えるだけです。
  新しい手順ではエコシステムの年ごとの行とカーソルをリセットします。8 時間を超える完全同期が発生するため、エラーをログに記録します。

```mermaid
flowchart TD
    A["Package versions sync run for an ecosystem"] --> B{"Is the cursor of the ecosystem set?"}
    B -- yes --> D["Apply the delta tags newer than the cursor, oldest first, through data_after"]
    R["Forced resync, new step: reset the year rows and the cursor, and log an error. Every year loads again, over eight hours"] --> F
    B -- no --> F
    D --> F{"Is a year due: pending, loading or missing?"}
    F -- yes --> G["Load the year from its newest snapshot tag: the year listing, then the shard files"]
    G --> H["The year finishes: the cursor moves back to its until, the deltas after it replay, then the year is done"]
    F -- no --> I["Done years stay final"]
```

たとえば、2025 年のデータを `snapshot-2025-1000` から読み込んでいる最中に、パッカーがシャード数の同じ `snapshot-2025-1400` をプッシュしたとします。
実行中の処理は読み込み済みのシャードを保持したまま 2025 年分を完了し、カーソルを `1000` に戻して `delta-1100` 以降の差分を再適用します。
この処理が成立するのは、AR に `1000` より後の差分が残っている間だけです。

関連する作業は次のとおりです。

- [同梱のオフラインディレクトリからパッケージバージョンを読み込む](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281184)
- [同梱のオフラインディレクトリからパッケージバージョンの差分を適用する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281214)
- [オフライン PMDB スクリプトでパッケージバージョンをダウンロードする](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280813)
- [パッケージバージョン用の PDS コネクタを追加する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276462)
- [パッケージバージョン同期サービスを追加する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276532)

したがって、`data_after` と共有の同期サービスに関する説明は、ライセンス、アドバイザリ、マルウェアアドバイザリにのみ当てはまります。

### データがインスタンスに届くまで

```mermaid
flowchart TB
    subgraph connected["Connected side"]
        B["PDS: v3 files"]
        P["Packer: an external tool"]
        C["Connected AR: artifacts"]
    end
    subgraph airgapped["Airgapped side"]
        O["Offline AR: artifacts"]
        K["AR connector: reads the AR"]
        S["v3 sync service: shared ingestion"]
        D[("PostgreSQL: tables, checkpoint")]
    end
    B -- "1 v3 files" --> P
    P -- "2 push, sign if used" --> C
    C -- "3 replicate, check, promote" --> O
    O -- "4 tags newer than checkpoint" --> K
    K -- "5 checked files, oldest first" --> S
    S -- "6 rows, then the checkpoint" --> D
```

### OCI アーティファクトレジストリへの PMDB アーティファクトのプッシュ

フェーズ 1 で提供するのは、ADR 002 の仕様とコネクタです。
外部ツールであるパッカーは PDS の配信データを読み取り、仕様に沿ったアーティファクトを接続側の AR に書き込みます。
PDS へのリクエストには、[ダウンロードスクリプト](https://docs.gitlab.com/topics/offline/package-metadata-database/#download-v3-package-metadata-database-data)と同じく、オフラインライセンスと Cloud Connector トークンが必要です。
パッカーは既存のタグを上書きするプッシュを拒否します。
スナップショットのコピー開始時と終了時に `/all` の `until` を読み取り、両者が一致する場合に限り処理を続けます。
プッシュ後、パッカーは AR の内容を PDS の配信内容と照合します。各スナップショットタグには、その `checkpoint.json` が示す各シャードに対応する Blob が 1 つずつ必要です。また、プッシュ前に AR にあった最新の差分タグを起点に `/delta` がページごとに返す差分すべてにタグが必要です。
初回のプッシュ時やスナップショットの置き換えで差分を削除した直後のプッシュ時には、起点となる差分タグがないため、スナップショットの `until` から検査を始めます。
パッカーはスナップショットの置き換え時以外に差分タグを削除しません。そのため、各プッシュが前回のプッシュから途切れずに続いていることを検査すれば、AR の完全性を維持できます。検査で欠落が見つかった場合は次のプッシュまでに補います。次回は欠落箇所より後から検査が始まるためです。
検査と後述する完全な AR の定義が対象とするのは、PDS が引き続き一覧に含めている差分だけです。
検査後、パッカーは古いスナップショットタグを削除します。これにより、AR にはエコシステムごとに 1 つのスナップショットが残り、コネクタはそれを読み取ります。
新しいスナップショットで古いものを置き換える際は、新しいスナップショットをプッシュし、その `until` 以前の差分タグを削除してから、それより後の差分をプッシュします。[ダウンロードスクリプト](https://docs.gitlab.com/topics/offline/package-metadata-database/)が新しいスナップショットより古い差分ファイルを削除するのと同様です。
スナップショットの置き換えが発生するのは、`use_all` の応答があった場合、リセットエントリがあった場合、運用担当者が `MAX_DELTAS=0` で実行した場合の 3 通りです。
この削除は保持方針に基づくものではありません。他の差分はすべて、フェーズ 2 で保持方針を実装するまで残ります。そのため、古いチェックポイントにあるインスタンスも AR の差分で追いつけます。例外はスナップショットの置き換え時で、差分を削除した結果、インスタンスはスナップショットを読み込むことになります。
ただしパッケージバージョンの場合は、置き換え時もパッカーは差分タグを保持します（[ADR 002](decisions/002_artifact_contract_follows_pds.md)）。

インスタンスは差分の順序を検査しません。差分マニフェストと照合して差分の欠落があれば警告を出します（[差分の欠落](#a-missed-delta)）。
パッカーは各プッシュで差分の後にマニフェストをプッシュするため、正常なプッシュで警告が出ることはありません。

その他の要件をインスタンス側で強制することはできません。
読み取り時には、各 Blob のダイジェストとサイズ、形式のバージョン、ファイル名、差分ごとに Blob が 1 つあること、シャードが重複していないことを検査します。また、スナップショットの `until` がタグと一致するか、シャードの Blob 数が `checkpoint.json` の `shards` の値と一致するかを検査します。
チェックポイントが通過した後で参照先が変わったタグも、PDS でデータが変更されている間にコピーしたスナップショットも、これらの検査を通過します。そのため、これらを防ぐ手段はパッカー自身の検査と ADR 002 の仕様だけです。
差分の欠落もこれらの検査を通過しますが、差分マニフェストとの照合によって警告が出ます。

転送は各サイトが担当します。
オフライン AR は接続側の AR をミラーします。サイトは、スナップショットより新しい最初の差分を昇格させる前に、パッカーが行ったスナップショット以前のタグの削除も反映します。それ以外に差分を削除するのは、[完全性と復旧](#completeness-and-recovery)に記載する復旧時だけです。
オフライン側では、各タグを隔離用パスにコピーして検査し、古い順に GitLab が読み取るパスに昇格させます。
検査またはコピーに失敗した最初のタグで昇格を止めます。後続の差分を同期処理が読み取ると、チェックポイントが失敗したタグを通り過ぎてしまうためです。

パッケージ化はこの設計の対象外です。[ドキュメントに記載されたオフライン用ダウンロードスクリプト](https://docs.gitlab.com/topics/offline/package-metadata-database/)へのプッシュオプションの追加も対象外です。
パッカーの作業は[パッカーのエピック](https://gitlab.com/groups/gitlab-org/-/epics/25164)で追跡します。プッシュオプションを扱う候補は[作業アイテム 647266](https://gitlab.com/gitlab-org/gitlab/-/work_items/647266)です。

### 1 回の同期処理

Sidekiq は 5 分ごとにデータセットあたり 1 つの同期ジョブを実行します。各ジョブはデータセットのエコシステムを順に処理します。

```mermaid
flowchart TD
    A["1 Read the checkpoint from PostgreSQL, for this dataset and ecosystem"] --> B["2 List the tags of the offline AR: follow the Link header, filter by timestamp"]
    B --> Q1{"3 Select the tags: is a snapshot load pending?"}
    Q1 -- yes --> R1["Take the newest snapshot tag only"]
    R1 --> R2["Resume after the last committed shard only when the checkpoint timestamp equals the snapshot's, else at the first shard"]
    Q1 -- no --> Q2{"Is the newest snapshot newer than the checkpoint?"}
    Q2 -- yes --> Q2B{"Is the oldest delta newer than the checkpoint too, or is there no delta?"}
    Q2 -- no --> Q3
    Q2B -- yes --> R4["Take the newest snapshot, then only the deltas newer than it"]
    Q2B -- no --> Q3{"Are more than 300 delta tags newer than the checkpoint, with a newest snapshot at most 300 delta tags old?"}
    Q3 -- no --> R3["Apply the delta tags newer than the checkpoint, oldest first"]
    Q3 -- yes --> R4
    R2 --> M
    R3 --> M
    R4 --> M
    subgraph each["For each selected tag, which is one OCI artifact"]
        M["4 Get the OCI artifact manifest: digest, size and file name of each blob, check format version and file names against the tag"]
        M --> DT["A delta tag has one blob"]
        M --> ST["A snapshot tag has one blob per shard, plus one for checkpoint.json"]
        DT --> D1["Download the blob to a temporary file"] --> D2["Verify sha256 and size"] --> D3["Upsert the rows"] --> D4["Save the checkpoint"]
        ST --> S1["For each shard after the last committed one: download"] --> S2["Verify sha256 and size"] --> S3["Upsert the rows"] --> S4["Save the shard position"]
    end
    M -. fails .-> F2["The manifest disagrees with its tag: the run stops, and the checkpoint stays where it was. After the site copies the tag again, the next run reads it."]
    D2 -. fails .-> F
    S2 -. fails .-> F
    F["A blob fails the sha256 or size check: the run stops. Rows from earlier files stay. The checkpoint holds the last committed shard, one behind the last ingested one. The next run reads that shard again, then the failed one. No shard is skipped."]
```

- スナップショットにはタグが 1 つあり、シャードごとに 1 つの Blob が含まれます。タグの参照先は変わらないため、1 回の実行で読み取るシャードはすべて同じ `until` に属します。
  新しいスナップショットには新しいタグが付き、コネクタが一度に読み取るのは 1 つのタグだけなので、インスタンスで 2 つのスナップショットのシャードが混在することはありません。
  パッカーが古いスナップショットタグを削除すると、そのタグを使用していた同期処理は停止します。次の同期処理は新しいスナップショットの最初のシャードから始まります。
- 途中から再開するのは、チェックポイントのタイムスタンプがスナップショットのタイムスタンプと一致する場合だけです。
- 最初の Blob を読み取る前に失敗した場合、チェックポイントは変わりません。
- アーティファクトの形式のバージョン、ファイル名、スナップショットの `until` のいずれかがタグと整合しない場合がこれに当たります。処理は停止し、タグを飛ばして先に進むことはありません。
- 実行中に排他リースを失った場合、処理はチェックポイントを書き込まず、中断として終了します。そのため、次の実行では同じ処理単位を再度読み取ります。
- Blob の sha256 またはサイズの検査が失敗すると、処理は停止します。
  先に読み込んだファイルの行は残ります。
  チェックポイントには最後にコミットしたシャードが記録されます。シャードをコミットするのは次のシャードの処理が始まるときです。
  そのため、チェックポイントが示すのは最後に取り込んだシャードの 1 つ前です。次の実行では最後に取り込んだシャードを再度読み取り、その後で失敗したシャードを読み取ります。
  シャードを読み飛ばすことはありません。
- コネクタは [OCI 配信仕様](https://github.com/opencontainers/distribution-spec/blob/main/spec.md#listing-tags)のタグ列挙方法に従って `Link` ヘッダーをたどり、次のページを取得します。タイムスタンプによる絞り込みはコネクタ自身が行うため、タグの順序には依存しません。
- 別のホストにリダイレクトされた場合は、認証情報を送らずにリダイレクト先にアクセスします。

### 完全性と復旧 {#completeness-and-recovery}

完全な AR では、各スナップショットタグに `checkpoint.json` が示すすべてのシャードが含まれます。また、各プッシュで、プッシュ前の最新の差分タグより後に PDS が配信する差分をすべて追加している必要があります。初回のプッシュ時やスナップショットの置き換え後は、そのスナップショットを起点とします。
スナップショットより後の差分がない AR も完全です。そのスナップショットまで同期したインスタンスには、次のエクスポートまで適用対象がありません。
スナップショットがあっても、それ以前の差分が不要になるわけではありません。チェックポイントがスナップショットより古いインスタンスは、AR にそれらの差分が残っている限り適用します。このため、スナップショットの置き換えでパッカーが削除した場合を除き、古い差分がない場合も欠落に当たります。
インスタンスは各スナップショットタグのシャード数が `checkpoint.json` に記載された数と一致することを検査し、差分の欠落があれば警告を出します（[差分の欠落](#a-missed-delta)）。AR の完全性に責任を持つのは、引き続きデータを AR にコピーする側です。
コピー中に欠落が見つかった場合は停止するか、それより前のタグだけをコピーします。インスタンスからは後続のタグが見えないようにします。
ツールによっては運用担当者が欠落箇所を飛ばして続行できますが、推奨されません。
差分タグはタイムスタンプを示すだけで前後のタグとのつながりを示しません。そのため、コネクタはタグだけで差分の欠落を検出できず、差分マニフェストと照合します。この照合で行うのは警告だけです。
パッカーはコネクタにデータが届く前に検査します。復旧には ADR 001 の強制再同期を使います。

```mermaid
flowchart TD
    A["The packer reads checkpoint.json, copies the shards, and reads it again"] --> B{"Is the until the same?"}
    B -- no --> C["Discard the copy and pack again later"]
    B -- yes --> D["Push the blobs, then the manifest, so the tag appears last"]
    D --> E{"Does the AR hold every shard of checkpoint.json and every delta tag PDS lists?"}
    E -- no --> F["Push the missing tags before the transfer"]
    F --> E
    E -- yes --> G["The site copies each tag into quarantine and checks the digest and size of each blob"]
    G --> H{"Does the check pass?"}
    H -- no --> I["Stop promotion at this tag and copy it again"]
    I --> G
    H -- yes --> J["Promote the tag, oldest first"]
    J --> K["The connector checks each blob, ingests, and advances the checkpoint"]
    K --> L{"Does a blob fail?"}
    L -- yes --> M["The run stops, and the next run retries once the tag is copied again"]
    M --> G
    L -- no --> N{"Was a delta tag skipped that the checkpoint has passed?"}
    N -- no --> O["The instance is current"]
    N -- yes --> P["The connector logs a warning for the missed delta when it applies the later one. The operator compares the tag lists, leaves a newer snapshot, and removes the deltas at or before the checkpoint"]
    P --> Q["The next run loads the snapshot"]
```

同期前には次の処理を行います。

- プッシュの節で説明したとおり、パッカーはプッシュのたびに AR の内容を PDS と照合します。
- サイトは隔離用パスで各タグを検査し、古い順に昇格させ、最初の失敗で停止します。これにより、欠落した差分より後の差分だけが届くことを防ぎます。
- コネクタはデータを 1 行でも取り込む前に、各 Blob をマニフェストのダイジェストとサイズと照合します。

不完全な AR から同期した後の動作は次のとおりです。

- タグの処理に失敗すると同期が停止し、チェックポイントはそのまま残ります。サイトがそのタグを再度コピーすると、5 分以内に次の同期が実行され、そのタグから処理を続けます。
- チェックポイントがすでに通過した差分タグは再適用しません。後からコピーしてもチェックポイントより古いため、結果は変わりません。たとえば、運用担当者が `delta-1200` のコピーに失敗しても続行したため AR には `delta-1100` と `delta-1300` があり、チェックポイントが `1100` だとします。同期処理はマニフェストに記載された `delta-1200` の欠落を警告しながら `delta-1300` を適用し、チェックポイントは `1300` に進みます。
- 復旧には ADR 001 の強制再同期を使います。チェックポイントより新しいスナップショットをパッケージ化し、チェックポイント以前の差分を削除します。ライセンス、アドバイザリ、マルウェアアドバイザリでは、この復旧のためにスナップショットを読み込む必要があります。
  削除は AR 側で行うため、その AR から読み取るインスタンスのうち、チェックポイントが残った最も古い差分より前にあるものはすべて、同様にスナップショットを読み込みます。
- パッケージバージョンで同じ復旧を行うには、既知の課題で述べた新しいリセット手順が必要です。この手順はエラーをログに記録します。また、すべての年を再度読み込むため、所要時間は 8 時間を超えます。

#### 差分の欠落 {#a-missed-delta}

インスタンスが差分の欠落を検出して警告をログに記録することが決まっており、フェーズ 1 で実装します。
フェーズ 2 で、同期状況への警告の表示と強制再同期を追加します。

- フェーズ 1 で差分マニフェストを仕様に加えます。PDS に `manifest.json` を配信する API を追加し、パッカーは各プッシュで差分の後に、このファイルを PDS が配信したまま AR にコピーします（[ADR 002](decisions/002_artifact_contract_follows_pds.md)）。
- インスタンスは同期のたびに、マニフェストに載っている差分のうちチェックポイントより後のものを、AR にある差分タグと照合します。
  差分が欠けていれば警告をログに記録し、存在する差分を適用して処理を続けます。
  欠落を理由に停止することはないので、インスタンスの同期が行き詰まることはありません。
- 最新のマニフェストより新しい差分タグは警告を出して適用します。このため、古くなったマニフェストより後で差分が欠落しても、警告が出ないまま処理されることはありません。
- 欠けていた差分が後から届いても再適用しません。順序を変えて差分を適用するとデータが破損するおそれがあるためです。
- フェーズ 2 の同期状況の画面では、オンライン同期、同梱ディレクトリからの同期、AR 同期の警告を表示し、管理者はスナップショットからの完全な再同期を強制できます。

この決定は[エピック](https://gitlab.com/groups/gitlab-org/-/work_items/24983)に記録されています。

### パッカーを使わないテスト

コネクタのテストでは、パッカーがプッシュするものと同じアーティファクトを作成します。
AR のタグ一覧、マニフェスト、Blob をスタブ化し、スナップショットタグと差分タグを公開します。ファイル名の誤り、シャードの重複や範囲外のシャード、`checkpoint.json` の欠落、タグと異なる `until` などの不正なデータも含めます。
エンドツーエンドのテストでは、標準の AR にアーティファクトを手作業でプッシュします。テスト用のスナップショットタグに PDS の実際のシャードを格納し、同期処理で読み込んだ内容を PDS から直接読み込んだ同じデータと比較します。

### 設定 {#configuration}

`gitlab.yml` の `package_metadata.oci` に、`url`、`username`、`password_file`、`token_hosts`、`credentials_provider` の各キーを設定します。
パスワードファイルは実行のたびに読み直すため、有効期間が 12 時間の Amazon Elastic Container Registry（ECR）トークンなど、有効期限のある認証情報はファイルを書き換えて更新できます。
AR がクライアントをトークンサービスに誘導する際、認証情報を受け取ってもよい他のホストを `token_hosts` に列挙します。
フェーズ 1 では 2 通りの設定に対応します。
1 つ目は ECR でクラウド固有の ID を使う設定です。`username`、`password_file`、`token_hosts` の代わりに `credentials_provider: aws` を設定すると、インスタンスは自身の ID で ECR からプルします。サイト側で有効期間の短いトークンを更新し続けるジョブを用意する必要はありません。
GDG にはこの方式が必要です。
2 つ目は固定の `username` と `password_file` を使う設定です。ユーザー名とパスワードを受け付ける OCI AR であれば利用でき、隔離環境のサイトが使用します。
Google Artifact Registry と Azure Container Registry でのクラウド固有の ID への対応は[作業アイテム 648377](https://gitlab.com/gitlab-org/gitlab/-/work_items/648377)で扱います。

### 署名の検証

GitLab は同期時に署名を検証しません。
検証はソフトウェアを読み込む際にデプロイ環境側で行う制御です。[エピック](https://gitlab.com/groups/gitlab-org/-/epics/24983)にあるように、アドミッションポリシーはその一例です。
サイトは各アーティファクトを昇格させる前に隔離用パスでダイジェストとサイズを検査し、コネクタは各 Blob のダイジェストとサイズをマニフェストと照合します。
したがって、GitLab は読み取り先のパスにあるものをすべてインポートします。信頼性を担保するのは、そのパスに誰がプッシュできるかという制限と、デプロイ環境自身の制御です。
デプロイ環境で署名を検証する場合は、パッカーで署名する必要があります。

### GitLab Dedicated for Government

GDG テナントは自身の AR をチャートの参照先に設定できます。ECR への認証には Pod の IAM ロールを使います（[設定](#configuration)）。
GDG にとって AR 経由の同期は最初のイテレーションであり、境界内での PDS の実行が引き続き目標です。
アーティファクトをハブ AR に搬入する方法は、GDG と PMDB の担当チームが合意するまでは[未解決の課題](#open-questions)です。
GDG のサイト信頼性エンジニアリング担当者は、PDS を境界内で実行する方法が最も適切であり、他の方法はいずれも妥協案だと考えています（[エピック](https://gitlab.com/groups/gitlab-org/-/epics/24983)を参照）。

## 未解決の課題 {#open-questions}

- GDG テナントはどのようにアーティファクトを入手するのでしょうか。
  フェーズ 1 では AR からの同期に対応し、フェーズ 2 では保持方針と GDG 向けの手順を扱います。
  GDG のサイト信頼性エンジニアリング担当者は、PDS を手始めに、Runway のサービスを FedRAMP 境界内に移すことを検討する予定です。
  GDG 向けのアーティファクトを誰が公開するかは未定です。

## 代替案

- **コネクタで署名を検証する。** 管理者が公開鍵を設定し、コネクタは署名を検証できないアーティファクトを拒否します。
  GitLab に署名形式と鍵のローテーション手順が加わり、アーティファクトごとにリクエストが 1 回増えます。
- **各境界内で PDS を実行する。** PDS の FIPS ビルド、境界ごとに運用する新しいサービス、認証情報を扱うための 2 つ目の経路が必要です。
  AR 経由の同期ではこれらを必要としないため、オフラインの Self-Managed インスタンスには AR を使います。GDG については引き続き検討します。

## 参考資料

- [エピック 24983](https://gitlab.com/groups/gitlab-org/-/work_items/24983)
- [OCI 配信仕様：タグの列挙](https://github.com/opencontainers/distribution-spec/blob/main/spec.md#listing-tags)
