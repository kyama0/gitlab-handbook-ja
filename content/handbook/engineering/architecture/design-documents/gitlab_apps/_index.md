---
title: GitLab Apps
status: proposed
creation-date: "2026-11-05"
authors: [ "@janis" ]
coaches: [ "@ntepluhina" ]
dris: [ "@mmacfarlane", "@johnhope" ]
owning-stage: "~devops::plan"
participating-stages: [ ]
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/gitlab_apps/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-04T13:20:05+01:00"
translated_at: "2026-12-12T08:38:27+09:00"
translator: codex
stale: false
---

<!-- vale gitlab.FutureTense = NO -->

{{< engineering/design-document-header >}}

## 概要 {#summary}

GitLab Apps を使うと、顧客は独自のインターフェースで GitLab を拡張できます。App は GitLab UI 内の入口から開く GitLab Pages サイトで、GitLab のデザインシステムと顧客独自のブランドのいずれも使用できます。顧客の GitLab データと、顧客が別に持っているデータの両方を扱えます。

最初のイテレーション（Customer 0）は社内向けです。GitLab が作成した既存の Pages サイトをいくつか選び、GitLab UI 内の入口から開けるようにします。管理 UI、権限モデル、認証の引き継ぎ、バックエンドはまだありません。

## 背景 {#motivation}

プラットフォームとしてのサポートがなくても、すでに Pages 上で GitLab の UI を構築する人たちがいます。社内の例には Pipeline Duration Visualizer、GitLab Planner、Deploy Tracker、Engineering Excellence Dashboard、Frontend Test Dashboard、AI Org Execution があります。

現状は、動的なバックエンドも、ユーザー ID を引き継ぐ仕組みも、アプリ内でこうしたサイトを見つける仕組みもありません。GitLab の UI はエンジニア向けに作られています。Apps を使えば、コアプロダクトを変更せずに、他の利用者層（たとえば計画を確認するビューが必要なプログラムマネージャー）にも対応できます。

Pages はすでに、CI/CD からのデプロイ、アクセス制御、MR ごとのプレビューデプロイ、TLS 対応のカスタムドメイン、ロールバック可能なバージョン管理されたリリースを提供しており、GitLab.com、Dedicated、Self-Managed で利用できます。

Apps が追加するのは、GitLab UI 内の入口と戻り先、ユーザー ID の引き継ぎ、GitLab バックエンドへのリクエストプロキシ、ソフトウェアファクトリーによる作成、ブランド変更も可能なデザインシステムの利用です。将来的には App ごとの小規模なバックエンドも考えられます。

## 目標 {#goals}

私たち自身を Customer 0 として、あらかじめ決めた少数のアプリを使います。これにより複雑さを大きく抑え、エンドユーザーが Apps を操作する部分に集中できます。Apps の生成は次の段階です。

### Customer 0 {#customer-0}

- GitLab UI 内の入口から 4 つの既存アプリ（Orbit Portal、Pajamas Studio、GitLab Planner、Engineering Excellence Dashboard）を開けるようにします。
- ナビゲーション、サイドバー、詳細ページに入口を用意します。
- あらかじめ決めた場所から、アプリを Pages サイトとして配信します。
- ユーザーがアプリと GitLab の間を移動できるようにします。

