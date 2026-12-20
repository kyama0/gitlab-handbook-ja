---
title: DevOps エンジニアリング
upstream_path: /handbook/engineering/devops/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:02:54+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T05:06:18-05:00"
---

## ビジョン {#vision}

 **目標は単に機能をリリースすることではなく、リリースした機能を確実に定着させ、顧客に真の価値を届けることです。** 信頼性を確保しつつ、多様な顧客ニーズに応える運用性とスケーラビリティを維持しながら、高い品質基準を満たしてあらゆるユーザー層の期待を超える最高水準のプロダクト開発を目指しています。チームメンバー全員が、日々のあらゆる業務においてターゲット顧客とサポート対象の複数プラットフォームを常に意識する必要があります。

特に主要顧客層である大企業の[組織アーキタイプ](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/roles-personas/organization-archetype/)に向けて、スケーラビリティ、適応性、シームレスなアップグレードパスをはじめ、あらゆる面で優れたプロダクトを提供します。機能の設計・実装にあたっては、すべてのデプロイオプション（Self-Managed、Dedicated、Software as a Service (SaaS)）との互換性を常に考慮してください。

GitLab のバリューと[独自の働き方](/handbook/company/culture/all-remote/guide/)を維持しながら、プロダクトと顧客の成長を支える成果を生み出せる、技術力が高く多様性に富んだグローバルチームを育成します。

## ミッション {#mission}

GitLab 独自の非同期な働き方、ハンドブックファーストの手法、自社開発プロダクトの積極活用、そしてバリューへの明確な集中によって、非常に高い生産性を実現しています。顧客満足度を最大化するため、プロダクトの品質、ユーザビリティ、信頼性の継続的な向上に注力しています。コミュニティコントリビューションや顧客とのやり取りを支えているのは、効率的かつ効果的なコミュニケーションです。GitLab はデータドリブンかつ顧客体験ファーストのオープンコア組織として、セキュアで信頼性の高い世界トップクラスの単一 DevSecOps プラットフォームを提供しています。新たな基準を打ち立て、イノベーションを推進し、DevSecOps の可能性を広げ、顧客に優れた成果を届け続ける取り組みを共に進めていきましょう。

### 複雑なワークフローをシンプルで直感的にする {#we-make-complex-workflows-simple-and-intuitive}

