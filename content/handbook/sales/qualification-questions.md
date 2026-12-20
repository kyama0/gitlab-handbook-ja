---
title: "セールスディスカバリーとクオリフィケーション質問"
description: "お客様との対話を通じて真のニーズを理解し、信頼関係を築き、商談をクオリファイするには、効果的な質問戦略が不可欠です"
upstream_path: /handbook/sales/qualification-questions/
upstream_sha: b559d288e5c91c61e45871e6c59356f8cd555a59
translated_at: "2026-09-04T07:56:05+09:00"
translator: claude
stale: false
lastmod: "2026-08-27T23:30:57+02:00"
---

お客様との対話を通じて真のニーズを引き出し、確かな信頼関係を築き、商談（Opportunity）を適切にクオリファイするには、[効果的な質問戦略](https://docs.google.com/presentation/d/1caRLqSGNhFAQ9KuRVBaxI9cExOvBQBC4hd36uVfWFvs/edit?usp=sharing)が欠かせません。さらに、質の高いディスカバリーとニーズ分析を行うことで、お客様の状況に合わせた説得力のある顧客中心のソリューションを構築できるようになり、受注確度を高めて購買意思決定を前に進めることができます。

ターゲットとなるバイヤーペルソナには、CIO、CTO、VP of Application Development、Product Owner、App Developer / DevOps Engineer などが含まれます。

## **顧客戦略** {#customer-strategy}

### ゴール {#goal}

- 貴社のニーズと私たちが貢献できる方法を的確に理解するためにお伺いしますが、アプリケーション開発のプラクティスをモダナイズしてビジネスにより大きな価値を届けるうえで、長期的にどのような目標を掲げていらっしゃいますか？
- 何を実現しようとしており、なぜそれらの目標が重要なのですか？
- アプリケーションのデプロイ頻度を高めるためにどのような戦略をお持ちですか？それが実現できたら、ビジネスにはどのようなインパクトがありますか？
- 各目標の達成度をどのように測定しますか？
- どのようなクラウド戦略をお持ちですか？

### 目的（短期・中期の目標） {#objectives}

- 長期目標を踏まえたうえで、今後 6 〜 12 ヶ月における主要な目標は何ですか？
- アプリケーション開発プラクティスのモダナイズを進める中で、どのような課題に直面していますか？
- 現在の DevOps スタックの導入・運用において、1 つまたは数点だけ改善・解消できるとしたら、どこを変えたいですか？また、それはなぜですか？
- これまで <x> への移行を妨げてきた要因は何ですか？
- これらの課題が今後も解消されないまま続いた場合、どのような影響が生じますか？
- 今後を見据えたとき、他にどのような課題や障壁が生じると想定していますか？それらに備えて現在取り組んでいることはありますか？
- チームがさらに大きな成果を上げるうえで、足かせになっているものは他に何かありますか？

### 重点施策（イニシアチブ） {#initiatives}

- 現在、ご自身やチームではどのような優先施策に注力していますか？
- 現在計画中、または検討中の施策にはどのようなものがありますか？
- その関心や施策はどこから発案されたもので、対象スコープはどの範囲ですか？（注: 優先度の高い施策ほど成約確度が高く、早期にクローズする傾向があります）
  - 全社横断の施策ですか、事業部単位の施策ですか、それとも別の単位ですか？
- クラウドネイティブ関連の施策はありますか？ある場合、どのようなソリューション（例: Kubernetes）を検討していますか？

## **顧客ニーズ** {#customer-needs}

### 目指す成果 {#desired-outcomes}

- このプロジェクトにはどのような要件がありますか？どのような状態になれば「成功」と言えますか？
- 成功はどの指標で測定されますか？

### 現状 {#current-situation}

- 現在の状況についてお聞かせいただけますか？
- GitLab に注目されたきっかけは何ですか？（該当する場合）
- ご自身の役割と担当業務を教えていただけますか？（理想的な対象ロール: Infrastructure / Cloud / Enterprise Architect、DevOps、System Admin / Engineer、IT Manager / Director、Release Engineer、VP Engineering）
- 所属グループの業務内容をどのように説明されますか？
- 所属グループの規模はどのくらいですか？（狙い: GitLab の利用対象者と、商談規模がどこまで広がり得るかを把握する）
- 開発チームが現在取り組んでいるプロジェクトはどのようなものですか？
- 貴社のアプリケーション開発プラクティスの先進性を 1 〜 5 の 5 段階で評価するとしたら（1 = まったく近代化されていない、5 = 業界最高水準でモダン）、何点になりますか？その理由と、スコアをさらに引き上げるために必要なことも教えてください。
- 現在、DevOps スタック（またはアプリケーション開発ツールチェーン）でどのツールを使用していますか？
  - 課題管理やバグトラッキングには何を使っていますか？
  - CI には何を使っていますか？
  - コードレビューには何を使っていますか？
  - アプリケーションのデプロイにはどのツールを活用していますか？
  - 以下の技術導入について、現在および今後の計画を教えてください:
    - コンテナ
    - VM（仮想マシン）
    - マイクロサービス
    - Kubernetes
    - プロジェクト管理にはどのツールを使っていますか？
- どのプラットフォームやクラウドにデプロイしていますか？（AWS / GCP / Azure / VMware / OpenShift / その他）
  - AWS の場合: EC2、ECS、EKS、Fargate、Lambda のどれにデプロイしていますか？
  - GCP の場合: GCE、GKE、App Engine、Cloud Run のどれにデプロイしていますか？
  - Azure の場合: VM、AKS、Functions のどれにデプロイしていますか？
- 継続的インテグレーション（CI）と継続的デリバリー（CD）の成熟度や進捗状況をどう評価していますか？ご自身のグループや全社としてさらに改善したい領域ですか？
- 現在 GitLab CE をどのように利用していますか？（注: 該当する場合 — 事前に <https://version.gitlab.com/> を確認し、対象企業が CE を利用しているか把握しておく）
- 他部門でも Git を使っていますか？使っていない場合、その理由と現在利用中のバージョン管理システム（VCS）は何ですか？使っている場合、どのツールを利用していますか？
- 貴社では現在、セキュリティテストをどのように実施していますか？
- 静的アプリケーションセキュリティテスト（SAST）、依存関係スキャン、ライセンスコンプライアンスに関して、脆弱性を検出する現在のプロセスはどうなっていますか？
- 各種のテストツールやレビューツールにかかる費用は、組織やチームの予算にどの程度影響していますか？
- 顧客ユースケース別のさらに詳しいディスカバリー質問については、以下を参照してください:
  - [Version Control and Collaboration (VC&C)](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/version-control-collaboration/#discovery-questions)
  - [Continuous Integration (CI)](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/ci/#discovery-questions)
  - [DevSecOps](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/devsecops/#discovery-questions)
  - [Agile Planning and Management](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/agile/#discovery-questions)
  - [Continuous Delivery (CD)](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/cd/#discovery-questions)
  - [GitOps](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/usecase-gtm/gitops/#discovery-questions)

### 現状への満足度 {#level-of-satisfaction}

- 現在のアプリケーション開発・デリバリーのツールスタックは、全体としてどの程度うまく機能していますか？
- うまく機能している点はどこですか？
- 何か変えられるとしたら、どこを変えたいですか？また、それはなぜですか？
- 現在、最も大きな課題となっている要素は何ですか？なぜその課題がそれほど根強く厄介になっているのでしょうか？
- ご自身やチームが直面している問題の根本原因は何だとお考えですか？
- 成功を収めるために、他に何が必要ですか？

### 担当者個人のニーズ {#personal-needs}

- 今回の目標を達成するうえで、*あなたご自身*にとって最も重要なことは何ですか？
- このプロジェクトの成功に個人的に強い思いを持って取り組まれている理由は何ですか？
- プロジェクトが成功したら、あなた個人にとってはどのような意味や価値がありますか？
- 逆にうまくいかなかった場合、あなた個人にはどのような影響がありますか？
- 最も懸念されていることは何ですか？
- ベンダーやパートナーとの関係において、最も重視されることは何ですか？
- ベンダーとはどのような形で協力して進めるのが理想ですか？
- GitLab についてどのような評判を聞いていますか？また、どのような印象をお持ちですか？
- これまでに GitLab を使ったご経験はありますか？どのようなきっかけで GitLab を知りましたか？

## **顧客の意思決定** {#customer-decision}

### 意思決定プロセス {#decision-process}

- 貴社の意思決定プロセスはどのような流れになっていますか？
- 意思決定プロセスには何名（または何チーム）が関わりますか？
- どのエグゼクティブまたはシニアリーダー層の承認（スポンサーシップ）が必要ですか？
- 各チームやグループが個別にソリューションを購入しますか、それとも一元的に調達を担う部門がありますか？一元管理する部門がある場合、部署名を教えていただけますか？
- 目指しているゴールや要件の中で、高可用性（HA）の優先順位はどの程度高いですか？

### 意思決定基準 {#decision-criteria}

- 選定・意思決定にあたっては、どのような評価基準が用いられますか？

### 予算とスケジュール {#budget-and-timeline}

- 導入時期はいつ頃を予定していますか？そのスケジュールを動かしている背景は何ですか？また、時期に柔軟性はありますか？
- スケジュールを左右する重要な期限や契機（コンペリングイベント）はどの程度ありますか？差し支えなければ詳しく教えていただけますか？
- このプロジェクトにはどの程度の予算とリソースが割り当てられていますか？

### 競合 {#competitors}

- 他にも Git ベースの製品を検討していますか？検討している場合、どの製品ですか？
- 他に検討・評価しているベンダーやソリューションはありますか？
- 他の候補と比較して、GitLab はどのように評価されていますか？

### 価値実現までの時間（Time to Value） {#time-to-value}

- ロールアウトを成功させるために最も重要な取り組みは何だと思われますか？
- 価値実現までの時間（Time to Value）をさらに短縮できる余地はどこにあるとお考えですか？
- GitLab のエキスパートがアーキテクチャ設計とデプロイを代行した場合、貴社チームの工数をどれほど削減できそうでしょうか？
- チームを迅速かつスムーズに移行できることで、ビジネスにはどのようなメリットが生まれますか？
- GitLab、Git、あるいは GitLab CI/CD のベストプラクティスに関するトレーニングを実施した場合、開発者の生産性にどのような効果があるとお考えですか？
- 新しいツールやプラットフォームを導入する際のリスクを、貴社チームではどのように管理していますか？

## **GITLAB PREMIUM および ULTIMATE を提案するための質問** {#questions-for-selling-gitlab-premium-and-ultimate}

GitLab Premium および GitLab Ultimate の商談機会をより多く発掘する鍵は、*見込み客やお客様との対話において真にコンサルタティブな姿勢を貫くこと*です。具体的には以下の 2 点が重要です:

- **まず、各プランが解決できるお客様の課題とユースケースを深く理解しておくこと**
  - [Why Premium?](https://about.gitlab.com/pricing/premium/) ページを参照
  - [Why Ultimate?](https://about.gitlab.com/pricing/ultimate/) ページを参照
- そしてさらに重要なのは、効果的なオープンクエスチョンでディスカバリーを行い、お客様の回答にしっかり耳を傾けることで、各プランの機能がお客様の目指す成果に必要な要件（Required Capabilities）とどう結びつくかを見極めることです。

### GitLab Premium のディスカバリー質問

#### 概要

[GitLab Premium](https://about.gitlab.com/pricing/premium/) は、組織の運用効率を高め、より優れた製品をより迅速に提供できるよう支援します。高可用性（HA）、地理的レプリケーション（Geo）、段階的デプロイ、高度な設定、一貫した標準化を支え、DevOps デリバリーの全社拡大を可能にします。こうした機能がお客様にとって重要かどうかを見極めるため、以下の質問を活用してください。

#### エンタープライズレベルのサポート

- SDLC ツールチェーンで障害やダウンタイムが発生した場合、どのような影響がありますか？
  - 影響が大きい場合は、必須要件として [Priority Support](https://about.gitlab.com/support/#priority-support) を提案します
- 貴社にとって優先サポートはどの程度重要ですか？
  - Standard Support: 翌営業日対応サポート（24 時間 × 週 5 日体制、24 時間以内の初回応答）
  - Priority Support: 通常サポートは 4 時間以内の応答、システム停止時は 24 時間 365 日体制で 30 分以内の応答を保証（障害やダウンタイムの最小化に最適）
- 社内チームだけで GitLab をロールアウトすることにどの程度自信がありますか？導入計画の策定や展開を専門家が伴走して支援できるとしたら、どのような効果があるでしょうか？
  - [Customer Success Manager](https://about.gitlab.com/services/customer-success-management/) の支援によって、導入リスクの低減、価値実現までの期間短縮、ROI および TCO の最適化を図れることを訴求します
- 普段、ソフトウェアのアップグレードはどのように実施していますか？予期せぬトラブルを防ぐために、GitLab サポートがアップグレード作業を支援できると役立ちますか？
  - 「はい」の場合は、GitLab の *Upgrade Assistance* を提案します

#### 高可用性とディザスタリカバリーの実現

- 貴社の HA（高可用性）戦略はどのようなものですか？策定されていますか？また、その理由は何ですか？
  - HA サポートが必要な場合は、[リファレンスアーキテクチャ](https://docs.gitlab.com/ee/administration/reference_architectures/)に基づく Premium の HA サポートを提案します（注: Free でも HA 構成自体は可能ですがセルフサポートとなり、GitLab エキスパートによるサポートは含まれません）
- [ディザスタリカバリー（災害復旧）](https://docs.gitlab.com/ee/administration/geo/disaster_recovery/index.html)にはどのように対応していますか？
  - Premium および Ultimate でのみ提供される GitLab の Disaster Recovery 機能では、数分以内に別データセンターへのフェイルオーバーを実行できます
- 開発チームは主に同じ拠点・地域に集まっていますか、それとも世界各地に分散していますか？分散している場合、拠点間の開発者のレイテンシー（通信遅延）を最小限に抑えるためにどのような対策をとっていますか？
  - お客様にとって重要な課題である場合は、[地理的レプリケーション（Geo）](https://docs.gitlab.com/ee/administration/geo/index.html)が必須要件になるか担当 SA と相談してください

#### 開発者の生産性向上

- 開発チームの生産性を最大化することはどの程度重要ですか？
- 開発者の生産性を高めるために 1 つだけ変えられるとしたら、何を変えますか？また、それはなぜですか？
- グラフやレポートを分析してチーム・プロジェクト・グループ単位の生産性を把握し、傾向やベストプラクティスを可視化できるとしたら、全体の生産性向上にどう役立ちますか？
  - 関心がある場合は、[Productivity Analytics](https://docs.gitlab.com/ee/user/analytics/productivity_analytics.html) を提案します
- 現在、コードレビューとフィードバックの追跡・管理はどのように行っていますか？
  - GitLab Premium には標準で [マージリクエストレビュー機能](https://docs.gitlab.com/ee/user/discussions/index.html#merge-request-reviews)が備わっています
- 開発者全体の生産性を底上げするうえで、一貫した標準プラクティスを徹底することはどの程度重要ですか？
  - [グループおよびファイルテンプレート](https://docs.gitlab.com/ee/user/group/#group-file-templates)を使うと、よく使うファイル種別のテンプレート一式をグループ内の全プロジェクトで共有できます
- 開発者のシステムログイン手順を簡素化・効率化するためにどのような取り組みをしていますか？現在 SmartCard 認証を利用していますか、または導入予定はありますか？
  - 「はい」の場合は、Premium の [Smart Card 認証](https://docs.gitlab.com/ee/administration/auth/smartcard.html)機能を訴求します

#### プロジェクト計画の効率化

- 既存のソフトウェア開発ツールチェーンでは、現在どのようにプロジェクト計画を管理していますか？
- プロジェクト計画業務を効率化するために 1 つだけ変えられるとしたら、何を変えますか？また、それはなぜですか？
- タスクの割り当てや進捗追跡の管理・可視化がシンプルになると、貴社にはどのようなメリットがありますか？
- プロジェクト計画の効率化が重視される場合は、以下の機能がどう役立つかを提案してください（各機能の価値の詳細については [Why GitLab Premium? ページ](https://about.gitlab.com/pricing/premium/)を参照）
  - [Group Backlog management](https://docs.gitlab.com/ee/user/project/issue_board.html#multiple-issue-boards) - 複数の Issue ボードを使ったグループレベルのバックログ管理により、今後の作業の追跡・スコープ定義・計画を簡素化
  - [Group Milestone Boards/Lists](https://docs.gitlab.com/ee/user/project/issue_board.html#multiple-issue-boards) - 今後のリリース／マイルストーンで提供予定の作業を可視化
  - [Assignee Boards/Lists](https://docs.gitlab.com/ee/user/project/issue_board.html) - 視覚的な担当者別ボードでチームメンバーへのタスク割り当てを効率化
  - [Group Issue Boards](https://docs.gitlab.com/ee/user/project/issue_board.html#multiple-issue-boards) - 動的に作業を割り当て・追跡できる複数の Issue ボードでプログラム（グループ）全体を視覚的に管理
  - [Issue Analytics](https://docs.gitlab.com/ee/user/group/issues_analytics/index.html) - 一貫した標準プラクティスを確立

#### 確信を持ったデプロイ

- チームの目線を揃え、適切なタイミングで正しい優先事項に取り組めるようにするためにどう工夫していますか？
  - [エピック（Epics）](https://docs.gitlab.com/ee/user/group/epics/) - ビジネスアイデアや施策を整理・計画し、優先順位を設定
  - [ロードマップ（Roadmaps）](https://docs.gitlab.com/ee/user/group/roadmap/) - ビジネス施策の時系列の流れを可視化し、今後の機能のリリース時期を計画

- 現在の状況を把握するためにいくつのツールを確認する必要がありますか？それにどれくらい時間がかかり、チームにどのような負担を与えていますか？
  - この質問から DevOps ツールチェーン全体の可視性不足という課題が見えてきた場合は、組織全体の運用健全性を一元的に俯瞰できる GitLab Premium の [Operations Dashboard](https://docs.gitlab.com/ee/user/operations_dashboard/index.html#doc-nav) を提案します
- 現在のソフトウェアデプロイ管理体制に対する安心感・自信をどう評価していますか？軽減したいリスクはありますか？ある場合、それは何で、なぜですか？GitLab Premium は、以下をはじめとする多彩な機能で確信を持ったデプロイを実現します（各機能の価値の詳細については [Why GitLab Premium? ページ](https://about.gitlab.com/pricing/premium/)を参照）
  - [Multi Project Pipelines](https://docs.gitlab.com/ee/ci/pipelines/downstream_pipelines.html#multi-project-pipelines) - 複数プロジェクトの CI パイプラインを連携させ、統合されたソリューションをデリバリー
  - [Protected Environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html) - 統制を効かせ、特定環境への変更アクセス権限を制限

#### 開発統制・コンプライアンス管理

- 現在、コードレビューやフィードバックをどのように追跡・管理していますか？
- SCM から CI までの現在のワークフローを教えてください。パイプラインが失敗した際、どのような手順で修正対応を行っていますか？
- コード変更が発生したその場で協働できるとしたら、生産性にどのような効果がありますか？
- 次回リリースはいつですか？リリース遅延のリスクはどの程度ありますか？また、どの段階で上位マネジメントへエスカレーションされますか？
- 既存のソフトウェア開発ツールチェーンにおいて、監査対応とコンプライアンスを現在どのように管理していますか？
- 複数のツールにまたがって監査証跡やエビデンスを集約する作業は、どの程度容易（または困難）ですか？そのプロセスを迅速化できれば、どのようなメリットがありますか？
- セキュリティやコンプライアンスに関するデータを日頃どのように収集していますか？万一セキュリティ侵害が発生した場合、どのような影響があり、誰が対応に関わりますか？どのような情報が必要になり、チームが監査証跡を提出するまでにどれくらいの時間がかかりますか？
- GitLab Premium には、監査対応やコンプライアンス強化を支援する以下の機能が含まれています（各機能の価値の詳細については [Why GitLab Premium? ページ](https://about.gitlab.com/pricing/premium/)を参照）
  - [Audit Logs](https://docs.gitlab.com/ee/administration/audit_event_reports.html) - ユーザーごとの変更履歴を確認し、アクセス状況を追跡
  - [Auditor users](https://docs.gitlab.com/ee/administration/auditor_users.html) - GitLab インスタンス上のすべてのプロジェクト、グループ、その他リソースに対する読み取り専用アクセス権を付与
  - [Merge Request Reviews](https://docs.gitlab.com/ee/user/discussions/index.html#merge-request-reviews) - マージリクエストのコードレビューで複数のコメントを下書きし、まとめてレビュー・解決
  - [Verified Committer](https://docs.gitlab.com/ee/user/project/repository/push_rules.html#enabling-push-rules) - 認可・検証済みのチームメンバーのみがプロジェクトへコミットできるよう制限
  - [Require Signed Commits](https://docs.gitlab.com/ee/user/project/repository/push_rules.html#enabling-push-rules) - コントリビューターに署名付きコミットを義務付けるポリシーを適用

### GitLab Ultimate のディスカバリー質問

#### 概要

[GitLab Ultimate](https://about.gitlab.com/pricing/ultimate/) は、運用効率の向上、より優れた製品の迅速な提供、そしてセキュリティとコンプライアンスリスクの低減を実現します。エグゼクティブ層の可視性や全社レベルでの戦略的活用が求められるプロジェクトに最適なプランであり、優先順位・セキュリティ・リスク・コンプライアンスを統合管理しながらデリバリーを最適化・加速することで、企業の IT 変革と高度な DevOps 成熟度の達成を支援します。こうした機能がお客様にとって重要かどうかを見極めるため、以下の質問を活用してください。

#### セキュリティ

- サイバーセキュリティは、ご自身および貴社にとってどの程度重要な課題ですか？
- すべてのアプリケーションの安全性を確保するために貴社が講じている対策をどのように評価していますか？
- 全アプリケーションのセキュリティを確保するうえで、これまで（または現在）どのような課題に直面していますか？
- GitLab Ultimate はパイプラインにセキュリティを組み込み、開発チームへ早い段階で具体的なフィードバックを返す以下のセキュリティ機能を備えています:
  - [Static Application Security Testing (SAST)](https://docs.gitlab.com/ee/user/application_security/sast/) - 静的コードを解析し、潜在的なセキュリティ上の問題をチェック
  - [Dynamic Application Security Testing (DAST)](https://docs.gitlab.com/ee/user/application_security/dast/) - レビューアプリ（実行中アプリケーション）を解析し、潜在的なセキュリティ上の問題を特定
  - [Dependency Scanning](https://docs.gitlab.com/ee/user/application_security/dependency_scanning/) - サードパーティの依存ライブラリを評価し、潜在的な脆弱性を特定
  - [Container Scanning](https://docs.gitlab.com/ee/user/application_security/container_scanning/) - Docker イメージを解析し、潜在的なセキュリティ上の問題をチェック
  - [Security Dashboard](https://docs.gitlab.com/ee/user/application_security/security_dashboard/#project-security-dashboard) - 各プロジェクトおよび複数プロジェクト横断の最新セキュリティ状況を可視化
  - [Security Metrics and Trends (future)](https://gitlab.com/gitlab-org/gitlab-ee/issues/6954) - 検出・対応・解決された脆弱性の件数と、解決までの全サイクルに要した時間に関するメトリクスおよび履歴データ

#### コンプライアンス

- プロジェクトの依存ライブラリに含まれるライセンスを追跡し、特定ライセンスの承認・拒否を管理するライセンスコンプライアンスは、貴社にとってどの程度重要ですか？
- GitLab Ultimate では以下のコンプライアンス機能を提供しています:
  - License Compliance - プロジェクトに新たに含まれたソフトウェアライセンスを検出し、特定ライセンスの使用を承認または拒否
  - [Compliance Templates](https://docs.gitlab.com/ee/user/project/working_with_projects.html#enterprise-templates) - 各種規制基準に沿った監査管理を効率化するテンプレート。現在 HIPAA が利用可能で、直近のロードマップに SOX および SOC2 が含まれています。

#### プロジェクトインサイト

- プロジェクト運営で重要な指標（トリアージの健全性、一定期間内の Issue 作成数・クローズ数、マージリクエストがマージされるまでの平均時間など）に関するインサイトを得られるとしたら、貴社の業務効率にどのような効果がありますか？
  - 関心がある場合は、[Project Insights](https://docs.gitlab.com/ee/user/project/insights/) を提案します

#### ポートフォリオマネジメント

- 現在、ソフトウェア開発・デリバリープロジェクトの開始から完了までをどのように追跡していますか？
- シニアリーダー層に対して、これらプロジェクトのエンドツーエンドの可視性を提供することはどの程度容易（または困難）ですか？
- 重要プロジェクトに関わる全員が、単一のツール上でポートフォリオの計画・進捗追跡・実行状況を共通のビューで把握できたら、生産性にどのような効果がありますか？
- GitLab Ultimate は、エンドツーエンドのインサイトと可視性を実現する強力なポートフォリオマネジメント機能を備えており、ビジネス価値の創出に集中できるよう組織を支援します。主な機能は以下のとおりです:
  - [Multi Level Epics](https://docs.gitlab.com/ee/user/group/epics/) - ビジネスアイデアや施策を多階層で整理・計画・優先順位付け
  - [VSM Workflow Analytics (future)](https://gitlab.com/gitlab-org/gitlab-ee/issues/7269) - エンドツーエンドのバリューストリームを可視化し、ボトルネックを特定・解消
  - [Risk Management (future)](https://gitlab.com/gitlab-org/gitlab-ee/issues/3978) - エピックが期日どおりに完了しないリスクを管理
  - [What-If Scenario Planning (future)](https://gitlab.com/gitlab-org/gitlab-ee/issues/3979) - 変更を加えた場合にポートフォリオ全体へ及ぶ影響をシミュレーションして可視化
  - [Roadmap Capacity Planning (future)](https://gitlab.com/gitlab-org/gitlab-ee/issues/6777) - 工数・キャパシティの観点から今後の計画の実現可能性を可視化

#### その他

- ゲストユーザー - Ultimate ではゲストユーザーはライセンス数にカウントされません

## **状況別の追加質問** {#additional-questions-if}

### 見込み客が無料トライアルに申し込んだ場合（目標: トライアルを成功に導く）

- ご自身および貴社にとって、どのような結果が得られれば「トライアル成功」と言えますか？
- 今回の評価で最も重視している基準は何ですか？
- GitLab を何名規模で導入することを想定していますか？
- 他にも並行して評価しているツールはありますか？
- 意思決定の時期はいつ頃を予定していますか？
- まずは社内の 1 部門から EE（有償版）を導入されるご予定ですか？
- 一部グループのみでの導入を検討されている場合、現時点で全社導入に踏み切るうえで障壁となっている要因は何ですか？

### GitHub および GitHub Actions との競合・提案時

- バトルカードとディスカバリー質問を[こちら](https://web.archive.org/web/20240331181506/https://about.gitlab.com/competition/github/)で確認してください

### Microsoft Azure DevOps との競合・提案時

- バトルカードとディスカバリー質問を[こちら](https://about.gitlab.com/blog/2020/07/09/integrating-azure-devops-scm-and-gitlab/)で確認してください

### BitBucket との競合・提案時

- バトルカードとディスカバリー質問を[こちら](https://about.gitlab.com/blog/2016/01/27/comparing-terms-gitlab-github-bitbucket/)で確認してください

### お客様が Jira を利用している場合

- 貴社内での現在の Jira の運用状況を教えていただけますか？
- Jira に関して課題に感じている点があれば教えていただけますか？

### 導入後のアカウント拡大（ポストセールス）

目標: 購入の決め手を把握し、そこで得たヒントをさらなる利用拡大や他商談の提案に活かす

- GitLab の定着・活用状況はいかがですか？
- GitLab EE のどのような点が気に入っていますか？
- 使いづらい点や疑問に思っている点はありますか？
- GitLab はご自身のグループにどのような効果をもたらしましたか？主にどのようなユースケースで活用されていますか？
  - コード品質の向上ですか？
  - リリーススピードの短縮ですか？
- 現在いくつのプロジェクトを運用していますか？
- ご自身やチームとして、今後 GitLab に追加してほしい機能や改善要望はありますか？
- 他部門がまだ GitLab を使っていないことで生じている課題はありますか？
- 他にも GitLab を使うことでメリットを得られそうな部門やグループはありますか？
- ある場合、どのようにお声がけするのがよいかアドバイスをいただけますか？
- プロビジョニング済みのライセンスのうち、現在実際に利用されているのは何シートですか？
- 利用率が低い場合: 私どもで何かお手伝いできることはありますか？
- ライセンス利用率が高い場合: 今後の増員・拡大計画を尋ね、いつ頃シート数の追加が必要になりそうか確認します
- GitLab の導入事例（リファレンス顧客）としてご協力いただくことは可能でしょうか？差し支えなければ、GitLab がご自身や貴社にどのように役立ったかお聞かせください。
