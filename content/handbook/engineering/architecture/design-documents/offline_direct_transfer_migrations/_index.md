---
# This is the title of your design document. Keep it short, simple, and descriptive. A
# good title can help communicate what the design document is and should be considered
# as part of any review.
title: オフライン転送
status: proposed
creation-date: "2025-02-26"
authors: [ "@SamWord" ]
coaches: []
dris: [ "@SamWord" ]
owning-stage: "~devops::create"
participating-stages: []
# Hides this page in the left sidebar. Recommended so we don't pollute it.
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/offline_direct_transfer_migrations/"
upstream_sha: "1e195b58b9f249ff10bd0e705106c320fee86141"
translated_at: "2026-05-14T00:00:00Z"
translator: claude
stale: false
lastmod: "2026-05-04T18:42:10+02:00"
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->
{{< engineering/design-document-header >}}

<!--
Don't add a h1 headline. It'll be added automatically from the title front matter attribute.

For long pages, consider creating a table of contents.
-->

## 概要

このブループリントでは、ダイレクト転送を拡張して新しいツール「オフライン転送」を構築するための変更について説明します。これにより、インスタンス間のネットワーク接続がない環境でも、一方の GitLab インスタンスからデータをエクスポートして別のインスタンスへインポートできるようになります。

現在、ダイレクト転送では移行プロセス全体を通じて、ソース（移行元）と宛先（移行先）の GitLab インスタンス間にネットワーク接続が必要です。この変更により、隔離された GitLab インスタンス上で GitLab データをエクスポートし、手動で移動して、双方のネットワークポリシーに左右されずに宛先インスタンスへインポートできるようになります。また、従来のダイレクト転送を利用できる環境向けには、その機能性と効率性をそのまま維持します。

## 現在のステータス

18.1 でのチーム再編に伴い、Import グループの優先順位は当面この機能から別の領域へ移りました。ただし、これまでに活発な議論と協力が行われており、本提案をさらに詰めるための Issue がいくつか切り出されています。

- GitLab プロジェクト内でのオフライン転送エクスポートアーキテクチャの決定: https://gitlab.com/gitlab-org/gitlab/-/issues/536631
- オフライン転送におけるユーザーコントリビューションマッピングの実装方法の決定: https://gitlab.com/gitlab-org/gitlab/-/issues/545824

チームの優先順位が変わる前に行われたすべての議論や、この提案の検討がどこまで進んでいたかの全体像については、本提案を作成したマージリクエストを参照してください: https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/12056

提案内でこれらの論点が解消され承認されれば、実装に必要な作業を表す Issue を確定できます。作成済みの Issue には、`~"offline transfer:import"` または `~"offline transfer:export"` ラベルが付与されています。

## 用語集

これまで、インポーター内で使用される用語をめぐって混乱が生じることがありました。主な用語の意味を明確にするため、以下に用語集を示します。

