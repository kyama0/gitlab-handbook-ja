---
title: AI Catalog グループ
description: "AI Catalog グループは、組織、グループ、プロジェクトをまたいで作成、キュレーション、共有できるエージェント、ツール、フローのカタログである AI Catalog の開発に注力しています。"
aliases:
  - /handbook/engineering/ai/ai-catalog/
upstream_path: "/handbook/engineering/ai/agent-foundations/ai-catalog/"
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
lastmod: "2026-12-07T14:44:07+01:00"
translated_at: "2026-12-11T12:59:58+00:00"
translator: codex
stale: false
---

## 概要 {#overview}

AI Catalog グループは、GitLab ユーザーがエージェント、フロー、MCP サーバー、スキルなどの AI 搭載オブジェクトを発見、評価、有効化、管理するための場を構築することに注力しています。私たちは Explore、Group、Project の各スコープにわたるカタログ体験を担当し、プロダクト、デザイン、エンジニアリングを横断して、AI オブジェクトをどのように作成、キュレーション、提示し、信頼できるものにして活用するかを定義します。

## チームメンバー {#team-members}

{{% product/section-group-table "AI Catalog" %}}

## 連絡方法 {#how-to-reach-us}

状況に応じて、AI Catalog グループに連絡する最も適切な方法は以下のとおりです。

* Slack チャンネル: `#g_ai_catalog`
* GitLab グループ `@gitlab-org/ai-powered/ai-catalog/engineering`（エンジニアのみ）

## 取り組んでいること {#what-were-working-on}

未定

## 私たちの担当範囲 {#what-we-own}

