---
title: 設定可能なワークアイテムタイプ
status: ongoing
creation-date: "2025-10-28"
authors: ["@engwan", "@msaleiko"]
coaches: []
dris: ["@acroitor", "@gweaver"]
owning-stage: "~devops::plan"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/configurable_work_item_types/
upstream_sha: 0505a0f5a670366af5dd620eb2b9f12ebd7a79fe
lastmod: 2026-06-08T17:29:21+02:00
translated_at: "2026-06-12T21:12:32Z"
translator: claude
stale: false
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->

{{< engineering/design-document-header >}}

## 概要

本ドキュメントでは、GitLab のワークアイテム向けに[設定可能なワークアイテムタイプ](https://gitlab.com/groups/gitlab-org/-/epics/9365)を実装するアプローチの概要を説明します。

この機能により、Premium および Ultimate のお客様は、システム定義のワークアイテムタイプをカスタマイズしたり、自社の計画ワークフローに合わせて新しいワークアイテムタイプを作成したりできるようになります。

トップダウンの統制と各チームの自律性という双方のニーズを両立するため、ワークアイテムタイプおよびその階層制限のカスタマイズは最上位レベルでのみ行えるようにします。そのうえで Organization 側が許可している場合に限り、配下のネームスペースやプロジェクト側で使わないタイプを無効化することで利用対象をさらに絞り込めます。

タイプごとのウィジェットのカスタマイズは後続のイテレーションで予定しています。初回リリースでは、カスタムタイプはシステム定義の `issue` タイプと同じウィジェットセットを使用します。

## 用語集

本ドキュメント全体で使用する用語のリファレンスです。各セクションでの初出時にここへのリンクを張っているため、最初に通読する際は[ワークアイテムタイプのカスタマイズ](#customizing-work-item-types)まで読み飛ばして構いません。

### システム定義タイプ（System-defined type） {#system-defined-type}

GitLab に標準搭載されている組み込みのワークアイテムタイプ（`issue`、`incident`、`task`、`epic`、`ticket` など）です。1 〜 9 の ID を持つ [`ActiveRecord::FixedItemsModel`](https://docs.gitlab.com/development/fixed_items_model/) オブジェクトとしてインメモリに保持され、すべてのネームスペースで共有されます。システム定義タイプは削除できませんが、カスタマイズすることは可能です（「変換済みタイプ」を参照）。

### カスタムタイプ（Custom type） {#custom-type}

`work_item_custom_types` テーブルに保存される、ユーザーが作成したワークアイテムタイプです。完全に新規のタイプ（「Bug Report」や「Feature Request」など）として作成する場合と、システム定義タイプをカスタマイズして作成する場合があります。システム定義の ID と重複しないよう、カスタムタイプの ID は 1001 から始まります。

### 変換済みタイプ（Converted type） {#converted-type}

システム定義タイプをカスタマイズすることで作成されたカスタムタイプです。たとえば、「Issue」の名前を「Feature」に変更すると変換済みタイプが作成されます。`converted_from_system_defined_type_identifier` カラムに元のシステム定義タイプの識別子が記録されます。変換済みタイプは、元のタイプに紐づく特殊機能のマッピング（Service Desk やインシデント管理）を引き継ぎ、Global ID の形式も元のタイプのものを維持します。カスタマイズ性と下位互換性を橋渡しするアーキテクチャ上の要となる概念です。

### 委譲ソース（Delegation source） {#delegation-source}

カスタムタイプが挙動（ウィジェット、階層制限、ベースタイプ判定メソッド、設定フラグ）を引き継ぐ元となるシステム定義タイプです。変換済みタイプの場合は `converted_from_system_defined_type_identifier` で示されるシステム定義タイプとなり、新規カスタムタイプの場合はデフォルトで `issue` になります。カスタムタイプ単位でのウィジェットや階層のカスタマイズは後続イテレーションで実装予定であり、それまではこの委譲によってデフォルトの挙動を提供します。

### Provider

`WorkItems::TypesFramework::Provider` クラスです。特定のネームスペースにおいてどのタイプが存在し利用可能かを判定する唯一の信頼できる判定元（オーソリティ）となります。ワークアイテムタイプを解決するコードはすべて Provider を経由し、Provider はシステム定義タイプとカスタムタイプをリクエスト単位のインデックス付きキャッシュにマージして返します。

### NamespacedType

Provider のキャッシュ内でタイプをラップし、ネームスペースの文脈を扱えるようにする軽量な `SimpleDelegator` サブクラスです。共有の `FixedItemsModel` シングルトンを変更（ミューテート）することなく、ネームスペース単位の状態（`enabled`、`is_a_group`、`tasks_on_boards`）を保持します。クラス識別用のメソッドも透過的に委譲されるため、等価性チェックに影響を与えません。

### SIWAR

Sparse Inheritance with Ancestor Resolution（祖先解決を伴う疎な継承）の略称です。ネームスペース階層に沿って「最も近い祖先の設定を優先する」ルールでネームスペース単位の設定（特に可視性）を解決するパターンを指します。継承されるデフォルト値から変更があるネームスペースにのみレコードを持てばよいため、「疎（sparse）」なデータ構造になります。

## ワークアイテムタイプのカスタマイズ {#customizing-work-item-types}

ワークアイテムタイプの設定は最上位レベルでのみ行えるようにします。これにより、お客様は自身が所有するすべてのグループおよびプロジェクトにわたってタイプを一元的に設定できます。
具体的には、SaaS インスタンスではルートネームスペースレベル、Self-Managed インスタンスでは [Organization レベル](https://docs.gitlab.com/user/organization/)となります。

[システム定義タイプ](#system-defined-type)は `ActiveRecord::FixedItemsModel` オブジェクトとしてインメモリに保持され、すべてのグループとプロジェクトで共有されます。カスタマイズ内容は PostgreSQL データベースに保存され、`organization_id` または `namespace_id` でシャーディングされます。

```mermaid
erDiagram
    namespaces ||--o{ work_item_custom_types : ""
    organizations o|--o{ work_item_custom_types : ""

    work_item_custom_types {
      bigint id
      bigint organization_id
      bigint namespace_id
      text name
      smallint icon_name
      smallint converted_from_system_defined_type_identifier
      boolean archived
    }
```

`work_item_custom_types` テーブルでは、システム定義タイプの ID（1 〜 9）との衝突を避けるため 1001 から始まる ID シーケンスを使用し、チェック制約で `id >= 1001` を強制します。`organization_id` カラムと `namespace_id` カラムは相互排他的であり、必ずどちらか一方のみが非 null となります。カスタムタイプの上限は、親ネームスペースまたは Organization あたり 40 個です。

### MVC1 におけるカスタマイズのスコープ {#scope-of-mvc1-customization}

フレームワーク自体はどの[システム定義タイプ](#system-defined-type)でも名前とアイコンを変更できるよう設計されていますが、MVC1 では UI 上で公開する範囲を意図的に絞っています。

- **Issue** は名前の変更とアイコンの変更が可能。
- **新規の[カスタムタイプ](#custom-type)**を作成可能。これらは常に Issue を[委譲ソース](#delegation-source)とし、そのウィジェットセットと階層制限を引き継ぐ。
- **その他すべてのシステム定義タイプ**（`epic`、`incident`、`task`、`ticket`、`test_case`、`requirement`、`objective`、`key_result`）はロックされており、名前の変更、アーカイブ、その他のカスタマイズは行えない。
- **ウィジェットのカスタマイズ、階層のカスタマイズ、設定フラグの上書き**は MVC1 のスコープ外とし、[後続イテレーションのエピック](https://gitlab.com/groups/gitlab-org/-/epics/9365)で追跡する。

他のシステム定義タイプに制限を設けているのは、フレームワーク上の制約ではなくフロントエンド側の事情によるものです。一覧ビュー、詳細ビュー、作成フローなどの UI 各所に、依然としてシステム定義名を直接参照している箇所が残っているためです。それらの画面が特定のタイプ名に依存しないデータ駆動の実装へ刷新される前に名前を変更できるようにすると、UI 上の表示に不整合が生じてしまいます。各画面の移行が進み次第、カスタマイズ可能な対象タイプを順次広げていく方針です。

### システム定義タイプのカスタマイズ

ユーザーが[システム定義タイプ](#system-defined-type)をカスタマイズすると（現在は Issue の名前またはアイコンの変更のみ — [MVC1 におけるカスタマイズのスコープ](#scope-of-mvc1-customization)を参照）、新しい `work_item_custom_types` レコードが作成され、`converted_from_system_defined_type_identifier` カラムに元のシステム定義 ID が保存されます。既存のワークアイテム自体には一切手を加えず、`work_item_type_id` は引き続きシステム定義 ID を指したままになります。たとえば、既存のすべての Issue は `work_item_type_id = 1` のままであり、新たに作成される Issue も `work_item_type_id = 1` として書き込まれます。カスタマイズはデータ移行ではなく参照時のルックアップによって反映され、[Provider](#provider) がシステム定義 ID を[変換済みタイプ](#converted-type)へと解決します。[カスタムステータスと同様](../work_items_custom_status/#converting-system-defined-lifecycles-and-statuses-to-custom-ones)、変更を即座かつ低コストに反映できる仕組みです。

カスタムレコードの主キー（PK）ではなくシステム定義 ID を保存し続ける点が、本アーキテクチャの要です。カスタマイズのたびに全既存ワークアイテムの `work_item_type_id` を書き換えることは、`issues` テーブルの規模を考えると現実的ではなく、高速なクエリを支えている単一カラムのストレージモデルも損なわれてしまいます。詳細な根拠については[ワークアイテムのタイプの保存](#storing-a-work-items-type)を参照してください。

この変換は API の呼び出し元からは意識する必要がありません（透過的です）。Global ID は引き続き `gid://gitlab/WorkItems::Type/<system-defined identifier>` の形式を使用し、GraphQL の型も変わらず、カスタマイズされたシステム定義タイプを指定する際も従来の Global ID 形式をそのまま受け付けます。外部から見える変化はタイプの名前とアイコンだけです。なお、一度カスタマイズされたシステム定義タイプは、後から元の名前に戻した場合でも[変換済みタイプ](#converted-type)のまま維持され、「未変換の状態へ戻す」操作は存在しません。

変換済みタイプは、元のシステム定義タイプに対するデコレーターとして機能し、[委譲ソース](#delegation-source)パターンを通じてウィジェット、階層制限、設定フラグ、ベースタイプ判定メソッドを元のタイプへ委譲します。特殊機能の挙動（`ticket` における Service Desk、`incident` におけるインシデント管理）もこの委譲チェーンによって維持されます。たとえばアプリケーションが「このタイプは Service Desk を担うタイプか？」を判定する際は、タイプの `base_type` を参照し、委譲ソース経由でシステム定義タイプから `:ticket` が返されます。さらにシステム定義タイプ上の設定フラグ（`service_desk: true`、`incident_management: true`）によって、その機能に対応する指定タイプであることが識別されます。`converted_from_system_defined_type_identifier` カラムはこの委譲チェーンを正しく解決するための紐付け情報であり、機能側のコードが直接参照するものではありません。

ワークアイテムのタイプを取得する際、[Provider](#provider) がこの変換を適用します。また、ネームスペースやプロジェクトで利用可能なタイプ一覧を取得する際は、すべてのシステム定義タイプと[カスタムタイプ](#custom-type)を取得したうえで、対応するカスタムタイプレコードが存在するシステム定義タイプを除外して返します。

### 新しいワークアイテムタイプの作成

新規の[カスタムタイプ](#custom-type)は、`converted_from_system_defined_type_identifier` が `null` の `work_item_custom_types` レコードとして表現されます。

[システム定義](#system-defined-type)、[変換済み](#converted-type)、新規カスタムのすべてのタイプで、共通の Global ID 形式 `gid://gitlab/WorkItems::Type/<id>` を使用します。`SystemDefined::Type#to_global_id` と `Custom::Type#to_global_id` はどちらも `model_name: 'WorkItems::Type'` を指定して明示的に GID を生成します。ID 空間が重ならないように分離されているため（システム定義は 1 〜 9、カスタムは 1001 以上）、ID が衝突することはありません。

初期イテレーションでは、新規カスタムタイプはシステム定義の `issue` タイプと同様に振る舞います。プロジェクトレベルでのみ利用でき、ウィジェットと階層制限も `issue` と同じになります。グループレベルでの新規カスタムタイプの利用や、タイプごとのウィジェットカスタマイズは、後続のイテレーションで対応予定です。

### ワークアイテムタイプのアーカイブ {#archiving-a-work-item-type}

過去のデータを保護するため、[カスタムタイプ](#custom-type)は削除ではなくアーカイブする運用をとります。タイプをアーカイブすると以下の状態になります。

- `work_item_custom_types` の `archived` 真偽値カラムが `true` に設定される
- ワークアイテム作成フローのタイプ選択肢に表示されなくなる
- そのタイプを持つ既存のワークアイテムはそのまま保持され、引き続きアクセスできる
- アーカイブを解除すれば、再び利用可能な状態に戻せる

これは[カスタムフィールドのアーカイブ](../work_items_custom_fields/#archiving-custom-fields)と同じ設計パターンを踏襲しています。

#### タイプ名の一意性

ユーザーの混乱を防ぎわかりやすい体験を保つため、同一のネームスペースまたは Organization 内において、[カスタムタイプ](#custom-type)と未変換の[システム定義タイプ](#system-defined-type)全体でタイプ名は一意でなければなりません。具体的には以下のルールとなります。

- カスタマイズされていないシステム定義タイプと同じ名前をカスタムタイプに付けることはできない
- 既存の別のカスタムタイプと同じ名前を付けることはできない
- システム定義タイプの名前を変更した場合（例: 「Task」を「Pizza」に変更）、元のシステム定義タイプはその名前を使わなくなるため、新たに「Task」という名前のカスタムタイプを作成できるようになる
- [変換済みタイプ](#converted-type)を元の名前に戻した場合（その間に別のタイプで元の名前が使われていない限り）、それまで使っていたカスタム名は解放されて別のタイプで利用できるようになる（例: 「Pizza」を「Task」に戻すと、「Pizza」という名前を別のタイプに使えるようになる）

### ワークアイテムのタイプの保存 {#storing-a-work-items-type}

ワークアイテムのタイプ保存には[単一カラム方式](https://gitlab.com/gitlab-org/gitlab/-/issues/580065)を採用し、既存の `issues.work_item_type_id` カラムに全タイプの ID を格納します。

- **[システム定義タイプ](#system-defined-type):** システム定義 ID（1 〜 9）をそのまま保存します。
- **[変換済みタイプ](#converted-type):** `converted_from_system_defined_type_identifier` の値（元のシステム定義 ID）を保存します。これにより、データ移行を一切行わずに既存のワークアイテムへ自動的にカスタマイズを反映できます。
- **新規[カスタムタイプ](#custom-type):** カスタムタイプ自身の ID（1001 以上）を保存します。

書き込むべき ID の判定は `HasType#persistable_type_id` メソッドがタイプの種別に応じて行います。

この単一カラムは 2 つの意味を同時に担います。1 〜 9 の値はシステム定義タイプまたは変換済みタイプを示し、1001 以上の値は新規カスタムタイプを示します。ID 範囲が完全に分離されているため、種別判定用の別カラムを持たなくても曖昧さは生じません。保存された ID をそのネームスペースに応じた適切なタイプオブジェクトへ変換する役割は [Provider](#provider) が担います。

[トレードオフの比較調査](https://gitlab.com/gitlab-org/gitlab/-/issues/580065)を経て、他の代替案（排他制約付きの 2 カラム方式、カスタムタイプに負の ID を使う方式、3 カラム方式）ではなくこの単一カラム方式を選択しました。決め手は以下の点です。

- **カスタマイズ時に `issues` テーブルの書き換えが不要。** 変換済みタイプでも保存される ID はシステム定義 ID のままであるため、タイプをカスタマイズしてもワークアイテムの行を一切更新せずに済みます。`issues` テーブルの規模では、これが「瞬時に完了する操作」になるか「事実上不可能な操作」になるかの決定的な差になります。
- **インデックス効率とクエリ速度。** 単一の整数カラムであるため、`work_item_type_id` の既存インデックスをそのままフル活用できます。「このプロジェクト内のすべてのチケット」といったクエリも、ネームスペース別のカスタムレコードへ展開することなく単一の整数一致検索で処理できます。
- **高トラフィックな `issues` テーブルのスキーマ変更が不要。** パフォーマンスと運用上の理由から `issues` へのカラム追加は強く避けられており、2 カラム方式にすればバックフィル処理と新規インデックス追加も必要になります。単一カラム方式ならその両方を回避できます。
- **Cells との互換性。** システム定義タイプは裏付けとなるテーブルを持たないインメモリの `FixedItemsModel` オブジェクトです。参照先の行が存在しない以上、システム定義 ID に対して `issues.work_item_type_id` からタイプテーブルへの外部キーを張ることはそもそも不可能です。単一カラム方式はこの前提を無理なく受け入れる設計となっています。

単一カラム方式の唯一の弱点は `work_item_type_id` に標準の外部キー制約を設定できないことですが、以下の 2 つの理由から許容できます。

- **システム定義 ID には参照先テーブルが存在しない。** どのような設計をとっても、1 〜 9 の範囲に標準の外部キーを設定することは不可能です。
- **カスタム ID は `work_item_custom_types` に存在する。** 1001 以上の範囲だけを対象とする部分的な外部キーにすることも技術的には可能ですが、値空間の半分しかカバーできない割に設計の非対称性が増すため、得られるメリットがほとんどありません。

その代わり、カスタムタイプ ID の参照整合性はデータベーストリガー（[!223997](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/223997)）によって担保し、高トラフィックな `issues` テーブルに外部キー制約のオーバーヘッドを持ち込むことなく同等の保護を実現しています。

- `work_item_custom_types` 上のトリガーが、`issues` の行から参照されているレコードの削除をブロックします。カスケード削除は行わず、削除自体をエラーにします。実運用では正規のライフサイクル操作である[アーカイブ](#archiving-a-work-item-type)と組み合わせて使うため、物理削除は一度も使われていないタイプの削除にのみ用いられます。
- `issues`（および `work_item_type_id` を保持する他のテーブル）上のトリガーが、INSERT および UPDATE 時に値を検証し、存在しないカスタムタイプ ID を持つ行の書き込みを拒否します。

この移行に伴い、従来の外部キー制約は[削除されました](https://gitlab.com/gitlab-org/gitlab/-/issues/588587)。アプリケーション層での名前解決は引き続きすべて [Provider](#provider) を経由します。現在のネームスペースに存在しないタイプ ID が指定された場合、Provider は `nil` を返します。これは参照先が失われた不正な参照（ダングリング参照）ではなく、「そのカスタムタイプは別のネームスペースに属している」ことを示す通常の動作パスです。

## Provider パターン

[Provider](#provider) は、対象のネームスペースにおけるタイプの存在と利用可否を判定する唯一の信頼できる判定元です。ワークアイテムタイプを解決するコードはすべて、タイプモデルを直接クエリするのではなく Provider を経由します。

### 仕組み

CE 版の Provider は、すべてのパブリックメソッドを 2 つのプライベートメソッド（`resolve_by_id` と `resolve_all`）に委譲しています。これにより、EE 層でオーバーライドすべき箇所がこの 2 メソッドだけに集約されます。

EE 版の Provider はこの 2 メソッドをオーバーライドし、[システム定義タイプ](#system-defined-type)と[カスタムタイプ](#custom-type)の両方から構築したリクエスト単位のインデックス付きキャッシュを経由させます。キャッシュ内の各タイプは [`NamespacedType`](#namespacedtype) デリゲーターでラップされ、リクエスト間で共有される Ruby オブジェクトである `FixedItemsModel` シングルトンを変更することなく `enabled` 属性などを保持します。

```ruby
provider = WorkItems::TypesFramework::Provider.new(namespace)
provider.find_by_id(1)         # Returns Issue (or its converted custom type)
provider.find_by_id(1001)      # Returns custom type with ID 1001
provider.all_ordered_by_name   # All available types for the namespace
provider.find_by_base_type(:incident)  # Returns the type designated for incidents
```

### キャッシュの構造

インデックス付きキャッシュは、タイプ ID をキーとするハッシュとして `SafeRequestStore`（リクエスト単位・スレッド単位）に格納されます。システム定義タイプがカスタムタイプへ変換されている場合、キャッシュ内のシステム定義タイプは変換済みタイプに置き換えられ、システム定義 ID と ActiveRecord 主キーの両方でインデックス登録されます。この二重インデックスにより、タイプを解決して `.id` を読み取り、その値を再び `find_by_id` に渡した場合でも確実に同じオブジェクトが返るラウンドトリップ安全性が保証されます。

### NamespacedType デリゲーター

[`NamespacedType`](#namespacedtype) はタイプをラップしてネームスペースの文脈を扱えるようにします。独自の振る舞いを追加するのではなく、特定のネームスペースの文脈でのみ定まる状態をラップ対象のタイプに付加します。クラス識別メソッド（`class`、`is_a?`、`instance_of?`、`kind_of?`）はラップ対象のクラスを返すようオーバーライドされているため、`FixedItemsModel` の等価性チェックに対しても透過的に振る舞います。

ラッパーが保持するネームスペース固有の状態により、「このネームスペースにおいてこのタイプはどう振る舞うか？」を判定するのに必要な情報がすべて揃います。

- `enabled` — この特定のネームスペースでこのタイプが有効になっているか
- `is_a_group` — 現在のネームスペースがグループかどうか（グループ専用タイプなどタイプ単位の挙動に影響）
- `tasks_on_boards` — そのネームスペースで tasks-on-boards 機能が有効かどうか
- `enabled_by_default_for_new_namespaces?` — `SafeRequestStore` を用いた遅延評価メソッド。タイプ管理 UI でのみ使用されるため、Provider のホットパスを軽量に保つべくキャッシュ構築時ではなくオンデマンドで解決される

ここで重要なメンタルモデルは、「利用可能（available）」と「有効（enabled）」の区別です。

- `available` = そのタイプがネームスペース階層内に存在する（キャッシュに含まれている）
- `enabled` = そのタイプがこの特定のネームスペースで有効化されている

つまり「利用可能だが無効化されている」状態が存在します。たとえば階層内に `Task` が存在するものの、特定のプロジェクトでは無効化されているケースです。無効化されたタイプも `find_by_id` では返されるため既存のワークアイテムは正常に表示されますが、新規作成フローでは拒否されます。

初回リリース時点では全タイプで `enabled` のデフォルト値は `true` となり、[可視性コントロール](#visibility-controls)の導入後は永続化された設定値に基づいて設定されます。

### nil ネームスペースの扱い

インポート処理、メトリクス集計、Issue のスコープなどでは、ネームスペースが `nil` の状態で Provider が初期化されることがよくあります。ネームスペースが `nil` の場合、EE の `feature_available?` メソッドが `false` を返すため、Provider は自動的にシステム定義タイプのみを返す CE 実装へとフォールバックします。また Organization ネームスペースについても同様に可視性解決がショートサーキットされ、可視性マップが空ハッシュ `{}` を返すことで全タイプがデフォルトの `enabled: true` となります。

## 委譲ソース

[カスタムタイプ](#custom-type)は、ウィジェット、階層制限、設定フラグ、ベースタイプ判定メソッドを定める[システム定義タイプ](#system-defined-type)である[委譲ソース](#delegation-source)へ挙動を委譲します。

- **[変換済みタイプ](#converted-type):** `converted_from_system_defined_type_identifier` で識別される元のシステム定義タイプが委譲ソースになります。
- **新規カスタムタイプ:** デフォルトでシステム定義の `issue` タイプが委譲ソースになります。

具体的には以下のように動作します。

- `custom_type.widgets` は委譲ソースのウィジェット一覧を返す
- `custom_type.issue?` は新規カスタムタイプに対して `true` を返す（Issue へ委譲されるため）
- `custom_type.incident?` は Incident から変換されたタイプに対して `true` を返す
- 階層制限は委譲ソースの階層制限と一致する

カスタムタイプ単位でのウィジェットや階層のカスタマイズは後続のイテレーションで実装予定です。委譲ソースパターンはその土台となっており、カスタマイズ機能の実装時には委譲されたデフォルト値の上にオーバーライド設定を重ねる形になります。

## 可視性コントロール {#visibility-controls}

タイプの可視性は、[SIWAR](#siwar) パターンを用いてネームスペース単位で制御します。これを支えるのが以下の 3 テーブルです。

- `work_item_type_visibilities` — ネームスペース × タイプごとの明示的な可視性オーバーライド。デフォルトから外れるネームスペースのみレコードを持つ疎（sparse）なテーブルです。
- `work_item_type_visibility_defaults` — 新しい子ネームスペースが作成された際に適用されるデフォルト設定。
- `work_item_settings` — Organization またはルートネームスペース単位の機能設定。可視性管理を有効化するユーザー操作トグルである `customizable_type_visibility` 真偽値カラムを持ちます。

### 可視性管理の有効化

可視性管理はオプトイン方式です。デフォルトでは `customizable_type_visibility` が `false` になっており、すべてのタイプがあらゆる場所で有効になります。この状態では [Provider](#provider) は可視性解決を完全にスキップし、可視性テーブルに行が存在するかどうかにかかわらず全タイプに `enabled: true` を返します。可視性コントロールを利用するには、管理者がまず `workItemSettingsUpdate` ミューテーションを使って Organization またはルートネームスペースの `customizable_type_visibility` 設定を有効にする必要があり、有効化して初めて可視性テーブルの設定が適用されます。

この 2 段階モデルにより、既存のネームスペースへ意図せぬ影響を及ぼすことなく、お客様自身の判断で計画的に可視性コントロールを導入できます。

### 解決ルール

可視性の解決クエリでは PostgreSQL の `traversal_ids` を用い、「最も近い祖先の設定を優先する」ルールで判定します。ネームスペース階層内で最も近い位置にある具体的なオーバーライドが優先され、`propagate: true` が設定された行は、より近い祖先で上書きされない限りすべての子孫に適用されます。Provider はキャッシュ構築時にこのクエリを実行し、その結果をもとに [`NamespacedType.enabled`](#namespacedtype) を設定します。

### 可視性アクション

互いに独立した 3 種類の可視性操作が用意されています。

| アクション | 効果 | 保存内容 |
|---|---|---|
| このネームスペースのみを制御 | 対象ネームスペースにおけるタイプの可視性を切り替える | `work_item_type_visibilities` の単一行 |
| 既存のすべての子へ伝播 | すべての子孫ネームスペースへオーバーライドを適用する（競合する子孫の行はクリア） | `propagate: true` 付きの単一行 |
| 新規作成される子のデフォルトを設定 | 今後作成される子ネームスペース向けのデフォルト値を設定する | `work_item_type_visibility_defaults` の単一行 |

`workItemAvailabilityToggle` ミューテーションが対象ネームスペースにおける特定タイプの有効／無効を切り替え、`scope` 引数を通じてこれら 3 つのアクションを公開します。

### 新しいネームスペースのデフォルト可視性

各タイプには、新しい子ネームスペースの作成時に適用されるデフォルトの可視性があります。このデフォルト値は、タイプの作成・更新時に `workItemTypeCreate` および `workItemTypeUpdate` ミューテーションの `enabledByDefaultForNewNamespaces` 入力で設定され、Organization またはルートネームスペース単位で `work_item_type_visibility_defaults` に保存されます。

新しいグループまたはプロジェクトが作成されると、シーディングサービスが Organization／ルートのデフォルト値を読み取り、新しいネームスペースに対して現在 [SIWAR](#siwar) が解決する結果と比較します。可視性レコードが書き込まれるのは両者が一致しない場合のみであり、親からの伝播設定によってすでに望ましい状態になっている場合は行を追加しません。これにより可視性テーブルを疎な状態に保ち、冗長な書き込みを防ぎます。

初回リリースではデフォルト設定のスコープを Organization またはルートネームスペースのみに限定しています。任意のネームスペース階層（サブグループが配下に今後作られる子向けのデフォルトを定義するなど）でのデフォルト設定は、後続イテレーションにて `workItemAvailabilityToggle` の `NEW_CHILDREN` スコープとして対応予定です。

### インポートおよびエクスポートとの連携

インポート処理（CSV、Direct Transfer、ファイルベース）では、`validate_work_item_type_id` の `importing?` 例外条件を通じてモデルレベルのタイプ検証を意図的にバイパスします。この例外措置がないと、移行先ネームスペースで元のタイプが無効化されているレコード（または同名のタイプが存在するものの無効化されているレコード）が保存に失敗して欠落してしまいます。インポートはベストエフォートでレコードを取り込むべきであり、通知なく破棄してはならないという契約に反するためです。

インポート処理では可視性を考慮したフォールバックチェーン（名前一致 → 移行先で一致かつ有効 → デフォルトの `issue` タイプ）を使用します。UI、GraphQL、REST、Service Desk、クイックアクションといったユーザー起点の同期書き込みでは引き続きモデル検証が厳格に適用され、インポートのみが設計上の明示的な例外となります。

## カスタムタイプのワークアイテムの作成

[システム定義](#system-defined-type)、[変換済み](#converted-type)、新規[カスタム](#custom-type)のいずれのタイプであっても、ワークアイテムの作成はすべて同じ作成パスを通ります。解決の起点となるのは [Provider](#provider) であり、そのネームスペースに対象タイプが存在し利用可能であるかを判定した後は、後続の作成フローすべてが解決後のタイプを区別なく均一に扱います。

概念モデルとしては、以下の 2 つの独立した認可レイヤーに分かれています。

- **タイプの利用可否（Type availability）** — このタイプが存在し、対象ネームスペースで利用可能か？ これは Provider の責務であり、フィーチャーフラグ制御、ライセンス判定、ネームスペースの可視性設定をまとめて検証します。タイプが利用できない場合、作成ロジックに入る前にリクエストが拒否されます。
- **作成権限（Creation permission）** — ユーザーに対象ネームスペースでワークアイテムを作成する権限があるか？ これはタイプに依存しない標準の `:create_work_item` ポリシーチェックです。

従来ベースタイプ判定メソッドに基づいて行われていた権限チェック（「このユーザーにインシデントの作成権限があるか？」など）は、それが意味を持つシステム定義タイプおよび変換済みタイプに対して引き続き適用されます。一方、新規カスタムタイプは固有のベースタイプ権限を持たず Issue に委譲するため、標準の「ワークアイテム作成」権限によって制御されます。

## 権限

| 権限 | スコープ | ロール（SaaS） | ロール（Self-Managed） | 目的 |
|---|---|---|---|---|
| `create_work_item_type` | ルートグループ、Organization | Maintainer 以上 | Admin または Organization の Owner | 新しいカスタムタイプの作成 |
| `update_work_item_type` | ルートグループ、Organization | Maintainer 以上 | Admin または Organization の Owner | タイプの更新または変換 |
| `update_work_item_type_visibility` | ルートグループ、サブグループ、プロジェクト | Maintainer 以上 | Maintainer 以上 | ネームスペースにおけるタイプの可視性の切り替え |
| `configure_work_item_type` | サブグループ、プロジェクト | Maintainer 以上 | Maintainer 以上 | サブグループおよびプロジェクトレベルでのワークアイテムタイプ設定 UI へのアクセス。現在は委譲ソースから継承されているウィジェットや階層のカスタマイズなど、将来導入されるタイプ単位設定の入り口として予約されている。 |

`WorkItems::TypesFramework::Custom::TypePolicy` は認可判定を親ネームスペースまたは Organization へ委譲し、あわせてライセンス機能の利用可否を確認します。

## ライセンスとダウングレード

設定可能なワークアイテムタイプは、Premium および Ultimate のお客様向けの有償ライセンス機能（`configurable_work_item_types`）として提供されます。

ライセンスのダウングレード時には以下の挙動となります。

- すべてのカスタムタイプおよび設定は引き続き読み取り可能な状態で維持される
- 変更操作（タイプの作成、更新、変換）はブロックされる
- データの削除や別タイプへの強制マッピングは行われない
- カスタムタイプを持つ既存のワークアイテムは引き続き正常に機能する
- 再度アップグレードすれば、データ移行なしで全機能がそのまま復旧する

これは[フレームワーク全体のライセンス原則](../work_items_framework_vision/#licensing-and-downgrade-strategy)（ダウングレード時には既存の設定とデータをそのまま維持し、変更操作のみを制限する方針）に沿ったものです。

## フロントエンドアーキテクチャ

フロントエンドの実装は以下の要素で構成されます。

- ワークアイテムタイプを管理するための、ルートグループ・サブグループ・プロジェクト・管理者各レベルの**設定ページ**
- 作成・編集・アーカイブ操作と、上限に対する現在の有効タイプ数を示すカウンターを備えた**タイプ一覧ビュー**
- ネームスペース管理者が利用可能なタイプを切り替えられる、サブグループおよびプロジェクト向けの**有効／無効トグルビュー**
- 新規タイプの定義や既存タイプのカスタマイズを行う**作成／編集フォーム**

フロントエンドではフレームワークビジョンで定められた[設定プロバイダーパターン](../work_items_framework_vision/#1-configuration-over-type-checks)を採用し、ネームスペース単位でタイプ設定を取得して Apollo にキャッシュします。どのタイプが利用可能でどの操作を行えるかはすべて API レスポンスによって決まり、フロントエンド側にタイプ利用可否のハードコードされた前提は持ちません。

## 設定とタイプチェック

タイプの振る舞いを明確に保ちながらアプリケーション内のハードコードされたタイプ判定を削減するため、タイプ設定へアクセスする一元的なインターフェースを備えた設定ベースのアプローチを採用しています。

設定は真偽値フラグ（または将来のイテレーションでは値ベースの属性）として定義され、タイプの挙動や描画方法を制御します。複数のタイプが同じ設定を共有することも可能です。

### 設定インターフェース

**バックエンド:**

```ruby
# Checking configurations
type.configured_for?(:use_legacy_view)  # => true/false
type.configured_for?(:group_level)      # => true/false
type.configured_for?(:available_in_create_flow)  # => true/false

# Future: value-based configurations
type.configuration(:required_widgets)  # => [:title, :description]
```

**フロントエンド:** 設定は GraphQL 経由で公開され、フロントエンドクライアントに渡されます。フロントエンドではタイプ名を直接判定するのではなく、設定フラグを参照して挙動を決定します。

### 特殊なタイプの扱い

Service Desk およびインシデント管理の機能は、特定のワークアイテムタイプ（`ticket` と `incident`）に紐づいています。これらは以下の方法で扱います。

1. 素早く判定するための設定フラグ:

   ```ruby
   type.configured_for?(:service_desk)         # Is this the service desk type?
   type.configured_for?(:incident_management)  # Is this the incident type?
   ```

2. ルックアップ用のタイププロバイダー

   ```ruby
   # Finding the designated type for a feature
   # (concrete class name might be subject to change).
   WorkItems::TypesFramework::Provider.new(namespace).service_desk_type
   WorkItems::TypesFramework::Provider.new(namespace).incident_type
   ```

### 必須ウィジェット

`ticket` や `incident` といったタイプには、対応する機能（Service Desk、インシデント管理）の動作に不可欠な必須ウィジェットがあります。これらの必須ウィジェットはシステム定義タイプの一部として定義され、`converted_from_system_defined_type_identifier` を通じて変換済みカスタムタイプにも引き継がれます。

## 実装の詳細

実装にあたっては、タイプ関連の機能を整理して関心の分離を明確にするため、`WorkItems::TypesFramework` 名前空間を使用します。これはステータス関連の機能をまとめた `WorkItems::Statuses` 名前空間で確立したパターンを踏襲するものです。具体的には以下の構成となります。

1. `FixedItemsModel` を用いるシステム定義クラスは `WorkItems::TypesFramework::SystemDefined` 名前空間に配置する。
1. カスタムタイプ関連のモデルおよびクラスは `WorkItems::TypesFramework::Custom` 名前空間に配置する。

### フロントエンドのメタデータプロバイダーパターン {#frontend-metadata-provider-pattern}

フロントエンドでは、メタデータプロバイダーの Vue コンポーネントにワークアイテムタイプ設定を取得する独立したクエリを追加します。このパターンにより、ユーザーが別ネームスペースのアイテム間を遷移しても、常に最新かつ適切なタイプ設定を参照できるようになります。

#### 仕組み

設定はネームスペースの `fullpath` 単位で 1 回取得され、Apollo にキャッシュされます。具体的な流れは以下のとおりです。

1. SPA の初回マウント時に、現在のネームスペースパス（グループまたはプロジェクト）のタイプ設定を取得する
2. 同一ネームスペース内のアイテムへ遷移する際は、キャッシュ済みの設定を再利用する
3. 別のネームスペースのアイテムへ遷移すると `fullpath` が更新され、そのネームスペースパス用の新しい設定が取得される
4. ネームスペースパスごとに独立したキャッシュエントリが保持されるため、SPA 内で複数ネームスペースの設定を同時に保持できる
5. コンポーネントが設定を参照する際は、現在のワークアイテムタイプをユーティリティメソッドに渡すことで、該当ネームスペースに対応した正しいタイプ設定を受け取れる

#### ユースケース

このパターンにより、以下のナビゲーションシナリオに対応できます。

- **同一ネームスペース内の遷移**: 同じプロジェクト／グループ内のアイテムをクリックした際は、キャッシュ済みの設定を再利用する
- **プロジェクト間の遷移**: 別のプロジェクトのアイテムへ移動した際は、そのプロジェクトパス用の設定を新たに取得する
- **グループ間の遷移**: 別のグループやルートネームスペースのアイテムへ移動した際は、該当する設定を取得してキャッシュする
- **コンテキストをまたぐビュー切り替え**: エピック（グループコンテキスト）を表示している状態から Issue（プロジェクトコンテキスト）を選択した際も、新しいコンテキストに合わせて設定が切り替わる

## ワークアイテム設定セクションの構成管理

これは GitLab 自身のフロントエンド実装および UI レイアウト判断に密接に依存するフロントエンド固有の設定であるため、API 経由で公開するのではなくフロントエンド側で管理します。

### 1. 設定構成ファクトリ

`ee/app/assets/javascripts/work_items/constants.js` にある `getSettingsConfig(context)` ファクトリ関数が、呼び出し元のコンテキストに応じた設定オブジェクトを生成します。引数には `'root'`、`'subgroup'`、`'project'`、`'admin'` の 4 つのコンテキスト文字列のいずれかを受け取ります（デフォルトは `'root'`）。

この関数は 2 層構造で設定を組み立てます。

1. **基本デフォルト値** — 関数内の `DEFAULT_SETTINGS_CONFIG` オブジェクトで、表示制御用の真偽値フラグ、権限、レイアウト一式を定義します。

   | プロパティ | 型 | 目的 |
   |---|---|---|
   | `showWorkItemTypesSettings` | `boolean` | 設定可能なタイプ（Configurable Types）セクションを表示する。 |
   | `showEnabledWorkItemTypesSettings` | `boolean` | 有効なタイプ（Enabled Types）セクションを表示する。 |
   | `showCustomFieldsSettings` | `boolean` | カスタムフィールドセクションを表示する。 |
   | `showCustomStatusSettings` | `boolean` | カスタムステータスセクションを表示する。 |
   | `workItemTypeSettingsPermissions` | `string[]` | 設定可能なタイプに適用される操作権限（例: `['edit', 'create', 'archive']`）。 |

2. **コンテキスト別の説明文** — 2 つのルックアップマップ（`configurableTypesSubtexts` と `enabledTypesSubtexts`）がコンテキストごとの説明文を保持しており、ファクトリが該当コンテキストの文字列を `configurableTypesSubtext` および `enabledTypesSubtext` として返却オブジェクトにマージします。

呼び出し側はファクトリを呼び出したうえで、変更したいフラグだけを上書きします。

```js
// Admin — disable sections not yet supported
const config = {
  ...getSettingsConfig('admin'),
  showEnabledWorkItemTypesSettings: false,
  showCustomFieldsSettings: false,
  showCustomStatusSettings: false,
};

// Subgroup — only the enabled types section
const config = {
  ...getSettingsConfig('subgroup'),
  showWorkItemTypesSettings: false,
  showEnabledWorkItemTypesSettings: true,
  showCustomFieldsSettings: false,
  showCustomStatusSettings: false,
};
```

#### 新しい設定オプションを追加する際の拡張パターン

新しい設定セクションや設定プロパティを追加する手順は以下のとおりです。

1. `getSettingsConfig` 内の `DEFAULT_SETTINGS_CONFIG` に新しい真偽値フラグ（例: `showMyNewSettings`）を追加する。
2. 新セクションでコンテキスト別の説明文が必要な場合は、コンテキスト文字列をキーとするルックアップマップ（例: `myNewSettingsSubtexts`）を追加し、返却オブジェクトにマージする。
3. すでに `getSettingsConfig(context)` をスプレッド展開している各呼び出し元には新しいデフォルト値が自動的に引き継がれるため、デフォルトと異なる値が必要なコンテキストでのみフラグを上書きすればよい。
4. `WorkItemSettingsHome` に新しいフラグを用いた `v-if` ガードを追加し、対象コンポーネントを条件付きで描画する。

この構成により、デフォルト値の信頼できる唯一の情報源（SSoT）をファクトリに集約しつつ、各エントリーポイントでセクションごとの表示／非表示を柔軟に切り替えられます。新しいコンテキスト（`'organization'` など）を追加する際も、各ルックアップマップにエントリを 1 つ追加するだけで済みます。

### 2. 有効なワークアイテムタイプセクション

`EnabledConfigurableTypesSettings` コンポーネント（`ee/groups/settings/work_items/configurable_types/enabled_configurable_types_settings.vue`）は `SettingsBlock` 内に描画され、対象ネームスペースで現在有効になっているワークアイテムタイプを表示します。

- 表示・非表示は設定オブジェクトの `showEnabledWorkItemTypesSettings` で制御されます。
- 説明文には `config.enabledTypesSubtext` が使われるため、現在のコンテキストに応じた文言が自動的に表示されます。
- 実際の描画は、独自の Apollo クエリを持つ `WorkItemTypesListEnabledDisabledView` に委譲されます。

---

## コンテキスト別の表示マトリクス

| コンテキスト | 設定可能なタイプセクション | 有効なタイプセクション | カスタムフィールド | カスタムステータス |
|---|---|---|---|---|
| **Admin** | 表示 | 非表示 | 非表示 | 非表示 |
| **ルートグループ** | 表示 | 表示 | 表示 | 表示 |
| **サブグループ** | 非表示 | 表示 | 非表示 | 非表示 |
| **プロジェクト** | 非表示 | 表示 | 非表示 | 非表示 |

---

## コンポーネント階層

```text
WorkItemSettingsHome
├── ConfigurableTypesSettings          (if showWorkItemTypesSettings)
│   └── WorkItemTypesList              (always renders list/crud view)
├── EnabledConfigurableTypesSettings   (if showEnabledWorkItemTypesSettings)
│   └── WorkItemTypesListEnabledDisabledView  (self-fetching)
├── CustomStatusSettings               (if showCustomStatusSettings)
└── CustomFieldsList                   (if showCustomFieldsSettings)
```

## イテレーション

MVC1 は GitLab 19.0 でリリースされました。リリース済みの機能と今後のイテレーションで予定している項目の全体像については、[トップレベルエピック](https://gitlab.com/groups/gitlab-org/-/epics/9365)および以下のサブエピックを参照してください。

1. [ワークアイテムタイプにおけるウィジェットのカスタマイズ](https://gitlab.com/groups/gitlab-org/-/epics/20075)
2. [グループ内でのカスタマイズ可能なタイプと設定可能な階層](https://gitlab.com/groups/gitlab-org/-/epics/20076)
3. [タイプ向け設定オプションの拡充（ポリシー）](https://gitlab.com/groups/gitlab-org/-/epics/20077)

## ライセンスとティアに関する考慮事項

カスタムワークアイテムタイプは Premium 以上のティアで利用できる機能であり、ライセンス機能名は `configurable_work_item_types` です。
お客様がカスタムタイプ非対応のティアへダウングレードした場合は、次の方針を適用します。

### ダウングレード時の挙動

ダウングレード時には既存の設定とデータをすべてそのまま保持し、変更操作のみを制限します。

- 既存のカスタムタイプとその設定は引き続き読み取り専用で参照できる
- 新しいカスタムタイプの作成はブロックされる
- 既存のカスタムタイプの編集はブロックされる
- 関連付けや階層構造はそのまま維持されるが、現在のライセンス範囲を超える変更は行えない
- 名前を変更したシステム定義タイプは変更後のカスタム名を維持し、それ以上の変更は行えない

このアプローチにより、破壊的な処理やデータ損失を避けつつダウングレード後の機能制限を明確に伝えることができ、カスタムステータス機能やカスタムフィールド機能のダウングレード挙動とも一貫性を保てます。

### カスタムタイプの上限数

Premium ティアでは、トップレベルネームスペースまたは Organization あたり、カスタムタイプとシステム定義タイプを合わせてアクティブなワークアイテムタイプは最大 `40` 個に制限されます。

### 将来のティア間機能差

将来のイテレーションでは、階層の深さ制限など Premium と Ultimate の間で追加の機能差を設ける可能性があります。その場合も同じ方針に従い、既存の設定や関連付けは維持したうえで、現在のライセンス範囲を超える新規利用や変更のみを制限します。

## ワークアイテムタイプの状態と設定 UI

### ワークアイテムタイプの状態

1. 有効（Enabled） - すべてのワークアイテムタイプのデフォルト状態
1. ロック済み（Locked） - 名前の変更、無効化、削除が行えないシステム定義タイプ。
1. アーカイブ済み（Archived） - 削除の代替手段。理想的なワークフローはタイプを削除して別タイプへ移行することですが、技術的に困難であったため、この「アーカイブ」状態を導入しました
   1. フィルターの選択肢に表示しない（ルートレベルでのみ行われるため、下位へのカスケード設定には依存しない）
   1. 名前の変更およびアイコン編集は不可
1. 無効（Disabled）
   1. 無効化されているプロジェクト／グループのフィルター選択肢に表示しない（親から継承している場合は同じ権限設定を引き継ぐ）
   1. 新規作成を許可しない
   1. 名前の変更およびアイコン編集は可能

### ワークアイテムタイプの設定セクション

ワークアイテム設定ページには、役割の異なる 2 つのセクションを設けています。

1. 「Work item types」 - タイプをグローバルに定義・作成・管理するセクションです。
2. 「Enabled work item types」 - その階層ローカルの設定であり、利用可否（有効／無効）を切り替えるセクションです。

コンテキストや要件に応じ、各ワークアイテム設定ページではこれら 2 つのセクションを組み合わせて表示します。

## 決定事項レジストリ

1. [SaaS インスタンスではルートネームスペースレベル、Self-Managed インスタンスでは Organization レベルでタイプを設定する](https://gitlab.com/groups/gitlab-org/-/epics/7897#note_2795232631)。

   GitLab.com 上のすべてのお客様を個別の Organization へ移行する準備がまだ整っていないため、当面 SaaS ではルートネームスペース単位でタイプを設定する必要があります。一方、Self-Managed インスタンスは常に単一の Organization を持つため、Organization レベルで設定できます。

   Self-Managed のお客様は 1 つのインスタンス内で複数のルートネームスペースを横断して業務を行うケースが一般的であるため、より上位の階層で設定できるようにし、タイプとワークフローを全社で標準化できるようにします。

1. クラスター横断テーブルを回避し Cells およびシャーディング対応のブロッカーを解消するため、システム定義タイプは [`ActiveRecord::FixedItemsModel` オブジェクトとしてインメモリに保持する](https://gitlab.com/gitlab-org/gitlab/-/issues/519894)。
1. Service Desk やインシデント管理などの特殊機能は、[システム定義タイプと 1 対 1 でマッピングする](https://gitlab.com/groups/gitlab-org/-/epics/7897#note_2857326975)。
1. 破壊的変更を避けるため、[システム定義タイプには既存の Global ID 形式を引き続き使用する](https://gitlab.com/gitlab-org/gitlab/-/issues/579238)。システム定義タイプがカスタマイズされた場合も同じ形式を維持する。
1. [独立した「capability」概念を新設するのではなく、タイプの挙動は設定（configuration）ベースのアプローチで制御する](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17119#ai-summary-of-the-discussion-in-slack-for-the-record)。

   排他的なタイプ識別を表す「capabilities」と挙動フラグを表す「configurations」の両方を導入する案も検討しましたが、統一された設定アプローチを選択しました。排他的な扱いを要する特殊タイプは 2 種類しかないため、現時点では単一の概念にまとめた方が理解しやすく保守もシンプルになるためです。

1. [`WorkItems::TypesFramework` 名前空間を使用する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/212636#note_2948286714)。
1. [ライセンスのダウングレード時には、既存の設定とデータを保持したまま変更操作のみを制限する](https://gitlab.com/gitlab-org/gitlab/-/issues/579231)。
1. ワークアイテムタイプ名の複数形化に伴う複雑さを避けるため、タイプ名の複数形は保存・管理しない。「Issues」「Epics」「Stories」のように複数形にするのではなくタイプ名は常に単数形とし、複数件を指す場合は「work items of type: [Name]」や「items」のように外側の表現で複数形を表す。
1. Ticket はメール経由、または `/convert_to_ticket user@example.com` クイックアクションでのみ作成できる。
   1. 新規作成時の選択可能なタイプ一覧から「Ticket」を除外する。
   1. 子アイテムセクションから「Create new ticket」を除外する。
1. ヘッダーのアクションメニューでは、「New related TYPE_NAME」ではなく「New related item」という表記を使用する。
1. ユーザーはチケットを他の任意のアイテムタイプと関連付けられる。
1. [ネームスペースパス単位でワークアイテムタイプ設定を取得し、Apollo にキャッシュする](https://gitlab.com/groups/gitlab-org/-/epics/20061#note_3020401416)。

   このパターンの仕組みと利点の詳細は、[フロントエンドのメタデータプロバイダーパターン](#frontend-metadata-provider-pattern)を参照してください。

1. [ワークアイテムタイプ間のリンク制限をすべて撤廃する](https://gitlab.com/gitlab-org/gitlab/-/issues/581932#note_3019673313)。

   どのワークアイテムタイプ間でも、「Blocked by / Blocks」や「Related to」といった関連リンクを自由に張れるようにします。なお、この決定は関連アイテム（リンク）のみを対象とし、親子アイテム（階層構造）には適用されません。

1. [カスタムワークアイテムタイプの挙動は既存のシステム定義タイプへ委譲し](https://gitlab.com/gitlab-org/gitlab/-/issues/581932#note_2959381705)、将来のイテレーションで実際にカスタマイズ機能が提供されるまでカスタムウィジェット定義や階層制限用テーブルの作成は見送る。

1. 設定可能なワークアイテムタイプは Premium 以上の機能であるため、タイプ設定に関するコードはすべて `ee/` 配下に配置する。

   CE ユーザーがタイプ、ウィジェット、階層をカスタマイズすることはありません。トップレベルのワークアイテムタイプ GraphQL クエリおよび関連する設定コードは EE コードベースに安全に配置できます。一方、`namespaceWorkItemTypes` クエリはワークアイテム一覧機能全般を担うため CE に置くのが適切です。現在 CE に置かれているもののタイプ設定でしか使われていない再利用可能コンポーネントについては、EE への移動を検討します。

1. [タイプ名は、カスタムタイプおよび未変換のシステム定義タイプ全体で一意にする](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/218464#note_3022168638)。

1. [システム定義タイプとカスタムタイプを ID 範囲によって分離する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/223117)。

   システム定義のワークアイテムタイプには ID 1 〜 1000 を割り当て、カスタムワークアイテムタイプには `work_item_custom_types` テーブルの 1001 から始まるシーケンスを用いて ID 1001 以上を割り当てることで、両カテゴリの重複を防ぎます。

1. 利用可能なすべてのワークアイテムタイプを、全階層（Organization レベル／トップレベルグループ、サブグループレベル、プロジェクトレベル）で一覧に表示する。

1. エピックは現在グループレベルでのみ利用可能であるため、プロジェクトレベルでもワークアイテムタイプ一覧に表示しつつ「プロジェクトでは無効」である旨の説明ツールチップを添える（注: 将来のイテレーションで変更される可能性があります）。

1. ワークアイテムタイプの作成・編集は、Organization レベルまたはトップレベルグループでのみ行える。

1. 「Work item types」セクションとは別に「Enabled work item types」セクションを設け、[トップレベルグループにもこの両方を表示する](https://gitlab.com/gitlab-org/gitlab/-/issues/585643#note_3080703281)。

1. サブグループおよびプロジェクトには「Enabled work item types」セクションのみを表示する。

1. アーカイブ済みのタイプは、Organization レベル／トップレベルグループではスプリットボタンビューから確認できるが、プロジェクトおよびサブグループレベルでは表示しない。

1. [カスタムワークアイテムタイプの GID モデルクラスには `WorkItems::Type` を使用する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/224790#note_3125745798)。

   システム定義タイプや変換済みタイプと同様、新規カスタムタイプでも既存の `WorkItems::Type` クラスを用いて Global ID を構築します。これにより、システム定義タイプとカスタムタイプの双方が `gid://gitlab/WorkItems::Type/<id>` 形式の Global ID を生成します。

   - GraphQL API のインターフェースを統一でき、クライアント側でシステム定義タイプとカスタムタイプの GID を区別する必要がなくなる。
   - `Custom::Type` はあくまで内部の実装詳細であり、パブリック API 上の概念ではない。
   - 両方のタイプ種別を統一的に解決するクラスとして `WorkItems::TypesFramework::Provider` が用意されており、今のうちから GID モデルを `WorkItems::Type` に揃えておくことで、将来のリファクタリングでも既存の API 契約を壊さずに済む。

   [`WorkItems::Type` GID の統一利用に関する議論](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/223304#note_3092047469)も参照してください。

1. [カスタムタイプ間でのワークアイテムの自由なタイプ変換を許可する](https://gitlab.com/gitlab-org/gitlab/-/work_items/595002#note_3210323887)。

   現行の MVC では、あるカスタムタイプのワークアイテムを制限なく別の任意のカスタムタイプへ変換できます。すべてのカスタムタイプがシステム定義の `issue` タイプと同じウィジェットセットと挙動を共有しているため、カスタムタイプ間で変換しても全ウィジェットとデータがそのまま維持され、データ損失のリスクがないためです。すでに `issue` への変換に対応しているワークアイテムタイプでは、`supportedConversionTypes` の有効な変換先としてすべてのカスタムタイプも列挙する必要があります。なお、将来のイテレーションでウィジェットや階層のカスタマイズが導入され、カスタムタイプ間に差異が生まれるようになった際には、この方針を再検討する可能性があります。

   [実装詳細に関する議論](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/227980#note_3201204553)も参照してください。

1. [ワークアイテムダッシュボードでは、Organization が存在する場合にのみ Type フィルターを表示し、存在しない場合は表示しない。](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/233252#note_3290323376)

1. [`BuildService` では `NamespacedType#enabled?` メソッド全体を呼び出すのではなく、`enabled && !archived?` をインラインで判定する](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/235382)。後者に含まれる `visible_in_context?` チェックは UI 表示制御には適切であるものの、すでに上流（ポリシーチェック、Provider のフィルタリング、ベータ用フィーチャーフラグなど）でコンテキスト判定が行われている作成・クローン・移動フローにおいては制限が強すぎるためである。

## リソース

1. [本イニシアチブのトップレベルエピック](https://gitlab.com/groups/gitlab-org/-/epics/9365)
1. [GitLab 19.0 リリースノート — Configure work item types](https://docs.gitlab.com/releases/19/gitlab-19-0-released/#configure-work-item-types)
1. [ユーザードキュメント — Configurable work item types](https://docs.gitlab.com/user/work_items/configurable_work_item_types/)
1. [ワークアイテムタイプの作成／編集](https://gitlab.com/gitlab-org/gitlab/-/issues/580932)のデザイン（クローズ済み）
1. [ワークアイテムタイプ詳細ビュー](https://gitlab.com/gitlab-org/gitlab/-/issues/580940)のデザイン
1. [ワークアイテムタイプ一覧ビュー](https://gitlab.com/gitlab-org/gitlab/-/issues/580929)のデザイン（クローズ済み）
1. [設定可能なワークアイテムタイプの PoC](https://gitlab.com/gitlab-org/gitlab/-/issues/580260)（クローズ済み）
1. [調査: タイプのストレージ方式](https://gitlab.com/gitlab-org/gitlab/-/issues/580065)（クローズ済み）
1. [Work Items Framework Engineering Vision](../work_items_framework_vision/) — アーキテクチャ原則と技術的方向性
1. [Configurable Work Item Statuses](../work_items_custom_status/) — FixedItemsModel パターンとシステム定義エンティティの規約

## チーム

全員が最新状況を把握できるよう、本ドキュメントに関連するすべての MR で現在のチームメンバーをメンションしてください（全員からの承認は必須ではありません）。

```text
@gweaver @acroitor @nickleonard @gitlab-org/plan-stage/project-management-group/engineers
```