- **エアギャップネットワーク (Air-gapped network)**: パブリックインターネットから隔離されたネットワーク。詳細は[オフライン GitLab ドキュメント](https://docs.gitlab.com/topics/offline/)を参照してください。オフライン転送の設計にあたっては、ソースと宛先の両インスタンスが 100% エアギャップ環境にあり、両インスタンス間で一切接続を確立できないことを前提とします。ただし、この機能を利用するために顧客の環境がエアギャップネットワークである必要はありません。
- **宛先 (Destination):** グループまたはプロジェクトのデータがインポートされる側のインスタンス。
- **エンティティ (Entity):** グループまたはプロジェクト。エンティティはマイルストーン、ラベル、Issue、マージリクエストなど多くのリレーションを持ちます。
- **エンティティプレフィックス (Entity prefix)**: オブジェクトストレージ内でファイルキーが極端に長くなるのを防ぐための、エンティティパスの置換文字列。
- **オフライン転送 (Offline transfer)**: 提案している機能の名称。宛先インスタンスからソースに対して HTTP リクエストを発行できず、通常のダイレクト転送を実行できない環境で行う GitLab インスタンス間の移行を指します。
- **リレーション (Relation):** エンティティに属するリソース（通常はモデル）。マイルストーン、ラベル、Issue、マージリクエストなどが含まれます。また、自己リレーション（エンティティ自体の属性）や、ユーザーコントリビューションのようなより抽象的な概念を指す場合もあります。
- **ソース (Source)**: グループまたはプロジェクトのデータがエクスポートされる元のインスタンス。

## 動機

GitLab インスタンス間にネットワーク接続がない顧客や、厳格なネットワークポリシーを持つ顧客は、ダイレクト転送を利用できません。こうした顧客はファイルベースのインポート/エクスポートを使って各グループを個別に手動でエクスポート・インポートするしかありませんが、これは手間のかかる作業であり、さらに[ファイルベースのグループ転送は非推奨](https://docs.gitlab.com/user/project/settings/import_export/#migrate-groups-by-uploading-an-export-file-deprecated)となっています。

### 目標

この機能は、以下のような制約がある顧客でも、手軽な半自動移行を行えるようにすることを目的としています。

- ネットワーク内外への外部アクセスが禁止されている
- ファイアウォールシステムへの IP 追加を迅速かつ容易に行えない
- ネットワークに接続可能な外部マシン上の構成に厳しい制限がある（特定の VPN やウイルス対策ソフトが必須など）

#### 追加要件

- ダイレクト転送 API を使用して、オブジェクトストレージへのグループ・プロジェクトのエクスポートと、オブジェクトストレージからのインポートを行えること。これは UI よりも先に提供する必要があります。
- UI から移行対象のグループやプロジェクトを選択できること。つまり、ダイレクト転送で一度に多数のグループとプロジェクトの移行をサポートする必要があります。
  - サブグループとプロジェクトを転送できること。
- プロセスを完全に自動化することはできませんが、わかりやすく手軽に実行できること。
- 最も厳格なセキュリティ要件（「データをネットワーク外へ持ち出せない」）を持つ顧客にも対応する必要があります。
- オプションの暗号化をサポートすること。
- 組織のデータポリシーなどによりサードパーティのオブジェクトストレージを利用できない顧客向けのオフライン転送をサポートすること。

### 対象外

- 継続的な同期: ダイレクト転送は 1 回限りの移行をサポートするものであり、ソース側の変更に応じた差分の継続的な同期は対象外です。これも顧客から要望のある機能ですが、本アーキテクチャの主眼ではありません。今回の設計でこの将来の拡張を妨げないよう配慮すべきですが、機能自体はスコープ外とします。
- バックアップ/リストア: オフライン転送では「エクスポート」ファイルと呼べるものが生成されますが、データバックアップのソリューションや災害復旧（DR）の手段ではありません。

### あると望ましい機能

- 古いインスタンス向けのワークアラウンド: 古いバージョンの GitLab はサポート対象外となりますが、ワークアラウンドで対応できる場合があります。詳細は[互換性のある GitLab バージョン](#compatible-gitlab-versions)を参照してください。ダイレクト転送に関する他のすべての変更と同様に、可能な範囲で古いバージョンへの配慮を行うことが望ましいです。
- インポータープラットフォームのサポート: 必須要件ではありませんが、アイデアとして挙がっているものです。ダイレクト転送のインポート側で事前にエクスポートされたデータを扱えるようになるため、エクスポートデータが所定のデータスキーマに適合していれば任意のソースからインポートできるようにする道が開けます。本提案をベースにこうした拡張の余地を作れるのが理想ですが、よりシンプルな選択肢と比べて複雑さが大幅に増す場合にまで必須とする要件ではありません。

## 提案

オフライン転送では、ダイレクト転送のエクスポート側とインポート側を、エンティティをファイルへエクスポートしてから別のインスタンスへインポートするという 2 つの順次ステップに分離します。エクスポート時にソースから直接アップロードできない場合、ユーザーはファイルを手動で外部オブジェクトストレージプロバイダーへ移動できます。オフライン転送では、エンティティのエクスポートとインポートを並行して進めるオンライン移行ほどの効率は得られませんが、これまで不可能だった環境での移行を実現できます。

[ファイルエクスポートを使用した移行](https://docs.gitlab.com/user/project/settings/import_export/)に頼るよりも、ダイレクト転送のアーキテクチャをベースにオフライン転送を構築する方が、ユーザーに大きな価値を提供できます。ファイルベースのグループのインポート/エクスポートには、以下のような制約があるためです。

- 非推奨となっており、ダイレクト転送ほど多くのグループ項目を移行できない。
- 複数のグループやプロジェクトを一度にまとめて一括移行できず、大規模なグループやプロジェクトの転送ではスケールしにくい。ダイレクト転送のアーキテクチャを応用すれば、スケーラビリティと信頼性が向上し、より多くのデータを移行してスムーズな移行体験を提供できる。
- プレースホルダーユーザーを使用した[ユーザーコントリビューションマッピング](https://docs.gitlab.com/development/user_contribution_mapping/)に対応していない（この機能によりセキュリティが向上し、移行前のユーザー管理が不要になる）。

**注意:** このドキュメントに記載されているモデル名、クラス名、ファイル名、および境界づけられたコンテキスト（Bounded Context）は、実装時に変更される可能性があります。ただし、実装にあたっては極力 `Import` の境界づけられたコンテキストを使用し、命名規則の一貫性を保つようにしてください。また、オフライン転送はダイレクト転送と非常に似ているため、可能な限りダイレクト転送で既に使われている命名パターンを踏襲することが望ましいです。

### 提案するユーザーフロー

1. ソースインスタンスのユーザーがオフライン転送のエクスポート API エンドポイントを呼び出し、グループとプロジェクトを指定のオブジェクトストレージへエクスポートします。
1. 指定されたオブジェクトストレージへのグループとプロジェクトのエクスポートが開始されます。ユーザーは別の API エンドポイントを使用してエクスポートのステータスを確認できます。
1. エクスポートが完了すると、ユーザーにメールで通知されます。
1. そのオブジェクトストレージに宛先インスタンスからアクセスできない場合、ユーザーは宛先からアクセス可能な別のオブジェクトストレージへエクスポートファイルを移動します。このステップはオフライン転送では自動化できないため、組織のデータセキュリティポリシーに従ってユーザーが手動でデータを転送する必要があります。
1. 宛先インスタンスで、ユーザーはアクセス可能なオブジェクトストレージの設定と認証情報を指定し、API エンドポイント経由でオフライン転送のインポートを開始します。あわせて、ソース上のエンティティへのパス一覧、宛先の名前とネームスペースも指定します（API 経由でダイレクト転送を開始する場合とまったく同じです）。API パラメーターで渡されたエンティティのすべてのリレーションファイルが指定のオブジェクトストレージバケット内に存在し、かつインポート開始前にそれらの完全なソースパスがメタデータファイル内でマッピングされている必要があります。ただし、バケット内のすべてのエンティティをインポートする必要はありません。ディスクストレージを使用するユーザーには、各 Sidekiq ノードからエクスポートデータをローカルで参照できるようにする別の手段（ネットワークストレージなど）が必要になりますが、エクスポート済みファイル用のローカルディスクを API 呼び出しでどのように参照するかは未定です。
1. ソースインスタンスへの接続の代わりにオブジェクトストレージバケットを使用して、一括インポート処理が開始されます。以降のユーザーフローは、オンラインでのダイレクト転送移行と同じです。

**注意:** 外部オブジェクトストレージプロバイダーを使用できないユーザー向けのフローはまだ定義されていません。最初のイテレーションでは、AWS S3 互換のオブジェクトストレージバケットに対するエクスポートとインポートの実装に注力します。詳細は[ストレージプロバイダー](#storage-providers)を参照してください。

#### 現在のダイレクト転送プロセス

以下の図はダイレクト転送を大幅に簡略化したものですが、ソースと宛先のインスタンス間でいかに頻繁にネットワークリクエストが発生するかを示しています。すべてのエンティティがリレーションファイルをダウンロードするわけではなく、代わりにソースに対して GraphQL クエリや REST リクエストを発行するものもあります。オンライン移行では、各ステージ内でエンティティとそのリレーションを並行して処理できます（[グループステージ](https://gitlab.com/gitlab-org/gitlab/-/blob/master/lib/bulk_imports/groups/stage.rb)、[プロジェクトステージ](https://gitlab.com/gitlab-org/gitlab/-/blob/master/lib/bulk_imports/projects/stage.rb)）。

```mermaid
sequenceDiagram
    participant Source
    participant Destination
    actor Owner
    Owner->>+Destination: Begin an import with given source URL and credentials
    Destination->>+Source: Get source instance details for validation
    Source-->>-Destination: Source version, etc.
    Destination-->Destination: Begin import (async)
    Destination-->>-Owner: Started
    activate Destination
    loop For each imported Entity
        Destination-)Source: Begin exporting entity relations (async)
        loop For each Entity Relation
          Destination->>+Source: Get the status of relation export
          Source-->>-Destination: Relation export status, loop if not ready
          Destination->>+Source: Download relation export
          Source-->>-Destination: Relation export data
          Destination->>Destination: Extract, transform, and load relation data
      end
    end
    Destination-->-Owner: Notify import has finished
```

#### 提案するオフライン転送プロセス

こちらも同様に簡略化した図ですが、エクスポートとインポートのプロセスが分割され、いずれのインスタンスに対しても直接のリクエストが不要になることを示しています。ソースと宛先の両方から同じオブジェクトストレージにアクセスできる場合は、エクスポートデータを別のオブジェクトストレージへ手動で移動する必要はありません。ただし、現時点のオフライン転送では、同じ場所を介してエクスポートとインポートを行う場合であっても、両プロセスの並列実行は想定していません。

```mermaid
sequenceDiagram
    box Source Network
      participant Source
      participant ObjectStorageSource
    end
    actor Owner
    box Destination Network
      participant ObjectStorageDestination
      participant Destination
    end
    Note right of ObjectStorageSource: This is an external object storage location<br>and does not need to be provisioned<br>within the GitLab configuration
    Note right of ObjectStorageDestination: This is an external object storage location<br>and does not need to be provisioned<br>within the GitLab configuration

    Owner->>Source: Begin offline transfer export
    Source->>ObjectStorageSource: Validate access to object storage
    Source->>Source: Begin offline transfer export (async)
    Source-->>Owner: Notify offline transfer export began
    loop For each exported entity relation
        Source->>ObjectStorageSource: Write relation data to .ndjson file
    end
    Source-->>Owner: Notify export complete

    Owner->>ObjectStorageSource: Download exported files
    Owner->>ObjectStorageDestination: Upload exported files

    Owner->>Destination: Begin import from ObjectStorageDestination
    Destination->>ObjectStorageDestination: Get source instance metadata
    ObjectStorageDestination-->>Destination: Source metadata file
    Destination-->Destination: Begin import (async)
    Destination-->>Owner: Started
    loop For each entity relation (no more status checks)
        Destination->>ObjectStorageDestination: Fetch relation export file
        ObjectStorageDestination-->>Destination: Relation export data
        Destination->>Destination: Extract, transform, and load relation data
    end
    Destination-->>Owner: Notify import has finished
```

### 互換性のある GitLab バージョン {#compatible-gitlab-versions}

**最小宛先バージョン**

オフライン転送のインポートがサポートされる最も古い GitLab バージョン。

**最小ソースバージョン**

オフライン転送のエクスポートがサポートされる最も古い GitLab バージョン。それ以前のバージョンとの互換性については、[Congregate](https://gitlab-org.gitlab.io/professional-services-automation/tools/migration/congregate/project_readme/)や外部スクリプトなどのエクスポートツールを使用することで実現できる可能性がありますが、Import チームによる公式サポートの対象外となります。

本アーキテクチャのスコープ外ではあるものの、宛先インスタンスからの API 呼び出しの役割を代替し、旧バージョンの GitLab 向けのエクスポートオーケストレーターとして機能するよう Congregate を更新できる可能性があります。Congregate などのエクスポートツールを使用してオフラインエクスポートをオーケストレーションする場合の想定フローは次のようになります。

```mermaid
sequenceDiagram
    box Source Network
      participant Source
      participant ExportTool
    end
    actor Owner
    box Destination Network
      participant ObjectStorage
      participant Destination
    end
    Note right of ObjectStorage: This is an external object storage location<br>not object storage provisioned<br>within the GitLab configuration
    Owner->>ExportTool: Begin exporting list of relations to disk
    ExportTool->>Source: Get source instance details for validation
    Source-->>ExportTool: Source version, relation structure, etc.
    ExportTool->>ExportTool: Write metadata file
    loop For each exported entity
        ExportTool-)Source: Begin exporting entity relations (async)
        loop For each entity relation
          ExportTool->>Source: Get the status of relation export
          Source-->>ExportTool: Relation export status, loop if not ready
          ExportTool->>Source: Download relation export
          Source-->>ExportTool: Relation export data
          ExportTool->>ExportTool: Write relation data to .ndjson file to disk/object storage
        end
    end
    ExportTool->>Owner: Notify export complete

    Owner->>ObjectStorage: Upload exported files

    Owner->>Destination: Begin an import from ObjectStorage
    Destination->>ObjectStorage: Get source instance metadata
    ObjectStorage-->>Destination: Source metadata file
    Destination-->Destination: Begin import (async)
    Destination-->>Owner: Started
    loop For each entity relation (no more status checks)
        GDestination->>ObjectStorage: Fetch relation export file
        ObjectStorage-->>Destination: Relation export data
        Destination->>Destination: Extract, transform, and load relation data
    end
    Destination-->Owner: Notify import has finished
```

## 設計と実装の詳細

### 新しいインポートアーキテクチャ

#### オフライン API 設計

ソースインスタンスからデータがエクスポートされると、ユーザーはエクスポートデータが格納されているオブジェクトストレージの認証情報を入力できるようになります。

- S3 設定からダウンロードを行う、一括インポート用の新しいファイルダウンロードサービス（`BulkImports::FileDownloadService` に類似したもの）を作成します。リモートファイルのファイルサイズや種別などのバリデーションはこのサービス内で実行できます。これにより、リレーションファイルを取得する処理をパイプライン自体から抽象化します。
- 宛先でオフラインインポートを開始する際、ユーザーは以下のパラメーターを指定して新しい API エンドポイントを呼び出します。

  ```ruby
  # These params may change depending on object storage implementation
  requires :configuration, type: Hash, desc: 'Object storage configuration' do
    requires :access_key_id, type: String, desc: 'Object storage access key ID'
    requires :secret_access_key, type: String, desc: 'Object storage secret access key'
    requires :bucket_name, type: String, desc: 'Object storage bucket name where all files are stored'
  end
  requires :entities, type: Array, desc: 'List of entities to import' do
    requires :source_type,
    type: String,
    desc: 'Source entity type',
    values: %w[group_entity project_entity]
    requires :source_full_path,
    type: String,
    desc: 'Relative path of the source entity to import'
    requires :destination_namespace,
    type: String,
    desc: 'Destination namespace for the entity'
    optional :destination_slug,
    type: String,
    desc: 'Destination slug for the entity'
    optional :migrate_projects,
    type: Boolean,
    default: true,
    desc: 'Indicates group migration should include nested projects'
    optional :migrate_memberships,
    type: Boolean,
    default: true,
    desc: 'The option to migrate memberships or not'
  end
  ```

この新しい API の主な違いは、ソースインスタンスの設定ではなくオブジェクトストレージバケットのパラメーターを受け取る点です。また、処理内容が `BulkImports::CreateService` と大きく異なる場合は、オフラインインポート用の `BulkImport` レコードを作成する新しいサービスを呼び出すことも考えられます。

#### インポートメタデータファイルの構造

オフライン転送では、エンティティのソースパスをオブジェクトストレージ内のファイルキーにマッピングするためのメタデータファイルが必要になります。オブジェクトストレージは常にフラットな構造である一方、ディスクストレージは常にネストされた構造であるため、エンティティ間の紐付け情報を持たせたフラットなオブジェクトストレージ構造を採用するのが最適です。

メタデータファイルには以下の情報が保持されます。

- `instance_version`: ソースインスタンスのバージョン。
- `instance_enterprise`: ソースインスタンスが Enterprise Edition かどうか。
- `export_prefix`: 今回のエクスポートに含まれるすべてのファイルに付与されるプレフィックス。これにより、同一エンティティの複数のエクスポートデータをオブジェクトストレージ内に同時に保持できます。
- `source_hostname`: ユーザーが指定したソースホスト名。
- `entities_mapping`: エンティティのフルパスをキーとし、オブジェクトストレージ上のエンティティプレフィックスを値とするハッシュ。オブジェクトストレージのキーが長くなりすぎるのを防ぐため、フルパスを短いキーに短縮します。エンティティのインポート順序や階層構造には影響しません。エンティティプレフィックスはエンティティ種別とその ID の組み合わせです（例: `project_52`、`group_28`）。

メタデータファイルの例:

```json
{
  "instance_version":"17.0.0",
  "instance_enterprise":true,
  "export_prefix":"export_2025-09-18_1hrwkrv",
  "source_hostname":"https://offline-environment-gitlab.example.com",
  "entities_mapping":
  {
    "top_level_group":"group_1",
    "top_level_group/group":"group_2",
    "top_level_group/group/first_project":"project_1",
    "top_level_group/group/second_project":"project_2",
    "top_level_group/another_group":"group_3"
  }
}
```

オブジェクトストレージのファイルキーは、リレーションの種別とバッチ単位でエクスポートされたかどうかによって決まります。一般的な形式は `#{export_prefix}/#{entity_prefix}/#{relation_name}.#{extension}` であり、リレーション名は `group/import_export.yml` および `project/import_export.yml` で定義されています。

例:

- `group_1/self.json` - `self` リレーション（JSON 形式）
- `group_1/milestones.ndjson` - tree リレーション、単一ファイル
- `project_1/issues/batch_1.ndjson` - tree リレーション、バッチ分割
- `project_1/repository.tar.gz` - archive リレーション、単一ファイル
- `project_1/uploads/batch_1.tar.gz` - archive リレーション、バッチ分割

#### オフライン転送とダイレクト転送におけるユーザーコントリビューションのインポート

ダイレクト転送では `user_contributions` リレーションのエクスポートファイルが実装されていたものの、インポート処理では本格的に使われていませんでした。オフライン転送では、ソースインスタンスへ API 呼び出しを行って不足しているソースユーザーの属性を取得することができないため、このファイルが必須となります。したがって、ユーザーコントリビューションデータの取得方法はダイレクト転送とオフライン転送で大きく異なります。

- ダイレクト転送のエクスポートでは、`user_contributions` リレーションを完全にスキップできる。
- オフライン転送用に `user_contributions` の新しいパイプラインを実装し、オフライン転送のインポート時にのみ実行する必要がある。
- `user_contributions.ndjson` からのインポートより前にソースユーザーが作成されるケースを除き、オフラインエクスポートでは `SourceUsersAttributesWorker` をエンキューする必要はない。もし事前に作成される場合は、ソースへ API 呼び出しを行う代わりに `user_contributions.ndjson` を参照する新しいサービスをワーカーから実行する必要がある。

### エクスポートアーキテクチャ

#### 現在のエクスポートの制限

ダイレクト転送では、エクスポート中のリレーションのステータスを宛先インスタンスから定期的に問い合わせます。エクスポート側には、リレーションのエクスポートが完了して宛先インスタンスからアクセス可能なオブジェクトストレージへ転送できる状態になったことを判定する仕組みがありません。そのため、エクスポートの進捗追跡、完了時のユーザー通知、およびエクスポートエラーの的確な追跡を行えるよう、GitLab 内に新しいモデルを作成する必要があります。

#### 新しいオフライン転送モデルとリレーションシップ

以下の 2 つの新しいモデルを導入します。

- `Import::Offline::Export`
- `Import::Offline::Configuration`

`Import::Offline::Export` は、関連するすべての `BulkImports::Export` レコードを束ね、エクスポート全体のステータスを判定します。また、`metadata.json` に書き出すエクスポートメタデータを集約するための信頼できる情報源（Source of Truth）としても機能します。

`Import::Offline::Configuration` は、オブジェクトストレージの認証情報と、`source_full_path` を `object_storage_file_prefix` に紐付けるマッピングのハッシュを保持します。このマッピングはメタデータファイルに保存されます。

オフラインエクスポートでも `BulkImports::Export` と `BulkImports::ExportBatch` は引き続き使用しますが、`BulkImports::ExportUpload` レコードは作成しません。代わりに、圧縮されたエクスポートファイルを `Import::Offline::Configuration` で設定されたオブジェクトストレージへ直接アップロードします。

```mermaid
---
title: Offline transfer export model relationships
config:
  class:
    hideEmptyMembersBox: true
---
classDiagram
    class OfflineExport["Import::Offline::Export"] {
      +Enum status(created, started, finished, timed out, failed, canceled)
      +Boolean has_failures
      +String source_hostname
      +update_has_failures
    }

    class BulkImportsExport["BulkImports::Export"] {
      +Enum status
    }

    class OfflineExportConfiguration["Import::Offline::Configuration"] {
      +String export_prefix
      +String bucket
      +String provider
      +Hash entity_prefix_mapping
      +AttrEncrypted<Hash> object_storage_credentials
    }

    class BulkImportsExportUpload["BulkImports::ExportUpload"]

    class BulkImportsExportBatch["BulkImports::ExportBatch"]

    %% Relationships
    OfflineExport "*" -- "1" User
    OfflineExport "0..1" -- "*" BulkImportsExport
    OfflineExport "0..1" -- "1" OfflineExportConfiguration

    BulkImportsExport "1" -- "0..1" BulkImportsExportUpload
    BulkImportsExport "1" -- "*" BulkImportsExportBatch
    BulkImportsExportBatch "0..1" -- "0..1" BulkImportsExportUpload
```

#### バックエンドのエクスポートプロセス

リレーションのエクスポート処理自体は、ダイレクト転送のエクスポート処理とほぼ同じです。ただし、宛先インスタンスの代わりにソースインスタンス上の新しいワーカーがエンティティのエクスポートをオーケストレーションします。

1. ユーザーがオブジェクトストレージの認証情報、設定、およびエクスポート対象エンティティの一覧を指定して API エンドポイントを呼び出します。
1. API エンドポイントが新しいサービス `Import::Offline::Export::CreateService` を実行し、`Import::Offline::Export` を作成します。
1. `Import::Offline::Export::CreateService` が設定内容、対象エンティティに対するユーザーの権限、およびオブジェクトストレージプロバイダーへのアクセス可否を検証します。いずれかが無効な場合はユーザーにエラーを返します。
1. 検証に通ると、`Import::Offline::Export::CreateService` は新しい `Import::Offline::Export` を作成します。新しい非同期ワーカー `Import::Offline::ExportWorker` を使ってエクスポートを開始し、ユーザーに成功メッセージを返します。この新しいワーカーは `BulkImportWorker` と同様に動作します。
1. `Import::Offline::ExportWorker` が新しいサービス `Import::Offline::Export::ProcessService` を実行し、指定された各エンティティに対して `BulkImports::ExportService` を呼び出します。エクスポート処理が継続している間、このワーカーは遅延付きで自身を再エンキューします。
1. ダイレクト転送と同様に `BulkImports::Export` が作成・エクスポートされます。ただし、`BulkImports::ExportUpload` オブジェクトを作成する代わりに、設定されたオブジェクトストレージへエクスポートファイルを直接書き込みます。
1. エクスポートが完了すると、`Import::Offline::Export::ProcessService` は `Import::Offline::Export` の属性、紐付く `BulkImports::Export`、インスタンスのメタデータ、および `Import::Offline::Configuration` に基づいて `metadata.json` を書き出します。`metadata.json` ファイルの書き出し処理は独立した新しいサービスに切り出すのが適切と考えられます。
1. `Import::Offline::Export::ProcessService` が `Import::Offline::Export` のステータスを `complete` に更新し、エクスポートを実行したユーザーに通知メールを送信します。

オフラインエクスポート処理では、予期せず失敗したりタイムアウトしたりしたエクスポートのキャンセルや停止もサポートします。これらの処理についてはダイレクト転送で既にパターンが確立されているため、一貫性を保つために可能な限りそれを踏襲します。

- ユーザーがオフライン転送のエクスポートをキャンセルした場合、新たなリレーションのエクスポートを開始しないようにする。
- `BulkImport` レコードと同様に、24 時間以上更新されていない `Import::Offline::Export` レコードは古い（stale）と見なしてクリーンアップする。これらのレコードのクリーンアップには、既存の `BulkImports::StaleImportWorker` を再利用できる可能性がある。
- 1 つの `BulkImport::Export` が失敗しても、`Import::Offline::Export` 全体を自動的に失敗扱いにはしない。代わりに、`Import::Offline::Export` レコードの `has_failures` を `true` に設定する。`Import::Offline::Export` が `failed` と見なされるのは、エクスポート対象のリレーションがすべて失敗した場合のみとする。

#### ストレージプロバイダー {#storage-providers}

オフライン転送では、以下の理由から最初に AWS S3 をアップロード先としてサポートします。

- AWS S3 はドキュメントが充実しており、広く普及している。
- [MinIO](https://www.min.io/)のようなオープンソースのセルフホスト型ストレージも同じインターフェースと互換性があり、最小限の追加労力でサポートできる。
- GitLab の[オブジェクトストレージ](https://docs.gitlab.com/administration/object_storage/)がすでに AWS S3 をサポートしているため、追加のライブラリが不要である。

オブジェクトストレージとのやり取りには主に、複数のクラウドプロバイダーに対するシンプルなインターフェースを提供する[Fog](https://github.com/fog/fog)を使用しているため、GCP などの他プロバイダーやローカルストレージへの対応に伴うオーバーヘッドを抑えられます。Fog が適さない箇所では、別のクライアントを使用できます。

ローカルストレージの具体的な実装方法は未定です。

### ユーザーコントリビューションマッピング

[ユーザーコントリビューションとメンバーシップのマッピング](https://docs.gitlab.com/user/project/import/#user-contribution-and-membership-mapping)では、実際のユーザーをプレースホルダーユーザーにマッピングするためにソースホスト名を使用します。現在のインポート処理におけるソースホスト名とは、グループやプロジェクトのインポートに使用するインポート URL のホスト部分です。各インポーターはインポートを完了するためにソースホストへの API 呼び出しを繰り返し成功させる必要があります。しかし、オフライン転送ではソースインスタンスと直接通信しないため、オンライン転送にはないユーザーコントリビューションマッピング固有の課題が生じます。

- 宛先インスタンスがソースインスタンスと直接通信しないため、エクスポートデータの出所を確実に特定できない。さらに、データが悪意を持って改ざんされるおそれもある。
- 1 つのオブジェクトストレージに複数のホスト由来のデータが混在している可能性がある。
- ホスト名が不正確または曖昧な場合、再割り当てを受けたユーザーがどのコントリビューションを引き継ごうとしているのか確信を持てず、悪用の余地が生まれる。
- ユーザーコントリビューションマッピングではホスト名が必須であり、空欄にはできない。セキュリティやプライバシー上の理由でソースホスト名を公開したくないユーザーは、ホスト名の代わりに何らかのエイリアスを指定する必要がある。

**提案する解決策:**

こうした課題を踏まえ、オフライン転送のエクスポートを生成する際には、エクスポート実行ユーザーがソースホスト名を指定することを必須とします。インポート実行ユーザーが再指定しなくて済むよう、便宜上この値は `metadata.json` に書き込まれます。将来エクスポート UI を実装する際には、プレースホルダーユーザーの再割り当てを承認する際に宛先側でユーザーに表示されるのがこのホスト名であることを警告する必要があります。以降のインポートで異なるホスト名を使用すると、ユーザーはプレースホルダーの再割り当てをもう一度承認しなければならなくなります。

さらに、コントリビューションの引き継ぎ承認メールを更新し、ソースホスト名はユーザーが手動入力したものであり信頼すべきではない旨の警告を表示する必要があります。あわせて、インポート種別がオフライン転送であることも明示的に伝える必要があります。これにより、悪意のあるユーザーがオフライン転送でソースホスト名を手動で `https://github.com` のような信頼されたドメインに設定し、ユーザーに再割り当てリクエストを送りつけるといった悪用を防げます。

**検討中のユーザーマッピング改善案:**

- ソースインスタンスのホスト名を公開したくないユーザーが任意のエイリアスを使用できるよう、オフライン転送移行では `source_hostname` にプレーンな文字列を設定できるようにする。
- 個々のユーザーが、自分宛てに再割り当てリクエストを送信できる相手を制限したり（例: 特定のユーザーや信頼できるグループのオーナーのみ）、完全にオプトアウトしたりできるようにするのが理想である。
- GitLab.com からのオフラインエクスポートでは、ホスト名を `https://gitlab.com` に固定し、UI 上で編集できないようにする。エクスポートファイルを手動で編集すること自体は常に可能だが、一般ユーザーにとっては利便性と一貫性の向上につながる。
- ソースホスト名の所有権を検証し、未検証のホストからのプレースホルダーユーザー再割り当てを防止する仕組みを実装する（ただし、技術的に実装不可能な場合がある）。

## イテレーション

**初回リリースのステップ:**

- メタデータとエクスポートファイルの構造を定義し、ドキュメント化する。
- ソース上でオフラインエクスポートを開始する API サポートを含め、グループとプロジェクトをオブジェクトストレージへエクスポートするために必要なコンポーネントを構築する。
- 現在ソースインスタンスへの直接の API 呼び出しで宛先にインポートしているデータをファイルエクスポート形式に変換し、オフライン転送で扱えるようにする。
- ファイル検出とメタデータ定義に合わせてインポート側の更新作業を開始する。オフライン転送のインポートはエクスポートと並行して開発できるが、リレーション間の整合性を保つよう注意する必要がある。

**初回リリース後のイテレーション:**

- ユーザー体験を向上させるため、GitLab 上でグループをオフラインエクスポートするための UI を構築する。
- エクスポートのアップロード先を柔軟に選択できるようにする。理論上、宛先インスタンスからアクセス可能でストレージへの接続が安全である限り、エクスポートファイルの取得元はどこであっても構いません。サポート候補には以下が含まれます。
  - AWS S3 以外のオブジェクトストレージプロバイダー
  - ネットワークストレージ（Self-Managed のみ）
  - ローカルディスクストレージ（Self-Managed のみ）
