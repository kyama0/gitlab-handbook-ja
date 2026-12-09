---
title: "Secrets Manager グループ"
description: "Application チームと OpenBAO チームを扱う、GitLab Secrets Manager グループのハンドブックページ"
upstream_path: /handbook/engineering/development/sec/security-platform/secrets-manager/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T14:03:09+02:00"
translated_at: "2026-12-09T13:05:28+00:00"
translator: codex
stale: false
---

Secrets Manager グループは、[Security Platform ステージ](/handbook/engineering/development/sec/security-platform/)の一部です。FY27 の Sec 再編以前は Pipeline Security という名称で、現在は 1 人の Engineering Manager、Connor Fleming（`@cfleming3`）の下で、2 つの機能別チームとして編成されています。

| チーム | Tech Lead | ラベル |
| --- | --- | --- |
| [Secrets Manager (Application)](application/) | Erick Bajao（`@iamricecake`） | `group::secrets manager application` |
| [Secrets Manager (OpenBAO)](openbao/) | Fabien Catteau（`@fcatteau`） | `group::secrets manager openbao` |

以下のページは両チームで共有しています。


## ビジョン

私たちは、ソフトウェアサプライチェーンのプロセスにセキュリティを提供し、パイプラインとジョブへの適切なレベルの可視性を確保します。これにより、組織は CI パイプラインを安全に運用できます。

私たちのチームは、以下のカテゴリーの提供を担当しています：

- [Secrets Management](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/secrets_management/)
- [Artifact Security](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/artifact_security/)

## ミッション

私たちのミッションは、組織に、運用効率が高く非常にセキュアな方法で、大規模に安全なパイプライン運用を可能にする機能を提供することです。

## パフォーマンス指標 {#performance-indicators}

