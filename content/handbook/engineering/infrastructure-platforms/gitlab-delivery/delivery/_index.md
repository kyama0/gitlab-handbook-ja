---
title: "Release & Deploy グループ"
description: "Release & Deploy グループは、GitLab Engineering が GitLab.com、GitLab Dedicated、GitLab Self-Managed のお客様に、規模の拡大にも対応できる方法で、安全かつ効率的に機能を届けられるよう支援します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/"
upstream_sha: 8a9d4b95295bbc1807c85556f97328f631899dd0
lastmod: "2026-12-21T15:40:54+13:00"
translated_at: "2026-12-21T21:08:38.645Z"
translator: "codex"
stale: false
---

## 共通リンク {#common-links}

|   |   |
|---|---|
| **ワークフロー** | [チームワークフロー](#how-we-work) |
| **GitLab.com** | `@gitlab-org/delivery` |
| **Issue トラッカー** | [**Delivery**](https://gitlab.com/gitlab-com/gl-infra/delivery) |
| **Slack チャンネル** | [#g_release_and_deploy](https://gitlab.slack.com/archives/g_release_and_deploy) / `@delivery-team` |
| **Delivery ハンドブック** | [チームトレーニング](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/training/) |
| **Delivery メトリクス** | [メトリクス](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/metrics/) |
| デプロイとリリースの手順 | [デプロイとリリース](/handbook/engineering/deployments-and-releases/) |
| リリースツールのプロジェクト | [リリースツール](/handbook/engineering/infrastructure-platforms/release-tools) |
| Release Manager ランブック | [release/docs/runbooks](https://gitlab.com/gitlab-org/release/docs/-/blob/master/runbooks/README.md) |

## ミッション {#mission}

Release & Deploy グループは、GitLab Engineering が GitLab.com、GitLab Dedicated、GitLab Self-Managed のお客様に、
**安全** で **スケーラブル** かつ **効率的** な方法で機能を届けられるよう支援します。
GitLab の月次リリースとパッチリリースを適時に GitLab.com と GitLab Dedicated にデプロイし、
一般公開する責任も担っています。

## ビジョン {#vision}

Release & Deploy グループは、主に社内ユーザーを裏方として支えるチームです。
私たちのプロダクトや成果物は、GitLab のすべてのユーザー向けサービスと Self-Managed のお客様に関して、
Infrastructure が重視する **可用性**、**信頼性**、**パフォーマンス**、**スケーラビリティ** に直接影響します。
エンジニアリングチームが作業の成果を確実かつ効率的に本番環境に反映できるよう、ワークフロー、フレームワーク、アーキテクチャ、自動化の仕組みを整えます。

Release & Deploy グループは、[CI/CD ブループリント](https://gitlab.com/gitlab-com/gl-infra/readiness/-/blob/master/library/ci-cd/index.md)を基に、デプロイとリリースを完全に自動化するプラットフォームの構築に力を入れています。ロールアウトや障害の検知、復旧を迅速に行い、素早く柔軟にリリースやデプロイができるようにするためです。

Release & Deploy グループの全員が、次のビジョンの実現に関わります。

- 各チームメンバーがチームのどのプロジェクトにも取り組める
- チームが常に自分たちで結論を出せ、たいていの場合は合意に達する
- キャリアを伸ばす道筋が明確である
- チームがドキュメントや研修、周囲への働きかけを通じて知識を蓄積する

ワークフローに GitLab Duo/AI を取り入れるアイデアを[こちら](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/ai-use-cases)に集めています。

### 短期 {#short-term}

- [メンテナンスポリシー](https://docs.gitlab.com/ee/policy/maintenance.html)を拡張して 3 バージョンを全面的にサポートできるよう、ツールと手順を整える
- 今後のチームやモジュールが各コンポーネントの変更を簡単にリリースできるよう、Release Platform を開発する
- デプロイのどこにどれだけ無駄があるかを測定し、削減できるよう、デプロイパイプラインの可観測性を高める
- Release Manager の作業量を測定し、プロセスの改善に役立てる

### 中期 {#mid-term}

- 手順の改善と自動化により、Release Manager の作業量を大幅に削減する
- テストやデプロイの対象となるリソースにトラフィックを柔軟に振り分けられるよう、インフラストラクチャ内のルーティング機能を開発する
- 新たなテスト要件やロールアウト戦略に対応するため、必要に応じて新しい環境を作成できる機能を開発する
- テストをより早い段階で実施でき、複数のパッケージを同時にテストできるよう、実行方法の柔軟性を高める
- デプロイツールやリリースツールの変更にかかる開発・テスト時間を短縮するため、変更のテストに使うツールと手順を改善する
- Release Manager の作業量を維持または削減しながら、組織のニーズに合わせて GitLab のリリース規模を拡大する

### 長期 {#long-term}

- 通常の変更、実験的な変更、リスクの高い変更を迅速かつ安全に展開し、ほかのデプロイ手順や MTTP への影響を最小限に抑えられるよう、段階的なデプロイ戦略に対応する
- Delivery 以外のチームメンバーもデプロイやリリースの作業を自力で安全に行えるよう、ツールを提供する
- リリースを速め、Release Manager の作業量を減らすため、Self-Managed ユーザー向けの月次リリースとパッチリリースの手順を完全に自動化する
- MTTP が現在の目標値（12 時間）を大幅に下回るようにする
- ヘルスチェックとロールバックの手順を強化し、デプロイ時の障害の検知と復旧を速める

## 行動指針 {#guiding-principles}

次の指針や問いを使って、グループとして適切なことに取り組んでいるかを判断できます。どの作業を引き受けるか決める際には、その作業が指針に沿っているかを自問することをお勧めします。指針は、Release & Deploy グループの戦略と、各分野の専門家やグループメンバーの意見をもとに定めます。学びを重ねるうちに少しずつ変わることが予想されるので、固定的に捉えないようにしましょう。指針は GitLab のバリューを補うもので、ここではバリューとの重複を避けるようにしています。

この指針は、誰もがグループの方針や戦略に沿って自律的に働けるようにするためのものです。

### ソリューションを設計するとき {#when-designing-a-solution}

1. リリース管理を簡素化します。常にタスクの廃止や自動化の改善を通じて Release Manager の作業を減らすことを目指します。既存のタスクを減らさずに新しいタスクを追加する際は、特に慎重に判断してください
1. [Deployer](https://gitlab.com/gitlab-com/gl-infra/deployer)に機能を追加しないでください。VM からの移行の一環として、[Deployer](https://gitlab.com/gitlab-com/gl-infra/deployer)を非推奨にすることを目指しています
1. 常にメトリクスを考慮します。作業の価値を追跡するメトリクスがなければ、追加を検討するのが望ましいです
1. UX の一貫性を重視します。ツール間で操作方法や命名に一貫性を持たせるよう努めます
1. 予備知識がほとんどなくても使えるようにします。Delivery 以外のチームメンバーも使うことを想定してツールを設計してください。使い方はシンプルに保ち、手間のかかる作業はツールに任せます

### ソリューションを実装するとき {#when-implementing-a-solution}

1. 最小限の実装を選びます。書くコードが少ないほど、保守やデバッグの対象も少なくなります

## 戦略 {#strategy}

プロダクトの方向性に関するほかの情報と一緒に参照できるよう、このセクションの内容を [Delivery の方向性](https://about.gitlab.com/direction/gitlab_delivery/)のページに移しました。

## 主な責務 {#top-level-responsibilities}

グループが日常的に取り組む業務を、優先度の高い順に示します。

1. GitLab のアプリケーションソフトウェアを GitLab SaaS に継続的にデリバリーできるようにする（[GitLab SaaS の自動デプロイ](https://gitlab.com/groups/gitlab-org/release/-/epics/13)など）。
1. Self-Managed ユーザー向けに、GitLab の月次パッチリリースとセキュリティリリースを調整し、準備する。
1. SaaS と Self-Managed のソフトウェアデリバリーに関わるインシデントの解決に参加し、是正措置を実施する。
1. [Kubernetes 上での GitLab SaaS の実行](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/112)など、基盤を整備するプロジェクトを通じて、SaaS と Self-Managed のソフトウェアデリバリーを速める。
1. [デプロイのロールバック](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/282)などのツールを開発・改善し、SaaS のソフトウェアデリバリーの堅牢性を高める。
1. GitLab に[変更履歴を作成する機能](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/351)などを追加したり、既存の機能を強化したりして、独自ツールの使用を最小限に抑える。
1. [新しい Container Registry のデプロイ](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/412)など、GitLab SaaS のソフトウェアデリバリーに関するほかのチームの要望に応える。

### Software Delivery Engineering Leadership {#software-delivery-engineering-leadership}

| 名前 | 役割 |
|------|------|
| Michele Bursi  | Senior Engineering Manager, GitLab Delivery    |
| Martin Brümmer | Senior Product Manager, GitLab Delivery        |
| Dave Smith     | Engineering Manager - Release & Deploy         |
| Mayra Cabrera  | Staff Software Engineer - Release & Deploy     |

### チームメンバー {#team-members}

Delivery:Releases&Deploy チームのメンバーは次のとおりです。

{{< team-by-departments departments="GitLab Delivery:Release-and-Deploy Team" >}}

## パフォーマンス指標 {#performance-indicators}

Delivery グループは、[Infrastructure 部門のパフォーマンス指標]を通じて、[Engineering 部門のパフォーマンス指標](https://internal.gitlab.com/handbook/company/performance-indicators/engineering/)の達成に貢献しています。
グループの主なパフォーマンス指標は [**M**ean **T**ime **T**o **P**roduction](https://internal.gitlab.com/handbook/company/performance-indicators/product/saas-platforms-section/#mean-time-to-production-mttp)（MTTP）です。マージリクエストによる変更が
本番環境（GitLab.com）に反映されるまでの時間を示します。
執筆時点での目標値は、[主な成果](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/107)を扱うエピックで定めています。

## Delivery 各チームの担当領域 {#delivery-domain-ownership-between-delivery-teams}

Release & Deploy グループは、GitLab のデプロイとリリースに必要なツールや機能を担当します。下の図に、2 つのチームと現在の Release Manager の分担を示します。グループ外のチームと担当領域が重なる場合、私たちは主にデプロイやリリースに関わる機能とニーズに重点を置きます。

![Release & Deploy グループの担当領域](/images/engineering/infrastructure/team/delivery/Delivery-domain.png)

- [図のソース](https://docs.google.com/presentation/d/1KdrrdYpjdHinYyUa2V3nUCWico74twXWfCCJg-m0ODI/edit?usp=sharing)

### Release Manager の担当業務 {#release-manager-ownership}

Release Manager は Release & Deploy グループのメンバーですが、リリースを担当する間は普段と異なる役割を担います。このとき、主なお客様は GitLab のユーザーです。

1. Release Manager は自動デプロイの手順を運用します。主に Deployments チームが提供する機能を使います。Orchestration ツールも同チームの機能を使います。たとえば、環境のヘルスチェックは、Release Manager が使う手順やツールに欠かせない Deployments の機能です。
2. Self-Managed 向けのパッチリリースとセキュリティリリースは、Release Manager が Releases チームの提供する機能を使って運用します。
3. デプロイ後のマイグレーション（PDM）は、Release Manager が Deployments チームの提供する機能を使って運用します。
4. ホットパッチの手順は、Release Manager が EOC と協力して管理します。ホットパッチ機能は Releases チームが提供しますが、手順を短縮してパイプラインのジョブを減らしているため、Deployments の機能に大きく依存します。
5. Release Manager は、各チームが改善計画を立てるのに必要なデータを提供するため、デプロイのブロッカーを特定して報告する責任を負います。
6. Release Manager は <https://dashboards.gitlab.net/d/delivery-release_management/delivery-release-management?orgId=1> を管理し、リリース管理に役立つと考えるダッシュボードを自由に追加できます。必要なデータは Deployments が一元管理し、そこから利用できるようになります。
7. どの環境でも、デプロイのブロッカーが発生し、解決の見通しが立たないまま 2 時間を超えた場合は、デプロイの調整とブロッカーの解消を支援してもらうため、PagerDuty の `Release Management Escalation` スケジュールに[エスカレーション](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/#release-management-escalation)してください。

### Releases の主な利用者 {#the-primary-customers-of-releases-work-are}

- 変更をデプロイしてリリースしたい社内の GitLab ユーザー
- 具体的には Release Manager と Stage Groups
- 月次リリースを利用するお客様

1. リリースに関するメトリクスを一元管理する保存先を提供します。Deployments は主に、すべてのデプロイパイプラインで、必要な各ダッシュボードに活用できる形式でメトリクスを記録する機能を提供します。
1. リリースやパッケージ作成用のパイプラインの設定、ステータス、結果を確認できるようにします。
1. リリースの変更管理ツールで、Self-Managed ユーザー向けのリリースに変更を含めたり、除外したりできるようにします。
1. リリースやパッケージ作成の実行ログとして、リリースの正確な記録を残します。
1. デプロイとリリースのメタデータとして、コンポーネントのバージョンと依存関係を追跡します。品質ゲートの判定を正確にし、計画どおりにリリースできるようにするためです。
1. QA テストの実行状況や結果を可視化し、すべてのデプロイとリリースが必要なテストに合格するようにします。Releases は特にテストの実行時期を重視し、信頼できる結果が得られるよう必要な依存関係を整えます。
1. Delivery:Releases は、チームが効果的なリリース手順を設計する際に参考にするダッシュボード群を管理します。個々のリリースパイプラインの有効性を評価するためのダッシュボードやテンプレートも必要です。
1. packages.gitlab.com や Docker Hub などの配布サイトにパッケージを公開します。公開用のツールを提供し、確実に公開できる手順を整えます。

### Deployments の主な利用者 {#the-primary-customers-of-deployments-work-are}

- デプロイツールを利用する Release Manager
- GitLab.com（すべての Cell）または Dedicated を利用し、それぞれのインフラストラクチャに更新済みのコードがデプロイされることを期待する GitLab SaaS のお客様

1. すべてのデプロイで、予定された変更ロックと臨時の変更ロックの両方を守るようにします。PCL、S1/S2 のインシデント、その他の Change Request などに伴うロックが該当します。
1. スケジュールに従って環境をロックできるようにします。計画メンテナンスや環境の状態悪化で必要になったときは、臨時のロックもできるようにします。変更を計画どおりに展開できるようにすることも Deployments の責任です。
1. 環境の健全性を評価し、デプロイするかどうかの判断にその結果を使えるようにします。
1. デプロイとリリースに関するメトリクスを一元管理する保存先を提供します。Deployments は主に、すべてのデプロイパイプラインとリリースパイプラインで、必要な各ダッシュボードに活用できる形式でメトリクスを記録する機能を提供します。
1. デプロイの変更管理ツールで、デプロイに変更を含めたり、除外したりできるようにします。
1. デプロイの実行ログを正確に記録し、保管します。
1. アプリケーションのロールアウトでは、必要なクラスターと環境に変更を適用する責任を負います。Deployments は、カナリア方式やブルーグリーン方式、トラフィックの段階的な増加などのロールアウト戦略に対応する機能を提供します。
1. すべての環境へのロールアウトをチームが効果的に管理するためのダッシュボード群を担当します。たとえば、各サーバーに変更を適用した時刻や、環境の利用状況を確認できるものが考えられます。
1. カナリア環境へのロールアウト機能を担当します。Reliability と緊密に連携して、環境全体を管理できるようにします。
1. デプロイとリリースのテスト環境（Pre、Staging、Release）へのロールアウト機能を担当します。Reliability と緊密に連携して、環境全体を管理できるようにします。
1. デプロイとリリースの本番環境へのロールアウト機能を担当します。Reliability と緊密に連携して、環境全体を管理できるようにします。
1. Delivery:Deployments は、チームが効果的なデプロイ手順を設計する際に参考にするダッシュボード群を管理します。個々のデプロイパイプラインやリリースパイプラインの有効性を評価するためのダッシュボードやテンプレートも必要です。

## 私たちの働き方 {#how-we-work}

### チームへの連絡方法 {#reaching-our-team}

| 用件 | 連絡先 | 連絡手段 |
| ------ | ------- | --- |
| デプロイやリリースに関する S1/P1 の問題 | `@release-managers` | Slack |
| デプロイやリリースに関する問題（優先度を問わず） | `@gitlab-org/delivery` | GitLab |
| Release Manager | release-management team | incident.io |
| Release and Deploy team | release-and-deploy team | incident.io |

平日は各地域の Release Manager が時差を利用して順に当番を引き継ぎます。Slack の `@release-managers` で連絡できます。週末に支援が必要な場合や、その他のエスカレーションを行う場合は、以下のリリース管理のエスカレーション手順に従って Delivery のリーダーに連絡してください。

#### リリース管理のエスカレーション {#release-management-escalation}

平日の勤務時間内は、Slack の `@release-managers` で当番の Release Manager に連絡できます。

勤務時間外にリリース管理の支援が必要な場合や、Delivery Leadership へのエスカレーションが必要な場合は、以下の手順で PagerDuty から担当者を呼び出してください。

1. Incident.io で、Delivery - Leadership チームにエスカレーションします。

### プロジェクト管理 {#project-management}

Release & Deploy グループでは、複数のエピック、Issue、Issue ボードを使って作業を追跡します。

エピックと Issue ボードは互いに補い合うため、作業用のエピックごとに 1 つの Issue ボードを用意するよう常に努めています。
エピックには作業内容を記載し、作業全般について話し合います。Issue ボードには、そのエピックの作業を進める順序を示します。

Issue ボードでプロジェクト全体を見渡せるよう、各プロジェクトのすべてのエピックと Issue にプロジェクトラベルを付けるのが望ましいです。

作業の状況をチームで共有し、優先順位を付けやすくするため、Issue は原則として [Delivery の Issue トラッカー](https://gitlab.com/gitlab-com/gl-infra/delivery)に作成します。Delivery が管理するリポジトリでは、個別の Issue トラッカーを無効にしましょう。チームで把握し、優先順位を決める作業の情報を 1 か所に集めるためです。

### エピック {#epics}

[Release Velocity](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/170) エピックでは、グループのミッションに関わるすべての作業を追跡します。チームが作成する作業用エピックはすべて、この最上位のエピックの直下に子エピックとして追加するのが望ましいです。

作業用エピックには、毎回次の項目を含めることをお勧めします。

1. [解決すべき問題の説明](https://lamport.azurewebsites.net/pubs/state-the-problem.pdf)
1. プロジェクトの完遂に責任を負う [DRI](/handbook/people-group/directly-responsible-individuals/)
1. 明確な完了基準
1. クイックアクションで使えるよう、Issue の優先度、ラベル、エピックを記載した Issue 管理セクション（[記載例](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/273#issue-template)）
1. 現在の作業内容とその理由、次に予定している作業を示す「Status YYYY-MM-DD」セクション。DRI には毎週水曜日にエピックのステータスを更新する責任があります。エピックの概要を自動更新できるよう、この見出しは必ずエピックの最後の見出しにしてください
1. 開始日と完了予定日
1. ラベル
    - ![Release & Deploy グループラベル](/images/engineering/infrastructure/team/delivery/group-delivery-label.png)
    - プロジェクトの対象範囲を示すラベル（`kubernetes`、`security-release` など）。DRI は、必要に応じて適切なラベルを作成し、[Delivery のトリアージルール](https://gitlab.com/gitlab-com/gl-infra/triage-ops)に追加するのが望ましいです。
    - エピックのステータスを示すラベル（'workflow-infra::triage'、'workflow-infra::proposal'、'workflow-infra::in-progress'、'workflow-infra::done'）

私たちが通常使うプロジェクトとは別のグループのプロジェクトで作業を追跡する場合は、同じテーマのエピックを 2 つ作成し、どちらが作業用エピックかを説明欄に明記します。

### Issue ボード {#issue-boards}

作業用エピックごとに Issue ボードを用意することをお勧めします。ボードはプロジェクトのニーズに合わせて調整し、少なくともワークフロー図にある[ワークフローラベル](#workflow)は含めるのが望ましいです。

### ラベル {#labels}

Release & Deploy グループの正式な Issue トラッカーは [gl-infra/delivery](https://gitlab.com/gitlab-com/gl-infra/delivery)です。ラベルのない Issue には、[triage ops](https://gitlab.com/gitlab-com/gl-infra/triage-ops) プロジェクトを使って自動的にラベルを付けます。
デフォルトのラベルは[ラベル付けライブラリ](https://gitlab.com/gitlab-com/gl-infra/triage-ops/-/blob/master/lib/delivery/default_labeling.rb)で定義しています。

デフォルトでは、Issue に次のラベルを付ける必要があります。

1. ワークフローラベル - デフォルトは `workflow-infra::Triage`
1. 優先度ラベル - デフォルトは `Delivery::P4`
1. チームラベル - `team::release-and-deploy`
1. グループラベル - `group::delivery-deploy` または `group::delivery-release`
1. その他のラベル - プロジェクトやチームの管理に関するラベル

#### ワークフロー {#workflow}

Release & Deploy グループでは、スコープ付きの `workflow-infra` ラベルで作業の進捗を追跡します。

着手できる状態になった Issue をすべてすぐに優先して実装するわけではありません。チームの現在の目標に関わる `workflow-infra::In Progress` と `workflow-infra::Ready` の Issue はすべて [Build board](https://gitlab.com/gitlab-com/gl-infra/delivery/-/boards/1918862)で管理しています。

標準的なワークフローを次の図に示します。

```mermaid
sequenceDiagram
  participant ready as workflow-infra::Ready
  participant progress as workflow-infra::In Progress
  participant done as workflow-infra::Done
        ready ->> progress: 1
Note right of ready: Issue is assigned and<br/> work has started.
    progress ->> done: MR is merged and deployed to production
Note right of progress: Issue is updated with<br/>rollout details,<br/> workflow-infra::Done<br/> label is applied,<br/> issue can be closed.
```

上の図にはない重要なワークフローラベルがほかに 3 つあります。

1. `workflow-infra::Cancelled`:

    - 外部要因があるか、Issue を解決しないと決めたため、作業を取りやめます。このラベルを付けてから Issue をクローズします。

1. `workflow-infra::Stalled`

    - 作業を続ける予定ですが、ほかの作業を優先しています。このラベルを付けたら、Issue でチームの Engineering Manager をメンションし、優先度の変更や応援の手配を依頼します。

1. `workflow-infra::Blocked`

    - 外部への依存関係やその他の外部要因で作業が進められない状態です。このラベルを付けた後は、ラベルを外せるようになるまでチームが定期的に Issue をトリアージします。

作業が完了したら `workflow-infra::Done` ラベルを付けます。このラベルの唯一の目的は、作業の完了時に Issue を確実にクローズし、整理された状態を保つことです。

#### 優先度ラベル {#priority-labels}

Release & Deploy グループでは、優先度ラベルで次にどの順序で作業に着手するかを示します。各優先度の意味は次のとおりです。

| 優先度レベル  | 定義 |
| --------------- | ---------- |
| Delivery::P1 | ほかのチームメンバーやほかの作業の妨げになっている Issue です。現在の作業を後回しにしてでも、直ちに対処する必要があります。 |
| Delivery::P2 | 影響が大きい、現在の OKR の達成に貢献する、または追加の作業が発生する Issue です。進行中のタスクを終えたら、できるだけ早く着手するのが望ましいです。 |
| Delivery::P3 | ほかの緊急の作業が終わったら、この Issue の作業を完了するのが望ましいです。 |
| Delivery::P4 | **デフォルトの優先度** です。できれば実施したい改善、作業を妨げていない技術的負債、議論用の Issue が該当します。将来対応を完了する場合も、作業自体を取りやめる場合もあります。 |

Stage チームと Infrastructure チームでは作業の時間軸が異なります。その違いから生じる混乱を避けるため、このグループでは[一般的な Issue トリアージの優先度の定義](/handbook/product-development/how-we-work/issue-triage/#priority)とは異なる基準で優先度ラベルを使います。リリース時に Delivery に求められる対応の速さが異なるほか、DRI も異なります（Delivery には PM がいません）。作業の重要度にも違いがあります（リリースが止まれば、誰も変更を届けられなくなります）。

#### Delivery impact ラベル {#delivery-impact-labels}

インシデントが進行中に及ぼす影響を示すため、必要に応じて `Delivery impact:*` ラベルを付けられます。複数のインシデントに優先順位を付けるのに役立ちます。

| **影響ラベル** | **定義** |
| ----- | ---------- |
| Delivery impact::1 | このインシデントにより、デプロイと予定済みのリリースの一方または両方が完全に止まっています。直ちに解決に向けて行動するのが望ましいです |
| Delivery impact::2 | デプロイと予定済みのリリースの一方または両方がまもなく止まります。できるだけ早く解決してください |
| Delivery impact::3 | 現在、デプロイもリリースも止まっていませんが、デリバリーの手順に何らかの影響が出ています |

#### その他のラベル {#other-labels}

チーム管理に使うラベルの定義をいくつか紹介します。

1. `onboarding` - チームのリソースへのアクセス権を付与するための Issue。
1. `team-tasks` - チーム全般の話題を扱う Issue。
1. `Discussion` - 作業用エピックに発展したり、そこから実装用の Issue を別途作成したりする可能性が高いメタ Issue。
1. `Announcements` - 重要な変更を広く知らせるための Issue。

プロジェクトラベルは必要に応じて定義します。チーム管理のタスクを扱う Issue を除き、プロジェクトラベルは必須です。

Delivery に影響するインシデントには、必要に応じて[影響ラベル](#delivery-impact-labels)を付けられます。

#### Delivery:Deployments 固有の働き方 {#deliverydeployments-specific-ways-of-working}

エピック、Issue ボード、ラベル、ワークフローについてはチーム全体で共通の運用方法があります。Delivery:Deployments チームではさらに、チーム内のコミュニケーションを改善し、知識や決定事項を共有しやすくするため、次の取り組みを行っています。

- 各エピックに `Decision Log` を設けることをお勧めします。プロジェクトでのすべての決定事項を一覧にし、信頼できる唯一の情報源（SSOT）として一元管理するためです。漏れのないように、決定日、議論や決定に関わった人、決定内容を記録するのが望ましいです。

  次のスニペットを使うと、エピックの説明に Decision Log を簡単に追加できます。

  ```markdown
  ### Decision Log

  <details>
    <summary>Decision List</summary>

    <details>
      <summary>YYYY-MM-DD</summary>
        <Discussion details, people involved in the discussion and decision, decision outcome>
    </details>
  </details>
  ```

- 各 Issue のコメントに `Progress Thread` を設けることをお勧めします。非同期で働く環境でも、作業の状況が見え、進捗に合わせて知識を共有できます。
スレッドのコメントには、どこまで進んだか、途中の手順や結果、前提としたこと、新しい発見、直面しているブロッカーを明記するのが望ましいです。
そうすれば、チーム内外の人が状況をはっきりと把握し、コメントや提案を通じて貢献できるようになります。

### 取り組む作業の選び方 {#choosing-something-to-work-on}

Release & Deploy グループでは通常、作業用エピックを [DRI](/handbook/people-group/directly-responsible-individuals/)に割り当てます。DRI は、プロジェクトが順調に進むよう、作業を Issue に分割し、適切な Issue を [Build board](https://gitlab.com/gitlab-com/gl-infra/delivery/-/boards/1918862)に移す責任を負います。どのプロジェクトのタスクでも、誰でも自由に [Build board](https://gitlab.com/gitlab-com/gl-infra/delivery/-/boards/1918862)から選んで取り組めます。

### マージリクエスト {#merge-requests}

Release & Deploy グループは、[すべてをマージリクエストから始める](/handbook/communication/#start-with-a-merge-request)という会社の原則を尊重しています。

1. すべてのマージリクエスト (MR) はレビュープロセスを経る必要があります。
1. MR には [Delivery ラベル](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/#labels)を付けるのが望ましいです。
1. MR の作成者には、レビューの準備が整った時点でレビューアを割り当てることが期待されます。
1. [GitLab コードレビューガイドライン](https://docs.gitlab.com/ee/development/code_review.html)に従ってください。
1. MR にレビューアを割り当てるために、[レビューア機能をドッグフーディング](https://docs.gitlab.com/ee/development/code_review.html#dogfooding-the-reviewers-feature)します。

マージリクエストでは、次のベストプラクティスも取り入れるよう努めています。

- 通常、Delivery のチームメンバーなら誰でもレビューアに指定できます。選ぶ際は次の点を考慮してください。
  - 通知が多くなりすぎないよう、Release & Deploy グループ全体をマージリクエストのレビューアに追加するのは避けます。
  - GitLab のチームメンバーは世界各地で働いているため、レビューアを割り当てる際はタイムゾーンを考慮してください。
  - レビューアには、プロジェクトに詳しい人か、少なくとも概要を把握している人を選ぶのが望ましいです。たとえば、通常は release-tools のレビューをバックエンドエンジニアが、k8s-workloads のレビューを SRE が担当します。
  - 一緒に作業を進めている同僚がいれば、レビューにかかる時間を短縮するため、その人に依頼することをお勧めします。
  - レビューの余力も考慮します。[Release Manager](/handbook/engineering/releases/release-managers/)としてリリース作業に取り組んでいるチームメンバーには、レビューの依頼を控えることをお勧めします。
- 通常の [コードレビューの対応時間](/handbook/engineering/workflow/code-review/#review-response-slo)は 2 営業日です。
  - ただし、マージリクエストが ~Delivery::P1 の項目に関連する場合は例外です。そのマージリクエストのレビューを優先し、急いで対応する必要があります。
- 必要な承認がすべてそろったら、マージリクエストの作成者がマージできます。
- レビューアに指定されても、勤務時間外である、内容を十分に理解していない、レビューする余力がないなどの理由で自分が適任でないと感じたら、マージリクエストの作成者に伝えてください。作成者が対応可能な別のメンテナーを探したり、あなたがより適任だと思うチームメンバーを代わりに選んだりできるようにするためです。
- Delivery チームのプロジェクトでは、通常は承認が 1 件あれば MR をマージできますが、レビューアや作成者は希望すれば追加のレビューを依頼できます。レビューアが 1 人で判断することに不安を感じる場合や、作成者が別の人にも見てもらいたい場合など、理由は問いません。

## プロジェクトデモ {#project-demos}

プロジェクトの一環としてデモを開催することがあります。開催するかどうかは、プロジェクトがどれくらい続く見込みか、また、どれほど複雑かによって決めます。

デモの目的は、プロジェクトの参加者全員が、普段の非同期のやり取りとは別に、気付いたことや直面した課題を共有できる場を設けることです。発表資料も事前準備も必要ありません。
デモをする人は、準備していないことを詫びる必要も、完璧に説明しようと気負う必要もありません。むしろデモで弱点がまったく見えないなら、作業範囲を絞るタイミングが遅かったのかもしれません。

次のような点を実際に見せながら話し合うことをお勧めします。

1. 実装したコードにどんな不備があるか
1. 使っているツールがどれほどうまく動かないか
1. 確立した手順がどこで破綻するか
1. 解決に取り組んでいる問題がどれほど難しいか

## チームトレーニング {#team-training}

Release & Deploy グループのメンバー全員に、ほかのメンバー向けに研修を企画するか、ペアで作業することで、スキルを共有する責任があります。
詳細は [チームトレーニング](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/training/)のページを参照してください。

## 歴史 {#history}

Delivery チームは [2018 年 10 月 23 日に正式に発足](https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests/15348/)しました。Self-Managed ユーザー向けのリリースを効率化し、GitLab.com のユーザー体験を向上させる必要性が明らかになり、その年を通じて進めてきた大規模な調整がチームの発足に結び付きました。

GitLab が誕生して以来、開発者が月替わりでリリース管理を担当していました。自分が作ったソフトウェアのライフサイクル全体に開発者自身が関わり、作業の自動化を進めるためです。当初はうまくいっていましたが、アプリケーションの変更や開発者のタスクが増え、誰も兼務できないほどの作業量になりました。変化の必要性を示したのが、2017 年末近くのニアミスです。最初のリリース候補を GitLab.com にデプロイできたのは、22 日のわずか 2 日前でした。その月は、Release Manager が日常の開発作業とリリース管理の両立に苦労し、GitLab.com へのデプロイも何度も失敗するなど、問題続きでした。何よりも、会社が成長し、今後計画しているさらなる成長に対応するには、これまでうまくいっていた手順を変える必要があるかもしれないと初めて気付かされた出来事でした。

社内で話し合いを重ね、2018 年の初めには、すべてを一度に変えずに[手順の改善に取り組む](https://gitlab.com/gitlab-org/release/tasks/-/issues/39)ことにしました。[Release Manager の交代周期](/handbook/engineering/releases/release-managers/)を 1 か月から 2 か月に延ばし、[作業時間の記録](https://gitlab.com/gitlab-org/release/tasks/-/issues/1)を始めました。その後数か月で手順は全体として安定しました。しかし、エンジニア 4 人が Release Manager の当番に時間を割いても GitLab.com のデプロイ手順の改善は一向に進まず、開発者を 1 人採用するたびにタスクが増えていくことが明らかになりました。

GitLab.com で[継続的デリバリーを実現するための課題](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/1)について最初に話し合ったとき、この課題に専念するチームが必要だとはっきりしました。

チームが発足すると、私たちは[自分たちで設計したリリース](https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests/16028)や [GitLab.com へのデプロイ方法の変更](https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests/17842/diffs)、[GitLab Rails のコードベースの統合](https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests/19037/diffs)など、多くの作業に取りかかりました。

初めて同じ部屋に集まって作業した[チームの対面ミーティング（通称 Fast boot）](https://gitlab.com/groups/gitlab-org/release/-/epics/17)は成功し、その後、[GitLab.com での継続的デリバリーに向けた第一歩を発表しました](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/345)。それまではデフォルトブランチから月 1 回デプロイしていましたが（バグ修正を含めると合計 4 〜 6 回）、週 1 回デフォルトブランチからコミットを取り込むようになりました。デプロイ頻度が大きく変わりました。

その後、チームはデプロイの所要時間を時間単位にまで短縮することと、GitLab.com を Kubernetes に移行することに力を注ぎました。

2020 年より前は Slack でチームの成果をまとめていました。2020 年以降は Issue に記録しています。

1. [2020 年の年次概要](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/1446)
1. [2021 年の年次概要](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/2171)
1. [2022 年の年次概要](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/2726)
1. [2023 年の年次概要](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/19887)
1. [2024 年の年次概要](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/20754)
