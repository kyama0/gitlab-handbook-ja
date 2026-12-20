---
title: "Security Compliance チーム"
description: "Security Compliance チーム"
upstream_path: /handbook/security/security-assurance/security-compliance/
upstream_sha: "ab93800e4c241789ac67785899fa20ffa1eb0854"
translated_at: "2026-11-05T12:23:25.989927+00:00"
translator: claude
stale: false
lastmod: "2026-11-04T20:19:30+01:00"
---

### Security Compliance チームのチャーター {#security-compliance-team-charter}

最終更新日: 2025-03-20

## ミッションステートメント {#mission-statement}

Security Compliance チームは、厳格な認証管理およびリスクと内部統制（コントロール）の監視を通じて、業界で最も信頼される DevSecOps プラットフォームとしての GitLab の地位を守ります。コンプライアンス要件を競争優位性へと転換し、自社製品を活用して優れたセキュリティ体制を実証することで、顧客を保護します。

## バリュープロポジション {#value-proposition}

Security Compliance は、認証の維持と拡充を通じて顧客に安心と保証を提供し、営業活動を後押しすることで、最も信頼される DevSecOps プラットフォームとしての GitLab の地位を支えます。

## コアコンピテンシー {#core-competencies}

1. [セキュリティ認証および保証報告書（アテステーション）](../security-compliance/certifications/)
   - ギャップ分析プログラム: 認証拡充に向けた実現可能性の分析
   - 外部監査の調整と実施

1. [GitLab のセキュリティコントロールの継続的監視](/handbook/security/security-assurance/security-compliance/sec-controls/)。これらのコントロールは、適用される規制要件や、GitLab が準拠を掲げるセキュリティ認証・フレームワークに対応付けられています。

- [Policy-as-code](policy-as-code.md)
- [証跡収集とコントロールテストの自動化](automated-control-testing.md)
- [ユーザーアクセスレビュー](access-reviews.md)
- [リスクベースのコントロールテスト](risk-based-compliance.md)
- [PCI 内部統制レビュー](pci-internal-control-review.md)
- [FedRAMP 継続的監視](fedramp-compliance.md)

1. [観察事項と是正の管理](../observation-management-procedure.md)

- コントロールの弱点やギャップ（観察事項）を特定する
- 是正に向けた推奨事項とガイダンスを提供する
- 是正が完了するまで進捗を追跡する

1. 業界動向・規制のモニタリングとインサイト提供
   - 関連する法律、大統領令、指令、規制、ポリシー、標準規格、ガイドラインの草案および改正動向を監視する。
   - 関連する RFI、RFQ、RFP、およびパブリックコメント募集への回答作成に協力する。
   - 公共部門のセキュリティおよびコンプライアンス体制に影響を及ぼす可能性のある、政府調達契約の条項・文言の変更を監視する。