* [GitLab for Slack アプリ](https://docs.gitlab.com/user/project/integrations/gitlab_slack_application/)は、
  このグループ内の External Agents 機能チーム
  （[`#f_external-agents`](https://gitlab.enterprise.slack.com/archives/C0B4V7TJPG9)）が
  所有しています。
  [リリースとマニフェストのプロセス](/handbook/engineering/ai/agent-foundations/ai-catalog/slack-app-release-process/)を参照してください。

## 私たちの働き方 {#how-we-work}

私たちはまだ始まったばかりで、新しいチームに馴染んでいきながら働き方を定義していきます。
始めるためのいくつかのリンクを以下に示します。

* [ルートエピック](https://gitlab.com/groups/gitlab-org/-/epics/11111): すべての作業をグループ化し、ロードマップを設定するため
* [Issue ボード](https://gitlab.com/groups/gitlab-org/-/boards/11420787?label_name%5B%5D=group%3A%3Aai+catalog&milestone_title=Started#/): 進行中のすべての Issue 用
* [チームタスク](https://gitlab.com/gitlab-org/ai-powered/ai-catalog/team-tasks/-/issues): プロダクトに関連しないすべてのチーム Issue 用
* [非同期アップデート](https://gitlab.com/gitlab-org/ai-powered/ai-catalog/team-tasks/-/issues/?label_name%5B%5D=async%20update)
* [チーム Wiki](https://gitlab.com/gitlab-org/ai-powered/ai-catalog/team-tasks/-/wikis/home): プロダクトの意思決定と有用な情報のため

### 私たちの開発方法 {#how-we-build}

私たちはエージェントを使った開発を基本とします。チームメンバーは、テストや MR の説明文も含めてタスク全体を Duo Developer フローなどのエージェントに委ねます。自分でコードを編集する代わりに、エージェントに指示を出し、結果をレビューします。[Duo を中心とした開発](/handbook/engineering/workflow/duo-first-development/)を参照してください。

* SOX の適用範囲外のマージリクエストには[リスクに応じたレビュー区分](/handbook/engineering/workflow/code-review/#risk-based-review)を適用します。低リスクの変更は、Duo のレビュー指摘に対処し、すべてのチェックに合格したらマージします。中リスクの変更には 1 名のレビュアーが必要です。高リスクの変更（データベーススキーマ、認証や認可の重要な変更、請求、シークレット、顧客データ、公開 API の仕様）には、独立した 2 人目のレビュアーが必要です。どのマージリクエストでも、誰でも人によるレビューを依頼できます。
* レビューサイクルは 24 時間以内を目指し、チームで単位時間あたりの MR 処理件数とレビューにかかった時間を追跡します。
* 私たちは Duo Agent Platform の最初の顧客です。エージェントが期待どおりに動作しない場合は、バグやフィードバックを Issue として報告するか、マージリクエストで修正します。

### DRI {#dris}

大規模なプロジェクトに取り組む際は、それをエピックと Issue に分割します。
各エピックの Directly Responsible Individual（DRI）は、その領域に対する単一の説明責任を担います。
DRI は必ずしもすべての作業を行うわけではありませんが、自分のエピックの成功を所有します。

DRI の責任:

1. エピックのステータス、範囲、技術的な意思決定に関する質問に答える
2. 正確なエピックと Issue の説明を維持する
3. デリバリーの[健全性ステータスを監視し伝える](#status-updates)
4. Issue リストをキュレーションする。必要なものを含め、不要なものを削除する
5. 作業が複数のエピックにまたがる場合、他の DRI と調整する

### 支援の依頼への対応方法 {#how-we-handle-requests-for-help}

お客様がカタログで問題を経験している場合、Support チームが
[支援の依頼（request for help）](https://gitlab.com/gitlab-com/request-for-help)を提起します。
支援の依頼を提起したい場合は、その方法とタイミングについての指示を[こちらの readme](https://gitlab.com/gitlab-com/request-for-help#please-read-the-following-before-submiting-a-request-for-help-to-the-gitlab-development-team-sections)で読んでください。

チーム全体の気を散らすことなく支援の依頼にタイムリーに対応するために、各マイルストーンにゴールキーパーを任命します。
ゴールキーパーは、入ってくる依頼、質問、Issue がトリアージされ、適切な人やチームに振り分けられるようにする責任があります。

各マイルストーンで、新しいゴールキーパーをアサインし、ゴールキーピングの Issue を作成します。

詳細は[Issue テンプレート](https://gitlab.com/gitlab-org/ai-powered/ai-catalog/team-tasks/-/blob/main/.gitlab/issue_templates/goalkeeper.md)で確認できます。

### コミュニケーション {#communication}

AI Catalog チームは、以下のガイドラインに基づいてコミュニケーションを行います。

* チーム内では、同期で進めるほうが速い場合は同期で作業します。チーム間では非同期を基本とします。
* 非同期では効率が悪いときは[同期通話](/handbook/communication/#video-calls)を設定し、録画をチームメンバーと共有します。
* デフォルトでオープンにコミュニケーションを行います。
* 仕事関連の Slack メッセージでは、プライベートメッセージよりも公開チャンネル（`#g_ai_catalog`）を優先します。
* `#g_ai_catalog` を使って、ファンクショナルチーム間で進捗、アイデア、デモを共有します。
* ひとまとまりの作業を終えたら、短い動画やデモを録画し、`#g_ai_catalog` で共有します。

### フロントエンドとバックエンドの協業 {#frontend-backend-collaboration}

私たちは、開発のスピードとコード品質を確保するために、フロントエンドエンジニアとバックエンドエンジニアの間で高いレベルの協業を促進することを目指しています。

* **スキーマファースト開発**： 実装を開始する前に、フロントエンドエンジニアとバックエンドエンジニアが協力して、
  UI 要件、ユーザーエクスペリエンスのニーズ、パフォーマンスの考慮事項に基づいて GraphQL API スキーマを設計します。
* **並行開発プロセス**： スキーマが合意されると、フロントエンドは合意したスキーマに一致する
  モックデータ、モックエンドポイント、または API スタブを使用して進めることができます。バックエンドは、
  データモデル、ビジネスロジック、実際の API スキーマの実装に集中できます。
* **整合性の維持**： 私たちは優れたコミュニケーションを重視します。要件やスキーマを変更する必要がある場合は、
  関連する GitLab Issue または [`#g_ai_catalog`](https://gitlab.enterprise.slack.com/archives/C08T5J1KXKQ) で早めに伝え、
  フロントエンドやバックエンドのカウンターパートがすべての変更を把握し、後の段階でブロッカーになるのを避けるために早めにフィードバックを提供できるようにします。

### AI ステージとの協業 {#ai-stage-collaboration}

AI Catalog は、基盤となるバックエンドサービスとして
[Workflow Service](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/tree/main/duo_workflow_service?ref_type=heads)
に依存しています。
AI Catalog のほとんどの機能は Workflow Service 内で新しい機能を開発する必要があり、
これは私たちのエンジニアが [Agent Foundations](../_index.md)内の他のチームと連携して、
そのコードベースに直接貢献する必要があることを意味します。

**協業の要件:**

* すべての Workflow Service への貢献は、Agent Foundations チームと密接に連携して開発する必要があります
* 私たちの実装は、Agent Foundations のサービスアーキテクチャとビジョンに沿ったものでなければなりません
* 私たちは、Workflow Service のより広範な目標をサポートし、その技術基準を遵守することにコミットします

**協業のプロセス:**

* 計画フェーズ中に、関連する Agent Foundations の連絡先（以下に記載）に連絡します
* Agent Foundations の [`#g_duo-agent-platform`](https://gitlab.enterprise.slack.com/archives/C07035GQ0TB) チャンネルに参加します
* [コミュニケーションのガイドライン](#communication)に従い、チーム間では非同期を基本とし、必要に応じて同期ミーティングを設定します。
  主要な結果は GitLab の Issue に記録します

#### 主要な Agent Foundations の連絡先 {#primary-agent-foundations-contacts}

| チームメンバー | 専門領域 |
| --- | --- |
| [Mikołaj Wawrzyniak](https://gitlab.com/mikolaj_wawrzyniak) | Workflow Service アーキテクチャ |
| [Frédéric Caplette](https://gitlab.com/f_caplette) | クライアントサイドの実装 |
| [Dylan Griffith](https://gitlab.com/DylanGriffith) | Workflow Executor アーキテクチャ: リモート実行環境とランナーの実装 |
| [Jessie Young](https://gitlab.com/jessieay) | 認可と認証 |
| [Shekhar Patnaik](https://gitlab.com/shekharpatnaik)  / [Igor Drozdov](https://gitlab.com/igor.drozdov) | Duo Chat エージェントの統合 |
| [Sebastian Rehm](https://gitlab.com/bastirehm) | Engineering Manager、上記いずれのバックアップ連絡先 |

### 計画のサイクル {#planning-cadence}

私たちは GitLab の[プロダクトマイルストーン](/handbook/product/product-processes/milestones/)に合わせて作業を計画し、整合させます。マイルストーンの計画は、次のマイルストーンが始まる前の週に行われます。

Issue の分解と[重み付け](#weighting)は、マイルストーンが始まる前の計画週に完了する必要があります。分解と重み付けが完了していない Issue やエピックを `~Deliverable` としてコミットすることはできません。

計画期間内に Issue やエピックを分解できない場合は、マイルストーン作業の一環として Product や Design と調査・コラボレーションを行うための `Spike` Issue をマイルストーンに追加します。スパイクの結果に基づいてエピックを更新し、追加の Issue を作成します。

私たちは `~"category:ai catalog creation"` と `~"category:ai catalog curation"` を横断して、一体として計画します。
一方のチームがより多くのキャパシティを必要とする場合は、もう一方のチームから融通できます。

### ~Deliverable と ~Stretch ラベル {#deliverable-and-stretch-labels}

マイルストーンに割り当てられたすべての Issue は、トリアージされ、`~Deliverable` または `~Stretch` のいずれかのラベルが付けられます。
これらのラベルは Issue にのみ適用されます。エピックには `~Deliverable` または `~Stretch` を付けてはいけません
（[マイルストーン内のエピック](#epics-in-a-milestone)を参照）。

* `~Deliverable`: チームがマイルストーン内に完了することをコミットした作業です。これらの Issue には[重み](#weighting)が必要です。
* `~Stretch`: トリアージ済みですがコミットされていない作業です。すべての
  `~Deliverable` Issue が完了したら、Stretch Issue を取り上げます（[優先順位付け](#prioritization)を参照）。

`~Deliverable` ラベルは複数の目的を果たします。

* **コミットメントのシグナル**： この作業をマイルストーン内で完了する意図があることを、ステークホルダーやお客様に伝える
* **優先順位付け**： チームメンバーがどの Issue に最初に取り組むべきかを識別するのを助ける
* **焦点**： マイルストーンにとって必須の作業とあれば嬉しい作業を明確にする

#### 誰がいつ適用するか {#who-applies-it-and-when}

Engineering Manager は、マイルストーンが始まる前の計画プロセス中に `~Deliverable` と `~Stretch` のラベルを適用します。
この決定は、以下に基づいて Product Manager と協力して行われます。

* マイルストーンのチームのキャパシティ
* Issue の見積もりと複雑さ
* 戦略的な優先事項とお客様へのコミットメント

### マイルストーン内のエピック {#epics-in-a-milestone}

エピックには `~Deliverable` または `~Stretch` を付けません。これらのラベルは Issue にのみ適用されます。

* 現在のマイルストーンにコミットされたエピックには、そのマイルストーンにもコミットされた Issue のみを含める必要があります。
* エピックが単一のマイルストーンより大きい場合は、各イテレーションがマイルストーンに収まるよう、サブエピック（イテレーション 1、2 など）に分解する必要があります。

### 優先順位付け {#prioritization}

`~Deliverable` ラベルが付いた Issue は、マイルストーン内の他の作業よりも優先されます。
チームメンバーは以下を行うべきです。

1. まず、現在のマイルストーンでアサインされた `~Deliverable` の Issue に取り組む
2. すべての `~Deliverable` の Issue が完了またはブロックされている場合、マイルストーンから `~Stretch` の Issue を取り上げる
3. 優先順位が不明確な場合、または `~Deliverable` の Issue の優先度を下げる必要がある場合は、Engineering Manager に相談する

**マイルストーン中:**

* `~Deliverable` の Issue がブロックされたり完了できなくなったりした場合は、`#g_ai_catalog` または関連する Issue で早めに伝える
* Engineering Manager は、優先順位やキャパシティの変化に基づいて、マイルストーン中に `~Deliverable` と `~Stretch` のラベルを調整する場合があります

### 進行中の作業の制限 {#limiting-work-in-progress}

* 各ファンクショナルチームは、一度に 1 つのデリバリーエピックに取り組み、加えて 1 つのエピックの詳細化またはスパイクを進めます。
* 2 つ目のエピックは、バグやメンテナンスの Issue とともに、メインのエピックがブロックされているときに取り組む作業です。
* 目安として、各チームが並行して進める作業の流れの数は、チームの人数より少なくします。
* `~"workflow::in dev"` にある Issue の数を（人数 x 2）- 1 に制限します。上限を設けるのは
  開発中の Issue の数であり、オープンな MR の数ではありません。例：エンジニア 3 人のチームが同時に
  開発する Issue は、最大 5 件です。

### 重み付け {#weighting}

Issue はフィボナッチ数列（0、1、2、3、5、8+）を使用して重み付けされます。

* **重み 1：** 不確実性が最小限の単純な Issue（新規コントリビューターに適しています）
* **重み 2：** 複数のコード/テスト更新を必要とする、直接的な Issue
* **重み 3：** ある程度の複雑さがあるものの、スコープを管理できる大きめの Issue
* **重み 5：** 通常は分解する必要があります
* **重み 8+：** 分解が必要であることを示すプレースホルダーの重み。即時実装には大きすぎるか、不確実性が高すぎます

実装は原則としてエージェントに任せるため、重みはコードを手で書く工数ではなく、エージェントに指示を出し、変更内容を確認してレビューする工数を表します。

計画週には、各ファンクショナルチームが、次のマイルストーンに提案された Issue の重みを
一緒にレビューします。`~"workflow::in dev"` にあるすべての Issue には、重みが必要です。

Issue の見積もりが大きく外れた場合（たとえば、重みが 1 なのに約 2 週間かかった場合）、担当者は振り返り、
隠れた複雑さ、不明確なスコープ、依存関係、他チームが原因のブロックなど、何を見落としていたのかを
確認します。これらの教訓を次回の振り返りに持ち寄ります。

### ステータスアップデート {#status-updates}

全員が、担当する `~Deliverable` と `~Stretch` の Issue およびエピックについて、金曜日までに、またはそれ以前の方が合理的であれば早めに、非同期の週次ステータスアップデートを提供します。

* アップデートのコメントには[このテンプレート](https://gitlab.com/-/snippets/6052232)を使用します。
  過去 6 日以内に Weekly Status のコメントを手動で投稿している場合、AI が生成する週次サマリーはスキップされます。
* 3 日以上の作業を要する Issue ではアップデートが求められます。1 日か
  2 日で完了する Issue にはアップデートは不要です。
* エピックが主要な `~Deliverable` であり、その子 Issue がすべて小さい（作業期間が 3 日未満）場合は、
  エピック自体に週次アップデートを投稿します。
* `workflow::` ラベルと健全性ステータスを最新に保ち、アサインされた担当者（DRI）を明確にします。
  健全性ステータスの評価が実態と一致しない場合は、手動で更新します。

### PTO を取得する前に {#before-you-go-on-pto}

* 3 営業日を超える PTO を取得する人は、
  [エンジニアリングのカバレッジ Issue](/handbook/engineering/#1-creating-an-engineering-coverage-issue)を作成します。
* 自分のオープンな MR と Issue のそれぞれに、短い引き継ぎメモを残します。

### 私たちの技術スタック {#our-tech-stack}

* GraphQL の[バックエンド](https://docs.gitlab.com/development/api_graphql_styleguide/)と
  [フロントエンド](https://docs.gitlab.com/development/fe_guide/graphql/)。すべての新しいスキーマアイテムは、
  必要なときに破壊的変更を行えるように[実験的としてマーク](https://docs.gitlab.com/development/api_graphql_styleguide/#mark-schema-items-as-experiments)する必要があります。
* ポーリングではなく GraphQL [サブスクリプション](https://docs.gitlab.com/development/fe_guide/graphql/#subscriptions)。
* [AI Catalog Backend Architecture](/handbook/engineering/architecture/design-documents/ai_catalog/) のデザインドキュメント（2026 年 2 月に執筆）を読んでください。

## UX 原則 {#ux-principles}

すべてのデザインとエンジニアリングの意思決定を導く、AI Catalog の [UX 原則](/handbook/engineering/ai/ai-catalog/ux-principles/)を参照してください。
これは、カタログに貢献するすべての人がトレードオフを判断する前に意図をすり合わせるための参照点です。

## チームミーティング {#team-meetings}

### AI Catalog: グループミーティング {#ai-catalog-group-meeting}

* **時間**： 毎週火曜日、05:30 UTC と 15:00 UTC を週ごとに交互に。
* **目的**： このミーティングは、現在の Issue やブロッカーを取り上げるための一般的な同期ミーティングとして機能します。
* **アジェンダ**： [Google Doc（内部のみ）](https://docs.google.com/document/d/19zrzqN37ZVwwEJ9iYhy4QBsUzVN0Hd1j1yn8J0v4dqE)
* **録画**： [Google Drive（内部のみ）](https://drive.google.com/drive/folders/1I9s96jg9knqOwDLabhn9100H-MsvG2ne)