私たちの強みは**プラットフォームそのもの**にあります -- プロダクトの導入によって分散していた 20,000 人の開発者を統合し、さらに 40,000 人規模へと拡大させた [Siemens](https://about.gitlab.com/customers/siemens/) の事例のように、他に類を見ない DevOps の加速と効率化を実現します。私たちのプロダクトは、シンプルなニーズを持つスタートアップから、高度な CI/CD ワークフローと複雑なリポジトリ管理を運用するエンタープライズまでシームレスにスケールします。市場投入までの時間を短縮し、高い信頼性によってチームが保守ではなくイノベーションに集中できるようにします。

#### 主な注力領域 {#key-focus-areas}

1. **盤石な基盤の構築**
   - 事後対応（バグの消化）から予防的取り組み（スケーラビリティの限界突破）への移行
   - エンタープライズグレードの品質を提供するための品質基準の引き上げ
   - ゴールデンジャーニーの最適化

2. **競合製品からのリプレース**
   - 高価値領域に狙いを定めた競合案件の獲得
   - ワークフローの統合と運用上の複雑さの軽減
   - 顧客ファーストのマインドセット

3. **イノベーションと創造性**: AI ネイティブなソフトウェア開発における最良のプラットフォームとして GitLab を確立する:
   - エージェンティック AI に関する全社ビジョンへの貢献
   - 主要な差別化要素の強化
   - プラットフォームインテリジェンス

高い成果を出すチームがいきいきと活躍し、イノベーションを起こし、効率的に遂行できる環境をつくり、最終的に市場における GitLab の競争優位性を高めることを目指しています。

### 盤石な基盤の構築 {#having-a-rock-solid-foundation}

品質へのアプローチは 3 つのフェーズで進化させ、最終的に使いやすさ、直感性、実用性を追求します。成長・変化した顧客基盤を支えるため、[深さと安定性](/handbook/engineering/#expand-customer-focus-through-depth-and-stability)を最優先に据えます。

#### 品質向上の 3 フェーズ {#3-phases-to-quality}

1. 事後対応から予防的な品質管理への移行
    - インシデント対応の安定化
    - エラーバジェット管理の定着
    - 重要度の高い Issue バックログの解消
2. 顧客の期待に応える品質基準への引き上げ
    - より高い品質基準の適用（稼働率 99.9% → 年間ダウンタイム 8.76 時間以内）
    - 顧客が待ち望んでいた改善の提供
    - 「一応使える品質」から「安定して優れた品質」への移行
3. ゴールデンジャーニーとワークフローの最適化
    - 主要なユーザー動線の特定と磨き込み
    - 重要なワークフローにおけるシームレスな体験の実現
    - 優れた体験の追求に向けた組織全体の目線合わせ

## 組織 {#organization}

```plantuml
@startwbs
* DevOps Engineering
** Create
*** Code Review
*** Source Code
*** Import
** Package
*** Container Registry
*** Package Registry
** Runner
*** Environments
*** Runner Core
*** CI Functions Platform
** Verify
*** CI Platform
*** Pipeline Authoring
*** Pipeline Execution
** Plan
*** Product Planning
*** Project Management
*** Knowledge
@endwbs
```

### オンボーディング {#onboarding}

GitLab へようこそ！チームへの参加を心より歓迎します。
スムーズにスタートできるよう、厳選したリソースを以下にまとめました。

- [エンジニアとして参加する](/handbook/engineering/workflow/developer-onboarding/)
- [Engineering Manager として参加する](/handbook/engineering/workflow/development-onboarding/manager/)
- [Core DevOps GitLab プロジェクト](https://gitlab.com/gitlab-org/core-devops)
- [Core DevOps Google Calendar](https://calendar.google.com/calendar/u/0?cid=Y19jYjBhZmU1Y2Y4MTZiYmI3Mzk4OTM0MTQ3MGIwMzFkZDY3NjNjYWQ3MTI3MGQ1MjllYTA3YjM3NzAyMGRjYzdkQGdyb3VwLmNhbGVuZGFyLmdvb2dsZS5jb20)

### ミーティング {#meetings}

| **ミーティング（社内専用・アクセス制限あり）** | **頻度** | **DRI**  | **トピック**  |
|-------|--------|-------|----------|
| [SaaS 可用性](/handbook/engineering/#saas-availability-weekly-standup)   | 週次        | Infrastructure  | インシデントの是正措置、Feature Change Lock の状況、期限超過の Infradev、エラーバジェット、またはセキュリティに関する更新    |
| DevOps Weekly     | 週次      | Michelle Gill   | 標準に関する議論、質問、サポート依頼、FYI、プロセス改善、エンジニアリング戦略の協働、イベント計画、リーダーシップからの情報共有、広範なイニシアチブのブレインストーミング、OKR |
| [Product Quality Standup](https://docs.google.com/document/d/18N4_OmA4JLG5wxZfq2irYk6FUVNXP-Arkk691lm35vo/edit?tab=t.0#heading=h.yoksgpvi6fh)       | 週次        | Michelle Gill   | グループ横断での共通品質目標（バグ消化、計装）に関する調整   |
| Core DevOps All-Hands | 隔月 | Anand、Michelle、Marcel | これまでの進捗の振り返り、今後のビジョンの共有、アクションの呼びかけ |

### Slack チャンネル {#slack-channels}

- [#core_devops](https://gitlab.enterprise.slack.com/archives/CG7FPF4KT)
- [#devops-principals](https://gitlab.enterprise.slack.com/archives/C09ADSQA22F)

### パフォーマンス指標 {#performance-indicators}

目標とビジョンの達成度をより適切に測定するため、[こちらのパフォーマンス指標](https://internal.gitlab.com/handbook/engineering/devops/performance-indicators)を追跡しています。

### ピープルプロセス {#people-processes}

1. [昇進](/handbook/people-group/promotions-transfers)
   - [キャリブレーションの準備](/handbook/people-group/promotions-transfers/)
1. [タレントアセスメント](/handbook/people-group/talent-assessment/)
1. [コントラクター（業務委託）の採用](/handbook/engineering/workflow/development-processes/hiring-contractors)
1. [表彰とアワード](/handbook/engineering/recognition/)
1. [学習と能力開発](/handbook/people-group/learning-and-development/)
   - [GitLab でのメンタリング](/handbook/people-group/learning-and-development/mentor/)
   - [セキュリティ意識向上トレーニング](/handbook/security/security-assurance/governance/sec-awareness-training/#what-will-be-covered-in-the-training)
   - [GitLab パフォーマンステスト](/handbook/engineering/testing/performance-tools/)
   - [GraphQL API 入門](https://docs.gitlab.com/ee/api/graphql/getting_started.html)
   - [データベースエンジニアリング](/handbook/engineering/development/database/)

## 働き方 {#how-we-work}

### 計画と優先順位 {#planning--priorities}

目標とビジョンをより確実に実現するため、[R&D インターロックプロセス](/handbook/product-development/how-we-work/r-and-d-interlock)に従っています。

Core DevOps では、E-Group および [Operating Model](https://internal.gitlab.com/handbook/company/gitlab-operating-model/) から展開される GitLab の[最重要全社目標トップ 5](https://gitlab.com/groups/gitlab-operating-model/-/epics?sort=created_date&state=opened&parent_id=None&label_name%5B%5D=Operating%20Model%3A%3A%201%20-%20Company%20Objective&first_page_size=20) に沿って業務を進めています。戦略的な優先事項は、全社優先事項と Core DevOps の整合状況を俯瞰できる[計画の概要](https://gitlab.com/gitlab-org/core-devops/planning/issues/-/work_items/1)を含め、[Core DevOps Planning プロジェクト](https://gitlab.com/gitlab-org/core-devops/planning/issues)で透明性をもって追跡しています。

### インシデント管理 {#incident-management}

1. [Engineering Manager と Staff+](/handbook/engineering/infrastructure-platforms/incident-management/incident-manager-onboarding/#incident-manager-participants) は、Tier 1（プロダクト全体）の Incident Lead（Incident Manager とも呼ばれます）としてインシデント管理に直接貢献します。
1. 対象要件を満たすすべてのエンジニアは、Core DevOps の [Tier 2 オンコールプロセス](/handbook/engineering/devops/oncall/)を通じてインシデント管理に貢献します。
1. 一部の Engineering Manager は、Core DevOps の [Tier 2 オンコールプロセス](/handbook/engineering/devops/oncall/)における [Rotation Leader](/handbook/engineering/devops/oncall/rotation-leader/) を務めます。

1 人のメンバーが[複数のローテーション](/handbook/engineering/devops/oncall/coverage-and-scheduling/#multiple-rotations)に参加することは想定**していません**。

### 可用性 {#availability}

[.com の可用性](/handbook/engineering/error-budgets/#budget-allocation)に沿ったサービスの信頼性を把握するため、[エラーバジェット](/handbook/engineering/error-budgets)を週次および月次で追跡しています。あるチームのエラーバジェットが 2 週間にわたって「レッド（赤）」状態になった場合、「グリーン（緑）」状態が十分な期間続いて安定するまで（最低でも丸 28 日間）、[FY26 Product Quality Standup](https://docs.google.com/document/d/18N4_OmA4JLG5wxZfq2irYk6FUVNXP-Arkk691lm35vo/edit?tab=t.0#heading=h.yoksgpvi6fh) で報告対象となります。

### 部門横断のコラボレーション {#cross-functional-collaboration}

他チームが担当するプロダクトステージのコードに影響を及ぼす Issue については、作業に着手する前に関係する Product Manager、UX、Engineering Manager と連携して進め方を協議し、該当ステージを担当するエンジニアのレビューを受ける必要があります。

これは、コードベースの該当領域を担当するチームが変更の影響を事前に把握し、自ステージのロードマップに沿う形でアーキテクチャ、保守性、実装方針に意見を反映できるようにするためです。

#### アーキテクチャ面のコラボレーション {#architectural-collaboration}

職種や部門をまたぐアーキテクチャ上の連携が必要になる場合は、[GitLab Architecture Evolution Workflow](/handbook/engineering/architecture/) に従って進めます。

#### Follow the Sun カバレッジ {#follow-the-sun-coverage}

グローバルな地域やタイムゾーンをまたいで部門横断の連携が必要になる場合は、シームレスなグローバル協働を実現するため [Follow the Sun カバレッジ](/handbook/engineering/workflow/development-processes/follow-the-sun-coverage/)のアプローチを取り入れることを推奨します。

#### セキュリティ脆弱性の対応 {#security-vulnerability-handling}

1. 対象の依存関係（例: gem、ライブラリ、ベースイメージなど）を導入または利用している開発グループが、その依存関係で検出された脆弱性を解決する責任を負います。
2. 会社が選定したベンダーが提供するベースイメージ（例: RHEL の UBI8）については、ベンダーからのパッチ提供を待つか、有効な対処として Deviation Request (DR) を起票する必要があります。Threat Management チームが開発した自動化ツール [VulnMapper](https://gitlab.com/gitlab-com/gl-security/product-security/vulnerability-management/vulnerability-management-internal/vulnmapper/-/tree/main) によってベンダー依存関係の DR の大部分を作成できますが、手動での DR 起票が必要になるケースも一部残っています。
3. 初期の割り当てが適切でなかった場合、割り当てられた開発グループは[共同責任の Issue](/handbook/product-development/how-we-work/issue-triage/#shared-responsibility-issues)や[共同責任の機能](/handbook/product/categories/#shared-responsibility-functionality)のプロセスに従って、Issue の担当先を変更できます。

#### 共有サービスとコンポーネントのオーナーシップ {#ownership-of-shared-services-and-components}

GitLab アプリケーションは、PostgreSQL データベース、Redis、Sidekiq、Prometheus など、多くの共有サービスやコンポーネントの上に構築されています。これらのサービスは、各機能の Rails コードベースに深く組み込まれています。そのため、機能要望、インシデントのエスカレーション、技術的負債、バグ修正などが生じるたびに DRI を特定しなければならない場面が頻繁に発生します。以下は、対象領域について最も適切な相談先を素早く見つけるためのガイドです。

##### オーナーシップモデル {#ownership-models}

個々の共有サービスやコンポーネントにとって最適な体制を柔軟に選べるよう、いくつかのオーナーシップモデルを用意しています。

1. 特定チームによる集中管理
    1. 新機能要望、バグ修正、技術的負債を含め、特定の共有サービスのバックログを単一のグループが所有します。カウンターパートとなる Product Manager が置かれる場合と置かれない場合があります。
    1. ここでの単一グループとは実体のある特定チームを指します。つまり Engineering Manager が存在し、ドメインオーナー全員がそのチームに所属しており、Engineering Manager が DRI を務めます。
    1. このグループは、バックログの整理や計画において日頃から緊密に連携することが求められます。
    1. このモデルの採用には、カウンターパートの Product Management との合意が必要になる場合があります。
    1. 活発に開発が行われている技術領域に適したモデルです。
1. バーチャルチームによる集中管理
    1. 新機能要望、バグ修正、技術的負債を含め、特定の共有サービスのバックログを単一のグループが所有します。カウンターパートとなる Product Manager が置かれる場合と置かれない場合があります。
    1. ここでの単一グループとはバーチャルチームを指します。つまり、メンテナーや特定分野の専門家（SME）など、複数のエンジニアリングチームから集まったエンジニアで構成されます。通常、バーチャルチーム専任の Engineering Manager はおらず、グループ内で任命された担当者（Engineering Manager とは限りません）が DRI を務めます。
    1. このグループは、バックログのリファインメントや計画において日頃から緊密に連携することが求められます。
    1. 保守フェーズ（メンテナンスモード）にある技術領域に適したモデルです。
1. コレクティブ（Collectives）
    1. コレクティブは、共通の関心事や責務のもとに既存チームから自発的に集まったメンバーで構成されますが、ワーキンググループとは異なり恒久的に存続できます。共通の関心事の対象は特定の技術やシステムなどです。メンバーは対象の領域を緩やかに所有し、改善や方向付けを行う共同責任を担います。
    1. バーチャルチームよりも緩やかな形態ですが、完全な分散型モデルよりは一定の構造を持ちます。対象領域が横断的で影響範囲が広く、特定のチームに明確に割り振れないものの、何らかのオーナーシップを持たせたい場合に適しています。
    1. コレクティブには Product Manager や Engineering Manager は置かれず、完全に自律的に運営されます。
    1. メンバーは定期的に同期をとり、対象領域に関する情報を共有します。課題領域の特定と整理はコレクティブ内で行いますが、コレクティブ独自のバックログは持ちません。代わりに DRI を指名し、その課題の解決を最も必要としているチームへタスクを提案します。これにより作業負荷を公平に分散させ、優先順位をめぐって競合する二重のバックログが生まれるのを防ぎます。
    1. コレクティブは、プロダクトとエンジニアリングの多様な領域からメンバーが集まっているときに最も効果を発揮します。まずコレクティブ内でチーム横断の情報交換が行われ、各メンバーがそれを自チームへ持ち帰ることで、ナレッジ共有のハブとしても機能します。
1. 分散型
    1. 共有サービスの特定機能を実装または利用する各チームが、ローカル開発環境から本番デプロイ、デプロイ後の継続的な保守に至るまで、自チームの変更に対して責任を負います。共有サービスの一部または全体を開発組織全体で一括所有する単一の DRI は存在しません。
    1. 特定の技術領域に専門チームが存在する場合もありますが、その役割は強固な基盤やテスト・トラブルシューティング用の優れたツールを構築して他チームの開發におけるスケーラビリティ・可用性・パフォーマンスを支えることであり、その領域のあらゆる変更をゲートキーパーとして審査する責任は負いません。

##### 共有サービスとコンポーネント一覧 {#shared-services-and-components}

以下の共有サービスおよびコンポーネントは、GitLab の[プロダクトドキュメント](https://docs.gitlab.com/ee/development/architecture.html)から抜粋したものです。

| サービスまたはコンポーネント | オーナーシップモデル | DRI とグループ（集中管理のみ） |  備考 |
| -------------------- | --------------- | ---------------------- |  ---------------- |
| Alertmanager | 特定チームによる集中管理 | @rmarshall<br />[Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/) | Build チームがパッケージングとバージョンアップグレードを担当。機能面の問題はベンダーへ問い合わせ可能。 |
| Certmanager | 特定チームによる集中管理 | @rmarshall<br />[Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/) | Build チームがパッケージングとバージョンアップグレードを担当。機能面の問題はベンダーへ問い合わせ可能。 |
| Consul | |  | |
| Container Registry  | 特定チームによる集中管理 | Package |  |
| Email - 受信 | |  | |
| Email - 送信 | |  | |
| Elasticsearch  | 特定チームによる集中管理 | @changzhengliu<br />Global Search | |
| GitLab K8S Agent  | 特定チームによる集中管理 | @nicholasklick<br />Configure |  |
| GitLab Pages | 特定チームによる集中管理 | @armin.pasalic<br />[Planner Intelligence](/handbook/engineering/devops/plan/planner-intelligence/) |  |
| GitLab Rails  | 分散型 |  | 各コントローラーの DRI はクラス内で指定された feature category によって決まります。[app/controllers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/app/controllers) および [ee/app/controllers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/ee/app/controllers) |
| GitLab Shell | 特定チームによる集中管理 | [Create:Source Code](/handbook/engineering/devops/create/source-code/backend/) | [参照](/handbook/product/categories/#source-code-group-1) |
| HAproxy  | 特定チームによる集中管理 |  [Infrastructure](/handbook/engineering/infrastructure-platforms/production-engineering/networking-and-incident-management/) |  |
| Jaeger  | 特定チームによる集中管理 | @dawsmith<br />Infrastructure:Observability | Observability チームが[初期実装とデプロイ](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/210)を実施。 |
| LFS  | 特定チームによる集中管理 | [Create:Source Code](/handbook/engineering/devops/create/source-code/backend/) |  |
| Logrotate  | 特定チームによる集中管理 | @rmarshall<br />[Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/) | Build チームがパッケージングとバージョンアップグレードを担当。機能面の問題はベンダーへ問い合わせ可能。 |
| MinIO  | 分散型 | | 一部の Issue はグループ単位の Issue に切り分け可能。DRI を特定するためにユーザーまたは開発者への影響範囲の調査が必要になる場合があります。 |
| NGINX  | 特定チームによる集中管理 | @rmarshall<br />[Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/) |  |
| Object Storage  | 特定チームによる集中管理 |  @lmcandrew<br />[Production Engineering](/handbook/engineering/infrastructure-platforms/production-engineering/) |  |
| Patroni<br />全般（Geo セカンダリクラスターを除く） | 特定チームによる集中管理 | @rmarshall<br />[Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/) |  |
| Patroni<br />Geo セカンダリスタンバイクラスター | 特定チームによる集中管理 | @luciezhao<br />[Geo](/handbook/engineering/infrastructure-platforms/tenant-scale/geo/) |  |
| PgBouncer  | 特定チームによる集中管理 | @rmarshall<br />[Build](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/) |  |
| PostgreSQL<br />フレームワークとツール | 特定チームによる集中管理 | @alexander-sosna<br />[Database Architecture](/handbook/engineering/data-engineering/database-excellence/database-architecture/) | 基本アーキテクチャ、テストユーティリティ、その他の生産性向上ツールなど、PostgreSQL の開発基盤部分に限定。 |
| PostgreSQL<br />GitLab プロダクト機能 | 分散型 |   | 機能固有のスキーマ変更やパフォーマンスチューニングなど。 |
| Prometheus  | 分散型 |    | 各グループが独自のメトリクスを保守します。  |
| Puma  | 特定チームによる集中管理 | @pjphillips |  |
| Redis  | 分散型 |   | Sidekiq と同様に、クラス内で指定された feature category によって DRI が決まります。[app/workers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/app/workers) および [ee/app/workers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/ee/app/workers) |
| Sentry  | 分散型 |   | GitLab Rails と同様に、クラス内で指定された feature category によって DRI が決まります。[app/controllers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/app/controllers) および [ee/app/controllers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/ee/app/controllers) |
| Sidekiq  | 分散型 |   | 各ワーカーの DRI はクラス内で指定された feature category によって決まります。[app/workers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/app/workers) および [ee/app/workers](https://gitlab.com/gitlab-org/gitlab/-/tree/master/ee/app/workers) |
| Workhorse  | 特定チームによる集中管理 | [Create:Source Code](/handbook/engineering/devops/create/source-code/backend/) |  |

## 顧客サポート {#supporting-customers}

### Support チームとの連携 {#working-with-support}

DevOps が Support チームと連携することで、顧客が実際にどのようにプロダクトを利用し、どのような課題に直面しているかについて貴重な知見を得られます。連携を効率的に進めるためのヒントを以下に挙げます。

- 顧客からの質問ややり取りを直接確認できるよう、[Zendesk へのアクセス権](/handbook/support/internal-support/#requesting-a-zendesk-light-agent-account)を取得する。
- そのまま「コピー＆ペースト」して顧客へ送れるような文面で回答を書く。
- 回答内でドキュメントを参照し、必要に応じて GitLab ドキュメント自体も更新する。
- 透明性のバリューを体現し、顧客にも議論への参加を促すため、既存の Issue やエピックへのリンクを添える。
- Support チームと開発チームの連携プロセスやワークフローで不明な点がある場合は、ハンドブックの [gitlab.com を使って GitLab 開発チームにサポートを依頼する方法](/handbook/support/workflows/how-to-get-help#how-to-formally-request-help-from-the-gitlab-development-team)を参照する。

### 顧客アカウントエスカレーションの調整 {#customer-account-escalation-coordination}

開発側が[顧客アカウントエスカレーション](/handbook/customer-experience/csm/escalations/)の DRI を務める場合、または積極的に関与する場合は、以下の点に留意してください。

- 事前に Product Management や開発リーダーと相談し、他の計画への影響を確認することなく、顧客に対して安易に確約（コミットメント）しないよう注意してください。
- 顧客は、変更による改善がいつ手元に届くのかを知りたがります。しかし、期日やマイルストーンの追跡・予測に関する GitLab 独自の運用や、ワークフローと関連ラベル、コードレビューの所要時間の見通し、GitLab.com 向けリリースと Self-Managed 顧客向けリリースのスケジュール差、フィーチャーフラグの運用などに馴染みがない場合があることを念頭に置いて説明してください。

```markdown
* Customers often don't rely on asynchronous communication at the level that GitLab does. Educate the customer on our practices and adapt to find a combined asynchronous and synchronous communication method and cadence that works for everyone.
* Encourage customers to collaborate with us in epics, issues, and merge requests of interest. Keep in mind that they may not have access to ones that are confidential and/or may not be comfortable or able to collaborate with us in this public forum.
* Consider utilizing Google documents to collaborate with the customer as a backup for collaboration via epics, issues, and merge requests.
* Consider utilizing a shared Slack channel to collaborate, adding the customers to our slack via "one Slack channel access requests".  [Example](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/16192)
* In meetings, tell customers why we like to record them and ask if they are OK with doing so. Consider using [Chorus](/handbook/sales/field-operations/sales-operations/go-to-market/chorus/) for scheduling the recordings to address legal requirements for recording meetings with customers.
* In meetings, tell customers why we take notes before, during, and after the meeting, as it may not be natural for them to collaborate in this way.
* Make sure the appropriate priority label is applied to all issues being tracked by the customer.
* In the agenda for recurring meetings, track the items tracked by the customer in priority order at the top and review the status, next steps, customer DRI, and GitLab DRI for each.  Discuss in the meeting periodically.
Remind GitLab team members in Slack to update the status of items they are the DRI for before recurring meetings.
* Post a link to the meeting notes and recording in a Slack channel for the customer escalation, so those who did not attend know that the notes and recording are available for review.
* When there is an action item for someone in a meeting (whether they are present or not), tag them in an issue or MR (or in Slack) so they will see it.
```

### 広範囲に影響が及ぶ作業の影響軽減 {#reducing-the-impact-of-far-reaching-work}

単一のアプリケーション内で複数のグループに分かれて開発しているため、あるグループの変更が他のグループやアプリケーション全体に波及する可能性が常にあります。システム全体の品質だけでなく、可用性、信頼性、パフォーマンス、セキュリティにも意図せぬ悪影響を与えないよう細心の注意を払う必要があります。

たとえば、ユーザー認証やログイン処理への変更が、プロジェクト管理や Issue の閲覧といった一見無関係に見える機能に影響を与えることがあります。

広範囲に影響が及ぶ作業（far-reaching work）とは、影響範囲が広く多方面に波及する変更を指し、以下のような領域への変更が含まれます。

1. 大多数のユーザーに利用されている領域
1. サービス全体に影響する領域
1. アプリケーションの複数の領域にまたがる箇所
1. 法務、セキュリティ、またはコンプライアンス上の影響が生じる可能性がある領域
1. 収益に影響を及ぼす可能性がある領域

担当グループ、プロダクト領域、機能、またはマージリクエストが上記のいずれかに該当する場合は、影響範囲を十分に把握し、リスクを低減する方法を検討する必要があります。広範囲に影響が及ぶ作業をリリースする際は、[ロールアウト計画](/handbook/engineering/workflow/development-processes/rollout-plans)を使用してください。あわせて、変更の性質に応じて以下のような個別の対策プロセスを設けることも検討してください。

- [ロールアウト計画の手順を作成する](/handbook/engineering/workflow/development-processes/rollout-plans)
  - ロールアウト計画の中でリスクを低減する方法を検討する
  - ロールアウト進行中の監視手順を文書化する
  - ロールアウトの成否を判断するメトリクスを明記する
  - キャッシュデータや旧仕様で有効だったデータなど、ロールアウト中に混在し得るデータの状態を考慮する
- フィーチャーフラグの使用を必須にする（[例](https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests/88298)）
- ドメインエキスパートによるレビューなど、通常は推奨扱いのプロセスを該当変更では必須プロセスに引き上げる
- 承認前に手動テストの実施を必須とする

#### 該当領域の一覧 {#identified-areas}

上記の定義に該当し、通常とは異なる慎重なアプローチを検討すべき領域として、すでに以下が特定されています。

| 領域             | 理由                      | 特別なワークフロー（ある場合）                                                                                            |
| ---------------- | --------------------------- |-----------------------------------------------------------------------------------------------------------------------|
| データベースマイグレーション、ツール、複雑なクエリ、メトリクス | アプリケーション全体への影響<br/><br/>データベースは中核コンポーネントであり、重大な性能劣化や停止は直ちに S1 インシデントにつながる。 | [ドキュメント](https://docs.gitlab.com/ee/development/database_review.html#general-process)                          |
| Sidekiq の変更（ワーカーの追加・削除、キュー名の変更、引数の変更、処理負荷特性の変更）  | 複数のサービスへの影響<br/><br/>Sidekiq シャードはメモリバウンドなどの負荷特性ごとにワーカー群を実行している。1 つのワーカーで深刻な障害が起きると、同じシャード上のすべての処理が停止するおそれがある。 | [ドキュメント](https://docs.gitlab.com/ee/development/sidekiq/compatibility_across_updates.html) |
| Redis の変更    | 複数のサービスへの影響<br/><br/>Redis インスタンスは feature category 単位ではなくデータセット単位でデータを保持している。1 つのデータセットの設定に誤りがあると、その Redis インスタンス全体に障害が及ぶ可能性がある。  |                                                                                                                       |
| Package プロダクト領域            | トラフィックに占める割合が高い |                                                                                                                       |
| Gitaly プロダクト領域             | トラフィックに占める割合が高い |                                                                                                                       |
| [Create: Source Code プロダクト領域](/handbook/product/categories/features/#createsource-code-group) | トラフィックに占める割合が高い。特に Protected Branches、CODEOWNERS、MR Approvals、Git LFS、Workhorse、および git over SSH / gitlab-sshd インターフェイスには細心の注意を払う必要がある。判断に迷う場合は EM (@sean_carroll) または PM (@tlinz) に連絡すること。 | |
| Pipeline Execution プロダクト領域 | トラフィックに占める割合が高い  | [ドキュメント](https://docs.gitlab.com/ee/development/contributing/verify/)                                          |
| Authentication および Authorization プロダクト領域    | アプリケーションの複数の領域にまたがる    | [ドキュメント](/handbook/engineering/development/sec/security-platform/authorization/#code-review)            |
| Compliance プロダクト領域 | 法務、セキュリティ、またはコンプライアンス上の影響が生じる可能性がある | [コードレビュードキュメント](/handbook/engineering/development/sec/security-governance/compliance/)                     |
| Workspace プロダクト領域    | アプリケーションの複数の領域にまたがる    | [ドキュメント](/handbook/engineering/architecture/design-documents/workspaces/)                                   |
| [収益化に関わる特定のプロダクト領域](/handbook/engineering/development/monetization/#revenue-impacting-changes) | 収益に影響を及ぼす可能性がある |                                                                                                                       |
| ランタイム言語の更新 | 複数のサービスへの影響 | [Ruby アップグレードガイドライン](https://docs.gitlab.com/ee/development/ruby_upgrade.html#ruby-upgrade-guidelines)           |
| アプリケーションフレームワークの更新 | 複数のサービスへの影響 | [Rails アップグレードガイドライン](https://docs.gitlab.com/ee/development/rails_update.html)                                  |
| ナビゲーション | アプリケーション全体への影響 | [ナビゲーションに影響する変更の提案](/handbook/product/ux/navigation)                  |
