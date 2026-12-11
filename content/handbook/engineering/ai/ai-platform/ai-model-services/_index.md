---
title: AI Model Services グループ
description: "AI Model Services グループは、GitLab Duo の顧客向けモデルのオペレーション／インテリジェンスレイヤー、すなわちどのモデルが利用可能でどう選択されるか、顧客体験の健全性と接続性、そしてゲートウェイサービスのサーフェス（プロンプト、内部イベント、AIGW 課金）を所有します。"
upstream_path: /handbook/engineering/ai/ai-platform/ai-model-services/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-12T08:22:27+09:00"
translator: codex
stale: false
---

## ビジョン {#vision}

AI Model Services グループは、顧客固有のデータとユースケースをサポートする形で GitLab Duo の機能を支える、追加のカスタムモデルに注力します。

## ミッションと担当範囲 {#mission-what-we-own}

AI Model Services は、GitLab の **顧客向けモデルインテリジェンスレイヤー** のエンドツーエンドのオーナーです。すなわち、どのモデルが利用可能か、どう選択されるか、顧客体験の健全性と接続性、そしてゲートウェイサービスのサーフェス（プロンプト、内部イベント、AIGW 課金）です。Customer zero、SaaS、Self-Managed、Dedicated にまたがる 1 つのフルスタックチームです。

