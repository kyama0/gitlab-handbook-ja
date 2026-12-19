---
title: エンジニアリング
upstream_path: /handbook/engineering/
upstream_sha: "52419353ea755a1ac823553385f8636ff2fcde17"
translated_at: "2026-11-01T15:34:16.380969+00:00"
translator: codex
stale: false
lastmod: "2026-10-30T14:17:26-04:00"
---

[GitLab の Product チーム](/handbook/product/)は、プラットフォームを拡張するにあたり、顧客のニーズをもとに「何を」作るか、事業戦略をもとに「なぜ」作るかを考えます。Engineering は、「どのように」実装し「いつ」リリースするかを決めます。このページでは、GitLab でのエンジニアリングの進め方を紹介します。

## エンジニアリングの方向性 {#engineering-direction}

GitLab の 3 か年戦略の実現に、Engineering 部門の一人ひとりが貢献してくれることを楽しみにしています。新しいものを作るときも既存のものを改善するときも、スケーラビリティ、使いやすさ、障害からの回復力、システムアーキテクチャを改善するアイデアを積極的に提案し、プロダクトの方向性に影響を与えてほしいと考えています。特定の分野の知識を深めたいときには、学習やスキル向上に役立つリソースを利用できます。

私たちは、GitLab のあらゆる機能が大企業の求める水準を満たすようにすることと、AI 機能の一般提供（GA）に必要な取り組みを支援することに力を注いでいます。

大企業の要件を満たすため、複数のチームが協力して GitLab Dedicated や Cells インフラストラクチャの整備を続け、災害復旧体制やサポート内容を改善しています。目標は可用性の向上とサービス復旧体制の改善です。

## エンジニアリング文化 {#engineering-culture}

GitLab のエンジニアリング文化には、GitLab のバリューに根ざしたプロセス、ワークフロー、原則、優先順位が含まれます。これらを通じて私たちは日々技術を磨いています。エンジニアは成長しながら技術面で卓越した成果を上げ、プロダクトや人、会社全体によい影響を広く及ぼせます。この文化は主に知識の共有とコラボレーションを通じて受け継がれ、発展していきます。誰もが貢献できる GitLab では、誰でもこの文化づくりに参加できます。

### エンジニアリングの卓越性 {#engineering-excellence}

エンジニアリングの卓越性とは、ソフトウェア製品を作る過程で開発効率と品質を高め、よりよい成果を出したいという内発的な動機と定義できます。強いエンジニアリング文化と「誰もが貢献できる、よりよいソフトウェアを作る」というミッションが、この動機を支えています。

### エンジニアリング・イニシアチブ {#engineering-initiatives}

GitLab プロジェクトのパフォーマンス、可用性、セキュリティを重視するよう率先して働きかけるのは Engineering です。エンジニアの作業時間の 60% については Product Management が優先順位を決めます。これらの分野で常に先を行くために、Engineering の全員が Product Management の[優先順位を決めるプロセス](/handbook/product/product-processes/cross-functional-prioritization/)に参加しましょう。残りの 40% については、プロダクト、それを支えるプラットフォーム、基盤技術を改善する取り組みの優先順位を Engineering が決めます。

この 40% の時間に取り組む仕事は、各チームの Engineering Manager が調整し、優先順位を決めます。Engineering 部門全体で作業と成果を追跡できるよう、対象の Issue と MR に `Engineering Time` ラベルを付けてください。