私たちは、[プロダクトパフォーマンス指標](https://internal.gitlab.com/handbook/company/performance-indicators/product/)を使って、私たちが貢献する価値を測定します。PI プロセスの目標の 1 つは、製品チームとして、将来の成功の前兆となる先行指標を改善するための戦略的・運用的な改善に集中していることを確保することです。
<!-- Our current PI for the Pipeline Security group is still to be determined. [View Sec Section performance indicators (internal handbook)](https://internal.gitlab.com/handbook/company/performance-indicators/product/sec-section/).-->

## チームメンバー

以下の人々が Software Supply Chain Security:Pipeline Security グループの常任メンバーです：

{{< engineering/stable-counterparts role="Software Supply Chain Security:Pipeline Security" >}}

## ステーブルカウンターパート {#stable-counterparts}

私たちの Stable Counterpart を見つけるには、Pipeline Security の[製品カテゴリーリスト](/handbook/product/categories/#pipeline-security-group)を参照してください。

## JTBD

現在の [JTBD とジョブステートメントのリスト](/handbook/engineering/development/sec/security-platform/secrets-manager/jtbd/#jobs-to-be-done)を閲覧し、貢献できます。

## テクノロジー

ほとんどの GitLab バックエンドチームと同様に、私たちはメインの [GitLab アプリ](https://gitlab.com/gitlab-org/gitlab)で Rails での作業に多くの時間を費やします。Docker と Kubernetes への精通も私たちのチームでは役立ちます。

## 共通リンク

- [Issue トラッキングボード](https://gitlab.com/groups/gitlab-org/-/boards/364216?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=group::pipeline+security)
- [Issue バックログ](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=group%3A%3Apipeline%20security)
- [Slack チャンネル](https://gitlab.slack.com/archives/g_pipeline-security)
- [グループの方向性ページ](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/)
- [GitLab Unfiltered YouTube プレイリスト](https://www.youtube.com/playlist?list=PL05JrBw4t0Kq53VUOvTk3VdXN79PA0SXT)

## 私たちのリポジトリ

- [GitLab](https://gitlab.com/gitlab-org/gitlab)

## 私たちの働き方

### 計画

#### 一般的な計画

PM、EM、Product Design は共同で計画を立てます。それぞれの担当範囲は次のとおりです。

- PM は課題と成果を担当します。具体的には、顧客の課題、事業上の根拠、リリース後の利用定着です。
- EM はデリバリーを担当します。優先事項をタスクに分けて各タスクに担当者、受け入れ基準、期日を設定し、キャパシティとスケジュールを管理して、他チームとの依存関係を調整します。
- Product Designer はプロトタイプから本番コードの UI コンポーネントまで、ユーザー体験を担当します。

計画は主にリリース計画 Issue（下記）を使って非同期で進め、必要に応じて週次の 1:1 やチームミーティングでも議論します。こうすることで依存関係に早く対処でき、Product、Design、Engineering がロードマップについて認識を揃えられます。

#### リリース計画 Issue

私たちは[リリース計画 Issue](https://gitlab.com/gitlab-org/ci-cd/pipeline-security-group/-/issues/new?issuable_template=ReleasePlan)を使って、各マイルストーンでのリリースレベルの優先事項を計画します。この Issue は、成果物、キャパシティ、チームメンバーの休暇などを強調するために使用されます。これにより、チームメンバーとマネージャーは、各リリースで達成しようとしていることを高レベルで把握でき、情報を収集する中心的な場所として機能します。この計画 Issue はマイルストーンが始まると静的になり、マイルストーンへの変更（例： 開始後により高優先度の項目がマイルストーンに追加され、計画された Issue が削除される）を反映するために更新されないことに注意することが重要です。これにより、レトロスペクティブ Issue の一環として、ベースラインの計画と最終リリースを比較できます。

#### Issue の重み付けと洗練 {#issue-weighting-and-refinement}

Issue を `workflow::planning breakdown` ステータスから `workflow::ready for development` ステータスに移動できる前に、Issue に 0 より大きい重みが適用されていなければなりません。

私たちは 2 ステップの見積もりプロセスを適用します：

- フェーズ 1：概算。複数のマイルストーンを見越してキャパシティに応じた計画を立てられるよう、EM が各 Issue に概算のウェイトを設定し、PM と合意した優先順位に従って特定のマイルストーンに割り当てます。
- フェーズ 2： 洗練／検証された見積もり。エンジニアは、Issue のスケジュールされたマイルストーンに先立つマイルストーンの最初の 2 週間に、見積もり重みを洗練・調整（必要であれば）するために割り当てられます。

このフェーズ分けされたプロセスの意図は、アジャイルな計画を可能にし、各マイルストーンを通じて Issue を調査・洗練するために必要な頻繁なコンテキストスイッチの負担をエンジニアから減らすことです。さらに、これはグループの方向性についてチームに四半期ごとの先読みを提供します。

洗練プロセス中の詳細な実装プランの作成支援については、私たちの [Issue リファインメント用 AI プロンプト](/handbook/engineering/development/sec/security-platform/secrets-manager/ai-prompts/#issue-refinement)を参照してください。

#### 実装テンプレート {#implementation-template}

洗練プロセス（フェーズ 2）中、Issue は一貫性と明確さを確保するために [GitLab 実装 Issue テンプレート](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Implementation.md)を使用しなければなりません。このテンプレートは以下を強調します：

- **なぜこの作業を行うのか**： 解決される問題の明確な明示。「何を」と「なぜ」の両方を含む
- **非機能要件**： 必要であれば、ドキュメント、フィーチャーフラグ、パフォーマンス、テストなどの項目に関する詳細
- **Implementation Plan（実装計画）**： 詳細な技術的アプローチと実装ステップ
- **Verification Steps（検証手順）**： 実装を検証するための段階的な手順

Issue を洗練する際、エンジニアは以下を行うべきです：

1. Issue の説明で実装テンプレートの構造を使う
2. すべてのセクションが関連情報で完成していることを確保する
3. どのエンジニアでもアプローチを理解してすぐに開発を開始できるよう、十分な詳細を提供する
4. 信頼できる唯一の情報源として、必要なすべての情報を（コメントではなく）Issue の説明に含める。コメントは必要に応じて追加のコンテキストのために使うべき。

この標準化されたアプローチは明確さを向上させ、洗練の時間を減らし、すべてのチームメンバーが実装 Issue に対して一貫した期待を持つことを確保します。

#### Issue の重みシステム {#issue-weight-system}

Issue の重みは、以下の基準における複雑さに基づいて決定されます：

- コード変更 - 必要なコード変更を行うのはどれだけ難しいか？
- 他チームとのやりとりと依存 - 他チームとのやりとりはどれだけ必要か？
- 本番への道筋 - コード変更を安全に本番環境に投入するために何をする必要があるか（例： フィーチャーフラグ、後方互換性など）？
- パフォーマンスへの影響 - システムで高いパフォーマンスを維持するために何が必要か？

これらの基準に基づき、Issue は以下の重みのいずれかを持てます：

| 重み | 説明  |
| --- | --- |
| 1: Trivial | 非常によく理解されている Issue。正確な解決策がすでに分かっており、単純明快である。変更範囲は非常に隔離されている。<br><br>例は、ドキュメントの更新、単純な回帰、数行のコードで修正できるバグや技術的負債。 |
| 2: Small | よく理解されており、概略の解決策がある Issue。驚きは予想されない。他のチームや人々との調整は不要。<br><br>例は、既存のデータや機能を公開する新しい API エンドポイントのような単純な機能、または通常のバグやパフォーマンス Issue。 |
| 3: Medium | よく理解されており、概略の解決策がある Issue。これらの Issue は、フィーチャーフラグのように、リリースのために外部チームの関与や調整を必要とする。<br><br>例は、バックエンドとフロントエンドのコンポーネントを持つ可能性のある通常の機能、またはほとんどのバグやパフォーマンス Issue。 |
| 5: Large | 複雑であることが分かっている Issue。解決策が概略されている。対処すべき主要なエッジケースが多数ある。驚きが予想される。他のチームとの広範な調整が必要。慎重なリリースプロセスを考慮する必要がある。これらの Issue は、悪影響を与えるパフォーマンスへの影響や壊滅的な障害の可能性がある。また、複数のコンポーネント（backend、frontend、gitaly、workhorse、runner など）に関わるか、コンポーネント間のやりとりを変更する可能性がある。<br><br>例は、後方互換性を必要とする API コントラクトを変更する Issue、安全にリリースするために複数のフィーチャーフラグを必要とするもの。チームが既存の専門知識や知識を持たない Issue、またはチームが通常作業しないコンポーネントの変更を必要とする Issue でもあり得る。 |
| 8: Unknown | 重み 8 の Issue はスケジュールされず、代わりにより小さな Issue に分解するためにさらに調査されるべきである<br><br>例は、よく理解されていない、または容易に再現できないバグ、提案された解決策のないバグや機能。 |

Issue の重みを 1 日以内に判断できない場合は、詳細な調査のために別の[調査 Issue](/handbook/engineering/development/sec/security-platform/secrets-manager/#technical-investigation)を作成します。

#### デザインと開発のコラボレーション

Issue がデザイン提案を必要とする場合、私たちは[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)に従います。デザインと開発は最初から協働して、Issue が私たちの [MLP ガイドライン](/handbook/product/product-principles/#the-minimal-lovable-product-mlp)に従いつつ、価値と使いやすい体験を提供することを確保すべきです。

SSOT を維持するため、デザインと開発には同じ Issue を使うべきです。これにより、両チームの重複作業が減ります。プロダクトデザイナーは [UX 完了の定義](https://docs.gitlab.com/development/contributing/merge_request_workflow/#definition-of-done) テンプレートを使って、Issue が製品開発フローのどこに位置するかを明確に示すべきです。これが実践されている例は https://gitlab.com/gitlab-org/gitlab/-/issues/33418/ です。

デザインが完了し、適切なワークフローラベルが適用されたら、デザイン、品質、開発（FE、BE、EM を含む）は、必要であれば、実装のために Issue をさらに分解するために協働すべきです。

#### 技術調査 {#technical-investigation}

洗練のプロセスの中で、新しい機能が[ブループリント](https://gitlab.com/gitlab-com/gl-infra/readiness/-/blob/master/doc/workflow.md)を必要とすることを発見したり、メンテナーからのインプットが問題のスコープを縮小し、機能のパフォーマンスを確保し、および／または将来の技術的負債を減らすのに役立つとチームが感じたりすることがあります。これが起きると、チームは調査のための技術調査 Issue を作成します。この Issue は 1 人のチームメンバーに割り当てられます。そのチームメンバーは、問題へのアプローチを明確にするドキュメント、概念実証、または他の成果物を作成するために最小限の時間（理想的には 5 営業日未満）を費やすべきです。これは、情報を収集し、他者と解決策を検証し、実行のための計画を提案するのに役立ちます。そのチームメンバーは、機能の作業を開始する前に、技術調査 Issue で概説された具体的な質問に答えます。このプロセスは[スパイク](/handbook/product/product-processes/#spikes)の概念に類似しています。

可能な場合、割り当てられたチームメンバーには、別の開発者と調査と結果の公開でペアを組むために同期の時間をスケジュールすることが奨励されます（技術調査 Issue の例 [gitlab#336617](https://gitlab.com/gitlab-org/gitlab/-/issues/336617)）。デフォルトでは技術調査 Issue は重み 2 で、開始からデータの提示まで 3 営業日にタイムボックスします。チームメンバーはこの重みおよび／または時間枠を裁量で変更できます。

調査がデリバリーを圧迫しないよう、各マイルストーンに割り当てる技術調査 Issue は 2 件までとします。

#### Issue の分割

Issue が複数のコンポーネント（例： ~frontend、~backend、~documentation）を持つ場合、別々の実装 Issue に分割すべきです。これらの Issue を作成する際、Issue は `Frontend: [Issue title]` または `Backend: [Issue title]` というタイトルにし、一方が他方をブロックしている場合は `blocked by` とマークすべきです。元の Issue は機能に関するすべての議論を保持し、実装 Issue は行われた作業を追跡するために使われます。Issue を分割することで、いくつかのメリットがあります：

1. Issue ごとに DRI が 1 人だけになる。
1. ワークフローラベルとヘルスステータスがより関連性を持つ。
1. より正確に Issue を重み付けできる。
1. 1 つの実装を別の実装のブロッカーとしてマークできる。
1. 各機能グループがどの作業を取り上げられるかが見やすくなる。
1. 複数のマイルストーンにまたがって機能作業をスケジュールできる。
1. チームメンバーが[グループワークフローボード](https://gitlab.com/groups/gitlab-org/-/boards/4876910?label_name[]=group%3A%3Apipeline%20security)から作業を選択する際、どの Issue がどのコンポーネントに関連するかが単純になる。

#### エラーバジェットの Issue

ステージグループの[エラーバジェット](/handbook/engineering/error-budgets/)は、顧客とインフラのパフォーマンスに影響を与えている Issue をグループが特定し、優先順位付けするのを助けるために確立されました。

[Pipeline Security グループのエラーバジェットダッシュボード](https://dashboards.gitlab.net/d/stage-groups-pipeline_security/stage-groups-pipeline-security-group-dashboard?orgId=1)は、Pipeline Security グループのエラーバジェット消費に寄与している Issue を特定するために使用されます。

Engineering Manager は、毎週エラーバジェットダッシュボードをレビューして、バジェットを超過しているかどうかを判断し、エラーバジェット消費に（もしあれば）何が寄与しているかを判断し、Product Manager の優先順位付けのために根本原因に対処する Issue を作成します。エラーバジェット消費に対処するために作成された Issue は、適切なラベルを使って作成され、私たちの[技術的負債プロセス](#prioritizing-technical-debt-and-deferred-ux)に従って優先順位付けされるべきです。

#### 技術的負債と Deferred UX の優先順位付け {#prioritizing-technical-debt-and-deferred-ux}

私たちは、[会社のガイダンス](/handbook/engineering/development/principles/#prioritizing-technical-decisions)に従って、技術的負債と [Deferred UX](/handbook/upstream-studios/operations/#ux-labels)の優先順位を決めます。これを効果的に管理するため、私たちは、取り組む準備ができている技術的負債、Deferred UX、機能メンテナンスの Issue を「~workflow::scheduling」列で追跡することにしました。Product が、これらの Issue が私たちの将来のベロシティに与える影響を踏まえて、優先順位を決めます。私たちは、各マイルストーンで重みベースのキャパシティの一定の割合（約 30%）を、技術的負債と Deferred UX の解消に充てるよう努めます。私たちはバグを負債とは見なさず、残りの重みベースのキャパシティの一環として優先順位付けします。

#### マイルストーンの成果物

Engineering Manager は、以下の基準を満たす Issue に `Deliverable` ラベルを適用します：

- ユーザーに見える価値を提供している
- Issue ボードの上部近くにある（高優先度）
- Issue がよく定義されている
- UX DoD が適用されている
- Issue が重み付けされている
- Engineering Manager が、割り当てられたマイルストーンで作業を完了するキャパシティがあると信じている
- チームが Issue をマイルストーンに受け入れ、~"workflow::ready for development" ステータスに移動した

#### 準備完了の定義 {#definition-of-ready}

チームが作業のために Issue をマイルストーンに受け入れる前に、以下の基準を満たさなければなりません：

- ~"type::feature" とラベル付けされた Issue は、よく記述された「なぜ」と顧客の問題を含む
- ~"type::bug" とラベル付けされた Issue は、再現手順を含む
- 必要であれば、デザインがデザインタブにある
- Issue が Software Supply Chain Security:Pipeline Security エンジニアによって取り組まれる場合、[重み](/handbook/engineering/devops/create/source-code/backend/#weighting-issues)を持つ
- デザイン提案が [UX 完了の定義（DoD）](https://docs.gitlab.com/development/contributing/merge_request_workflow/#definition-of-done)を満たす

#### ブロックの定義 {#definition-of-blocked}

`Canary` で検証できる前に別の Issue が完了することに依存する Issue は blocked と見なされ、`~workflow::blocked` ラベルが適用されるべきです。これらの Issue は、Issue の[関連 Issue セクション](https://docs.gitlab.com/ee/user/project/issues/related_issues.html#adding-a-related-issue)内でも blocked としてマークされるべきです。

#### フォローアップ Issue

私たちは、他の Issue のフォローアップであり、作成されたのと同じマイルストーンで取り組まれている Issue に `~follow-up` ラベルを追加するプロセスを活用しています。チームが作成して `~follow-up` とラベル付けする可能性のある項目の例には、機能のスコープクリープ、コードレビューからのブロックしないリクエスト、追加の UI ポリッシュ、行えるブロックしないリファクタリング、低優先度（P2 以下）のバグ修正などがありますが、これらに限りません。

#### リリース記事チェックリスト Issue

各マイルストーン中、私たちは[リリース記事チェックリスト](https://gitlab.com/gitlab-org/ci-cd/pipeline-security-group/-/issues/new?issuable_template=Release-Post-Issue) Issue を作成します。これは、チームの[リリース記事](https://docs.gitlab.com/development/documentation/release_notes/)の進捗を追跡するのに役立つようチームメンバーが使用します。私たちはチェックリスト Issue を使って、リリース記事のマージリクエストを実装 Issue へのリンク、更新されたドキュメントへのリンクと関連付け、どのエンジニアが各 Issue に取り組んでいるかをリストします。チェックリスト Issue は、このすべての情報を 1 か所で見られる場所を提供します。

### ワークフロー

特に以下に記載がない限り、Software Supply Chain Security:Pipeline Security グループは標準の[エンジニアリング](/handbook/engineering/workflow/)、[製品](/handbook/product-development/how-we-work/product-development-flow/)、[プロダクトデザイン](/handbook/upstream-studios/product-design/workflow/)のワークフローに従います。

#### 新しい作業の開始 {#starting-new-work}

Software Supply Chain Security:Pipeline Security のチームメンバーには、[私たちのマイルストーンボード](https://gitlab.com/groups/gitlab-org/-/boards/364216?label_name[]=group%3A%3Apipeline%20security&milestone_title=Started)で **_右から左へ_** 作業を探し始めることが奨励されています。これは _「右から引く（Pulling from the right）」_ としても知られています。チームメンバーがボード上で進められる Issue がある場合は、新しい作業を始める代わりにそれを行うべきです。これには、価値を加えて Issue をボード上で進められると感じる場合、チームメンバーが割り当てられていない Issue のコードレビューを行うことも含まれます。

具体的には、順番に以下を意味します：

- コードが staging、canary、または production に到達したことの検証を行う
- `workflow::in review` の Issue でコードレビューを行う
- `workflow::in development` 列にいる人のブロックを解除する
- そして最後に、`workflow::ready for development` 列から `Deliverable` を選ぶ。

このプロセスの目標は WIP を減らすことです。WIP を減らすことで、私たちは「Start less, finish more（始めることを減らし、完了させることを増やす）」を強いられ、サイクルタイムも短縮されます。エンジニアは、マージリクエストの DRI は **作成者** であることを念頭に置くべきです。チームワークの重要性を強調しているからといって、[DRI が私たちの価値観で奨励されている](/handbook/people-group/directly-responsible-individuals/#dris-and-our-values)という事実を薄めるべきではありません。

##### 取り上げる Deliverable Issue がもうない場合はどうするか？

チームメンバーが「右から引ける」`Deliverable` Issue がもうない場合、チームメンバーは以下のいずれかを行えます：

- `workflow::ready for development` と `SSCS::P2` ラベルの付いた Issue を引き受ける。
- 今後のマイルストーンに備えるのを助けるため、`workflow::planning breakdown` と `needs weight` ラベルの付いた Issue を洗練する。
- 興味のある技術的負債や手の届きやすい Issue に取り組む機会を持つ。これらの Issue は、成果物として計画されるほどの優先度がないことが多いため、エンジニアにはキャパシティがあるときにこれらの Issue にプロアクティブに取り組むことが奨励されます。

##### 優先順位

私たちは一連のラベルを使って、マイルストーンで最も優先度の高い Issue を示します。

- 当該マイルストーンの最優先事項は、`Deliverable` と `SSCS::P1` とラベル付けされた Issue です。
- `bug::vulnerability` ラベルの付いた `Deliverable` Issue もある場合、それらは他の成果物よりも最優先されるべきです。
- 私たちは `SSCS::P2` と `SSCS::P3` ラベルを使って、将来のマイルストーンの成果物のために計画された Issue を優先順位付けします。

チームメンバーが特定の Issue を `Deliverable` またはより高い優先度と見なすべきだと考える場合、議論して決定できる Issue で製品とエンジニアリングのマネージャーをピングすることが奨励されます。`Deliverable` ラベルの対象として検討されるには、Issue が重み付きで洗練されている必要があることに注意してください。

#### コードレビュー

私たちは[コードレビューガイドライン](/handbook/engineering/workflow/code-review/)に従い、リスクに基づいてコードをレビューします。レビュアーとメンテナーの組み合わせを固定せず、マージリクエストのリスクに応じて必要なレビューを決めます。

- 低リスクの変更は、GitLab Duo の指摘に対応し、必須チェックに合格すれば、人によるレビューを経ずにマージされます。
- 中リスクの変更には、1 人のレビュアーによるレビューが必要です。
- 高リスクの変更には、独立した 2 人目のレビュアーによるレビューが必要です。

`gitlab-org/gitlab` では、[MR Risk Labeler](/handbook/engineering/architecture/non-linear-productivity/mr-risk-labeler/) が各マージリクエストを評価し、その結果に応じた承認手順を適用します。リスクは対象プロダクトの種類ではなく、変更が及ぼし得る影響で決まるため、Secrets Manager の変更がすべて高リスクになるわけではありません。[`gitlab-org/gitlab` のルール](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/-/blob/main/instructions/278964/mr-risk-rules.yml)で常に高リスクと評価される変更の例は次のとおりです。

- データベースマイグレーション。
- ポリシーファイルやその他の認可関連ファイルの変更。
- シークレットの取り扱いの安全性を損なう変更や、トークンまたは認証情報をキャッシュする変更。

私たちの OpenBAO プロジェクトなど、ラベラーがまだ稼働していないプロジェクトでは、既存のレビュールールに従います。評価にかかわらず、人にレビューを依頼することもできます。

マージリクエストに人によるレビューが必要で、グループ外では把握しにくい背景知識が求められる場合は、Secrets Manager のチームメンバーに優先して依頼してください。Reviewer Roulette も引き続き利用できますが、任意です。

また、[GitLab のコードレビュープロセス](/handbook/engineering/workflow/code-review/#reviewer)にあるように、担当に割り当てられていなくてもチームメンバー同士でマージリクエストをレビューすることを推奨します。互いの作業をレビューすると、担当するプロダクト領域を理解でき、機能や修正を実装する際に必要な調査が減り、[同じ仕事を引き継げる人の数](https://en.wikipedia.org/wiki/Bus_factor)が増えます。ドラフトのマージリクエストでも早期レビューを頼みやすくなり、協働を通じて解決策を改善しながらチーム内で知識を共有できます。

##### UX レビュー

Product Designer は、自ら構築、変更する UI コンポーネントも含め、本番コードで実現するユーザー体験を担当します。ユーザーに見える変更を含むマージリクエストすべてに Product Designer のレビューが必要なわけではありません。変更がユーザーの操作の流れに影響する場合、デザイン上の決定に専門的な判断が必要な場合、または関連 Issue に ~UX ラベルがあり、まだデザインが確定していない場合に依頼してください。

ユーザーに見える変更については、マージリクエストの説明にスクリーンショットや画面録画を含めてください。レビュアーやデザイナーがブランチをチェックアウトせずに確認できます。

#### Issue ヘルスステータスの定義

- **On Track** - この Issue が現在のマイルストーンで完了して稼働すると確信している。[ここからは下り坂](https://basecamp.com/shapeup/3.4-chapter-13#work-is-like-a-hill)である。
- **Needs Attention** - 放置すると Issue が目標のリリースを逃すことになる懸念、新たな複雑さ、未回答の質問がある。週内に `On Track` に戻すためにコラボレーションが必要。
  - 項目をこのステータスに移動する場合は、Issue で、項目の停滞を解消して `On Track` ステータスに戻すのを助けられると思う個人をメンションしてください。
- **At Risk** - 現在の状態の Issue は計画されたリリースに間に合わず、今日中に `On Track` に戻すために即座の対応が必要。
  - 項目をこのステータスに移動する場合は、Slack の [#g_pipeline-security](https://gitlab.slack.com/archives/CPANF553J) チャンネルに投稿することを検討してください。項目の停滞を解消して `On Track` ステータスに戻すためにできることがあれば、メッセージに含めるようにしてください。
  - 注： 現在のマイルストーンで項目を軌道に戻すためにできることが何もない可能性があります。その場合は、それに気づき次第できるだけ早くマネージャーに知らせてください。

#### Issue の進捗アップデート {#issue-progress-updates}

エンジニアが Issue に積極的に取り組んでいる（現在のマイルストーンで ~workflow::"In dev" 以降のワークフロー）か、割り当てられた Issue について共有すべき重要な詳細がある場合、そのエンジニアは週末の要約を提供するために、Issue にトップレベルのコメントとしてステータスアップデートを残します。

ステータスコメントには以下を含めるべきです：

- 更新されたヘルスステータス
- ブロッカーがあれば
- 達成されたことについてのメモ
- レビューが始まったかどうか
- エンジニアが有益と感じるその他の情報
- アップデートで EM を cc する

複数の人が Issue に取り組んでいる場合は、これがフロントエンドかバックエンドのアップデートかも含めます。Issue に関連する各 MR のアップデートをアップデートコメントに含めるべきです。エンジニアはこのときに Issue の[ヘルスステータス](https://docs.gitlab.com/ee/user/project/issues/#health-status)も更新すべきです。

このアップデートは特定の形式に従う必要はありません。形式のいくつかのアイデア：

```text
Health status: (On track|Needs attention|At risk)
Notes: (Share what needs to be shared specially when the issue needs attention or is at risk)
```

```text
Health status: (On track|Needs attention|At risk)
What's left to be done:
What's blocking: (probably empty when on track)
```

```text
## Update <date>
Health status: (On track|Needs attention|At risk)
What's left to be done:

#### MRs
1. !MyMR1
1. !MyMR2
1. !MyMR3
```

このアプローチにはいくつかのメリットがあります：

- チームメンバーが、Issue をボード上で進めるために何ができるかをより良く特定できる
- アイデアがあれば他のエンジニアが関与して協働する機会を作る
- ステータスアップデートを残すことは、質問をして議論を始める良いきっかけになる
- より広い GitLab コミュニティが製品開発をより簡単に追える
- レトロスペクションの場合に備えて、Issue が遭遇した障害の履歴がすぐに利用できる
- 製品とエンジニアリングのマネージャーが作業の進捗をより簡単に把握できる

いくつかのメモ／提案：

- 特別な状況を除き、私たちは通常、エンジニアが週に少なくとも 1 回ステータスアップデートを残すことを期待します
- 理想的には、混乱を最小限に抑えるため、ステータスアップデートはエンジニアのワークフローの論理的な部分で行われます
- アップデートが毎週同じ時刻／曜日に行われる必要はありません
- 一般的に、アップデートを残す論理的なタイミングがあれば、それが最適なタイミングです
- エンジニアには、Issue に取り組む中で技術的なメモや考えを集めたり「考えを声に出す」場所として、これらのアップデートを使うことが奨励されます

#### フィーチャーフラグの背後にある変更の監視

[GitLab でフィーチャーフラグを使って開発する](https://docs.gitlab.com/ee/development/feature_flags/)ためにドキュメント化された手順に加えて、Software Supply Chain Security:Pipeline Security のエンジニアは、可能な場合、ダッシュボードとログを使って、変更がインフラに与える影響を監視します。フィーチャーフラグによりエンジニアは本番環境でのコードを完全に制御できるため、変更が本番インフラに与える影響を監視するオーナーシップも取れます。変更を監視するため、私たちはこの[役立つダッシュボードのセレクション](/handbook/engineering/monitoring/#selection-of-useful-dashboards-from-the-monitoring)、特に本番環境での変更を監視するための [Rails コントローラーダッシュボード](https://dashboards.gitlab.net/d/web-rails-controller/web-rails-controller)（社内のみ）を使います。私たちが評価する指標には、変更の期待される影響と Issue で指摘された考慮事項に応じて、レイテンシ、スループット、CPU 使用率、メモリ使用率、データベース呼び出しが含まれます。

このプロセスの目標は、変更が本番インフラに与える可能性のある時間を可能な限り小さなウィンドウに減らすことです。このプロセスの副次的なメリットは、私たちの監視ツールへのエンジニアの精通を高め、変更がインフラ指標に関連してどんな結果をもたらすかを予測することについてより多くの経験を積むことです。

#### Issue のクローズ

エンジニアが Issue について[完了の定義](https://docs.gitlab.com/ee/development/contributing/merge_request_workflow.html#definition-of-done)が満たされていることを確認した後、Issue をクローズする責任はそのエンジニアにあります。Issue が完了したことを検証する責任のあるエンジニアは、その Issue の DRI であるエンジニア、または Issue の作業を完了する最終マージリクエストの DRI であるエンジニアです。

#### コミュニティ貢献のための Issue

私たちは、コード、ドキュメント、UX など、何らかの形で GitLab に貢献することに興味のあるすべての人にとって歓迎される環境を作りたいと考えています。

[コミュニティ貢献者](https://about.gitlab.com/community/contribute/)が作成したマージリクエストで Issue が解決されている場合、Engineering Manager はより良く追跡するために、関連する Issue を自分自身に割り当てます。Engineering Manager は、マージリクエストプロセスを通じてコミュニティ貢献者をコーチングするのを助けるか、そのコーチングをチームメンバーのエンジニアに委任する責任があります。

### ラベル

#### カテゴリーラベル

Pipeline Security グループは、以下に説明する製品マーケティングカテゴリーをサポートします：

| ラベル                 | |  | | |
| ----------------------| -------| ----|------------| ---|
| `Category:Secrets Management` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues?sort=created_date&state=opened&label_name[]=Category:Secrets+Management) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=Category%3ASecrets%20Management) | [方向性](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/secrets_management/) | [ドキュメント](https://docs.gitlab.com/ee/ci/secrets/index.html) |
| `Category:Artifact Security` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues?sort=created_date&state=opened&label_name[]=Category:Secure+Artifacts) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=Category%3ASecure%20Artifacts) | [方向性](https://about.gitlab.com/direction/software_supply_chain_security/pipeline_security/artifact_security/) | ドキュメント - 未定 |

#### 機能ラベル

| ラベル                 | |  | 説明 |
| ----------------------| -------| ----|------------|
| `CI job token` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=CI%20job%20token) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=CI%20job%20token) | Build 環境で利用可能な `CI_JOB_TOKEN` を取り巻く機能に関連する。 |
| `secrets storage` | [Issue](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=popularity&state=opened&label_name%5B%5D=secrets%20storage) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=secrets%20storage) | Build 環境での、シークレットストレージプロバイダーとの統合を含むシークレットマネージャーの使用を取り巻く機能に関連する。 |
| `external authentication` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=external%20authentication) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=external%20authentication) | Build 環境で利用可能な外部認証用のトークンを取り巻く機能に関連する。 |
| `SLSA` | [Issue](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=SLSA) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=SLSA) | [Supply-chain Levels for Software Artifacts (SLSA)](https://slsa.dev/)の機能に関連する。 |
| `ID tokens` | [Issue](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=popularity&state=opened&label_name%5B%5D=ID%20tokens) | [MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&state=opened&label_name[]=ID%20tokens) | ID トークン（`id_token`）の使用を取り巻く機能に関連する。ID トークンは GitLab CI/CD ジョブに追加できる JSON Web Token（JWT）である。サードパーティサービスとの OIDC 認証に使用できる。 |

### ミーティング

#### Pipeline Security グループの週次ミーティング

この同期ミーティングでは、作業を妨げていることや過去 1 週間で特筆すべきことを議論します。チームが定期的に顔を合わせる場です。現在はチームが複数の地域にまたがっているため、毎週 APAC/EMEA 向けと AMER 向けの 2 回開催しています。非同期でも議論を確認できるように、それぞれ録画します。

各チームが 1 回のミーティングに集まれるように、チーム内の勤務時間帯を近づける取り組みを進めています。Application チームと OpenBAO チーム間の協働は、引き続き Issue、マージリクエスト、`#sec-secrets-manager` チャンネルを使って非同期で行います。

#### 非同期スタンドアップ

私たちは非同期スタンドアップのために、Slack と統合された [geekbot](https://geekbot.com/)を使います。スタンドアップの目的は、各自が何に取り組んでいるかをチームに知らせ続け、ブロッカーを表面化させて取り除けるようにすることです。スタンドアップボットは火曜日と金曜日のチームメンバーの現地時間午前 10 時に実行され、3 つの質問をします：

1. 前回のアップデートから何をしましたか？
2. 現在何に取り組んでいますか？
3. 進捗をブロックしているものはありますか？

毎週、チームメンバーは現在のマイルストーンに割り当てられた Issue について簡潔なアップデートを共有します。
アップデートは [Issue の進捗アップデート](#issue-progress-updates)ガイドラインに従ってコメントの形で Issue に共有されます。
Engineering Manager が翌月曜日にグループの週次アップデートを公開できるよう、これらは金曜日（または週の最終営業日）に投稿すべきです。

#### 非同期月次レトロスペクティブ {#async-monthly-retrospectives}

私たちは月次レトロスペクティブのために、[このプロジェクト](https://gitlab.com/gl-retrospectives/sscs/pipeline-security/-/issues)の GitLab Issue を使います。Issue は現在のマイルストーンの終わりごろに自動的に作成されます。月次レトロスペクティブ Issue の目的は、マイルストーンを振り返り、何がうまくいったか、何があまりうまくいかなかったか、何をより良くできるかについて話すことです。
レトロスペクティブ Issue に項目を追加するのにマイルストーンの終わりまで待つ代わりに、私たちはチームメンバーに月を通じてコメントを追加することを奨励しています。毎週金曜日に Issue に項目を追加するのを思い出させる Slack リマインダーが #g_pipeline-security チャンネルにあります。

レトロスペクティブのコメントの分析と実行可能な知見の抽出の支援については、私たちの[レトロスペクティブ要約用 AI プロンプト](/handbook/engineering/development/sec/security-platform/secrets-manager/ai-prompts/#retrospective-summary)を参照してください。

## 私たちとの協働方法

### Issue について

Pipeline Security グループが取り組む Issue には、グループラベル ~"group::pipeline security" が付きます。DevOps ツールチェーンの SSCS ステージに貢献する Issue には、~"devops::software supply chain security" ラベルが付きます。

特定の対象者がいる場合は、Issue で `@mention` でチームメンバーをタグ付けできます。グループ全体の注意を引く必要がある場合は、`@gitlab-com/pipeline-security-group` をタグ付けすると、チーム全体に通知されます。

## AI プロンプト

私たちは、日々の一般的なタスクを支援するために GitLab Duo で使うように設計された AI プロンプトのコレクションを維持しています。これらのプロンプトは、私たちのチーム固有のワークフローとプロセスに合わせて調整されています。

- [Secrets Manager グループ向け AI プロンプト](/handbook/engineering/development/sec/security-platform/secrets-manager/ai-prompts/)