私たちは、[AI Model Services グループ](/handbook/product/categories/#ai-model-services-group)に属する製品カテゴリの、すべてのバックエンド領域に責任を持ちます。このグループは、[AI Powered ステージ](/handbook/product/categories/#ai-powered-stage)として [DevOps ライフサイクル](/handbook/product/categories/#devops-stages)に含まれます。製品の方向性は [Category Direction, AI Model Services Management](https://about.gitlab.com/direction/ai-powered/custom_models/)ページにあり、私たちが扱う機能は[グループ別機能ページ](/handbook/product/categories/features/#custom-models)に記載されています。

## 組織 {#organisation}

このグループは 3 つの機能チームに編成されています。各機能チームは、その領域における Requests for Help（RFH）やサポートエスカレーションを含め、自らのスコープをエンドツーエンドで所有します（[カスタマーサポート](#customer-support--requests-for-help)を参照）。Staff Engineer は、必要に応じて複数の機能チームをサポートすることが期待されます。

### Model Selection {#model-selection}

`.com` とセルフホストにまたがって、どのモデルが利用可能か、そしてそれらがどう選択されるかを所有します。

| スコープ | |
| --- | --- |
| モデルライフサイクル | Customer Zero、`.com`、Self-Managed、Dedicated にまたがるモデルの追加／削除 |
| 選択エンジン | Unit Primitives、大型／小型モデル、エージェント |
| 選択 UI | Customer zero、SaaS、Self-Managed、Dedicated |
| サポート | 新たに追加されたモデルのプロンプト、評価（eval）、ドキュメント |

Model Evaluation Infra からの評価結果は、両グループ間の共有レビューケイデンスを通じて選択の意思決定に反映されます（[私たちのスコープ外にあるもの](#what-falls-outside-our-scope)を参照）。

### Health & Connectivity {#health--connectivity}

診断サーフェスと、より広い範囲の顧客向けセットアップおよび接続性の問題を所有します。

| スコープ | |
| --- | --- |
| 診断 | Duo Health Check の診断サーフェス |
| セットアップと設定 | 顧客のセットアップと構成 |
| 接続性 | GitLab／AIGW／Models／DWS にまたがる接続性 |
| オペレーション | デバッグ、バージョンドリフト、関連するサポートエスカレーション |
| LLMOps の拡張 | モニタリング、オブザーバビリティ、LLM パフォーマンスの追跡、エラーの特定、そして将来的なモデル接続性の最適化 |

「Health」は意図的に広く取られています。診断サーフェス *および* それらの診断で明らかにすべき障害モードの両方をカバーしており、診断を構築する人々が、その問題に対応する人々と同じになるようにしています。

### Gateway Services {#gateway-services}

ゲートウェイの上に位置するイベント駆動のサーフェス、すなわち流れ込むプロンプト、流れるテレメトリ、そして流れ出る課金／クレジットイベントを所有します。

| スコープ | |
| --- | --- |
| プロンプトレジストリ | ゲートウェイ上のプロンプト管理 |
| テレメトリ | 内部イベントとトラッキング |
| AIGW 課金 | 課金の AIGW 側、セルフホスト課金・SaaS 課金・オンデマンドクレジット・AWS Marketplace フローのためのメータリングと課金イベント |

> **課金の境界：** Gateway Services は課金の **AIGW 側**（メータリングと課金イベント）を所有します。購入とサブスクリプションの側、すなわち購買やプラン管理は、**Fulfillment** チームが所有します。
> **インストルメンテーションの境界：** Analytics Instrumentation は、ツール、内部イベント（Snowplow）、課金イベントのツール、そして Service Ping の収集を所有します。私たちは、ゲートウェイ／AIGW サーフェスのドメイン固有イベント、課金イベント、メトリクスを所有し、それらのツールを使って計測します。

### 機能チームへの編成方法 {#how-were-organised-into-functional-teams}

**Acting Engineering Manager：** Mohamed Hamda

**Engineering Manager & Engineers**

{{< team-by-manager-slug "mhamda" >}}

**Staff Engineer（クロスチーム）：** Manoj M J は機能チームを横断して貢献し、最も必要とされる場所でイニシアチブを引き受けます。

| 機能チーム | メンバー |
| --- | --- |
| Model Selection | Julie Huang; Manoj M J（サポート） |
| Health & Connectivity | Cindy Halim, Newick Lee; Manoj M J（メインチーム） |
| Gateway Services | Patrick Cyiza; Manoj M J（サポート） |

### ステーブルカウンターパート {#stable-counterparts}

他の機能チームの以下のメンバーが、私たちのステーブルカウンターパートです。

| **名前** | **ロール** |
| --- | --- |
| Sam Wiskow | [Principal Product Manager](/job-description-library/product/product-manager/) |

## 私たちのスコープ外にあるもの {#what-falls-outside-our-scope}

組織内外のチームにとって境界を明確にするため、以下の領域はカウンターパートチームが所有します。作業がこれらの領域に触れる場合は、記載のオーナーを関与させてください。

| 領域 | オーナー | AI Model Services との関係 |
| --- | --- | --- |
| サブスクリプションの購入／購買フロー、プラン管理 | Fulfillment | Gateway Services のカウンターパート。私たちは AIGW 側の課金／メータリングを所有し、Fulfillment は購買とサブスクリプションを所有します。 |
| プロダクトアナリティクスのツールとインストルメンテーション | [Analytics Instrumentation](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/) | Gateway Services のカウンターパート。私たちは内部イベントとトラッキングに Analytics Instrumentation のツールを使用します。 |
| 基盤となるゲートウェイインフラ、ルーティング、ストリーミング、セルフホスト AIGW | AI Platform Engineering (Duo Service Infra) | AI Platform Engineering はインフラとしてのゲートウェイを所有し、私たちはその上で動作する顧客向けのサービスサーフェスを所有します。 |
| モデル評価インフラ、サービスとしての CEF、ベンチマークパイプライン | AI Platform Engineering (Model Evaluation Infra) | AI Platform Engineering は評価インフラを運用・保守し、私たちはモデル選択を推進するためにその結果を利用します。 |

## 私たちへの連絡方法 {#how-to-reach-us}

- Issue トラッカー：[`~group::ai model services`](https://gitlab.com/dashboard/issues?sort=title_asc&state=opened&label_name[]=group::ai+model+services)
- Slack チャンネル：[#g_custom_models](https://gitlab.enterprise.slack.com/archives/C06DCB3N96F)
- ラベル購読：[`~group::ai model services`](https://gitlab.com/groups/gitlab-com/-/labels?subscribed=&search=group%3A%3Aai+model+services)

### 組織ラベル {#organisational-labels}

AI Model Services グループが所有する Issue には、必要に応じて以下のラベルを付けます。

- `~"group::ai model services"`
- `~"devops::ai-powered"`
- `~"category:ai gateway services"`
- `~"category:model selection"`
- `~"category:health & connectivity"`
- `~"category:health & connectivity"`
加えて、Issue には関連する `~type:` とサブタイプのラベルを含めます。

## 私たちの働き方 {#how-we-work}

私たちの運用フレームワークは、オーナーシップを可視化し、進捗についてチームが誠実であり続けられるようにし、優先順位が妥当でないときに反論できる余地を生み出します。これらを、官僚主義を加えることなく実現します。

### 直接責任者（DRI） {#directly-responsible-individuals-dri}

チームが現在取り組んでいるすべての Issue、機能、バグ修正、イニシアチブには、名前の付いた単一の **DRI** がいます。DRI は必ずしもすべての作業を行う人ではなく、それを前進させ、ブロックされない状態に保つ責任を持つ人です。

DRI であることは、次のことを意味します。

- あなたはタスクだけでなく **成果** を所有します。行き詰まっているなら、尋ねられるのを待たずに自分から声を上げます。
- 少なくとも週に 1 回、計画用 Issue のステータスを更新します。
- 作業を委任できますが、説明責任はあなたに残ります。
- スコープ、優先順位、タイムラインが妥当でない場合は、理由を明確に説明したうえで反論できます（そしてそうすべきです）。

DRI の割り当て方法：

- **新しい Issue：** 週次同期で議論し、誰かが立候補するか提案されます。誰も立候補しない場合は、その理由を議論します。実は優先事項ではないのかもしれませんし、チームが過負荷なのかもしれません。
- **RFH とエスカレーション：** 関連する機能チームのトリアージ DRI が、オーナーシップを引き受けるか、コンテキストとともに明示的に引き継ぎます。
- DRI の割り当ては、誰が何を所有するかの唯一の信頼できる情報源であるチームの計画用 Issue で追跡されます。

DRI の再割り当ては、政治的なイベントではなく、通常の負担の少ない対応です。それは（自然な成り行きではなく）**明示的に** 行い、新しい DRI がゼロから始めずに済むだけの十分なコンテキストを引き継ぐ必要があります。

### 週次ステータス更新 {#weekly-status-updates}

各アクティブな DRI は、チームの計画用 Issue に短い非同期の更新を投稿します。数行であり、長編小説ではありません。

- 今週前進したこと
- ブロックされていることと、必要なもの
- 来週取り組むこと

例：

---

**非同期ステータス更新 YYYY-MM-DD**

**Issue タイトル（リンク）**

- 進捗：...
- ブロッカー：...
- 現在のマイルストーンへの確信度：🟡 やや確信あり

**Issue タイトル（リンク）**

- 進捗：...
- ブロッカー：...
- 現在のマイルストーンへの確信度：🟢 非常に確信あり

**確信度のキー：** 🔴 確信なし · 🟡 やや確信あり · 🟢 非常に確信あり

---

計画用 Issue 上の非同期更新がデフォルトであり、すべてのアクティブな作業の状態を確認できる唯一の場所です。既存のエンジニアリング同期は、主にブロッカーについて手を挙げるために使われます。出席は任意であり、参加できなくても（たとえばタイムゾーンの都合で）他に何も変わりません。

### 早めに手を挙げる {#raising-hands-early}

行き詰まっている、過負荷である、あるいは作業が予想より大きいと気づいたら、手を挙げてください。これは健全なチームの運営方法であり、失敗の兆候ではありません。

- 週次更新でフラグを立てます。
- 明確な依頼とともに Slack でチームにメンションします。「X について手伝ってほしい」または「Z なので Y を引き継いでくれる人が必要」のように伝えます。
- ブロックされている項目は、週次同期で最初に議論します。

### 反論すること、そして量より質 {#pushing-back-and-quality-over-quantity}

チームには、現在の優先順位に沿わない作業や、品質を損なう作業に対して反論する権限があります。

- 反論には **理由** を添えます（「私たちは X と Y にコミットしているので、このマイルストーンではこれを引き受けられません」）。
- 依頼した人ではなく、作業に向けて反論します。
- 意思決定の記録が残るように文書化します（Issue へのコメントで十分です）。

私たちは、既存のモデルや構成が堅牢になるまで、新しいモデルや構成を追加するプレッシャーに抵抗します。新しいモデルのオンボーディングは、軽量なレディネスチェックを通ります。

1. ドキュメントは完成しているか？

1. 既知の問題は解決されているか？

1. サポートはチケットに対応できる体制になっているか？

「これはまだ追加しません。まず先に正しくすべきことはこれです」は、有効で奨励される回答です。

### ケイデンス {#cadence}

| アクティビティ | 頻度 | オーナー |
| --- | --- | --- |
| 週次同期（ブロッカーのレビュー、DRI の割り当て） | 週次 | EM |
| 計画用 Issue へのステータス更新 | 週次（非同期） | 各アクティブな DRI |
| 新しい RFH／エスカレーションのトリアージ | 継続的 | 機能チームごとのトリアージ DRI |
| プロセスの健全性に関するレトロスペクティブ | 月次 | チーム |

## エピックと Tech Lead を使った作業のスコーピング {#scoping-work-using-epics-and-tech-leads}

エピックは、単一の Issue より大きいあらゆる作業項目、すなわち新機能、複雑なリファクタリング、バグに対するスコープの主要な定義です。エピック内の Issue が作業項目の全スコープを構成します。それらがすべてクローズされると作業は完了し、エピックはクローズされます。エピックは明確な改善を加えるイテレーションを内包すべきですが、エピックが必ずしも機能全体を表すわけではありません。機能全体には複数のエピックが必要になることもあります。

エピックによって定義された作業の技術的オーナーシップは、エピックにアサインされ、スコープが正しいことを保証するエンジニアである **Tech Lead** に委任されます。Tech Lead は EM、PM、他のエンジニアと協働します。チームのどのエンジニアも、Tech Lead 自身を含め、Kanban プロセスを使って自分自身をアサインし、エピック内の Issue に取り組めます。

## チームのマイルストーン計画プロセス {#team-milestone-planning-process}

AI Model Services は、[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)と[クロスファンクショナルな優先順位付け](/handbook/engineering/workflow/cross-functional-prioritization/)に従います。チームは計画用 Issue とボードを使って計画プロセスを管理します。これを容易にするための[計画自動化](https://gitlab.com/gitlab-org/ai-powered/custom-models/custom-models/-/blob/main/doc/planning/index.md)スクリプトが利用できます。

各マイルストーンの[計画用 Issue](https://gitlab.com/groups/gitlab-org/-/epics/13440)は PM が作成し、PM、EM、ステーブルカウンターパートの間で今後の作業を調整するために使われます。

各マイルストーン中に、次のマイルストーンの計画を完了します。

1. 計画用 Issue とボードの作成（EM または PM）
1. [自動化](https://gitlab.com/gitlab-org/ai-powered/custom-models/custom-models/-/merge_requests/95)による毎週のリファインメント Issue の作成
1. マイルストーンの候補 Issue の特定と計画ボードへの追加（PM、EM）
1. チームメンバーのキャパシティプランニング（EM）
1. ウェイトを使った工数の見積もり（エンジニアと EM）
1. 計画ボードを確定するための合同計画セッション（PM、EM）
1. エンジニアへの作業の割り当て、`~Deliverable` ラベルの追加、計画用 Issue の更新（EM）

### 計画用 Issue {#planning-issue}

毎月、PM が自動化と [AI Model Services Planning テンプレート](https://gitlab.com/gitlab-org/ai-powered/custom-models/custom-models/-/blob/main/.gitlab/issue_templates/milestone-planning-template.md)を使って計画用 Issue を作成します。これは特定のマイルストーンについての計画チームメンバー（PM、EM）の議論の場であり、計画ボードとビルドボードにリンクします。

### 計画ボード {#planning-board}

[計画ボード](https://gitlab.com/groups/gitlab-org/-/boards/7762631?milestone_title=17.7&label_name[]=group%3A%3Acustom%20models)は各マイルストーンについて PM が作成し、カテゴリ別に厳選された Issue のリストです。Issue で過負荷になることがあり、超過分は計画コール中に次のマイルストーンまたは Next 1-3 Milestones ボードに移動されます。

PM は `~workflow::planning breakdown` で Issue にマークを付け、EM に対してエンジニアに Issue の説明をレビューし、それが明確で開発の準備ができていることを確認するよう依頼するシグナルを送ります。エンジニアはその後ウェイトをアサインし、`~workflow::ready for development` ラベルを適用します。

### 開発準備完了ステータス {#ready-for-development-status}

作業の準備ができた Issue には `workflow::ready for development` のラベルが付けられます。このラベルが付いた Issue のみが、Deliverable としてエンジニアにアサインされるべきです。調査が必要な場合は `~spike` ラベルがアサインされます。スパイクのスコープは明確に記載し、その成果はコードまたはリファインメント済みの Issue になることがあります。

### キャパシティプランニング {#capacity-planning}

EM は、チームのキャパシティを計算し、優先順位に基づいてリリースに作業レーンを割り当てる方法を維持します。EM は計画用 Issue にチームのキャパシティと DRI を投稿します。

### ビルドボード {#build-board}

EM は、前のマイルストーンの遅れ、PM の好み、ウェイト、優先順位に基づいて[計画ボード](#planning-board)から Issue を選びます。EM はその後リリース内の各 Issue に `~Deliverable` ラベルを適用し、それをエンジニアにアサインします。Issue はリリース全体を通じてビルドボードで追跡されます。

### say-do ratio（言ったことを必ずやる比率） {#say--do-ratio}

say-do ratio（言ったことを必ずやる比率）は `Completed Issues / Assigned Issues` を使って計算します。

- `~Deliverable` ラベルとともにビルドボードに追加された Issue が、アサインされた Issue です。
- マイルストーンの終わりまでにクローズされた Issue が、完了した Issue です。

### Issue ウェイト {#issue-weights}

各 Issue には、それをクローズするための作業の見積もりとしてウェイトがアサインされます。ウェイト 1 はおおよそ 2 営業日分の工数です。Issue は一般にウェイト 3 を超えてウェイト付けされません。より大きなウェイトは、その Issue をさらに分解すべきであることを示します。

### 計画ボードとデリバリーボード {#planning-and-delivery-boards}

[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)のすべてのワークフローステータスが有効です。[Next 1-3](https://gitlab.com/groups/gitlab-org/-/boards/7472817?milestone_title=Next%201-3%20releases&label_name[]=group%3A%3Acustom%20models)と [Next 4-6 milestones](https://gitlab.com/groups/gitlab-org/-/boards/7472821?milestone_title=Next%204-6%20releases&label_name[]=group%3A%3Acustom%20models)ボードには、リファインメントが必要な Issue や作業の準備ができた Issue が置かれます。

| ボード | フィルター | カラム |
| --- | --- | --- |
| 計画ボード | マイルストーン、 `~group::ai model services` | `~type::bug`, `~type::maintenance`, `~type::feature` |
| ビルドボード | マイルストーン、 `~group::ai model services`, `~Deliverable` | `~workflow::ready for development`, `~workflow::in dev`, `~workflow::in review`, `~workflow::awaiting security release`, `~workflow::blocked` |
| Next 1-3 Milestones | `%Next 1-3 Milestones` | `~workflow::problem validation`, `~workflow::design`, `~workflow::solution validation`, `~workflow::planning breakdown`, `~workflow::ready for development` |
| Next 4-6 Milestones | `%Next 4-6 Milestones` | Next 1-3 Milestones と同じ |

### Issue マイルストーン {#issue-milestones}

- Issue は、取り組む予定であるか現在取り組まれている場合、現在または次のマイルストーンにアサインされます。
- Issue に取り組む予定がない場合は `%Backlog` がアサインされますが、コミュニティからの貢献によって対応される可能性はあります。
- `%Awaiting Customer Feedback` は、顧客の関心を待ちながら取り組まれる可能性があります。

[Issue トリアージレポート](https://gitlab.com/gitlab-org/quality/triage-reports/-/issues/17099)は、マイルストーンのアサインが必要な Issue を強調表示します。

## カスタマーサポートと Requests for Help {#customer-support--requests-for-help}

顧客（既存および見込み）とのコールをより適切にサポートするため、AI Model Services はカスタマーサポートのリクエストを優先するエンジニアを配置し、負荷と知識がチーム全体で共有されるようにします。

**RFH は、それが属するスコープの機能チームが所有します**。Gateway Services はゲートウェイの RFH を、Health & Connectivity はセットアップ／接続性の RFH を、というように処理します。各機能チームは **トリアージ DRI** をアサインし、その DRI が RFH を解決まで推進するか、コンテキストとともに明示的に引き継ぎます。サポートリクエストは 24 時間以内に確認します。

顧客のために支援を依頼するには、[支援依頼 Issue](https://gitlab.com/gitlab-com/request-for-help/-/issues/new?description_template=SupportTemplateRequest-SelfHostedModels)を作成し、[#g_custom_models](https://gitlab.enterprise.slack.com/archives/C06DCB3N96F)で共有してください。同じチャンネルで他のチームメンバーに支援を求めることをためらわないでください。

### サポートにおけるトリアージ DRI の責任 {#responsibilities-of-the-triage-dri-in-support}

- [Requests for Help](https://gitlab.com/gitlab-com/request-for-help/-/issues/?sort=created_date&state=opened&label_name%5B%5D=group%3A%3Acustom%20models&first_page_size=20)をトリアージします。
- [#g_custom_models](https://gitlab.enterprise.slack.com/archives/C06DCB3N96F)と [#custom_model_rfh](https://gitlab.enterprise.slack.com/archives/C0B4URWF2PN)で受信するリクエストをモニタリングします。
- 支援依頼 Issue が作成されていることを確認します。
- Slack でサポートの質問に回答し、可能な限りドキュメントへ誘導します。
- 必要なときに Solution Architects や Sales 担当者が主導する顧客コールに参加し、解決するかサポートエンジニアに引き継ぐまで顧客とのコミュニケーションを所有します。
- 成果に基づいて行動します：
  1. SA と顧客がより自立できるようドキュメントを追加できるか？
  1. より良いツールが役立つか？ 必要な変更を記載した Issue を作成します。
  1. 私たちが見逃したバグだったか？ 次回はどう回避するか？
- 不在になる場合は事前に EM に通知します。
- 必要なコンテキストをサポートの次のエンジニアに引き継ぎます。

サポートを担当するエンジニアに期待され **ない** ことは次のとおりです。

- 希望する勤務時間外に対応可能であること。ただし一部のリクエストは緊急であり、翌営業日の最優先で取り組むべきです。そうした状況では EM と PM に相談してください。
- 特定のケースで合意した場合を除き、顧客コールを主導すること。
- 特定のケースで合意した場合を除き、デモを行うこと。

## コミュニケーション {#communication}

AI Model Services は以下のガイドラインに基づいてコミュニケーションを行います。

1. 同期ミーティングよりも常に非同期コミュニケーションを優先します。
1. 非同期が非効率だと判明したときは、[同期コール](#ad-hoc-sync-calls)の設定をためらわないでください。ただし、チームメンバーと共有するために録画するようにします。
1. [デフォルトで透明性](/handbook/security/transparency-by-default/)。
1. 仕事関連のコミュニケーションの主要チャンネルは [#g_custom_models](https://gitlab.enterprise.slack.com/archives/C06DCB3N96F) Slack チャンネルです。
1. 内部のチーム Issue とプロジェクトは [`gitlab-org/ai-powered/custom-models`](https://gitlab.com/gitlab-org/ai-powered/custom-models)の下に名前空間化されています。

## メンションの確認 {#acknowledgement-of-pings}

Slack または GitLab で名前を指名してメンションされた場合は、スレッドへのコメントまたは絵文字で確認してください。

## 休暇 {#time-off}

チームメンバーは、[有給休暇（Paid Time Off）](/handbook/people-group/time-off-and-absence/time-off-types/)を「Workday」Slack アプリに追加し、EM がキャパシティプランニング中に正しい休暇日数を使えるようにします。可能な場合は、マイルストーン 1 つ分前もって休暇を追加してください。

直前の計画外の PTO が必要になることは常にあり得ます。必要な休暇は取得してください。ただし Workday に入力し、できるだけ早く EM に伝えてください。

## アドホックな同期コール {#ad-hoc-sync-calls}

私たちはデフォルトで非同期コミュニケーションを使って運用します。同期での議論が有益なときもあり、チームメンバーには必要に応じて必要な人々と同期コールをスケジュールすることを推奨します。

## ブログ記事 {#blog-posts}

AI Model Services チームメンバーが執筆したブログ記事：

- [GitLab Duo の開発：AI モデルを大規模に検証・テストする方法](https://about.gitlab.com/blog/2024/05/09/developing-gitlab-duo-how-we-validate-and-test-ai-models-at-scale/)、[@susie.bee](https://gitlab.com/susie.bee)
- [GitLab Duo Self-Hosted：データプライバシーのために構築されたエンタープライズ AI](https://about.gitlab.com/blog/2025/02/27/gitlab-duo-self-hosted-enterprise-ai-built-for-data-privacy/)、[@susie.bee](https://gitlab.com/susie.bee)
- [スピードとガバナンスの両立：GitLab Duo に Model Selection が登場](https://about.gitlab.com/blog/speed-meets-governance-model-selection-comes-to-gitlab-duo/)、[@susie.bee](https://gitlab.com/susie.bee)
