---
title: 製品セクション、ステージ、グループ、カテゴリ
upstream_path: /handbook/product/categories/
upstream_sha: d8f01edd369596a3b2897877d21a24d50e5b0550
lastmod: "2026-12-15T14:17:45-05:00"
translated_at: "2026-12-15T21:09:47+00:00"
translator: claude
stale: false
---

{{% include "includes/product/product-handbook-links.md" %}}

## インターフェース {#interfaces}

社内のメンバーにも社外のコミュニティにも、直感的に分かる形で情報を提供したいと考えています。そうすれば、誰でも効率よく貢献したり、質問への回答を得たりできます。そこで、次のページや組織情報には、このページで定義する製品カテゴリを共通の分類として使っています。

- [ホームページ](https://about.gitlab.com/)
- [製品ページ](https://about.gitlab.com/stages-devops-lifecycle/)
- [製品機能](https://about.gitlab.com/features/)
- [料金ページ](https://about.gitlab.com/pricing/)
- [DevOps ライフサイクル](https://about.gitlab.com/stages-devops-lifecycle/)
- [DevOps ツール](https://about.gitlab.com/why-gitlab/)
- [製品の方向性](https://about.gitlab.com/direction/)
- [ステージのビジョン](https://about.gitlab.com/direction/#devops-stages)
- [ドキュメント](https://docs.gitlab.com/)
- [Engineering](/handbook/engineering/)の Engineering Manager、Developer、Designer の役職名、専門分野、所属部門、チーム名
- [Product Manager](/handbook/product/)の責任。詳細は本ページに記載されています
- [会社紹介資料](https://gitlab.highspot.com/spots/615dd7e3911d70c4887812a7)（会社の説明に使うスライド）
- [Strategic marketing](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/)の専門分野

## 階層 {#hierarchy}

製品カテゴリは、次の階層の中に位置付けられます。

1. **セクション** は複数のステージをまとめたものです。Dev、Sec、Ops などの共通のワークフローに沿って整理するようにしています。
セクションは [`data/sections.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/blob/master/data/sections.yml)で管理されています。
1. **ステージ** は [`data/stages.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/blob/master/data/stages.yml)で管理されています。
各ステージには、`gitlab-org` および `gitlab-com` グループ配下に対応する [`devops::<stage>` ラベル](https://docs.gitlab.com/development/labels/#stage-labels)があります。
1. **グループ** については、各ステージに 1 つ以上の[グループ](/handbook/company/structure/#product-groups)があります。
グループは [`data/stages.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/blob/master/data/stages.yml)で管理されています。
各グループには、`gitlab-org` および `gitlab-com` グループ配下に対応する [`group::<group>` ラベル](https://docs.gitlab.com/development/labels/#group-labels)があります。
1. **カテゴリ** は、他社なら単独の製品になり得るほどの機能のまとまりです。各グループは 1 つ以上のカテゴリを担当します。
Portfolio Management がその一例です。可能な限り、各カテゴリを[アナリスト](/handbook/marketing/corporate-communications/analyst-relations/)が定義するベンダーの分類に対応させることをお勧めします。
カテゴリは [`data/categories.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/blob/master/data/categories.yml)で管理されています。
各カテゴリには、`gitlab-org` グループ配下に対応する [`Category:<Category>` ラベル](https://docs.gitlab.com/development/labels/#category-labels)があります。
1. **機能** は、Issue の重みなど、個々の小さな機能単位です。
担当の PM をキーワードで探しやすいよう、よく使われる機能の一部を括弧内に併記しています。
機能は [`data/features.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/blob/master/data/features.yml)で管理されています。
[機能ラベル](https://docs.gitlab.com/development/labels/#feature-labels)を、[`data/categories.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/categories.yml?ref_type=heads)の `feature_labels` でカテゴリやグループに関連付けることをお勧めします。

注意事項

- グループの担当範囲は、広ければステージ内の全カテゴリ、狭ければ 1 カテゴリだけです。ほとんどのグループはステージの一部を担当し、複数のカテゴリを受け持ちます。
- ステージ、グループ、カテゴリ、機能のラベルは、自動トリアージの処理である
[「カテゴリラベルからステージとグループのラベルを推定」](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/)で使用されています。
- 各グループの人員にどれだけ余力があるかを理由に、カテゴリの担当を移すことはありません。顧客の視点から見て自然なステージに各カテゴリを配置します。重要な取り組みに担当グループの人員を割く余裕がない場合は、そのグループの採用計画を調整するか、組織全体の人員配置を見直して、より早く対応できるようにします。
- グループ間に垣根はありません。自分のグループが必要とするものが別のグループの担当カテゴリに含まれる場合も、遠慮なく貢献してください。
- この階層は、有料機能と無料機能の両方を含みます。

### 命名 {#naming}

上下に隣り合う階層で担当範囲が同じ場合は、同じ名前を使えます。

ステージ内で 2 つ以上のカテゴリを担当し、かつ _すべて_ のカテゴリは担当していないグループには、[固有の単語](/handbook/communication/#mecefu-terms)か、担当カテゴリを総称する名前を付ける必要があります。

グループ名とともに所属ステージも示したい場合、「Stage:Group」と書けます。これはメール署名、職務名、その他のコミュニケーションで便利です。例えば、「Monitor Health」や「Monitor, Health」ではなく「Monitor:Health」とします。

ステージ、グループ、カテゴリに新しく名前を付けるときは、ハンドブックとメインのマーケティングサイトを検索し、顧客や従業員が混同しそうな名前がないか確認してください。分かりやすく混乱を招かないよう、できるだけ他と重複しない名前を選びましょう。[製品機能の命名ガイドライン](/handbook/product/categories/gitlab-the-product/#factors-in-picking-a-name)も参照してください。

### より詳細な情報 {#more-details}

このページに掲載するすべてのカテゴリに、ドキュメントへのリンクが必要です。製品の方向性を示すページやマーケティングページへのリンクも掲載できます。ホームページの図などからカテゴリ名をリンクテキストにしてリンクを張るときは、次の優先順位で URL を選ぶことをお勧めします。

まずマーケティングページにリンクします。そのページがなければドキュメントに、ドキュメントもなければ製品の方向性を示すページにリンクします。

### ソリューション {#solutions}

[ソリューション](/handbook/marketing/use-cases/)は複数のカテゴリで構成できます。通常は、セキュリティやコンプライアンスのリスクを減らしたいといった顧客の課題や、アナリストが定義した市場セグメント（Software Composition Analysis (SCA) など）に合わせて構成します。金融サービスなど特定の業界に固有の課題や、SMB、Enterprise といった営業上のセグメントに合わせることもよくあります。

通常、ソリューションでは顧客の課題を示し、GitLab の機能をどう組み合わせてその課題を解決するのか、また、導入によって事業上どのようなメリットがあるのかを明らかにします。

アナリストが定義する市場セグメントは、必ずしも GitLab のステージやカテゴリと一致せず、複数のカテゴリにまたがることもよくあります。特によく見られるのが次の 2 つです。

1. Software Composition Analysis (SCA) = Dependency Scanning + License Compliance + Container Scanning
1. Enterprise Agile Planning (EAP) = Team Planning + Planning Analytics + Portfolio Management + Requirements Management

一部のアナリストは SAST や Code Quality も含めて SCA と呼びますが、私たちは[あえてこの 2 つを SCA の定義に含めていません](https://gitlab.com/gitlab-com/www-gitlab-com/merge_requests/26897#note_198503054)。

### 製品の機能範囲 {#capabilities}

ここでいう「製品の機能範囲」は、ステージ、カテゴリ、個々の機能のいずれかを指し、ソリューションは含みません。

### レイヤー {#layers}

階層を増やせばより細かく分類できますが、次の点で使い勝手が悪くなります。

1. [インターフェース](#interfaces)を最新に保つのが難しくなる。
1. 情報の更新を自動化しにくくなる。
1. 研修や理解度の確認が難しくなる。
1. 階層が増えるほど表示が難しくなる。
1. 分類の妥当性を考えたり、反例を示したり、議論したりするのが難しくなる。
1. 各項目をどの階層に置くべきか決めにくくなる。
1. このページを最新に保つのが難しくなる。

この階層は Product と Engineering の組織構成を表すのにも使います。
目的は次の 2 つです。

- 各グループが DevOps ライフサイクルのどの部分を担うかを社外からも分かるようにし、関係者がどのチームにどのような作業を依頼できそうか判断しやすくする
- 各グループが社内で継続的に連携する相手の数を適正に保つ

このため、人員の余力を懸念してカテゴリの担当を別のグループに移すことは、こうした組織編成の趣旨に反し、避けるべきだと考えています。

階層を設計する際は、セクションの数を少なく抑え、[管理範囲](/handbook/company/structure/#management-group)の都合で組織再編が必要になったときに限って増やすのが望ましいです。セクションごとに Director of Engineering と Director of Product が 1 名ずつ必要で、増設には費用がかかるためです。
DevOps ループのステージは[外部の分類](https://en.wikipedia.org/wiki/DevOps_toolchain)に基づいているため、一切変更しないのが原則です。
将来、別の確立された分類に移行したり独自の分類を作ったりする可能性はありますが、その際は部門を越えて十分に議論する必要があります。
これに加えて設けた価値ステージは GitLab 独自のものです。ただし、ループステージと価値ステージはいずれもマーケティングや営業などで主に取り上げるステージなので、安易な変更は避けましょう。
それ以外のステージは、現在マーケティングに使っていないため比較的自由に変更できますが、やはり数はできるだけ抑えたいと考えています。
ステージが増えすぎると製品がどこまでをカバーするのか把握しにくくなり、将来その範囲をマーケティングで打ち出す際にも説明が難しくなります。
そこで、これらのステージをセクションと 1 対 1 で対応させ、組織構成上必要な最小限の数に抑えています。
例えば Growth は、もともと Enablement に属する 1 グループでした。
Growth に Director を置くことが決まった段階で、複数の専門グループを傘下に持つセクションになりました。
DevOps 以外の各ステージでは、その中の区分をそれぞれ別のグループとして表します。
グループもマーケティング向けの区分ではないため、組織運営上の必要に応じて増やします。ただし、通常はグループごとに Backend Engineering Manager と Product Manager が 1 名ずつ必要なので、グループを増やすのにも費用がかかります。
階層を整えるためだけにグループを新設することはありません。[管理範囲](/handbook/company/structure/#management-group)の観点から、あるいは 1 人の Product Manager が担当できる範囲の限界から、新設の必要性を説明できなければなりません。

### カテゴリのステータス {#category-statuses}

カテゴリによって、投資額や開発にかける労力は異なります。投資状況は主に次の 4 つに分かれます。

1. 加速 - 翌年に追加投資を受ける、製品戦略で最も重要なカテゴリ
1. 維持 - 翌年に新機能が追加されるカテゴリ
1. 縮小 - 開発範囲と目標水準が引き下げられるが、翌年も新機能は追加されるカテゴリ
1. 保守 - 新機能が追加されないカテゴリ

通常、製品の方向性を示すページには、年間の製品テーマと投資水準に基づいて、その会計年度のカテゴリ別の投資状況を明記します。R&D 全体の投資は、R&D の優先区分（Foundational、Revenue、Strategic）に基づいて決まります。

## 変更 {#changes}

製品のセクション、ステージ、グループ、カテゴリ、機能を変更すると、広範囲に影響が及ぶことがあります。そのため、変更内容に応じて承認と通知（メンション）が必要です。

### 役割と責任 {#roles-and-responsibilities}

**MR 作成者** には、予備知識がなくても変更内容が分かるように MR の説明欄に明記し、該当する場合は関連する他の Issue、ドキュメント、資料へのリンクを載せる責任があります。
関係するチームメンバーから明示的に承認を得ることをお勧めしますが、そのメンバーが関連する作業項目ですでに承認している場合は、改めて承認を得る必要はありません。
ただし、必要な承認のうち MR 以外で得たものは、作成者がすべて列挙し、各承認への直接リンクを載せる必要があります。
承認を依頼する際は、必要な手続きに応じて、承認者にマージも依頼するのかどうかを明示してください。

**セクション、ステージ、グループの承認者** は、必要な変更がすべて行われ、該当するセクション、ステージ、グループの決定が反映されているかを確認してください。

**カテゴリと機能の承認者** には、製品全体と各セクション、顧客にとってのそれぞれの意味を幅広く理解している Product 内のチームが適しています。Pricing & Packaging チームが「Required Approver」としてこの役割を担っています。同チームには、懸念点があれば指摘し、[非常に重要な変更](#very-significant)はすべて該当する PLT メンバーが議論のうえ承認したことを確認する役割があります。追加要件がある場合は、Required Approver は MR の説明欄で、該当する作業の完了や関連 Issue へのリンクを確認してください。

技術的な制約により、承認が[必須でない](#less-significant)箇所には Strategy & Operations チームメンバーが追加のコードオーナーとして加えられています。

### 承認 {#approvals}

承認に加えて、[通知](#notifications-of-changes)のリストも参照してください。

#### カテゴリと機能の変更 {#category-and-feature-changes}

承認が必要な変更では、該当する部門またはセクションの PLT メンバーが承認します。変更の種類に応じて、上記の[カテゴリと機能の Required Approver](#roles-and-responsibilities)のうち 1 名からも承認を得るか、その 1 名に変更内容を知らせます。

```mermaid
flowchart TD
    Start([Author creates MR with detailed description]) --> Decision{Type of Change?}

    Decision -->|Very Significant| VSType{Remove category?}
    Decision -->|Significant| SType{Add category?}
    Decision -->|Less Significant| LSApproval[No Approvals Required]

    VSType -->|Yes| CodeReview[Code Review Required]
    VSType -->|No| VSApproval[Required Approvals:<br/>✓ PLT<br/>✓ Approver]
    CodeReview --> VSApproval

    SType -->|Yes| CanvasReview[Opportunity Canvas Review Required]
    SType -->|No| SApproval[Required Approvals:<br/>✓ PLT]
    CanvasReview --> SApproval

    VSApproval --> VSMention[Mention:<br/>• PMM]
    VSMention --> End([MR Ready for Merge])

    SApproval --> SMention[Mention:<br/>• PMM<br/>• Approver]
    SMention --> End

    LSApproval --> LSMention[Mentions Encouraged]
    LSMention --> End
```

##### 非常に重要な変更 {#very-significant}

**PLT と Required Approver の両方の承認** が必要です。PMM にも変更内容を知らせるため、MR でメンションしてください。

変更の例

1. カテゴリまたは機能の削除。コードレビューも完了する必要があります。[データ変更](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/.gitlab/issue_templates/Group-Stage-Category-Change.md#removing)と [コード変更](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Group-Stage-Category-Change.md#categories-changes)のガイダンスを参照してください。
1. ティアの引き上げ（下位ティアから上位ティアへ移動）
1. ティアの引き下げ（上位ティアから下位ティアへ移動）

##### 重要な変更 {#significant}

**PLT の承認** が必要です。PMM と Required Approver には変更内容を知らせるため、MR でメンションしてください。

変更の例

1. カテゴリの追加（[Opportunity Canvas](/handbook/product/product-processes/#opportunity-canvas)のレビューも受けてください）
1. 別のカテゴリへの機能の移動

これらのケースでは、Strategy & Operations チームメンバーに承認を求めることもできます。

#### 重要度の低い変更 {#less-significant}

承認は不要です。関係者をメンションすることをお勧めします。

変更の例

1. 説明やリンクを更新
1. 機能ラベルを更新

これらのケースでは、Strategy & Operations チームメンバーに承認を求めることもできます。

#### セクション、ステージ、グループの変更 {#section-stage-and-group-changes}

```mermaid
flowchart TD
    Type{Change Type?}

    Type -->|Membership| Member[team assignments]
    Member --> MemberApproval[Relevant Manager]

    Type -->|Informational| Info[description, links]
    Info --> InfoApproval[Product Lead OR<br/>Engineering Lead]

    Type -->|Other| Level{Which Level?}

    Level -->|Group| GroupApproval[Product Manager<br/>+ Stage Product lead]

    Level -->|Stage| StageApproval[Stage Product lead<br/>+ Section Product lead]

    Level -->|Section| SectionApproval[Section Product lead<br/>+ Section Engineering lead<br/>+ PLT member]
```

**メンバー構成の変更**（セクション、ステージ、グループに誰が所属するかの変更）については、対象となるチームメンバーの直属のマネージャーから承認を得るのが望ましいです。

**情報の変更**（説明やリンクの更新など）には、該当する Product Lead または Engineering Lead のいずれかの承認が必要です。

**セクション、ステージ、グループに関するその他の変更** では、次のとおり、該当する Product Lead とその 1 つ上の階層の責任者から承認を得るのが望ましいです。

1. グループの場合は、Product Manager と、そのグループが属するステージの Product Lead
1. ステージの場合は、そのステージの Product Lead と、そのステージが属するセクションの Product Lead
1. セクションの場合は、そのセクションの Product Lead と Engineering Lead に加え、該当する Product Leadership Team（PLT）のメンバー

Engineering が主導するセクション、ステージ、グループでは、Product Lead を Engineering Lead に置き換えて、同じ基準を適用します。

### 変更の通知 {#notifications-of-changes}

通知の一覧は [Group-Stage-Category-Change MR テンプレート](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/.gitlab/merge_request_templates/Group-Stage-Category-Change.md)にも記載しています。

{{% alert title="注意" color="primary" %}}
このセクションを更新する際は、テンプレートも更新してください。
{{% /alert %}}

次の関係者には、MR でメンションして変更を知らせてください。

1. 変更の影響を受けるセクションの担当 Product Lead（すでに承認者である場合を除く）
1. 変更の影響を受けるセクションを担当する Product Leadership Team（PLT）のメンバー（すでに承認者である場合を除く）
1. 該当する Engineering Lead と、その上位の Engineering Lead
   - 例えば、グループレベルの変更の場合、グループの Engineering Lead とグループが属するステージの Engineering Lead をメンションします。
1. 影響を受けるセクションの Engineering Lead
1. 関連する Product Marketing Manager
1. [Technical Writing のカウンターパート](/handbook/marketing/product-and-technical-marketing/technical-writing/#assignments-to-devops-stages-and-groups)
1. Lead (Director) of Technical Writing
1. UX Research lead
1. Lead (Director) of Product Design
1. Chief Design Officer
1. Chief Product and Marketing Officer
1. Lead (VP) of (Infrastructure) Platforms Engineering
1. Chief Technology Officer

変更の影響を受ける Product _および_ Engineering のリーダー全員をメンションすることをお勧めします。
例えば、セクションを変更する場合は、そのセクション内のすべてのステージとグループのリーダーをメンションします。
メンションの代わりに、別の連絡手段でリーダーに知らせても構いません。

### チームタグ {#team-tags}

各セクション、ステージ、グループには、次のメンバーを表示するために 1 つ以上の `team_tags` を設定できます。

1. 各グループのメンバーである IC
1. 一部のカウンターパート

`*_team_tag` の名前は、セクションの場合は [`data/sections.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/blob/master/data/sections.yml)、ステージとグループの場合は [`data/stages.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/blob/master/data/stages.yml)に記載されています。`data/team_members/person/` にある各チームメンバーの YAML ファイルには、該当する `team_tags` のエントリを記載してください。

チームタグにはそれぞれ異なる名前を付けてください。例えば、`cs_team_tag` と `sre_team_tag` には異なる値を設定します。同じ値にすると、そのタグを持つチームメンバー全員が両方のリストに表示され、内容が重複します。

例は [チームメンバーデータの README](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/team_members/person/README.md#team-tags)に示されています。

## DevOps ステージ {#devops-stages}

![DevOps ダイアグラム](/images/product/categories/devops-diagram.svg)

{{% product/categories %}}

## 将来のステージ候補 {#possible-future-stages}

私たちは限りない[意欲](/handbook/product/product-principles/#how-this-impacts-planning)を持っており、GitLab は DevOps ライフサイクルに新しいステージを追加し続けると考えています。現在検討している候補は次のとおりです。

1. データ。[Meltano 製品](https://meltano.com/)を活用する可能性があります。
1. ネットワーク。[ネットワークのオープンソース標準](https://www.linux.com/news/5-open-source-software-defined-networking-projects-know/)の一部や、[Terraform のネットワークプロバイダー](https://developer.hashicorp.com/terraform/language/providers)を活用する可能性があります。
1. デザイン。すでに [Design Management](https://gitlab.com/groups/gitlab-org/-/epics/1445)を提供しています。

## その他の機能 {#other-functionality}

その他の機能についても担当チームをすぐに見つけられるよう、一覧にまとめました。

### Developer Experience のその他の機能 {#other-functionality-in-developer-experience}

[Developer Experience](/handbook/engineering/infrastructure-platforms/developer-experience/)

- [Reference Architectures](https://docs.gitlab.com/administration/reference_architectures/)
- [GitLab Environment Toolkit (GET)](https://gitlab.com/gitlab-org/gitlab-environment-toolkit)
- [GitLab Performance Tool (GPT)](https://gitlab.com/gitlab-org/quality/performance)
- [Performance Test Data](https://gitlab.com/gitlab-org/quality/performance-data)
- [Zero Downtime Testing Tool](https://gitlab.com/gitlab-org/quality/zero-downtime-testing-tool)
- [GitLab Development Kit (GDK)](https://gitlab.com/gitlab-org/gitlab-development-kit)

社内の利用者: [Gitaly](/handbook/engineering/infrastructure-platforms/tenant-scale/gitaly/)、[SaaS Platforms セクション](/handbook/engineering/infrastructure-platforms/)、[Infrastructure Department](/handbook/engineering/infrastructure/)、[Support Department](/handbook/support/)、[Customer Success](/handbook/customer-experience/)

### 担当グループが支援する機能 {#facilitated-functionality}

一部の製品領域は、複数のステージにわたって広く影響を及ぼします。以下に例を挙げます。

- [プロジェクト](https://docs.gitlab.com/user/project/#projects)の概要や設定ページのような、共有のプロジェクトビュー。
- 特定のステージに属する機能に紐付かない、[管理者エリア](https://docs.gitlab.com/administration/settings/)に固有の機能。
- 私たちのデザインシステム [Pajamas](https://design.gitlab.com/)を通じて利用可能な UI コンポーネント。
- Product Analytics、Value Stream Analytics などの分析を表示するためのダッシュボード。

こうした領域のメンタルモデルは、特定のステージのグループが管理しています。担当チームが定めるガイドラインに沿って、誰もが積極的に貢献することを奨励しています。例えば、Settings のガイドラインに従えば、誰でも新しい設定を追加できます。ガイドラインに沿わない変更が提出された場合も、新しい試みを後押しするため、まずマージし、その後で修正します。

担当グループが支援する領域の Issue には、内容に応じて次のラベルを付けてください。

- ガイドラインを更新する Issue には、支援を担当するグループの `group::category` ラベルを付けます。
- 支援対象の領域にコンテンツを追加する Issue には、追加する内容と最も関係の深いグループの `group::category` ラベルを付けます。例えば、マージリクエストに新しい設定を追加する場合は、`group::source code` ラベルを付けます。

### 全員で責任を分担する機能 {#shared-responsibility-functionality}

製品の基盤となる機能の中には、アーキテクチャ上の共通コンポーネントに影響を与えたり、それらを参照したりするものがあります。こうしたコンポーネントの影響は、複数の職能グループやステージに及びます。

こうした機能には、特定のグループがメンタルモデルを管理し、誰でも貢献できる「担当グループが支援する機能」（前節参照）が含まれる場合があります。一方で、どのグループの担当カテゴリにも明確に当てはまらず、担当がはっきりしない機能もあります。代表例は、組織内の複数またはすべてのグループが利用する基盤コンポーネント、フレームワーク、ライブラリの改善や拡張に関する Issue です。かつて特別に編成されたグループが作ったコンポーネントもその一例です。グループはすでに解散し、その後も、保守専任の常設グループに予算を割くほど継続的な開発が必要にならなかったケースです。

機能が生まれた経緯を問わず、こうしたコンポーネントは「担当者がいない」と捉えず、全員で責任を分担すると考えることが重要です。責任を分担するとは、すべてのグループが継続的な保守、改善、革新に責任を持って **貢献** するということです。

ここでいう **貢献** には、次のようにさまざまな形があります。

- 部門や役職の異なる関係者の話し合いを調整し、適切な担当者や優先度を決めるトリアージ。
- 動作するプロトタイプ、PRD、Engineering と合意した長期利用を前提とする仕様に基づく、製品機能の範囲の決定と UX デザイン。
- 実装に使える技術やアーキテクチャの候補ごとに行う、技術的な作業範囲の決定と実現可能性の分析。
- 実際の実装とリリース活動。

これらの活動すべてを 1 つのグループだけで担う必要はありません。複数のグループが協力して進めることもあります。その場合は、Issue トラッカーで共同責任の対象となる Issue を慎重にトリアージし、1 人の [DRI](/handbook/people-group/directly-responsible-individuals/)が各グループの活動を調整する必要があります。

この種の Issue のトリアージを分担する方法については、[ハンドブックの該当セクション](/handbook/product-development/how-we-work/issue-triage/#shared-responsibility-issues)をご覧ください。

### カテゴリ A-Z {#categories-a-z}

<!-- To edit the content of the Categories index, see: https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/stages.yml -->

{{< product/categories-index >}}
