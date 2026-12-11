---
title: Security Platform のチャーターと働き方
description: >-
  FY27 の Sec 再編で Software Supply Chain Security サブ部門を引き継いだ
  Security Platform ステージのチャーターと働き方。
upstream_path: /handbook/engineering/development/sec/security-platform/charter/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-04T11:39:43Z"
translated_at: "2026-12-12T08:08:52+09:00"
translator: codex
stale: false
---

このページは、旧 Software Supply Chain Security（SSCS）サブ部門のページを引き継ぐものです。FY27 の Sec 再編で
SSCS ステージは
[Security Platform ステージ](/handbook/engineering/development/sec/security-platform/)に置き換わり、
Compliance グループは
[Security Governance ステージ](/handbook/engineering/development/sec/security-governance/)に移りました。
各グループとその Engineering Manager、ラベルの一覧はステージのページにあります。
このページでは、ステージのチャーターと各チームの働き方を説明します。

## ビジョン {#vision}

私たちの担当カテゴリーのプロダクト方針に沿って、GitLab のプロダクトビジョンを支えます。
この方針は引き続き
[Software Supply Chain Security の方針](https://about.gitlab.com/direction/software_supply_chain_security/)として公開されています。

## Security Platform のチャーター {#security-platform-charter}

### 私たちのミッション {#our-mission}

GitLab の他のすべての領域が、アイデンティティと信頼を確立するために必要とする基盤を担います。
対象は認証、認可、不正利用の防止、シークレット管理、
ソフトウェアサプライチェーンです。

開発のスピードを維持しながら、GitLab の顧客をサプライチェーン攻撃から守ります。

### 私たちが行うこと {#what-we-do}

Security Platform は次の四つの領域を保護します。

#### 1. アイデンティティとアクセス {#1-identity-and-access}

- 認証：ユーザー、サービス、エージェントが自身の身元を証明する仕組み
- 認可：認証済みの主体に許される操作
- GATE（GitLab Adaptive Trust Environment）と Policy Decision Point
- 担当グループ：[Authentication](/handbook/engineering/development/sec/security-platform/authentication/)、
  [Authorization](/handbook/engineering/development/sec/security-platform/authorization/)、
  [GATE Core](/handbook/engineering/development/sec/security-platform/gate-core/)、
  [GATE Infra](/handbook/engineering/development/sec/security-platform/gate-infra/)

#### 2. 不正利用の防止 {#2-abuse-prevention}

- GitLab 製品の不正利用を防止するための対策
- 担当グループ：[Abuse Engineering](/handbook/engineering/development/sec/security-platform/abuse-engineering/)

#### 3. シークレット管理 {#3-secrets-management}

- GitLab Secrets Manager
- 担当グループ：[Secrets Manager](/handbook/engineering/development/sec/security-platform/secrets-manager/)。
  Application チームと OpenBAO チームで構成されます。

#### 4. ソフトウェアサプライチェーン {#4-software-supply-chain}

- SLSA への準拠とビルドパイプラインの堅牢化
- Dependency Firewall 製品
- 担当グループ：[Build Security](/handbook/engineering/development/sec/security-platform/build-security/)、
  [Dependency Firewall](/handbook/engineering/development/sec/security-platform/dependency-firewall/)

コンプライアンスとポリシーに関する業務は、このステージの担当から外れました。
[Security Governance ステージ](/handbook/engineering/development/sec/security-governance/)を参照してください。

### 私たちの優先事項 {#our-priorities}

優先事項とロードマップはこのページでは管理していません。各グループが今取り組んでいることと次に取り組むことは計画用の Issue に、
それらに取り組む理由はプロダクト方針のページに記載されています。

### AI セキュリティ: 私たちの最新のフロンティア {#ai-security-our-newest-frontier}

#### なぜ AI セキュリティが重要か {#why-ai-security-matters}

AI 機能（GitLab Duo、AI エージェント、コード生成）は、私たちのセキュリティモデルを根本的に変えています:

- AI エージェントはユーザーの代わりに行動する - composite identity が必要
- AI はコードを生成しリポジトリを変更する - アトリビューションと監査可能性が必要
- AI は顧客データにアクセスする - プライバシーとコンプライアンスの制御が必要
- AI は組織の境界を越える - 堅牢な認可が必要

課題: 私たちは AI 機能を保護すると同時に、それらが必要とするプラットフォーム機能を構築しています。これは避けられない依存関係と計画外作業を生み出します。

### 私たちの働き方 {#how-we-work}

#### エージェントを活用した開発 {#agentic-development}

エンジニアは全員、コードの作成、テスト、改善にエージェントを使用し、
時間のかかるタスクも一まとまりで委任します。手作業での編集は例外です。Engineering Manager も
エージェントを活用して製品コードを改善し、担当グループの開発・提供計画に責任を持ちます。
Issue には目標、受け入れ基準、動作を確かめるテストを明記し、
最初から最後までエージェントに任せられるようにします。

各グループは、スループット、サイクルタイム、変更の取り消し、インシデントとともに、チームでのエージェントを活用した開発の導入状況を把握します。
これらの指標で測るのはチームの処理能力と仕事の流れであり、個人に課すノルマではありません。

#### オーナーシップ {#ownership}

各グループは、提供するサービスに最初のコミットから本番運用まで責任を持ちます。
これには、ステージ内のチームが
[Sec のオンコールローテーション](/handbook/engineering/development/sec/oncall/)で分担するオンコールと、
エンドツーエンドテストを含む成果物の品質が含まれます。

#### コードレビュー {#code-review}

私たちは[コードレビューのガイドライン](/handbook/engineering/workflow/code-review/)に従います。認証、認可、シークレットなど、
このステージが担当するコードの多くは高リスクです。
Sec のプロジェクトでコードオーナーと承認をどのように設定するかは、
[Sec セクションのページ](/handbook/engineering/development/sec/)を参照してください。

#### リソース配分モデル {#resource-allocation-model}

- **70%** - 計画された作業
- **30%** - 計画外の作業

計画外の作業も仕事の一部です。通常のマイルストーンでは、チーム間の依存関係、顧客の緊急の要望、セキュリティ上の問題、組織再編に伴う技術的負債への対応に、チームの稼働時間の 30% を費やします。私たちは計画の段階で、その分の工数を見込んでいます。

#### 計画外作業の管理 {#managing-unplanned-work}

30% の計画外バジェットには以下が含まれます:

- チーム横断的な依存関係（Protocells、Dedicated、DAP など）
- セキュリティインシデントと脆弱性の修正
- 顧客エスカレーションとサポート
- 再編とドメイン移管からの技術的負債
- 緊急の対応が必要なインフラ Issue

#### 可視性 & 説明責任 {#visibility--accountability}

**Unplanned Work Log**（毎週更新）:

- どんな計画外作業が到着したか
- 費やした工数（エンジニアの人週）
- その結果何が遅れたか
- 関連するリクエストへのリンク

この可視性は説明責任を生み出し、将来のリクエストへの押し戻しを正当化するのに役立ちます。

## グループ {#groups}

グループとその Engineering Manager、Tech Lead、ラベルの一覧は
[Security Platform ステージのページ](/handbook/engineering/development/sec/security-platform/#teams)で一元管理しています。

- [Authentication](/handbook/engineering/development/sec/security-platform/authentication/)
- [GATE Infra](/handbook/engineering/development/sec/security-platform/gate-infra/)
- [GATE Core](/handbook/engineering/development/sec/security-platform/gate-core/)
- [Authorization](/handbook/engineering/development/sec/security-platform/authorization/)
- [Abuse Engineering](/handbook/engineering/development/sec/security-platform/abuse-engineering/)（旧 Anti-Abuse）
- [Build Security](/handbook/engineering/development/sec/security-platform/build-security/)
- [Dependency Firewall](/handbook/engineering/development/sec/security-platform/dependency-firewall/)（旧 Dynamic Analysis）
- [Secrets Manager](/handbook/engineering/development/sec/security-platform/secrets-manager/)（旧 Pipeline Security）

[Compliance](/handbook/engineering/development/sec/security-governance/compliance/) は以前 SSCS に所属していましたが、
現在は Security Governance ステージに所属しています。

### 製品ドキュメントのリンク {#product-documentation-links}

- [認証と認可](https://docs.gitlab.com/administration/auth/)
- [セキュリティ用語集](https://docs.gitlab.com/ee/user/application_security/terminology/)
- [パイプラインのセキュリティ](https://docs.gitlab.com/ee/ci/pipelines/pipeline_security.html)

## すべてのチームメンバー {#all-team-members}

グループのメンバー情報は Workday から取得し、
[プロダクトカテゴリーのページ](/handbook/product/categories/#sec-section)で公開しています。

## Stable Counterparts {#stable-counterparts}

他の機能チームの以下のメンバーが私たちの stable counterpart です:

{{% engineering/stable-counterparts role="Software Supply Chain Security" other-manager-roles="Engineering Manager(.*)Software Supply Chain Security:(.*)|Director of Engineering(.*)Software Supply Chain Security" %}}

## Security Platform スタッフミーティング {#security-platform-staff-meeting}

Security Platform ステージのエンジニアリングリーダーは、ステージと各グループの議題について毎週話し合います。すべてのチームメンバーが参加でき、日程はステージのカレンダーで公開しています。

ミーティングにはアジェンダがあり、async-first です。議論を非同期で解決し、より多くの議論を要するトピックを深掘りする時間をミーティングに残すことを目指しています。

議論を整理するために、[サブ部門のボード](https://gitlab.com/gitlab-com/software_supply_chain_security-sub-department/-/boards/4833026)を使います。プロジェクトとボードの名前には、引き続き Software Supply Chain Security を使用しています。

### 週次アップデート {#weekly-updates}

Security Platform の開発チームは、Issue テンプレートと CI のスケジュールジョブを使って[週次の進捗報告](https://gitlab.com/groups/gitlab-com/-/epics/2126)を行います。
優先順位の変化に合わせて、Engineering Manager が[テンプレート](https://gitlab.com/gitlab-com/software_supply_chain_security-sub-department/-/blob/main/.gitlab/issue_templates/sscs_stage_weekly_update.md)を更新し、優先事項、機会、リスク、セキュリティや可用性に関する懸念など、注目すべき項目を盛り込みます。報告は GitLab 社内限定です。

### 四半期レビューアップデート {#quarterly-review-updates}

毎四半期、Security Platform ステージの各グループの Engineering Manager が Issue テンプレートで四半期レビューを作成し、約 5 分間の動画を収録します。動画では、エンジニアリングの観点から前四半期を振り返り、四半期のプロダクト戦略に沿って次の四半期のグループの計画と目標を説明します。

ステージ内の Engineering Manager 同士の協力と意思疎通を促し、次の四半期のプロダクトの優先事項についてグループ間で認識をそろえ、成果を一緒に祝うことが目的です。

四半期レビューの報告用テンプレートは[サブ部門のプロジェクト](https://gitlab.com/gitlab-com/software_supply_chain_security-sub-department/-/blob/main/.gitlab/issue_templates/sscs_stage_quarterly_review.md)にあります。

### PTO {#pto}

私たちは [Engineering の休暇取得プロセス](/handbook/engineering/#taking-time-off)と [GitLab チームメンバー向け休暇ガイド](/handbook/people-group/time-off-and-absence/time-off-types/)に従います。

#### Engineering Leadership - PTO または不在 {#engineering-leadership---pto-or-unavailable}

本番インシデントや機能変更の凍結などでマネジメントの支援が必要なのに直属のマネージャーが不在の場合は、`#sd_sscs_engineering` または `#sscs-development-people-leaders` で Security Platform の Engineering Manager のいずれかにメンションしてください。そのマネージャーが必要な助言と調整を行い、適切な支援を受けられるようにします。これらのチャンネルにはまだ SSCS の名称が残っています。名称変更の進捗は [Sec 再編の Issue 2](https://gitlab.com/gitlab-org/software-supply-chain-security/reorg-act2-2026-06/-/issues/2)で追跡しています。

[Workday](https://theloop.gitlab.com/site/4455aa7f-24d9-41f2-b940-467b54962e4d/page/0fa19bf4-fd6a-41b9-9316-c2dcf3add854) や [Navan Expense](/handbook/business-technology/enterprise-applications/guides/navan-expense-guide) を含む一部のピープルマネジメントのタスクは、エスカレーションや委任が必要な場合があります。

## スキル {#skills}

カバーすべきドメインが幅広いため、多くの異なる専門知識とスキルが必要です:

| 技術スキル | 関心領域    |
|-------------------|----------------------|
| Ruby on Rails     | バックエンド開発  |
| Go                | バックエンド開発  |
| Vue, Vuex         | フロントエンド開発 |
| GraphQL           | *さまざまな領域* |
| SQL (PostgreSQL)  | *さまざまな領域* |
| Docker/Kubernetes | Threat Detection     |
| [New Auth Claude Expert](https://claude.ai/project/019a0ff4-0efe-7373-af96-82a23aaac734) | New Auth Design |

## 誰もが貢献できる {#everyone-can-contribute}

GitLab は誰もが貢献できることを目指しています。これは GitLab チームメンバーにも、コミュニティから貢献してくださる方々にも当てはまります。あらゆる機能への貢献を歓迎していますが、初めて貢献する方は小さな機能から始めたいかもしれません。そのため、GitLab への貢献が初めての方や Security Platform の領域に初めて取り組む方に適した `quick wins` の一覧を用意しています。

貢献者が EE ライセンスを必要とする場合、Community contributors workflows ページの [Contributing to the GitLab Enterprise Edition (EE)](/handbook/marketing/developer-relations/engineering/community-contributors-workflows/#contributing-to-the-gitlab-enterprise-edition-ee) セクションを案内できます。

## テスト {#testing}

各グループは、エンドツーエンドテストを含め、自らが提供するものの品質に責任を持ちます。エンジニアは適切なレベルのテストを書き、機能のテストカバレッジを確認し、必要に応じて spec や E2E テストを追加します。[テストを早期に、適切なレベルで実施する](https://docs.gitlab.com/ee/development/testing_guide/testing_levels.html#how-to-test-at-the-correct-level)のは、チームがテストと品質に最初から最後まで責任を持つためです。

マイルストーンの計画段階で、各グループの EM は、この[エピック](https://gitlab.com/groups/gitlab-org/quality/quality-engineering/-/epics/70)のテンプレートを使って主な新機能ごとに Issue を作成します。テスト戦略やツールについて相談するには、[RFH](/handbook/engineering/infrastructure-platforms/developer-experience/#request-for-help-process) を作成して [Developer Experience](/handbook/engineering/infrastructure-platforms/developer-experience/) チームに連絡してください。

## リンクとリソース {#links-and-resources}

{{% include "includes/engineering/software_supply_chain_security-shared-links.md" %}}

### AI と学習リソース {#ai-and-learning-resources}

- [New Auth Expert Claude Project](https://claude.ai/project/019a0ff4-0efe-7373-af96-82a23aaac734) - New Auth と Code Purple イニシアチブ、設計、進捗についての回答と情報を得るための AI エキスパート
  - **注:** このプロジェクトへのアクセスには組織の Claude アクセスが必要です。チームメンバーがこのプロジェクトにアクセスするには、Claude 内の GitLab 組織の一員である必要があります。

#### New Auth Expert のプロンプト例 {#example-prompts-for-new-auth-expert}

**アーキテクチャ & 設計**

- 「GATE のアーキテクチャと、その L0、L1、L2 の各層について教えてください。」
- 「TS（Topology Service）と IAM サービスの違いを説明してください。」
- 「Code Purple ではアーキテクチャに関するどのような重要な決定がありましたか？」
- 「3 層のアーキテクチャ設計を見せてください。」

**タイムライン & 成果物**

- 「Code Yellow と Code Purple の提供スケジュールはそれぞれどうなっていますか？」
- 「FY27 の Q2 と Q3 の成果物は何ですか？」
- 「GATE が本番稼働するのはいつですか？」
- 「トークン統合のロードマップを教えてください。」

**トークン & 権限**

- 「Personal Access Token（PAT）の権限を細かく設定するための計画を教えてください。」
- 「OAuth トークンの権限はどのように機能しますか？」
- 「Workload Identity Federation のスケジュールを説明してください。」
- 「CI/CD ジョブトークンの要件は何ですか？」

**実装状況**

- 「現在どのような概念実証が進んでいますか？」
- 「Code Purple の対象となる機能と、対象外の機能は何ですか？」
- 「現在、作業の妨げになっていることは何ですか？」
- 「最新の週次進捗報告を見せてください。」

**依存関係 & インフラ**

- 「GATE のデプロイにはどのようなインフラストラクチャの依存関係がありますか？」
- 「これは Cells アーキテクチャとどのように関係していますか？」
- 「どのようなデータベース操作が必要ですか？」
- 「Self-Managed と GitLab.com では、それぞれデプロイに何が必要ですか？」

**サービスアカウント & マシン ID**

- 「サービスアカウントの統合はどのように進めていますか？」
- 「マシンアイデンティティについてどのような計画がありますか？」
- 「Free ティアでサービスアカウントが利用できるようになるのはいつですか？」

**特定の Issue & エピック**

- 「PAT のきめ細かな権限設定に関連する GitLab の Issue を探してください。」
- 「Code Purple の提供状況を追跡しているエピックはどれですか？」
- 「トークンのスコープに関する最近の議論を見せてください。」

**クイックステータスチェック**

- 「Code Purple の最新状況を教えてください。」
- 「今週、作業の妨げになっていることはありますか？」
- 「直近の同期ミーティングで何が決まりましたか？」

### 技術ドキュメントのリンク {#technical-documentation-links}

- [End-to-end tests](https://gitlab.com/gitlab-org/gitlab/-/tree/master/qa/qa/specs/features/ee/browser_ui/10_govern)