- Engineering 全体に関わる取り組みに貢献し、ワーキンググループ関連の作業に参加します。
- Support チームが提出した修正をレビューします。対象のマージリクエストには `Support Team Contributions` ラベルが付いているので、[オープン中の MR をこのラベルで絞り込む](https://gitlab.com/gitlab-org/gitlab/-/merge_requests?label_name%5B%5D=Support%20Team%20Contributions)ことができます。
- [Issue のトリアージ](/handbook/product-development/how-we-work/issue-triage/)で優先度が高いと判断した Issue に取り組みます。これはコミュニティとの約束です。コミュニティから寄せられた MR のレビューや不具合の修正にも、一定の時間を確保する必要があります。
- 機能やその依存先（基盤となるインフラストラクチャを含む）のパフォーマンス、安定性、スケーラビリティを改善します。こうした Issue の内容は Product チームと一緒に決めますが、提案された改善の計画、優先順位の決定、調整は Engineering が主導する場合があります。
- 作業効率を高めるために、ツールチェーンを改善し、アップグレードします。
- 技術的負債の解消、古くなった依存関係の更新や置き換え、ログ記録や監視機能の強化を通じて、コードベースを改善します。
- 新しい技術や機能強化の案、今後の可能性を十分に検討するために、概念実証用のモデルを作成します。
- 社内からのコミュニティ貢献として、プロダクトの改善や機能強化に取り組みます。バックログでの優先度は低くても、すぐに着手でき、社内の開発生産性を高める項目に集中します。

### エンジニアリング・イノベーション {#engineering-innovation}

Engineering Innovation は、エンジニアが個人や小規模チームで新しいアイデアを試したり、概念実証を行ったりするための新しい手順です。通常は規模を絞って期限を設け、イテレーションを重ねながら、アイデアを実際に使える実験的な機能や製品に発展させられるかを検証します。[GitLab におけるイノベーションガイド](./workflow/engineering-innovation.md)を参照してください。

### 技術ロードマップ {#technical-roadmaps}

上で紹介した 40% の時間の使い方には、グループの長期的な技術ロードマップを作る際や、事業全体の目標に沿って技術的な作業の優先順位を決める際に参考になるものがあります。あわせて次の点も検討してください。

- 次の点を自分に問いかけてみてください
  - 作業が遅れる原因として特に多いのは何ですか？（開発の妨げになっている長年の技術的負債、担当領域に詳しいレビュアーの不足、パイプラインの実行時間といったチーム外の要因など）
  - 特定の領域が原因で、同じようなバグやセキュリティ上の問題が繰り返し発生していませんか？
  - チームでリファクタリングを検討している箇所はありますか？
  - チームが特定のプロセスに苦労していますか？
  - より大きな問題を示唆する最近のインシデントがありましたか？
  - 特定の領域について支援を求められることがよくありますか？
  - チームが約束した成果物を予定どおりに届けられないことがよくありますか？何があれば改善できますか？
  - 担当領域で、エンドポイントの応答が遅い、応答にばらつきがある、断続的にエラーが発生するといったパフォーマンス上の懸念はありますか？現状のままでは機能や担当領域を拡張できないなど、スケーラビリティの面ではどうですか？
  - 最も不安定なのはどこですか？担当領域について運用担当者やサポート担当者に意見を聞きましたか？
  - 必要な箇所にアプリケーションの制限やレート制限を設けていますか？
  - セキュリティ、是正措置、infradev に関する未対応の Issue を減らしてきましたか？
  - エラーバジェットの表示は緑色ですか？
  - フィーチャーフラグはコードベースから削除されましたか？
  - ユニットテスト、統合テスト、E2E テストで必要な範囲を十分に網羅していますか？
  - 機能に関する適切なドキュメントがありますか？
  - 機能について、テレメトリの収集、ログの記録、監視を十分に行っていますか？
  - 問題をすばやく簡単に診断できるよう、適切なエラー処理やエラーコードを用意していますか？
- このようなデータを収集してください
  - Master:Broken Issue
  - ~"severity::1" および ~"severity::2" バグ
  - Missed-Slo Issue
  - 不安定なテストの Issue
  - ~"type::maintenance" Issue
- プロダクトの将来の状態について考えてください
  - 来年の今頃、プロダクトがどのような状態になっていてほしいですか？
  - それを達成するための技術的要件は何ですか？
  - 調査や概念実証（POC）が役立つ技術課題は何ですか？
  - どの障害を取り除けば、目標を達成しやすくなりますか？
  - これらの問題を解決すると、パフォーマンスや事業にどのような影響がありますか？
  - 技術ロードマップを定期的にレビューできるよう、チームの仕事の進め方をどう変えますか？

#### 技術ロードマップのプロセス {#technical-roadmap-process}

Engineering Manager（EM）は、チームと協力して技術ロードマップのバックログを作成する責任を負います。すべての項目を「Technical Roadmap」ラベルを付けたエピックと Issue に記録することをお勧めします。

全社的な取り組みが決まったら、各グループは自分たちのロードマップと作業の優先順位に必ず反映しなければなりません。たとえば、フロントエンドの工数の 40% を Vue のアップグレードに割り当てたり、特定の領域の Cells 関連の Issue をマイルストーン XYZ までにすべて完了させたりします。

各項目の優先順位は、次の 3 点を踏まえて決めることをお勧めします。

1. 事業全体の目標
2. エンジニアリングのビジョン
3. チームが確保できる工数と専門知識

計画を立てる際の指針は次のとおりです。

- 通常のマイルストーン計画で、技術ロードマップの項目に総作業時間の 40% を割り当てます。
- 進捗の追跡や調整をしやすくするため、関連するすべての Issue に「Technical roadmap」ラベルを付けます。

主な手順は次のとおりです。

1. 技術的負債と改善の余地がある箇所を特定し、記録する
2. 各項目の影響と必要な工数を見積もる
3. 事業上の価値と戦略との整合性に基づいて優先順位を決める
4. 既存のイテレーションやマイルストーンの計画に組み込む
5. ロードマップを定期的にレビューし、調整する

こうすることで、機能開発と技術的な改善のバランスが取れ、開発組織が長期にわたって効率よく活動を続けられます。

### コミュニティ貢献 {#community-contributions}

私たちは 3 か年目標として、[月間の貢献者数を 1,000 人に増やすこと](/handbook/company/strategy/#2-build-on-our-open-core-strength)を掲げています。コミュニティの力を借りて、新しいステージを充実させ、ロードマップに載っていない機能でも顧客の要望に応じて追加し、さらにプロダクトの多言語化も進めるためです。

### ダイバーシティ {#diversity}

[多様なチームはより良いパフォーマンスを発揮します](https://www.cio.com/article/189194/5-ways-diversity-and-inclusion-help-teams-perform-better.html)。多様なチームでは帰属意識が育ち、信頼が深まり、意思決定の質が上がり、より幅広い人材が集まります。[また、事実を重視し、注意深く検討する傾向が強く、新しいアイデアも生まれやすくなります](https://hbr.org/2016/11/why-diverse-teams-are-smarter)。グローバルに採用し、エンジニアリング部門の女性およびこれまで組織内での割合が低かったグループ（URG）に属する人を増やすことで、誰もが仕事で力を最大限に発揮できるようにしています。

### チームの成長 {#growing-our-team}

戦略的な採用は最優先事項です。プロダクトに情熱を持ち、GitLab を市場で最高の DevSecOps ツールにする力のある人を引き続き採用できることを楽しみにしています。現在は、内定から入社までの期間の短縮と、多様なチームをつくるための採用に力を入れています（上記の[ダイバーシティ](#diversity)を参照）。各職種に最適な候補者を一貫した手順で見極めるため、構造化面接、行動面接、状況面接といった業界標準の手法も取り入れています。マネージャーが採用と現メンバーの育成の両方に時間を割くうえで、採用部門と協力できるのは心強いことです。

### 機能の充実と安定性の向上で顧客のニーズに応える {#expand-customer-focus-through-depth-and-stability}

ご想像のとおり、私たちが特に力を入れているのはプロダクトの改善です。

**エンタープライズ顧客**が SaaS プラットフォームに当然期待するセキュリティと信頼性の水準を満たせるよう、プロダクトを改善しています _(SaaS Reliability)_。また、顧客が自社の DevOps 変革に役立つ機能を見つけられるよう、利用状況の指標を充実させています _(Usage Reporting)_。Sales や Support に連絡する手間をかけずにライセンスを購入・管理できる機能も提供しています _(E-Commerce and Cloud Licensing)_。さらに、エンタープライズ顧客の要望に応えて、Suggested Reviewers に対応し、Work Items でポートフォリオを管理しやすくするとともに、Audit Events でユーザーの受動的な操作をより詳しく把握できるようにしています。

**Free ユーザー**向けには、オープンコアの仕組みを活かした製品提供の効率を高めています。学生、スタートアップ、教育機関、オープンソースプロジェクト、GitLab の貢献者、非営利団体への支援と還元を続けるためです。

**連邦機関**に、GitLab の SaaS が必要なセキュリティ基準を満たしているとより強く信頼してもらえるよう、FedRAMP 認証の取得を進めています。米国の連邦機関が GitLab を利用するには、この認証が必須です。

**ホスト型サービスのお客様**向けには、Workspace イニシアチブを通じて Self-Managed と GitLab Hosted のどちらの環境でも同じ機能を使えるようにしています。また、クラウドの柔軟性と、シングルテナント環境のセキュリティやパフォーマンスを両立したい顧客向けに GitLab Dedicated を立ち上げています。

**CI/CD** を利用する顧客向けには、選べる Runner の種類を増やし、macOS、Linux/Docker、Windows にも対応を広げています。また、負荷に応じてビルドエージェントの数を自動で調整しています。

### 休暇の取得 {#taking-time-off}


{{% note %}}
PTO が連続 5 日以上になる場合は、この手順に従うことが期待されています。日数には休暇の前後に続く祝日を含め、週末は除きます。連続 5 日未満の PTO には引き継ぎ Issue は不要です。数営業日を挟んで連続 5 日未満の PTO を複数回取る場合も同様です。ただし、休暇の長さにかかわらず、引き継ぎ Issue を作成しても構いません。特に、チームの業務を滞りなく進めながら、各自が柔軟に休暇を取れるようにしたい場合に役立ちます。
{{% /note %}}

Engineering 部門では、業務を継続し、約束した成果を出せるように、PTO の引き継ぎに Issue を使う手順を導入しています。GitLab にはすでに同様の正式な手順があり（[PM の引き継ぎ Issue](/handbook/product/product-management/product-manager-role/#creating-a-pm-coverage-issue)など）、Engineering の一部のチームでも管理職以上を対象に日常的に実施してきました。この方法なら、ほかのメンバーの業務に支障をきたさずに、休暇を通じてチームメンバーの心身の健康を引き続き支えられます。

対象となる職位では、PTO の引き継ぎ Issue の作成が必須です。それより下の職位でも作成をお勧めします。どの職位でも、たとえ書くことがほとんどなくても、Issue を作成する過程で、自分が抱えている仕事と休暇がその仕事に及ぼす影響を考えることになります。作業を休暇明けまで待つ場合も、代理の DRI を指名する場合も、決定事項を明確にして記録に残せます。

マイルストーンの計画が確定した後（[**マイルストーン開始の 5 日前の月曜日**](/handbook/engineering/workflow/#product-development-timeline)を参照）は、前後に続く祝日を含め、週末を除いて連続 5 日を超える PTO は申請できません。そのマイルストーンの計画に支障が出るのを防ぐためです。次のような例外もありますが、どの場合もマネージャーへの相談が必要です。

- 緊急の事情がある場合
- チームや個人がマイルストーンの早い段階で目標を達成した場合（私たちは活動量よりも、どのような効果を上げたかを評価します）
- チームメンバーに、どうしてもこれだけの日数の PTO が必要な事情がある場合

チームはマイルストーンを計画する際に、引き継ぎ Issue をもとに、出勤予定のメンバーで約束した仕事を完了できるか確認できます。人手が足りない場合は、顧客に必要な成果を届けるために何ができるか、チームメンバーと一緒に検討できます。

以下では、[柔軟な PTO ポリシー](/handbook/people-group/time-off-and-absence/time-off-types/)を補足し、チームメンバーがマネージャーとどう調整するかを具体的に説明します。

#### 1. Engineering の引き継ぎ Issue を作成する {#1-creating-an-engineering-coverage-issue}

[この Issue テンプレート](https://gitlab.com/gitlab-com/engineering-division/pto-coverage/-/issues/new)を使って、誰がどの業務を引き継ぐかを明確にしてください。長期休暇の場合は、不在中に判断を下せる DRI（Directly Responsible Individual）を 1 人以上決めておくことが重要です。マネージャーやほかのエンジニア、チームの Product Manager などが候補になります。不在中に DRI が適切に判断できるよう、必要な情報をすべて引き継ぎ Issue に詳しく記載してください。特に、業務への影響の見込み、検討済みの軽減策、代理対応の代替案を明記しましょう。

引き継ぎ Issue に書いた内容の背景を補足したい場合は、詳しく説明するために引き継ぎのミーティングを別途開いても構いません。

ほかの職能のメンバーに代理対応を頼めるだけの余力があるかを検討する際は、マネージャーやほかの関係者に相談することをお勧めします。たとえば、PM、EM、PD は、担当するプロダクト領域について顧客やユーザーも含めた共通の知識があるため、互いに業務を代行できるのが理想です。ただし、PM にエンジニア固有の業務を引き受ける余力や専門知識があるとは限りません。休暇を取るエンジニアのマネージャーや同じステージの別のエンジニアに協力を頼むほうがよい場合もあります。関係するチームやマネージャーと必要な話し合いの場を設けてください。

#### 2. Engineering の引き継ぎ Issue をマネージャーと共有する {#2-sharing-your-engineering-coverage-issue-with-your-manager}

引き継ぎ Issue を作成したら、マネージャーがレビューして承認できるよう、マイルストーンの計画を立てる前に共有してください。いつまでに休暇を知らせる必要があるかは、[PTO ポリシーの最新の指針](/handbook/people-group/time-off-and-absence/time-off-types/)を確認してください。

新たに引き受ける仕事に、予定している PTO が影響しないか検討してください。担当する仕事に遅れが出た場合は、約束した成果を出せるよう、代理対応の計画を用意する必要があります。

#### 3. マネージャーが引き継ぎ Issue をレビューする {#3-manager-reviews-coverage-issue}

マネージャーは、チームメンバーから共有された引き継ぎ Issue をレビューします。必要に応じて、関係者や影響を受けるプロジェクトの DRI に、計画の前提が正しいかを確認します。

マネージャーは承認の可否を判断するか、別の調整方法や不測の事態に備えた代替案について話し合います。マネージャーが引き継ぎ Issue の承認欄にチェックを入れたら、休暇を取る本人が Workday に休暇を登録します。

#### 4. 休暇の予定を知らせる {#4-communicate-your-time-off}

引き継ぎ Issue が承認されたら、[休暇の予定を知らせ](/handbook/people-group/time-off-and-absence/time-off-types/)、引き継ぎ Issue へのリンクを添えて Deel/Workday に PTO を登録します。マイルストーンの計画を立てる前に、Slack チャンネルや GitLab のステータスなどで、関係する同僚に引き継ぎ Issue を共有します。

#### 5. 休暇を取る {#5-take-your-time-off}

仕事から離れて、必要な休暇を取ってください！

#### 6. 休暇から戻る {#6-returning-from-time-off}

休暇明けには、やることが多くて気が重くなることもあります。代理の DRI と一緒に、不在中の変更点や現在の優先事項を確認しましょう。状況を把握するまで返信が遅れるかもしれないことも、率直に伝えてください。[休暇明けに仕事に戻る際のヒント](/handbook/people-group/time-off-and-absence/time-off-types/)も参考にしてください。

## エンジニアリング部門 {#engineering-departments}

エンジニアリング部門には 5 つの部署があります。

- [DevOps Engineering Department](/handbook/engineering/devops/)
- [AI Engineering Department](/handbook/engineering/ai/)
- [Sec Department](/handbook/engineering/development/sec/)
- [Infrastructure Platforms](/handbook/engineering/infrastructure-platforms/)
- [Support Engineering Department](/handbook/support/)

## その他の関連ページ {#other-related-pages}

- [CTO Leadership Team](/handbook/engineering/cto-leadership-team/)
- [Database Engineering](/handbook/engineering/development/database/)
- [開発原則](/handbook/engineering/development/principles/)
- [Engineering メトリクス](/handbook/product/groups/product-analysis/engineering/dashboards/)
- [Engineering の README](/handbook/engineering/readmes/)
- [よく使うプロジェクト](/handbook/engineering/projects/)
- [GitLab Innovation Program](/handbook/legal/patent-program/) (GitLab Legal チームが管理)
- [メンターシップ](/handbook/people-group/learning-and-development/mentor/)
- [Pajamas Design System](/handbook/upstream-studios/design-expression/design-system/)
- [R&D 税額控除の申請](/handbook/engineering/tax-credits)

### ワークフロー {#workflows}

- [Engineering ワークフロー](/handbook/engineering/workflow/)
  - [コードレビュー](/handbook/engineering/workflow/code-review/)
  - [セキュリティ Issue](/handbook/engineering/workflow/#security-issues)
  - [アーキテクチャ設計](/handbook/engineering/architecture/workflow/)
  - [根本原因分析](/handbook/engineering/workflow/root-cause-analysis/)
  - [戦略的優先度コード](/handbook/engineering/workflow/strategic-priority-codes/)
  - [自動化](/handbook/engineering/workflow/automation/)
  - [GitLab リポジトリ](/handbook/engineering/workflow/gitlab-repositories/)
  - [採用](/handbook/engineering/workflow/hiring/)
  - [デモ](/handbook/engineering/workflow/demos/)
  - [部門横断的な優先順位付け](/handbook/engineering/workflow/cross-functional-prioritization/)
  - [開発者オンボーディング](/handbook/engineering/workflow/developer-onboarding/)
  - [Engineering のコミュニケーション](/handbook/engineering/workflow/engineering-comms/)
  - [開発プロセス](/handbook/engineering/workflow/development-processes/)
  - [開発オンボーディング](/handbook/engineering/workflow/development-onboarding/)
- [Issue トリアージポリシー](/handbook/product-development/how-we-work/issue-triage/)
- [Go プロジェクトへのコントリビュート](https://docs.gitlab.com/ee/development/go_guide/index.html)
- [幅広いコミュニティのマージリクエストトリアージポリシー](/handbook/engineering/infrastructure-platforms/developer-experience/merge-request-triage/)
- [計画外の重要パッチリリース](/handbook/engineering/releases/patch-releases/#patch-release-types)
- [インシデント管理](/handbook/engineering/infrastructure-platforms/incident-management/)

### 本番環境の GitLab {#gitlab-in-production}

- [ワークフロー図](/handbook/engineering/workflow/related-workflows/)
- [エラーバジェット](/handbook/engineering/error-budgets/)
- [GitLab のパフォーマンス](/handbook/engineering/performance/)
- [GitLab.com のモニタリング](/handbook/engineering/monitoring/)
- [本番環境対応ガイド](https://gitlab.com/gitlab-com/gl-infra/readiness/-/blob/master/.gitlab/issue_templates/production_readiness.md)

### 人材マネジメント {#people-management}

- [Engineering のキャリア開発](/handbook/engineering/careers/)
- [Engineering のキャリア異動の原則](/handbook/engineering/careers/#mobility-principles)
- [GitLab の若手人材](/handbook/hiring/)
- [Engineering のマネジメント](/handbook/engineering/careers/management/)

### 部門横断的な優先順位付け {#cross-functional-prioritization}

詳細については、[部門横断的な優先順位付けのページ](/handbook/engineering/workflow/cross-functional-prioritization)を参照してください。

### SaaS Availability 週次スタンドアップ {#saas-availability-weekly-standup}

高可用性を維持するため、エンジニアリングは週次の SaaS Availability スタンドアップを実施しています。

- 外部に影響した重大なインシデント（S1/S2）のレビュー
- 重要な SaaS メトリクスのレビュー
- 是正措置の進捗を追跡
- [Feature Change Locks](#feature-change-locks)の進捗を追跡

このミーティングは病院の回診に似ています。Engineering のリーダーがすべての GitLab プラットフォームの信頼性を確認し、部門を横断して議論や意思決定を進められるようにするのが目的です。

- [SaaS 可用性ミーティングのアジェンダ](https://docs.google.com/document/d/1vCPb5VsF0nldiVVAfQXWegeNrvejvxn07TxorTn8E-Y/edit?usp=sharing)

毎週、エンジニアリング部門のチームがインシデントと主要なメトリクスについて報告します。

1. インシデントレビュー
   - 呼び出し件数 - 対応チームの負荷を示します
   - 重大なインシデント（S1/S2） - 各 GitLab プラットフォームが抱える課題を共有します
1. [キャパシティプランニング](/handbook/engineering/infrastructure-platforms/capacity-planning/)
   - 各 GitLab プラットフォームの P1、P2 の Issue や、そのほかの重要事項を取り上げます。
1. アクション概要
   - 各部署からの期限切れ S1/S2 [infradev Issue](/handbook/engineering/workflow/#infradev)
    [アジェンダ](https://docs.google.com/document/d/164hNObllaLWosG110-A0UouYlcaqOxbPpHATFD38_Gw/edit#heading=h.59wtcja0o8t7)に以下のグラフのスクリーンショットを含めてください。
   - [Feature Change Locks](#feature-change-locks) - FCL の対象となっている各チームが進捗を報告します
1. 議論と掘り下げ - 特定のテーマについて部門を横断して話し合います

### Feature Change Locks {#feature-change-locks}

Feature Change Lock（FCL）は、GitLab プラットフォームの信頼性と可用性を高めるための手順です。すべての GitLab プラットフォーム（GitLab.com、Self-Managed、Dedicated、Dedicated for Government）で、重大度が S1 または S2 のインシデントすべてに FCL を適用します。License App、Customers Dot、Versions も対象です。

すべての例外は VP of Engineering の承認が必要です。FCL 例外の理由には以下が含まれる場合があります。

- インシデントによる外部への影響がなかった
- インシデントの原因が Engineering 部門の加えた変更ではなかった

FCL の対象は、サービスや機能を担当する[チーム](/handbook/company/structure/#organizational-structure)です。チームは FCL の調整と完了の両方に責任があります。チームのマネージャーは以下の責任を負います。

- FCL の下で作業するエンジニアグループを編成する。原則として担当チーム全員で対応しますが、作業量が少なければ人数を絞っても構いません。
- FCL を計画し実行する。
- 自分の上司（Senior Manager や Director など）と Product 側の担当者に、チームが FCL に専念することと、そのために稼働計画に影響が出る可能性があることを伝える。
- [Operational Excellence ミーティング](/handbook/engineering/infrastructure-platforms/operational-excellence)で進捗を報告する。

現在[ほかのチームを支援中](/handbook/product/product-processes/pm-procedures/#borrow)の直属の部下も、該当する変更の作成やレビューに携わっていた場合は FCL に加えてください。

目的はチームに当事者意識と説明責任の自覚を育むことです。個人を責めない文化も引き続き大切にしてください。

#### タイムライン {#timeline}

FCL で求められる対応の速さがわかるよう、日程の目安を示します。迅速に動きながらも、信頼性の向上に欠かせない作業には十分な検討を重ねたいと考えています。日程は状況に応じて調整できます。FCL の DRI は、可能な範囲で日程を前倒ししてください。

インシデント発生から FCL 完了までの推奨日程は次のとおりです。営業日数はインシデント発生の翌営業日を 1 営業日目として数えます。

- Day 0 にインシデントが発生
- 1 営業日後に FCL の Issue を作成し、計画を開始。FCL が不要と考える場合は VP of Engineering に例外の承認を依頼
- 2 〜 3 営業日後に計画を策定
- 2 〜 9 営業日後に計画した作業を完了
- 10 〜 11 営業日後に終了セレモニーと振り返りを実施し、Operational Excellence ミーティングで報告

#### 活動 {#activities}

FCL 中は、影響を受けるサービスまたは機能カテゴリで、進行中の機能開発をすべて一時停止します。FCL に関与するチームメンバーは、[信頼性作業](#scope-of-work-during-fcl)に専念します。ほかのチームの作業が滞らないよう、期間中も Maintainer の業務は続けて構いません。セキュリティ対策やデータ損失の防止など、優先度が明らかに高い作業も続けてください。

通常、FCL には機能カテゴリやサービスの担当チームが参加しますが、開発に関わるほかのチームメンバーが加わることもあります。FCL の準備として、チームは次の作業を行ってください。

1. チームが責任を持つ FCL 下のすべてのサービスと機能カテゴリを特定する
2. それらのサービスや機能カテゴリに変更を加える可能性のある密接に結合または依存しているサービスとチームを特定する
3. それらのチームに FCL について通知し、変更が [スコープ](#determining-fcl-scope)内で適切であることを確認するために調整する
4. サービスの意図しないデプロイを防ぐために、チームのサービスに [Change Lock](https://gitlab.com/gitlab-com/gl-infra/change-lock/-/blob/master/README.md)の適用を検討する。

FCL の対象チームが担当するサービスや機能カテゴリに変更を加えるチームは、対象チームと調整してください。どのチームが関わるかがわかるよう、変更を加えるチームも FCL の Issue に明記します。[Feature Change Locks プロジェクト](https://gitlab.com/gitlab-com/feature-change-locks/-/work_items)は、すべてのオープンな FCL を追跡します。

チームは以下を行わなければなりません。

- `#fcl-incident-[number]` という名前のパブリック Slack チャンネルを作成し、メンバーは以下とする
  - チームのマネージャー
  - 作成者とそのチームメイト
  - Product Manager、ステージのプロダクトリーダー、セクションのプロダクトリーダー
  - すべてのレビュアー
  - すべての Maintainer
  - マネージャーから VP までの指揮系統 (Sr Manager、Sr/Director、VP など)
- [FCL の Issue](https://gitlab.com/gitlab-com/feature-change-locks/-/issues/new?issuable_template=feature-change-lock)を [FCL プロジェクト](https://gitlab.com/gitlab-com/feature-change-locks/)に作成し、説明欄に以下の情報を記載する
  - Issue 名: `[Group Name] FCL for Incident(s) ####`
  - インシデント、元の変更、Slack チャンネルへのリンク
  - FCL タイムライン
  - 作業項目のリスト
- インシデント解決後は、最優先でインシデントレビューの文書を完成させる。Issue テンプレートの Incident Review セクションの全項目に必ず記入する。機密 Issue を別途作成してリンクする必要がある場合を除き、この情報はインシデントの Issue に集約する。レビューを通じて問題の全体像について認識を合わせ、必要な作業の方向性を共有する。
- すべての手順を守ったかを確認し、手順をどう改善すればインシデントを防げたかも検討する
- 関連する Issue、エピック、MR をすべて参照する作業計画を作成し、FCL の作業範囲を決める。作業計画自体も Issue またはエピックとして作成する。
- 毎日、次のテンプレートに沿って FCL の Issue またはエピックに進捗をコメントする
  - 経営陣向けの要約
    - 完了予定日
    - うまくいった点と課題
- [SaaS Availability 週次スタンドアップ](/handbook/engineering/#saas-availability-weekly-standup)の議題に追加し、FCL が続く間は毎週、状況を簡潔に報告する。
- FCL 完了時には、Issue や Slack チャンネルで非同期の `closing ceremony` を開き、振り返りの内容を確認して得られた学びを祝う。学んだことはすべて Issue に記録する。
  - FCL の関係者と参加者は全員、非同期で参加する。FCL に参加するグループのマネージャー（Sr. EM や Director を含む）も招待する。
  - 該当する場合は、成果を[ハンドブック](/handbook/)と [GitLab Docs](https://docs.gitlab.com/ee/)にも反映する。

##### FCL のスコープの決定 {#determining-fcl-scope}

**スコープ内の内容**

インシデントの原因または一因と特定されたサービスや機能カテゴリを担当する **チーム** が FCL の対象です。対象チームは、担当するサービスと機能カテゴリで進行中の機能開発をすべて一時停止します。

共有サービスのインフラを保守するチーム（Sidekiq のインフラ担当チームなど）が FCL の対象になった場合、そのチームは該当するインフラを変更できません。ほかのチームは引き続き通常どおりサービスを利用できます。たとえば、Sidekiq ジョブの新規追加やデータベースのマイグレーションは可能です。対象チームは FCL の準備段階で、インフラを変更する可能性があるほかのチームに FCL について知らせてください

**副作用と、インシデントの一因となった場合の違い**

FCL の対象範囲を決める際には、次の 2 つを区別することが重要です。

**副作用にとどまる場合（チームは FCL の対象外）**

ある機能やサービスの変更が、別の機能やサービスに予期せぬ影響を及ぼす場合です。

- _例_ Topology Service の設定変更により Repository tree ページで 404 エラーが発生しましたが、リポジトリのコード自体はエラーの原因に関わっていませんでした。この場合、リポジトリチームは FCL の対象外です。ただし、インシデントを引き起こした依存関係や結合の仕組みをよく理解し、改善するために、両チームとも事後レビューに参加しましょう。

**インシデントの一因となった場合（チームは FCL の対象）**

外部での変更をきっかけに、チームのコード、設定、サービスが影響を拡大したり、影響が生じる一因になったりする場合です。

- _例_ 共有サービスの設定変更後、機能カテゴリ X の Sidekiq ジョブでクエリに時間がかかり、影響が拡大してインシデントの一因になりました。この場合、機能カテゴリ X の担当チームのコードが影響を拡大したので、このチームは FCL の対象です。

判断のポイントは、チームのコード、サービス、設定が外部の変更の影響を受けただけか、それ自体もインシデントの一因になったかです。

##### FCL 中の作業範囲 {#scope-of-work-during-fcl}

インシデントレビューが完了した後、チームの焦点は同様の問題の再発を防ぎ、検出を改善することにあります。これには以下が含まれますが、これらに限定されません。

- 短期的にインシデントの再発を防ぐための即時の是正措置に対処する
- インシデント検出時間を短縮するための変更を導入する (収集するメトリクス、サービスレベルの監視、影響を受けるユーザーの特定を改善する)
- 緩和時間を短縮するための変更を導入する (フィーチャーフラグによるロールアウトプロセスの改善、クリーンなロールバック)
- インシデントが本番環境外の環境で再現可能であることを確認する (ステージングで問題を検出、エンドツーエンド統合テストカバレッジを増やす)
- 問題を検出するための開発テストカバレッジを改善する (ユニットテストを強化、レビュー中に問題を検出しやすくする)
- 一般的なプロセス改善や他のチームへの依頼の Issue を作成する

この作業の例には以下が含まれますが、これらに限定されません。

- インシデントレビューで原因または一因と特定された問題の修正。
- 可観測性の改善
- ユニットテストカバレッジの改善
- 統合テストの追加
- サービスレベルモニタリングの改善
- 本番前の各環境の差異の縮小
- [GitLab Performance Tool](https://gitlab.com/gitlab-org/quality/performance)の改善
- テストや環境へのモックデータの追加
- プロセス改善
- 信頼性をさらに高める作業のバックログへの追加
- セキュリティ作業
- 他のチームやカウンターパートとのコミュニケーションとワークフローの改善

対象チームが FCL 期間中に着手した作業は、期間内に終わらなくても、必ず最後までやり遂げなければなりません。インシデントに直接関係する作業は、FCL 終了後でも着手し、完了させてください。FCL のために一時停止した作業は、終了後に優先して再開しましょう。他チーム向けや組織全体向けに作成した作業項目は、FCL の終了時期に影響しません。

## Engineering のパフォーマンス指標の管理 {#engineering-performance-indicator-process}

[Product Analytics チーム](/handbook/product/groups/product-analysis/engineering/metrics/)は、Engineering のパフォーマンス指標の管理を担当します。KPI / RPI に関する作業は、[Product Analytics タスク受付トラッカー](https://gitlab.com/gitlab-data/product-analytics/-/issues/new?issuable_template=PI%20Chart%20Help)を使用して追跡されます。

## 手動検証 {#manual-verification}

私たちはコードが期待通りに動作することを手動で検証します。自動テストで十分な範囲を網羅することは不可欠です。手動でも検証することで、機能が意図どおりに動作し、バグが修正されたことをより確実に確認できます。

Issue のステータスが `workflow::verification` のときに、該当する変更を手動で検証します。通常は検証を終えたら、その Issue をクローズできます。このステータスの詳細は、[Product Development Flow](/handbook/product-development/how-we-work/product-development-flow/)を参照してください。

手動検証はできる限りステージング環境で行います。場合によっては、本番環境での検証が必要になります。

GitLab Ultimate 向けの機能をテストする場合は、本番環境とステージング環境の [issue-reproduce](https://gitlab.com/issue-reproduce) グループへの参加を Slack の [#development](https://gitlab.slack.com/archives/C02PF508L) チャンネルで依頼できます。どちらのグループも Ultimate プランを利用しています。

## 顧客からの重大なエスカレーション {#critical-customer-escalations}

すでに[顧客からの重大なエスカレーション](/handbook/customer-experience/csm/escalations)があり、バグ修正や開発作業の日程を直ちに決める必要がある場合は、次の手順に従います。

### 重大なエスカレーションの要件 {#requirements-for-critical-escalation}

- 顧客の案件が[重大なエスカレーション](/handbook/customer-experience/csm/escalations/#escalation-for-non-professional-services-projects)として扱われていること
- Customer Success と Support Engineering の責任者が、エスカレーションされた Issue は顧客の事業に重大な影響を及ぼすと判断していること
  - 対応日程を早急に決めなければ、GitLab の事業にも影響が波及するおそれがある
- 対応日程の決定を早めるには、Customer Success の VP と Director of Support Engineering の両方の承認を得ること
  - Customer Success では VP, Customer Success Management の [Sherrod Patching](https://gitlab.com/spatching)の承認
  - Support Engineering では VP, Support の [Johnny Scarborough](https://gitlab.com/jscarborough)の承認

### プロセス {#process}

- 重大度にかかわらず、Issue の優先度を `~"priority::1"` に設定します。
- Issue に `~"critical-customer-escalation"` ラベルを付けます。
- 1 営業日以内に Issue の対応日程を決めます。
  - Issue が機能タイプの場合は、Product DRI の承認が必要です。
- DRI または代理の担当者が、該当する顧客の Slack チャンネルで毎日進捗を報告します。

### DRI {#dri}

- Issue がバグタイプの場合、DRI は Director of Development
- Issue が機能タイプの場合、DRI は Director of Product
- Issue がインフラストラクチャ作業を必要とする場合、DRI は Infrastructure の Engineering Manager

DRI は、[顧客にとって重要なマージリクエスト](https://docs.gitlab.com/ee/development/code_review.html#customer-critical-merge-requests)の手順を使って、コードレビューとマージを早めることができます。

## priority::1/severity::1 Issue でのエンジニアのペアリング {#pairing-engineers-on-priority1severity1-issues}

多くの場合、priority::1/severity::1 の Issue は、エンジニア 1 人が対応し、Maintainer がレビューすれば十分です。ただし、中には非常に難しいものや複雑なものもあります。こうした Issue には緊急性を強く意識して対応してください。複雑な Issue には、複雑さに応じて複数のエンジニアを割り当てます。Issue の説明欄には、担当するチームメンバーとそれぞれの役割を記載してください。

| チームメンバー | 責任 |
| ----------- | -------------- |
| `Team Member 1` | `問題の再現` |
| `Team Member 2` | `同じ問題が起こり得る箇所がほかにないかコードベースを調査` |

必要な人数が 3 人でも 5 人でも、それ以外の人数でも、Engineering Manager は自らの裁量で速やかに計画を実行して構いません。

この手順に従うことで以下が可能になります。

- priority::1/severity::1 Issue の解決にかかる時間を短縮できる
- 不在時や終業時に Issue を円滑に引き継げる
- 問題の解決に行き詰まったエンジニアを支援できる
- 緊急性の高い案件やセキュリティ関連の修正を別の人の目でも確認できる

## 社内ハンドブックの Engineering セクション {#internal-engineering-handbook}

エンジニアリングハンドブックには [社内限定](/handbook/communication/confidentiality-levels/#internal)のトピックがいくつかあります。これらのトピックは、GitLab チームメンバーが [社内ハンドブックの Engineering セクション](https://internal.gitlab.com/handbook/engineering/)で閲覧できます。