1. ドッグフーディング
    - 中核業務の遂行に GitLab 製品を活用する
    - 観察事項の是正とリスク低減のために GitLab の機能を活用したソリューションを提案する
    - [コンプライアンス担当者のペルソナ](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/roles-personas/user-personas/#cameron-compliance-manager)を自ら体現することで、製品にフィードバックを還元する。

## 運用モデル {#operating-model}

目標に向けて継続的にイテレーションを重ねながら最大限の効率を追求するため、アジャイルなプログラムマネジメントおよびプロジェクトマネジメントのベストプラクティスを取り入れて業務を編成しています。Security Compliance のチームメンバーには、業務の進め方の改善提案を日頃から積極的に挙げることが奨励されており、週次チームミーティングのアジェンダでも常設トピックとしています。

### コアプロセス {#core-processes}

進行中の全業務に関する唯一の情報源（SSOT）は Security Compliance の[チームトップレベルエピック](https://gitlab.com/groups/gitlab-com/gl-security/security-assurance/-/epics/289)であり、詳細なステータス更新が集約されています。あわせて、[チームエピックボード](https://gitlab.com/groups/gitlab-com/-/epic_boards/1063538?label_name[]=seccomp-roadmap)を使ってワークフローの進捗を可視化し、[ロードマップ](https://docs.google.com/presentation/d/1TEJzAkdoi_U-ubg7qhj1ZUpi2_VQYNF5DTOT5Mj1Mqo/edit?usp=sharing)と照らし合わせています。ロードマップに直接紐づく作業はすべてこれらの中で管理し、Issue は [Security Compliance チーム Issue トラッカープロジェクト](https://gitlab.com/gitlab-com/gl-security/security-assurance/security-compliance/team)で作成する必要があります。これには 2 つの重要な理由があります。1 つは体系的なラベル運用によって作業を一元管理・整理し、効率的に業務を進められること、もう 1 つは各種運用メトリクス（パフォーマンス指標）の集計・報告が可能になることです。

[FedRAMP 認可プログラム](/handbook/security/security-assurance/security-compliance/fedramp-compliance/)に関連する業務の多くは、当社の裁量が及ばない規制上の要件により、残念ながら GitLab の他部門からは閲覧できません。業務の透明性と可視性を可能な限り確保し、基本的なメトリクスの計測を継続するためにも、認可境界内の詳細な Issue へリンクする大枠のタスク管理であっても、エピックボードと Issue トラッカーを最大限活用し続けることが不可欠です。

### 私たちの働き方 {#how-we-work}

<details><summary>私たちの働き方</summary>

#### エピック階層 {#epic-hierarchy}

チームのトップレベルエピックは、各エピックの担当者（DRI）によるステータス更新を集約する SSOT です。直下の子エピックには `seccomp-roadmap` ラベルが付与されてエピックボードに表示され、実質的にチームのロードマップを構成します。

1. サブエピックには、対象項目の達成に必要なタスクをまとめてグループ化します
1. サブエピックはロードマップ上の項目を表し、特定のフェーズで完了させます
1. サブエピックは複数ヶ月にまたがる場合がありますが、終了日は紐づくロードマップフェーズの「完了予定日」と一致させる必要があります。

以下の図は、階層全体をたどった構成例を示しています:

```mermaid
graph TD
A(Security Compliance top-level epic) --> B(SOC 2 Type 2 attestation)
B --> C([Epic])
B --> D([SOC 2 Type 2 Gap Assessment for GitLab.com])
B --> E([Expand SOC 2 TSC scope to include Availability criteria])
C --> G([Sub-epic])
E --> H([Q1 Continuous Control Monitoring])
E --> I([Q1 CCM: GitLab.com backend])
B --> F([...])
E --> J([...])
G --> K([Issue 1])
```

#### エピック担当者の責任 {#epic-assignee-responsibilities}

各エピックには、プロジェクトの完遂に最終責任を持つ DRI が 1 名置かれます。これは DRI が実作業をすべて一人で抱え込むという意味ではなく、作業が着実に進んでいるか、ブロッカーに迅速な対処やエスカレーションが行われているかを管理し、毎週ステータスを報告する責任を担うことを意味します。

DRI は以下の役割を担います:

1. 周囲と連携してボード上の Issue のステータスを進める（例: トリアージから進行中、完了へと移動させる）
1. エピックおよび配下の子エピックや Issue に適切なラベルが付与されていることを確認する
1. エピックが「エピック構造」（次節）に定められた基準を満たしていることを確認する
1. 達成事項、次のステップ、全体の健全性ステータス（Health status）、およびブロッカーを含むエピックのステータス更新を毎週報告する

#### エピック構造 {#epic-structure}

トップレベルチームエピック直下の各子エピックには、以下の内容を必ず記載します（クイックアクションは適宜調整してください）:

```markdown
## Background

## Objective

## Exit criteria
- [ ]

<!--Edit Labels-->

/label ~"FY27-Q1" ~"seccomp-function::gap assessments"  ~"seccomp workflow::triage" ~"team::security compliance" ~"seccomp-roadmap" ~"ciso-workflow::process"
/health_status on_track
/due YYYY-MM-DD
/assign me
/set_parent &289

-----------
<!--DO NOT EDIT BELOW THIS LINE-->

<!--STATUS NOTE START-->

<!--STATUS NOTE END-->
```

末尾にあるステータスノート用のコメント行は、各エピックおよびチームエピックに[ステータス更新](#status-updates)を自動転記するために使われるため、削除・変更しないでください。

**記載すべきエピックのメタデータ**

1. **担当者（Assignee）** は DRI とし、エピックが `seccomp workflow::in progress` に移った時点で必ず設定します
1. **開始日（Start date）** には開始予定日を設定し、プロジェクト開始時に実際の開始日へ更新します
1. **期日（Due date）** には終了予定日を設定します
    1. 期日はロードマップに基づいて設定します
    1. プロジェクトが実際に完了した日付は、エピックのクローズ日から取得されます
1. **健全性ステータス（Health status）** は常に最新の状態（順調 / 注意が必要 / リスクあり）に保ちます

ラベルの詳細については[ラベルのセクション](https://gitlab.com/gitlab-com/gl-security/security-assurance/security-compliance/team#labels)を参照してください。

#### ロードマップ {#roadmap}

すべてのエピックと Issue には、公式の[ロードマップ](https://docs.google.com/presentation/d/1TEJzAkdoi_U-ubg7qhj1ZUpi2_VQYNF5DTOT5Mj1Mqo/edit?usp=sharing)に沿って期日を設定します。

エピックの期日およびロードマップ項目の更新手順:

1. 毎月末の終了後、Security Compliance のマネジメント層がエピックの期日（予定日）を確認し、計画されたフェーズを超過するエピックがある場合は、担当者（DRI）と連携してロードマップの変更を判断します。
1. その後、未完了の作業を後ろ倒ししたうえでも後続フェーズの計画が現実的な範囲に収まるよう、マネジメント層がロードマップの調整内容を決定します。
1. ロードマップの変更点は、次回の週次定例ミーティングで共有されます。

### ステータス更新 {#status-updates}

チームメンバーがステータス更新を 1 回入力するだけで済み、マネジメント層も常に 1 ヶ所を見るだけで状況を確認できるよう、自動化を活用しています。これまで GitLab ではエピックや Issue が複数のサブグループやプロジェクトに分散しており、状況把握に手間がかかることが長年の課題となっていました。

Security Compliance のロードマップに関連する全作業のステータスは、一目で確認できるよう[トップレベルチームエピック](https://gitlab.com/groups/gitlab-com/gl-security/security-assurance/-/epics/289)の説明欄に集約・保持されます。

#### 週次ステータス更新プロセス {#weekly-status-update-process}

DRI は、以下の手順に沿って担当エピックの週次更新を行います:

1. **毎週木曜日の午後**、*進行中*のエピック（`seccomp workflow::triage` 以外のステータスにあるもの）の担当者（DRI）宛てに、エピックのコメント欄で @メンションが届き、ステータス更新の返信が求められます。
1. **金曜日の 17:00 UTC / 12:00 PM ET まで**に、*進行中*のエピックの DRI（DRI が不在の場合は代行担当者）が、子エピックや Issue の関連情報を含め、エピックの進捗状況を[説明欄のステータスセクション](#epic-structure)（および返信コメント）に記入します。
   - 子エピックの DRI が親エピックの DRI と異なる場合は、親エピックの DRI が責任をもって子エピックの DRI から最新状況を収集します。
     - 週次更新では、以下の 3 項目それぞれについて簡潔に（1 文程度、または箇条書き数点で）記載します:
       - **前回更新からの進捗** - 本番環境へデプロイされた変更、解消されたブロッカー、その他達成された進捗。
       - **リスクと達成見込み** - 新たに発生したブロッカーや継続中のブロッカーはあるか？現在または近い将来に見込まれる課題はあるか？それらのブロッカーや課題は、ロードマップ上の期日どおりに完了できる見込み（信頼度）にどう影響するか？
       - **緩和策** - 特定された課題やブロッカーを解消するために何が必要か？他のチームメンバー、他チーム、経営陣、または領域の専門家にエスカレーションすべきか？
   - **ワークフローラベルと健全性ステータスの更新** - 毎回のステータス更新後に、ワークフローラベルと健全性ステータスを最新の状態に更新します。ラベル体系の詳細については、[SecComp チーム Issue トラッカーの README](https://gitlab.com/gitlab-com/gl-security/security-assurance/security-compliance/team/-/blob/main/README.md?ref_type=heads) を参照してください。
1. **トップレベルエピックのステータス更新**[自動化ツール](https://gitlab.com/gitlab-com/gl-infra/epic-issue-summaries)が、DRI の返信コメントから更新内容を定期的に集約し、該当エピックおよびトップレベルチームエピックにステータスを自動反映します。
1. 効率化を図るため、Slack での全体共有を含め、他部門・ディビジョン向けの報告や OKR のステータス報告にもこの同じステータス更新を再利用します。

### バックログリファインメント {#backlog-refinement}

新しい四半期が始まる前に、チームでエピックバックログのリファインメント（精査）を行います。このプロセスはチームマネージャーが主導し、ロードマップ上で次四半期の対象となっているエピックを順に確認して、各エピックに以下の情報が揃っていることを確認します（必要に応じて関係するステークホルダーを巻き込みながら詳細を詰めます）:

- 背景（例: 作業の背景と目的。何を行うのか、なぜ重要なのか）
- 目的（計画や解決策を示す SMART な目標: 具体的、測定可能、達成可能、関連性がある、期限が明確）
- 完了基準（作業を論理的な小さい単位に分割し、依存関係や前提条件を明示する）

上記の情報が記入されたエピックは、Triage から Ready ステータスへ移行します。その四半期に計画されているロードマップ項目がすべて Ready リストに入った状態で各四半期をスタートすることが目標です。

</details>

### エンゲージメントモデル {#engagement-model}

- Slack
  - Security Compliance チーム全体に連絡したい場合は、`@sec-compliance-team` をメンションしてお気軽にお問い合わせください
  - 当チームに関する質問は、`#security-help` または `#security-discuss` Slack チャンネルにお寄せください（`@security-assurance` をメンションすることもできます）
- GitLab でのメンション
  - `@gitlab-com/gl-security/security-assurance/security-compliance`

## 成功メトリクス {#success-metrics}

| **主要メトリクス** | **重要である理由** | **算出方法** | **目標基準値** | **測定頻度** | **報告方法** | **補足事項** |
| ------ | ------ | ------ | ------ | ------ | ------ | ------ |
| 平均是正所要時間 | SLA に対するコンプライアンス観察事項の是正スピードを追跡します。 | [観察事項プロジェクト](https://gitlab.com/gitlab-com/gl-security/security-assurance/security-compliance-commercial-and-dedicated/observation-management)内で Issue が作成されてからクローズされるまでの所要時間を、四半期およびリスクレベル別に算出します。 | 是正 SLA: Critical = 3 ヶ月、High = 6 ヶ月、Medium = 1 年、Low = 1.5 年 | 四半期ごと | [Tableau ダッシュボード](https://10az.online.tableau.com/#/site/gitlab/views/ObservationKPI/ObservationKPIs?:iid=1) | 以下の条件を満たす観察事項はマネジメント層にエスカレーションされます: リスクが Critical または High であり、かつ SRQ/StORM プログラムにおける上位 5 リスクに関連しているにもかかわらず、是正オーナーまたは完了予定時期が未設定である場合。 |
| 認証別の新規商談の TCV / ARR | Product および Engineering との取り組みの優先順位を決めるため、各認証に対するビジネス上の需要（金額ベース）を追跡します。 | 顧客からの認証リクエストを記録するためのドロップダウン項目を Salesforce に追加する作業を進めています。 | TBD | TBD | TBD | 未完了。実現に向けて現在セールスチームと連携しています。 |
| NIST CSF の機能・カテゴリ別コンプライアンス達成状況（合格コントロールの割合） | 各機能・カテゴリにおける統制の有効性レベルを示し、強みのある領域や改善が必要な領域をマネジメント層が把握するのに役立ちます。 | NIST CSF の各カテゴリおよび機能領域について、当該会計年度に完了したアセスメントのテスト結果を活用して算出します。 | 各機能およびカテゴリで 90% 以上が合格 | 四半期ごと | tbd | 未完了。Hyperproof と GAS GRC ツールの移行および GCFv4 への移行に伴い、FY26 データについては未集計です。Q3 初旬の完了を予定しています。 |
| 直近で更新されたコンプライアンス指摘事項（観察事項）の割合 | 認証やセキュリティ体制に影響する是正オーナーおよび是正活動と、継続的に連携できているかを測ります。 | 観察事項管理リポジトリ内のオープンな Issue の最終更新日を確認します。 | Issue の 80% が直近で更新されていること | リアルタイム | [Tableau ダッシュボード](https://10az.online.tableau.com/#/site/gitlab/views/ObservationMetrics/SecCompOperationalMetrics?:iid=1) | n/a |

## FY26 戦略的イニシアチブ {#fy26-strategic-initiatives}

### 主要な注力領域 {#primary-focus-areas}

| # | 目標 | 主な成果物 | スケジュール |
|:-:| :-------- | :--------------- | :------: |
| 1| FedRamp ATO | - Agency ATO の取得 <br> - FedRAMP Marketplace における FedRAMP Authorized の獲得 <br>| FY26 を通じて継続中 |
| 2| 認証の拡充 | - ISO 42001 および ISMAP のギャップ評価を実施 <br> - 各認証の取得に向けた現状と準備状況に関する監査レポートを作成・共有 <br> - 特定されたギャップの是正を支援 <br>| 評価とレポート - FY26 Q1 末 <br> 是正対応 - FY26 を通じて継続中 |
| 3| コントロールフレームワークの高度化 | - コンプライアンスの対象範囲拡大、コントロール管理の自動化、およびドキュメントの充実を通じて、GitLab のコントロールフレームワーク運用を効率化し、将来のスケーラビリティを支える。 | FY26 を通じて継続中 |

### レビューと更新 {#review-and-updates}

本チャーターは、以下との整合性を保つために四半期ごとにレビューおよび更新を行います:

1. GitLab 戦略
1. [Security Division のミッションとビジョン](/handbook/security/#security-vision-and-mission)
1. [Security の複数年戦略](https://internal.gitlab.com/handbook/security/information_security_goals_and_priorities/)（社内のみ）
1. [Security Assurance のミッションとビジョン](/handbook/security/security-assurance/#security-assurance-mission-and-vision)
1. [Security Assurance の複数年戦略](https://internal.gitlab.com/handbook/security/security-assurance/security_assurance_strategy/)

次回スケジュールされたレビュー: [2025-07-31]

## 参照 {#references}

- [セキュリティ認証](../security-compliance/certifications/)
- [GCF セキュリティコントロールライフサイクル](/handbook/security/security-assurance/security-compliance/security-control-lifecycle/)
- [GCF セキュリティコントロール](/handbook/security/security-assurance/security-compliance/sec-controls/)
- [ユーザーアクセスレビュー](/handbook/security/security-assurance/security-compliance/access-reviews/)
- [観察方法論](/handbook/security/security-assurance/observation-management-procedure/)
- [ギャップ分析プログラム](/handbook/security/security-assurance/security-compliance/gap-analysis-program/)

<a href="/handbook/security/security-assurance/" class="btn bg-primary text-white btn-lg">Security Assurance ホームページに戻る</a>
