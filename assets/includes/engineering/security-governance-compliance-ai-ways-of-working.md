## 私たちの働き方 {#how-we-work}

- GitLab のバリューに従って行動します。
- 透明性を大切にし、ほぼすべてを公開します。可能な限りミーティングを録画またはライブ配信します（[リンク](#links)を参照）
- 自分が取り組みたいことに取り組む機会があります。
- 誰もが貢献でき、部門の垣根はありません。
  - Product が、方向性を決めて Issue の内容を定める段階から Engineering と Design が参加できるようにすることを目指しています。

## 計画 {#planning}

Compliance、AI Governance、AI Control Plane は、[プロダクト開発のタイムライン](/handbook/engineering/workflow/#product-development-timeline)に従って月単位で一緒に計画を立てます。

- 3 つのグループは、マイルストーンごとに 1 つの計画 Issue を共有し、各グループがそこに自分たちのエピックを記載します。計画 Issue は[計画エピック](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/compliance/-/epics/2)にまとめています。
- マイルストーンごとに [features-priorities-automation](https://gitlab.com/gitlab-org/software-supply-chain-security/compliance/compliance-management/features-priorities-automation) プロジェクトの計画用マージリクエスト 1 件で、優先事項とマイルストーンの目標を決めます。マージリクエストは自動で作成されます。私たちはそれをレビューし、`milestone_goal` 欄に各 `roadmap::now` 優先項目の目標を記入してからマージします。マイルストーンの対象範囲についても、このマージリクエストで議論します。
- 各エピックには [DRI](/handbook/people-group/directly-responsible-individuals/)がいます。エピックが `roadmap::now` に移った時点で Engineering Manager が任命します。DRI は他のメンバーと協力し、エピックの計画を立て、Issue に分割し、目標を設定して完了まで進めます。
- デリバリー計画には Engineering Manager が責任を持ちます。Product Manager は動作するプロトタイプと製品要件定義書（PRD）を用意し、ビジネス上の根拠と製品の利用定着の成果に責任を持ちます。デリバリーはスループットとサイクルタイムで測定します。
- [部門横断の優先順位付け](/handbook/product/product-processes/cross-functional-prioritization/)に従います。Product Manager は `type::feature` の Issue、Engineering Manager は `type::maintenance` と `type::bug` の Issue の優先順位を決めます。
- セキュリティに影響する可能性がある Issue を特定し、[アプリケーションセキュリティレビューを依頼してください](/handbook/security/product-security/security-platforms-architecture/application-security/appsec-reviews/#adding-features-to-the-queue--requesting-a-security-review)。Product Manager はそれらを計画 Issue に記載します。

### 週次の進捗報告 {#weekly-progress-updates}

- `roadmap::now` の各エピックの DRI には、毎週、自動で進捗報告の依頼が届きます。各報告は計画 Issue での進捗報告に反映されます。
- DRI は担当する項目ごとに、計画用マージリクエストで設定したマイルストーン目標に沿って、短い進捗報告（1 〜 2 文）を投稿します。報告することがなければ、その項目を省略するか、「前回の報告を参照」と記入します。

週次報告の目的は次のとおりです。

- 週次グループミーティングで口頭報告する際に参照できるようにします。
- 報告に使えるよう、週ごとの進捗を記録します。
- 週次報告をその場で考える手間を省きます。
- 個人の業績指標には使いません。DRI 以外の人もその仕事に携わることがあります。また、優先順位が変わったり、休暇（PTO）や不在（OOO）などの事情が影響したりすることもあります。

## ミーティングと情報共有 {#meetings-and-updates}

[Compliance](/handbook/engineering/development/sec/security-governance/compliance/)、[AI Governance](/handbook/engineering/development/sec/security-governance/ai-governance/)、[AI Control Plane](/handbook/engineering/development/sec/security-governance/ai-control-plane/) の 3 グループは、合同の週次グループミーティングを 1 回開き、[#sec-comply-govern-control-team](https://gitlab.slack.com/archives/C0BANSQARCP) では毎日 1 回、合同の非同期スタンドアップを行います。

Act 2 では、チームメンバーの勤務時間が一部重なるのが理想だとし、同期での協働を増やすよう奨励しています。現在、3 グループは APAC、EMEA、AMER のタイムゾーンにまたがっており、可能な範囲で勤務時間の重なりを徐々に増やしています。勤務時間が重ならない場合は、引き続き非同期でやり取りします。同期ミーティングでは[コミュニケーションガイドライン](/handbook/communication/#video-calls)に従ってください。

| 頻度 | ミーティング | DRI | 議題の例 |
|-----------|---------|-----|-----------------|
| 毎週（APAC/EMEA と AMER で交互に開催） | グループミーティング | Engineering Manager | ボードを順に見て現在のマイルストーンが予定どおり進んでいるか確認し、個々の Issue の進行を妨げている問題を解決します |

特定の議題について単発のミーティングを開くときは、毎回、録画して共有するか、公開ドキュメントに議事録を残すことを検討してください。

アジェンダと録画は、信頼できる唯一の情報源として、[共有 Google ドライブ](https://drive.google.com/drive/u/0/folders/0ALpc3GhrDkKwUk9PVA)（社内限定）にまとめられます。

1:1 と機密事項を扱うミーティングを除き、ミーティングは Software Supply Chain Security の共有カレンダーに追加してください。

すべてのミーティングで、開始の 12 時間以上前にアジェンダを用意してください。間に合わなかった場合は出席する義務はありません。開始時刻になってもアジェンダがなければ、ミーティングは中止と見なしてください。

### グループのお知らせ {#group-news}

Engineering Manager は週に 1 回、社内と各グループの動向を 3 グループ分まとめて報告します。[Compliance の進捗報告エピック](https://gitlab.com/groups/gitlab-org/software-supply-chain-security/compliance/-/epics/3)にある週次報告用の Issue にコメントとして投稿します。

Engineering Manager は、[Software Supply Chain Security ステージの週次報告](https://gitlab.com/groups/gitlab-com/-/epics/2126)エピックに含まれる Issue にも報告を寄せます。

## 開発フロー {#development-flow}

私たちは通常、[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/#workflow-summary)に従います。

1. `workflow::problem validation` - 解決すべき問題を明確にします
1. `workflow::design` - 明確な提案を用意します（見た目に関わる部分にはモックアップも必要です）
1. `workflow::solution validation` - Engineering が提案を具体化し、受け入れる必要があります
1. `workflow::planning breakdown` - 実装計画が必要です
1. `workflow::scheduling` - マイルストーンへの割り当てが必要です
1. `workflow::ready for development`
1. `workflow::in dev`
1. `workflow::in review`
1. `workflow::verification` - コードは本番環境にデプロイされ、[DRI](/handbook/people-group/directly-responsible-individuals/) のエンジニアによる検証を待っています
1. `workflow::complete` - 検証を終え、作業は完了です。この段階で Issue をクローズします

通常、Issue は次のいずれかの状態にあります。

- 計画（1 〜 4）：開発を始める前に解決すべき疑問を検討している段階です。
- 実装（6 〜 9）：エンジニアの着手を待っているか、すでに実装を進めている段階です。

[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/#workflow-summary)の各段階は、個々のグループが必要に応じて採用できます。ただし、Issue を計画から実装に進める手順については、ある程度の共通ルールを設けます。

作業はエピック単位で計画します。エピックを実装段階に進めるには、実装計画の承認が必要です。

### バックログ {#backlog}

バックログはエピック単位で管理します。各エピックには、いつ取り組む予定かを示す `roadmap::` ラベル（たとえば `roadmap::now` や `roadmap::next`）を付けます。`roadmap::now` に移ったら、そのエピックの作業に着手します。

### 着手の条件 {#readiness}

問題と提案が計画を立てられるほど明確になり、見た目に関わる部分のモックアップもそろったと Product と Engineering が合意したら、エピックを `roadmap::now` に移します。まだ定義すべき要件や未解決の疑問があれば、エピックまたはその計画 Issue に `workflow::blocked` ラベルを付けます。コメントを残したうえで、[DRI](/handbook/people-group/directly-responsible-individuals/)へのメンション、進行を妨げている Issue へのリンク、またはその両方で状況を周知します。

### 実装計画 {#implementation-plan}

エピックが `roadmap::now` に移ったら、Engineering Manager はそのエピックの実装計画用の Issue を作成し、[DRI](/handbook/people-group/directly-responsible-individuals/)を割り当てます。計画が承認されるまで、Issue は `workflow::planning breakdown` のままにします。

DRI はその Issue に計画の全容を記載し、必要に応じて[設計ドキュメント](/handbook/engineering/architecture/design-documents/)も含めます。計画には進め方、変更するシステムの部分、作業の順序、リスク、他のチームメンバーやチームが担う役割を記載します。単純なエピックであれば短い形式でも構いませんが、少なくとも、その進め方を選んだ理由は必ず説明してください。

[リスクに応じたレビュー](#risk-based-review)の定義に当てはまる高リスクの変更を含むエピックでは、DRI は着手前に、関係する他部門の担当者（Quality、UX など）と対象分野（データベース、バックエンド、フロントエンド）の専門家に計画のレビューを依頼します。依頼を受けた人は、計画を承認したり、見落としそうな点や懸念を指摘したりできます。広範囲に及ぶ高リスクの変更では、Issue のコメントで該当グループにメンションし、関係するバックエンドチームまたはフロントエンドチーム全体に意見を求めることもできます。それ以外のエピックでは DRI が計画を承認します。高リスクの変更を含むかどうか判断に迷うエピックは、高リスクとして扱います。

### エピックの分割 {#breaking-down-the-epic}

計画が承認されたら、DRI はエピックを実装用の Issue に分割します。どのエンジニアでも引き受けられるよう、各 Issue は 1 回のイテレーションで完了できる大きさにし、作業内容を明確にします。作業が複数の分野（ドキュメント、デザイン、フロントエンド、バックエンドなど）にまたがり、分野をまたぐ部分が特に複雑な場合は、分野ごとに Issue を作成します。「Discovery:」の Issue で設計を検討・議論し、その結果を「Implementation:」の Issue に引き継ぐこともできます。

Issue を `workflow::scheduling` に移してマイルストーンを割り当て、続いて `workflow::ready for development` に移します。エンジニアはそこから Issue を引き受けます。想定より大きいとわかった Issue はエピックに昇格させ、同じ方法で分割します。

### 実装 {#implementation}

#### 検証 {#verification}

検証では、変更が本番環境で機能することを確認します。変更を加えた Issue の担当者が検証します。別のエンジニアも検証するのは、[リスクに応じたレビュー](#risk-based-review)で定義する高リスクの変更（データベーススキーマ、認証、請求、シークレット、顧客データ、公開 API の契約）の場合だけです。不具合によって最も大きな損失が生じる箇所に二重のチェックを集中させます。高リスクの変更を別の視点から確認することで、より多くのテストケースをカバーし、グループ内で知識も共有できます。

- すべての MR の説明に検証手順を記載してください。1 つの Issue に複数の MR がある場合、担当のエンジニアは、Issue の説明またはトリアージボットのコメントへの返信に、一連の検証手順をすべて記載します。
- エンジニアは自分の変更をマージしたら、Issue を `~workflow:verification` ラベルが示す検証ステータスに移します。その後、変更がステージング環境にデプロイされたことを知らせるリリース Issue のメールを待ちます。
- **低リスクと中リスク：** 担当者は、検証手順に従って本番環境で変更を検証します。~`~type::bug`、`~type::feature`、または大きな変更では、実施したテストの概要をコメントし、該当するプロジェクトやページがあればリンクを添えます。トリアージボットが別のチームメンバーを割り当てないように、担当者は Issue に `verified-by-author` ラベルを付けてからクローズします。Issue には自動で `~workflow::complete` ラベルが付きます。
- **高リスク：** 担当者は上記と同じように、まず本番環境で変更を検証します。`verified-by-author` ラベルは付けません。トリアージボットが検証者を割り当てなければ、グループ内の別のエンジニアを割り当てて Issue を検証してもらいます。2 人目のエンジニアには、記載された検証手順に従うことに加え、正常系から外れた使い方で機能を試す探索的テストも推奨します。本番環境での検証が済んだら、2 人目のエンジニアが Issue をクローズし、自分の割り当てを解除します。Issue には自動で `~workflow::complete` ラベルが付きます。

ステージング環境や本番環境での検証が難しい場合は、[staging-ref 環境](/handbook/engineering/infrastructure-platforms/environments/staging-ref/)を利用できます。セットアップが複雑な場合、MR の DRI は、その分野の専門家と協力し、検証手順が明確かつ正確であることを確認してください。

変更が高リスクに当たるかどうか担当者が判断できない場合は、高リスクとして扱い、必要に応じて Engineering Manager に相談してください。

##### 検証で問題が見つかったときの対応 {#handling-discoveries-of-issues}

**検証者は .com/production で Issue を検証するエンジニアです（Issue の担当者、または高リスクの変更では 2 人目の検証者）。**

1. 検証者は Issue の検証スレッドにコメントし、判明したことを記録します。
1. 検証者はその内容に応じて ~"type::bug" または ~"type::feature" の Issue を新規作成します。
   1. 検証者は[優先度](/handbook/product-development/how-we-work/issue-triage/#priority)／[重大度](/handbook/product-development/how-we-work/issue-triage/#severity-slos)のトリアージ手順と Issue の種類（~"type::bug" または ~"type::feature"）に従い、重大度、優先度、またはその両方を設定します。
   1. ~"severity::1" / ~"severity::2" の Issue は直接マイルストーンに追加し、コメントで Engineering Manager にメンション（`@`）します。
1. 検証者は新しく作成した Issue に、その変更を加えたエンジニアを割り当てます。
1. 検証者は検証対象の Issue をクローズし、自分の割り当てを解除します。Issue には自動で `~workflow::complete` ラベルが付きます。

#### デモ {#demos}

`workflow::verification` の段階で、その Issue にデモが必要か判断します。判断に迷う場合は PM と相談してください。デモでは進捗を実際に見せることができ、ユーザーは機能の使い方や利点をすばやく把握できます。手順は[エンジニア 1 人のグループでのデモ](/handbook/engineering/workflow/demos/#single-engineer-groups-demo)と似ています。

- ソフトウェアが動作する様子を、自分のコンピューターまたは Zoom のライブ配信で録画します。デモの録画には [Loom](/handbook/tools-and-tips/other-apps/#loom)も使えます。
- 動画を [GitLab Unfiltered チャンネル](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A)にアップロードし、3 グループ共通の[プロダクトプレイリスト](https://www.youtube.com/playlist?list=PL05JrBw4t0KqWds1BN41IJxLd1AvpZxGu)に追加します。
- YouTube のリンクを該当する Slack チャンネルと Issue に投稿します。

#### リリース記事 {#release-posts}

詳細な告知が必要な場合は、Issue からリリース記事を自動作成できます。
Issue の計画時や設計・開発中に
[リリースノート作成エージェント](https://gitlab.com/components/agents-and-flows/release-notes-writer)を使うと、
リリース記事の作成と関係者全員への通知を任せられます。

Issue のリリース記事を作成しない場合は、
その Issue にリリースノートのセクションがなく、`release post item::` ラベルも付いていないことを確認してください。

## リスクに応じたレビュー {#risk-based-review}

私たちのグループが担当するアプリケーションのコンポーネントには、[広範囲に影響が及ぶ](/handbook/engineering/devops/#reducing-the-impact-of-far-reaching-work)ものがあります。本番インシデントのリスクを下げるため、マージリクエストはリスクに応じてレビューします。

1. 低リスク：Duo の指摘に対応し、必須チェックにすべて合格したら、自動マージします。人によるレビューは不要です。
1. 中リスク：レビュアーが 1 人必要です。エージェントに指示を出したエンジニアも担当できます。
1. 高リスク（データベーススキーマ、認証、請求、シークレット、顧客データ、公開 API の契約）：2 人目の独立したレビュアーが必要です。

どのエンジニアも `CODEOWNERS` の承認者になれます。レビューのサイクルタイムの目標は 24 時間以内です。必須チェックでは、パイプラインの成功、セキュリティスキャンで問題がないこと、変更行のほぼすべてをテストでカバーしていること、新しい動作の機能テストがあることを確認します。

### フィーチャーフラグ {#feature-flags}

1. リスクの軽減に有効な場合は、フィーチャーフラグを使います。[フィーチャーフラグのライフサイクル](/handbook/product-development/how-we-work/feature-flag-lifecycle/)に可能な限り従います。長期にわたる開発や複数のマージリクエストにまたがる開発では、すべての変更を専用のフィーチャーフラグで制御してください。これにより、未完成の機能は本番ユーザーに対して無効にしたまま、小さな変更を安全にマージできます。

1. フィーチャーフラグを使う場合は、[フィーチャーフラグのロールアウト計画](/handbook/engineering/workflow/development-processes/rollout-plans/)の Issue を作成し、該当するエピックに追加します。必要に応じて Support（`#support_gitlab-com`）にも[通知](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Feature%20Flag%20Roll%20Out.md?plain=1#L94)します。

1. 機能のテスト準備が整ったら、直接責任者（DRI）はステージング環境でフィーチャーフラグを有効にします。Slack とロールアウト用 Issue のコメントで、関係者（PM、EM、デザイナー、その他のチームメンバー）にテストできるようになったことを伝えます。こうすることで、フィードバックを早く得て十分に検証でき、全員が状況を把握できます。

1. ステージング環境での検証後、ロールアウト計画に従って本番環境でもフィーチャーフラグを有効にします。問題が発生した場合は、フィーチャーフラグを無効にすれば、コードを元に戻さずにすぐにロールバックできます。このように段階を追って進めることは、新機能を安全かつ効率的に提供するための GitLab のベストプラクティスに沿っています。

## エージェントを使った開発 {#agentic-development}

FY28（2027 年 2 月）から、これらのグループのエンジニアは、手作業でコードを編集する代わりにエージェントを使ってコードを作成、テスト、改善し、時間のかかる作業も一連のタスクとしてエージェントに任せます。各チームは導入状況、スループット、レビューのサイクルタイム、変更の取り消し、インシデントを追跡し、採用された変更 1 件あたりの全社コストも確認します。

## テスト {#testing}

私たちは、[全員が品質に責任を持つ環境を育むという GitLab の原則](/handbook/engineering/development/principles/#quality)の実践を目指します。
テストは、[プロダクト開発ワークフロー](/handbook/product-development/how-we-work/product-development-flow/)と
[コードレビュープロセス](https://docs.gitlab.com/ee/development/code_review.html#quality)に欠かせません。

### テストカバレッジ {#test-coverage}

テストカバレッジについては、次の Issue やエピックを参照してください。

- [Compliance 機能のユニットテストカバレッジ](https://gitlab.com/gitlab-org/gitlab/-/issues/392415)
- [E2E テストによるシフトレフトのカバレッジ](https://gitlab.com/groups/gitlab-org/-/epics/11644)
- [E2E テストカバレッジの拡大](https://gitlab.com/groups/gitlab-org/quality/quality-engineering/-/epics/9)

## 臨時の作業や質問への対応 {#ad-hoc-work-and-questions}

Slack や Issue での質問、エラーバジェットの調査など、臨時の作業や質問が発生することがあります。各グループのメンバーには、こうしたやり取りに目を配り、積極的に参加することを勧めます。

最初に対応する人は、適切な場所で依頼や質問を受け付けたことを伝えます。そうすれば、質問した人にも対応中であることがわかります。

[スパイク](#spikes)と同じく、調査と回答に 1 時間を超えてかかりそうなら、Issue を作成するのが目安です。こうすることで、作業を記録し、誰もが内容と DRI を確認できるようにします。質問者に Issue の作成を依頼しても、自分で引き受けて Issue を作成しても構いません。

臨時の作業の Issue にはできるだけ多くの情報をまとめ、足りない情報があれば問い合わせます。着手前に、何に答えるのか、どの問題を解決するのかを明確にします。

次に、Issue を自分に割り当てて作業を引き受けます。調査を始めたことがわかるように、Slack のメッセージまたは Issue のコメントに :eyes: のリアクションを付けます。適切なラベル（~type::、~group::、~priority::、~workflow::）が付いていることも確認します。状況を共有するために、コメントで EM と PM にメンションします。優先度によっては、[部門横断の優先順位付けプロセス](#planning)に沿って作業を計画し、スケジュールを決めて完了まで進める必要があります。

調査を終えたら、最初に質問や依頼があった場所で結果を伝えます。元の Slack メッセージまたは Issue のコメントにも :white_check_mark: のリアクションを付け、調査が完了したことを知らせます。

## スパイク {#spikes}

私たちは[スパイク](/handbook/product/product-processes/#spikes)を使って調査や試作、検討を行います。知識を得て、技術的な進め方に伴うリスクを減らし、要件をよりよく理解するためです。

スパイクが必要だとわかったら、Issue を新規作成し、スパイクであることが明確にわかるラベルを付けます（[例](https://gitlab.com/gitlab-org/gitlab/-/issues/353606)）。スパイクを実施し、その Issue に調査結果を記録します。

スパイクは、マイルストーンの途中で生じた臨時の作業や質問を記録するのに適しています。作業に 1 〜 2 時間を超えてかかりそうなら、スパイクの Issue を作成するのが目安です。

スパイクの Issue も他の Issue と同様に、[部門横断の優先順位付けプロセス](#planning)に従って計画を立て、スケジュールを決めて完了まで進めます。

スパイクを始める前に、次の点を明確にします。

1. その Issue に費やす時間の上限。
1. 答えるべき問い、または解決すべき問題。

## 概念実証の MR {#proof-of-concept-mrs}

私たちはイテレーションを重ね、小さく分けて価値を届けることを大切にしています。プロダクトの背景をよく知らない場合や、コードベースの中でも特にリスクが高い部分や複雑な部分を扱う場合は、イテレーションが難しいことがあります。Issue の対象範囲や実現可能性の判断に迷ったら、先に概念実証（PoC）の MR を作成するとよい場合があります。その目的は、計画の段階で大きな仮定を残さず、早めにフィードバックを得て、その後の実装のリスクを下げることです。

- タイトルの先頭に `PoC:` を付けて MR を作成します。
- PoC で解決しようとしている問題を MR の説明に記載します。
- 作業時間に上限を設けます。2 〜 3 日もかけずに、実現できるかを判断するか、計画を立てられますか？
- 期間の終わりにフィードバックをくれるレビュアーを決めます。
- MR をクローズします。プロダクトやパフォーマンスへの影響も含めて、PoC でわかったことを元の Issue にまとめます。
  - 実装に進めるかどうかを明記してください。
  - Issue はクローズしないでください。

概念実証の MR が必要になった場合は、コードベースやプロダクトの一部が複雑になりすぎている可能性があります。今後この手順を省く方法を考えるために、その MR を振り返りで取り上げる価値があります。

## 予定にない Issue への取り組み {#working-on-unscheduled-issues}

GitLab では一人ひとりが、自分に合った方法で仕事を管理できます。
評価するのは活動量ではなく、その成果がもたらした影響だからです。
そのため、通常の月次リリースの予定に入っていない項目にも
取り組めます。多くはハンドブックの他の箇所でも説明していますが、
ここで明記しておきます。

1. 私たちは一人ひとりに Manager of One として働くことを期待し、自分たちでも GitLab を使っています。
   重要だと思うことに気づいたら、予定に加えるよう依頼できますし、
   _他の優先事項を
   念頭に置いている限り_、自分で提案をまとめることもできます。
1. GitLab のチームメンバーが参加できるイベントが開かれることもあります。
   [Issue Bash](https://about.gitlab.com/community/issue-bash/) などがその例です。
   こうしたイベントには誰でも参加できます。

取り組む項目を決めたら、次のように進めてください。

1. 標準のワークフローに従い、その Issue を自分に割り当てます。
1. 作業の状況が他の人にもわかるように Slack で共有します。

## 休暇（PTO）の計画 {#planning-for-pto}

私たちは [Engineering の休暇取得手順](/handbook/engineering/#taking-time-off)と [GitLab チームメンバー向けの休暇ガイド](/handbook/people-group/time-off-and-absence/time-off-types/)に従います。

## グループ共有カレンダー {#group-shared-calendar}

[グループ共有カレンダー](https://calendar.google.com/calendar/embed?src=c_e21c4d99155603fa2f3b06f41628bebfe6013218000c822ec2fdfe7ed877d3e1%40group.calendar.google.com)を使い、3 チームの全員が休暇の予定を確認できるようにしています。

### Time Off by Deel の予定を共有カレンダーに同期する {#syncing-your-time-off-by-deel-entries-to-the-shared-calendar}

Time Off by Deel にカレンダーを追加する手順は次のとおりです。

1. Slack を開きます。
1. Slack で「Time Off by Deel」アプリを開きます。
1. 「Home」タブに移動します、
1. 「Your Events」ドロップダウンをクリックし、「Calendar Sync」を選択します。
1. 「Additional calendars to include?」の下にある「Add calendar」をクリックします。
1. 次のカレンダー ID を追加します：`c_e21c4d99155603fa2f3b06f41628bebfe6013218000c822ec2fdfe7ed877d3e1@group.calendar.google.com`

お疲れさまでした！ 🎉 これで休暇の予定がグループ共有カレンダーに同期されます。 🚀