技術検証（[作業アイテム 636866](https://gitlab.com/gitlab-org/gitlab/-/work_items/636866)）：

- マウントのアーキテクチャを決め、注意点を明らかにします。
- GitLab UI の適切な場所のできるだけ多くに、低コストで抽象化されたマウントポイントを用意する方法を調べ、実現できることを実証します（[作業アイテム 638329](https://gitlab.com/gitlab-org/gitlab/-/work_items/638329)）。
- グループの階層全体にアプリを表示するためのコストを見積もります。あるグループでアプリを有効にすると、その下のすべてのサブグループとプロジェクトにも表示されます（未解決の課題「[ユーザーが利用できるアプリをどう管理するか](#2-how-do-we-manage-which-apps-are-available-to-a-user)」を参照）。

App のバックエンド（[作業アイテム 638330](https://gitlab.com/gitlab-org/gitlab/-/work_items/638330)）と App のリポジトリアーキテクチャ（[作業アイテム 638331](https://gitlab.com/gitlab-org/gitlab/-/work_items/638331)）はこの技術検証の対象外で、別途検証が必要になる可能性があります。

**Customer 0 に含めないもの：**

- 管理ページまたは設定ページ
- 既存の Pages のアクセス制御を超える権限
- 認証の引き継ぎ。この技術検証では既存の Pages の認証フローで十分とします。
- App のバックエンド
- プロジェクトごとのアプリ表示の制御（あれば望ましい機能）

## 既存の仕組み {#existing-context}

**並行して進んでいる取り組み：マイクロフロントエンド（MFE）**

MFE が導入する `slots` は、このドキュメントのマウントポイントに相当します。共通のプロトコルとアプローチを開発すべきです。

**最も近い例：オブザーバビリティ**

- 外部 URL を保持するグループレベルの設定
- 1 回のクエリで最も近い祖先を検索する仕組み（[`Observability::GroupO11ySetting.observability_setting_for`](https://gitlab.com/gitlab-org/gitlab/-/blob/a3cdf651a8e421582e9819be935016693112fb7b/app/models/observability/group_o11y_setting.rb#L71)、`traversal_ids` と `array_position` を使用）
- グループとプロジェクトのサイドバーメニュー（`lib/sidebars/{projects/menus/observe_menu,groups/menus/observability_menu}.rb`）
- [postMessage のブリッジを備えた、サンドボックス化された iframe](https://gitlab.com/gitlab-org/gitlab/-/tree/2fd8117846d06faf30f7e71ec1b9a4285953ced2/app/assets/javascripts/observability)
- 専用のコントローラーだけを対象にした [CSP の `frame-src` への追加](https://gitlab.com/gitlab-org/gitlab/-/blob/4b53a9f2ec48389e598738bb9b3aaa6135b1d152/app/controllers/groups/observability_controller.rb#L8)

**サイドバー**

- [各項目は Ruby の `Sidebars::MenuItem` であり、`render?` または `NilMenuItem` で非表示にでき、`data-sidebar` にシリアライズされます](https://gitlab.com/gitlab-org/gitlab/-/blob/a3cdf651a8e421582e9819be935016693112fb7b/app/views/layouts/_page.html.haml#L20)。
- 設定可能な項目はすでにあり、すべてインテグレーションを通じて機能します。外部 Issue トラッカー、外部 Wiki、Confluence、ZenTao、Jira（EE）、Harbor（グループレベルでも利用可）があります。それぞれが、そのプロジェクトの `integrations` 行を読み取ります。

**階層内での継承**（未解決の課題「[ユーザーが利用できるアプリをどう管理するか](#2-how-do-we-manage-which-apps-are-available-to-a-user)」を参照）

次の 2 つの既存モデルがあります。

- **インテグレーション：書き込み時にコピー。** グループまたはインスタンスの設定を保存すると、Sidekiq（`Integrations::PropagateService`、1 万件単位のバッチ）で配下に展開し、各子孫に 1 行ずつ書き込みます。除外も可能です。
- **カスケード設定：読み取り時に解決。** `traversal_ids` から最も近い祖先を特定します。ロックは `update_all` で下位の階層に書き込みます（[`app/models/concerns/cascading_namespace_setting_attribute.rb`](https://gitlab.com/gitlab-org/gitlab/-/blob/a3cdf651a8e421582e9819be935016693112fb7b/app/models/concerns/cascading_namespace_setting_attribute.rb)、[`doc/development/cascading_settings.md`](https://gitlab.com/gitlab-org/gitlab/-/blob/a3cdf651a8e421582e9819be935016693112fb7b/doc/development/cascading_settings.md)）。

## 設計と実装 {#design-and-implementation}

### アプリの登録 {#registering-apps}

Customer 0 の段階ではアプリをハードコードします。現時点で GitLab Pages へのデプロイに成功している既存の Apps をあらかじめ定め、静的なリストにします。

将来の実装では、Apps をトップレベルグループ配下の GitLab Pages リポジトリとし、そのグループ内で登録できるようにすることを想定しています。

### Apps のマウント {#mounting-apps}

Apps は登録時にマウントポイントを選択できます。マウントポイントとは、アプリへのリンクボタンを配置できる UI 内の所定の場所です。サイドバー、ヘッダーバー、あるいはパイプラインビューといった個別のビューのヘッダーなどが候補です。

アプリはどこにでもマウントできますが、実際にアプリを目にするユーザーの割合は小さいので、マウントポイントが追加するオーバーヘッドを最小限に抑える必要があります。したがって、ビューごとに個別にアプリの有無を評価する Rails 側のビューは選択肢になりません。CE のコードに加える変更はごく小さくする必要があります。

理想としては、CE のコードがプレースホルダーを用意し、App 固有のコードは必要なときだけ実行します。次の 2 案を検討しています。

1. **App 用の Vue コンポーネントを作成し、Vue 3 の `Teleport` で内容を表示する。** フレームワークの API だけで完結する現代的な方法です。すべてのマウントポイントで Vue コンポーネントを用意する必要があります。
2. **HTML のプレースホルダーとグローバルなマウントスクリプトを、独立したコンポーネントと組み合わせる**。グローバルな JS スクリプトが DOM 内の `.js-gitlab-app-mountpoint[data-mount-point]` に該当するクラスを監視し、該当するアプリへのリンクを独立したコンポーネントとしてマウントします。CE のコードに必要なのはクラス名を一つ追加することだけで、Rails のビューにも Vue コンポーネントにも挿入できます。

[MFE の取り組み](/handbook/engineering/architecture/design-documents/mfe_platform/decisions/003_module_carried_packaging_and_serving/)では現在、MFE の `slots` を使う同様のマウント方式が提案されています。モノリスがスロットを提供し、モジュールがそこへのマウントを要求します。作業の重複を避けるため、Apps と MFE はスロットを共有すべきです。可能であれば、最終的には App のリンクボタンも MFE のナビゲーション項目と同じ仕組みでマウントします。Customer 0 では CSS クラスを使う簡易方式を採用します。GA までに共通の方式に統合すべきです。EE では描画のたびに、ヘルパー関数が少ない計算量の判定から順に軽量な評価を行い、表示すべきアプリを決めます。コンテキスト（後述）を含むメタデータは、データオブジェクトとしてマウントスクリプトに渡します。

**リスク。**

- **リクエストのたびに発生するコスト。** すべての HTML ページでヘルパーが実行されます。
- **レイアウトのずれ。** 読み込み後に挿入されるボタンによって、ヘッダー内のコンテンツが移動します。
- **フォーカスの順序。** 専用のプレースホルダー内に配置したボタンは、Tab キーで想定どおりの順序で選択できます。プレースホルダーが他のアクションの間にある場合は、マークアップ内の位置が順序を決めます。
- **テストカバレッジ。** ホストコンポーネントのスペックからはボタンが見えなくなります。ホストと挿入したアプリの組み合わせを検証できるのは、機能スペックか Jest の統合テストスイートだけです。

### アプリへのコンテキストの受け渡し {#passing-context-to-apps}

大半のアプリは、有用な情報を表示するために、プロジェクトパス、エピック ID、ユーザーデータなどのコンテキストを利用します。このコンテキストは、URL の一部であるリクエストパラメータを使うと最も簡単に渡せます。

**コンテキストを共有する他の方法**

Cookie や、iframe と `contentWindow.postMessage` の組み合わせなど、コンテキストを共有する方法は他にもあります。Customer 0 ではリクエストパラメータで十分なことがわかっているため、これらはまだ評価していません。

[MFE の取り組みにも同じようなニーズがある](/handbook/engineering/architecture/design-documents/mfe_platform/decisions/006_mount_contract/)ため、重複する範囲を調べ、適切であれば共有プロトコルに移行すべきです。

**リスク**

- **ID と Cells。** `pipeline_id` は、`GET /projects/:id/pipelines/:pipeline_id` が想定するインスタンス全体で一意の ID です。これを使って API を呼ぶアプリは、プロジェクトが所属するセルにアクセスできなければなりません。パスは HTTP ルーターでルーティングされますが、ID そのものはルーティングされません。Cells のスケジュールが明確になった時点で確認します（[未解決の課題](#3-how-will-cells-impact-apps)）。
- **リファラー。** `config/` に `Referrer-Policy` を上書きする設定はないため、Rails とブラウザーのデフォルト（`strict-origin-when-cross-origin`）ではオリジンだけがアプリに送られるはずです。その場合、各値がアプリに届くのは私たちが追加したパラメータを通じてだけです。

#### コンテキストパラメータを定義し、API として扱う {#defining-context-parameters-and-treating-them-as-an-api}

アプリが受け取りを要求できるコンテキストパラメータの一覧を作成します。アプリは登録時に、必要とする変数を選択して指定します。マウントポイントごとにコンテキストが異なるため、それぞれが提供できる変数も異なる場合があります。

**簡略化した例**：

| マウントポイント | 利用可能な変数 |
|-----------------|--------------------------------------------------------|
| グループのサイドバー | `user_id`、`group_path` |
| プロジェクトのサイドバー | `user_id`、`group_path`、`project_path` |
| パイプラインのヘッダー | `user_id`、`group_path`、`project_path`、`pipeline_id` |

アプリを URL とともに登録する際、マウントポイントで利用できる変数をテンプレートの形で渡すように要求できます。

次の例では 2 つの Apps を考えます。

**App 1** は次の内容で登録します。

```rb
App.new(
  name: 'Project Planner',
  url: 'https://project-planner.gitlab.io/plan/%{project_path}?user_id=%{user_id}',
  mounted_at: Mountpoint.project_sidebar
)
```

その結果、UI で生成されるリンクは次のようになります。

`https://project-planner.gitlab.io/plan/my-group/my-project?user_id=123`

**App 2** は次の内容で登録します。

```rb
App.new(
  name: 'Pipeline Previewer',
  url: 'https://pipeline-previewer.gitlab.io/%{pipeline_id}',
  mounted_at: Mountpoint.pipeline_header
)
```

その結果、UI で生成されるリンクは次のようになります。

`https://pipeline-previewer.gitlab.io/123`

これらのパラメータは公開 API となるため、何らかのバージョン管理と非推奨化のプロセスを設け、公開 API にふさわしい扱いをする必要があります。

ただし、バージョンに関する取り決めは登録済みアプリと Rails の間のものなので、バージョン情報は初期化の一環として渡すことになります。

```rb
App.new(
  ...
  url: 'https://pipeline-previewer.gitlab.io/%{pipeline_id}',
  context_version: '1.0'
)
```

**先行例：決まったプレースホルダーを使用する URL テンプレート。**

- **プロジェクトバッジ。** [`Badge::PLACEHOLDERS`](https://gitlab.com/gitlab-org/gitlab/-/blob/6cc0ab480131ae31e34f16352f1a9aab14fc58ae/app/models/badge.rb#L9) は `%{project_path}`、`%{project_id}`、`%{default_branch}`、`%{commit_sha}` などをプロジェクトの属性に対応付けます。`Gitlab::StringPlaceholderReplacer` がこれらを置き換えます。各値をどこに置くか（パス、クエリ、フラグメント）は作成者が決め、利用できる値の種類は GitLab が決めます。
- **外部 Issue トラッカー。** [`issues_url` はプレースホルダー `:id` を受け付けます](https://gitlab.com/gitlab-org/gitlab/-/blob/a3cdf651a8e421582e9819be935016693112fb7b/app/models/concerns/integrations/base/issue_tracker.rb#L75)。同じ考え方を一つの値に用いた例です。
- **CI の定義済み変数。** この 2 つの値はすでに `CI_PROJECT_PATH` と `CI_PIPELINE_ID` という名前で公開されています。パイプラインの作成者が名前を推測できるよう、意図的にこれらに合わせた命名にしています。

### アプリの表示 {#displaying-apps}

アプリ自体は GitLab Pages サイトなので、ビルド、認証、配信は Pages が行います。

ユーザーは GitLab の他のページに移動するのと同じようにアプリに移動します。そのため、次の 2 つが期待されます。

1. アプリに移動するときも GitLab に戻るときも、ブラウザーの操作だけに頼らず、ビュー内で移動できること。アプリには GitLab に戻るためのナビゲーションコントロール（ホームボタン）が必要です。
2. アプリは実際にはユーザー生成コンテンツですが、ユーザーにとっては GitLab が提供するものに見える可能性があります。

アプリを表示する方法は 2 通りあり、それぞれ一方の問題を軽減する代わりにもう一方を深刻にします。

1. iframe 内にアプリを表示すると、アプリは完全に GitLab のナビゲーションの枠内に収まります。サイドバー、ヘッダー、Duo サイドバーはすべて表示されたままで、App にはパンくずリストも付きます。ただし、GitLab 提供のアプリだという印象が強まるため、そうではないことを伝える視覚的な表示を追加する必要があります。
2. 独立した Pages サイトとして別のタブで開けば、外部コンテンツであることがより明確になります。ただし、ページの管理権限はアプリの所有者にあるため、ナビゲーションコントロールやサードパーティーのバッジをページに挿入する簡単な方法がありません。ビルド時にこれらを必須にするか、要素を挿入するプロキシサービスを介してアプリを配信する必要があります。

## 未解決の課題 {#open-questions}

### 1. アプリをどのように埋め込むか {#1-how-do-we-embed-apps}

iframe とページ全体の読み込みのどちらを使うべきでしょうか。デザインのプロトタイプ（[!259134](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259134)）では iframe を使用しています。iframe ではナビゲーションのエッジケースが発生し、ページ全体を読み込む場合は、どのアプリにも一貫した戻り先を必須にする必要があるため、この問題は未解決です。[作業アイテム 639784](https://gitlab.com/gitlab-org/gitlab/-/work_items/639784) で検証しています。

社内での試用には iframe による実装を選びましたが、最終的な方式はユーザー体験に基づいてこれから決定します。

### 2. ユーザーが利用できるアプリをどう管理するか {#2-how-do-we-manage-which-apps-are-available-to-a-user}

推奨するモデルは次のとおりです。

- Apps はトップレベルのグループまたは Organization に属し、所在が予測できるグループまたはサブグループに置かれます。
- アプリの作成者が、アプリを表示するグループまたはプロジェクトを 1 つ以上選択し、下位の階層にアプリが継承されます。
- 入口は作成者が選択します。

このモデルのコストを見積もる必要があります。「複雑すぎて実現が難しい」場合は、より単純なモデルに戻します。

### 3. Cells は Apps にどのような影響を与えるか {#3-how-will-cells-impact-apps}

Customer 0 の開始時期に Cells と Organizations はどこまで進んでいるでしょうか。また、Apps をそのロードマップに結び付けたいでしょうか。

### 4. アプリ内で利用者が現在の場所を視覚的に把握できるようにするにはどうするか {#4-how-do-we-provide-visual-context-within-apps}

iframe を使用しない場合、次のような手段でナビゲーションの文脈を示す必要があるかもしれません。

- GitLab 標準のナビゲーションと区別するための、アプリリンクに付けるバッジ
- GitLab が作成・保守するアプリではないことを示す、アプリ内の常設表示
- 「ソースを表示」と「GitLab に戻る」を備えたフッター

### 5. コンテキストパラメータをどのようにバージョン管理するか {#5-how-do-we-provide-versioning-to-context-parameters}

コンテキストパラメータには何らかのバージョン管理と非推奨化のプロセスが必要になる可能性があります

## 決定事項 {#decisions}

<!-- ADR-style entries: context / decision / consequences / alternatives. -->

| 日付 | 決定事項 | 情報源 |
| ---------- | --------------------------------------------------------- | ------ |
| 2026-10-30 | 機能の名称は「GitLab Apps」とする（フラグとテーブルで使用）。 | [636866](https://gitlab.com/gitlab-org/gitlab/-/work_items/636866#note_4128420470) |
| 2026-10-30 | Customer 0 のアプリ一覧（「目標」を参照）。 | 同上 |
| 2026-10-30 | 技術検証では既存の Pages 認証を使用してよい。 | 同上 |
| 2026-11-02 | PoC では入口をハードコードしてよい。 | [636866](https://gitlab.com/gitlab-org/gitlab/-/work_items/636866#note_4143895217) |
| 2026-11-05 | EE の `wip` フラグ `gitlab_apps` で制御する。 | [638552](https://gitlab.com/gitlab-org/gitlab/-/work_items/638552) |
| 2026-11-05 | フラグの適用対象はトップレベルグループ（`root_ancestor`）とする。 | Janis |
| 2026-11-11 | Apps はレイアウトからマウントする。一つの EE ヘルパーが各ページのアプリとコンテキストを組み立て、グローバルスクリプトがそれらを `.js-gitlab-app-mountpoint` プレースホルダーにマウントする。ページごとのヘルパーは設けない。 | Janis |
| 2026-11-18 | まず iframe による実装に注力する | [636866](https://gitlab.com/gitlab-org/gitlab/-/work_items/636866#note_4267324399) |
| 2026-12-01 | URL にテンプレート形式のパラメータを使用する | Janis |

## 脅威モデル {#threat-model}

- GitLab UI の模倣による悪用：Apps はユーザー生成コンテンツを含みます。App が GitLab UI に似せて、ユーザーをだまして機密データを入力させる可能性があります。
- 機密性のあるコンテキストパラメータ：コンテキストパラメータを提供する際は、リクエストパラメータとして渡した値がログファイルに記録される可能性に注意する必要があります

## 参考資料 {#references}

- [親エピック](https://gitlab.com/groups/gitlab-org/-/work_items/24269)
- [Customer 0 のエピック](https://gitlab.com/groups/gitlab-org/-/work_items/24271)
- [技術検証](https://gitlab.com/gitlab-org/gitlab/-/work_items/636866)
- [デザイン検証](https://gitlab.com/gitlab-org/gitlab/-/work_items/636865)
- [プロトタイプの MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259134)
- [アーキテクチャ設計のワークフロー](/handbook/engineering/architecture/workflow/)
