---
title: "Tech Stack アプリケーション"
description: "GitLab Tech Stack へのアクセス方法および更新リクエストの手順"
upstream_path: "/handbook/business-technology/tech-stack-applications/"
upstream_sha: 4684d72f27f3401d3ae72a26d72ae46eaeaab929
translated_at: "2026-10-17T09:00:26+00:00"
translator: "codex"
stale: false
lastmod: "2026-10-16T19:52:00+02:00"
---

## Tech Stack のプロセスは Compass に移行しました {#tech-stack-process-has-now-moved-to-compass}

**Tech Stack の管理プロセス全体は、10 月 22 日（水）に正式に Compass へ移行しました**。

- 現在、システム情報は [Compass 上の Tech Stack](https://app.serval.com/new-request)で管理しています。[Tech Stack](https://techstack.gtlb.com)にはこちらからアクセスできます。

### 既存のマージリクエストがありますか？ {#have-an-existing-merge-request}

- 心配は不要です。進捗状況に応じて、変更を完了し、[Tech Stack](https://techstack.gtlb.com)に反映します。

### 新しいマージリクエストを作成する予定ですか？ {#planning-to-create-a-new-merge-request}

MR を提出する代わりに、新しい **Tech Stack 更新フォーム** をご利用ください。

- Compass の **[Tech Stack 更新フォーム](https://app.serval.com/new-request)** を使用してください。

## 定義とアクセス {#definition-and-access}

Tech Stack は、GitLab が現在業務に使用している技術の一覧です。各部門で使っているシステム、アプリケーション、ツール、データを網羅し、業務上の用途や概要、責任者、アクセス権の付与担当者、利用するチームなどの情報を掲載しています。

現在、すべてのシステム情報とその変更内容は、唯一の公式な情報源である [Tech Stack](https://techstack.gtlb.com)に集約されています。次のいずれかの方法でアクセスできます。

- **Okta → Compass → New Request → Service Catalog → Tech Stack Update**
- [Tech Stack](https://techstack.gtlb.com)にアクセスする

多くのアプリケーションには **[Tech Stack ガイド](/handbook/business-technology/tech-stack-guide/)** があり、各アプリの使われ方や実装方法を理解できます。

Tech Stack の [Jupyter Notebook ビュー](https://colab.research.google.com/drive/1C0sikfvoY46p2-dbYNtHwo77VJLixCe2?usp=sharing)では、データを絞り込んだり、CSV、JSON、Markdown 形式でエクスポートしたりできます。

## 役割と責任 {#roles-and-responsibilities}

|役割|責任|
|----------|------------------------------|
|各システムの Business Owner と Technical Owner|Tech Stack のデータに漏れや誤りがないよう責任を負い、[Tech Stack の更新](/handbook/business-technology/tech-stack-applications/#tech-stack-updates)を処理します。システムに関する問い合わせや管理の一次窓口も務めます。|
|IT Business Technology| Tech Stack の Code Owners として、システムのサポートについて Business Owner と Technical Owner に助言します。 |
|Security Risk|新規および既存システムの[事業影響度分析](/handbook/security/security-assurance/security-risk/storm-program/business-impact-analysis/)を含め、Tech Stack の更新を支援します。|

## Tech Stack の定義 {#tech-stack-definitions}

- **Business Owner**：ツールに関するすべての予算と意思決定に責任を持つ人です。複数人で担当する場合もあります。誰がどのようにツールを使うかは Business Owner が定めるのが望ましいです。通常は `Owner` としてログインできますが、ログイン権限が不要な場合もあります。この欄にはチーム名を使わず、必ず個人名を記載してください。
- **Technical Owner**：一元管理していないシステムや、設定がほとんど、あるいはまったく不要なシステムなど、システムの性質によっては Business Owner が兼任する場合があります。一元管理しているシステムや設定項目が多いシステムでは、アプリケーションの構成、機能（扱うデータの種類を含む）、GitLab にとっての重要性や影響の大きさを理解している人が担当します。通常、Technical Owner はツールの `administrators` です。アクセス権を付与・取り消しできる管理者権限を持つ人も、ツールの管理に必要な専門知識を持つ人も全員含まれます。
- **Provisioner/Deprovisioner**：チームメンバーにツールへのアクセス権を付与したり、その権限を取り消したりする担当者です。ハンドブックには、ツールごとに少なくとも 2 名の担当者を記載することをお勧めします。Provisioner 全員に連絡するには、Slack では `@provisioners`、GitLab では `@tech-stack-provisioner` を使います。

## Tech Stack の更新 {#tech-stack-updates}

Tech Stack の変更はすべて、Compass の **[Tech Stack 更新フォーム](https://app.serval.com/new-request)** から申請する必要があります。

### Tech Stack 更新リクエストの提出方法 {#how-to-submit-a-tech-stack-update-request}

1. **Compass → New Request → Service Catalog → Tech Stack Update** にアクセスします。
2. Compass で Service Catalog セクションにある **[Tech Stack 更新フォーム](https://app.serval.com/new-request)** を開きます。
3. フォームが読み込まれたら、**「What can we help you with?」** から該当するオプションを選択します。
   選択内容に応じて追加の質問が自動的に表示されます。

4. 必須項目をすべて入力し、リクエストを送信します。

### 処理とワークフロー {#processing--workflow}

- Compass がすべてのリクエストを担当者に振り分けます。
- **Corporate IT Team / IT EntApps Team** が登録内容をレビューして検証し、必要に応じて更新します。
- 責任者の役割は変わりません。引き続きシステムごとに Business Owner、Technical Owner、Provisioner を指定します。

### **Tech Stack にはどのようなデータが格納されますか？** {#what-data-lives-in-the-tech-stack}

Tech Stack を更新する際は、以下の手順に従い、各フィールドに正しい種類のデータを入力してください。

| フィールド | データの種類 | 入力内容 | 入力責任者 |
| ------ | ------ |------ |------ |
| title | テキスト | Tech Stack に追加するシステムの名称。ツールの正式なブランド名を省略せず、表記を正確に入力してください。例：「ZenDesk」ではなく「[Zendesk](https://www.zendesk.com/)」 | MR 作成者および貢献者 |
| team_member_baseline_entitlement | ブール値* | ベースライン権限の対象は、GitLab の **すべての** チームメンバーにアクセス権が付与されるシステムです。Zoom がその一例です。Tech Stack の大半のシステムは対象外です。 | MR 作成者および貢献者 |
| description | テキスト/Markdown | システムの業務上の用途を記載し、用途を詳しく説明したハンドブックページや Web サイトへのリンクを追加してください。例：「[ContractWorks](https://www.contractworks.com/)は契約管理ソフトウェアです。契約の締結が完了したら、[この手順](/handbook/legal/vendor-contract-filing-process/)で契約書や関連するベンダーの書類を保管します。」 | MR 作成者および貢献者 |
| access_to | テキスト | このシステムへのアクセスを必要とする個人またはチームを記載してください。例：Strategic Marketing および Product Managers | MR 作成者および貢献者 |
| provisioner | シングルクォート付きテキスト、GitLab ユーザー名 | このシステムへのアクセス権を付与する担当者のユーザー名をカンマ区切りで入力してください。ツールごとに少なくとも 2 名の Provisioner を記載する必要があります。例： '`@username`, `@username1`' | MR 作成者および貢献者 |
| deprovisioner | シングルクォート付きテキスト、GitLab ユーザー名 | このシステムへのアクセス権を取り消す担当者のユーザー名をカンマ区切りで入力してください。ツールごとに少なくとも 2 名の Deprovisioner を記載する必要があります。同じチームメンバーが Provisioner と Deprovisioner を兼任できます。例： '`@username`, `@username1`' | MR 作成者および貢献者 |
| group_owner | テキスト | ツールの担当組織（チーム、部門、職能別組織）を記入してください。例：Infrastructure | MR 作成者および貢献者 |
| group_owner_slack_channel | テキスト | 担当組織にサポートを依頼できる Slack チャンネルを記入してください。例：#infrastructure_platforms | MR 作成者および貢献者 |
| business_owner | テキスト | Business Owner は、ツールに関するすべての予算と意思決定に責任を持つ人です。複数人で担当する場合もあります。誰がどのようにツールを使うかは Business Owner が定めるのが望ましいです。通常は `Owner` としてログインできますが、ログイン権限が不要な場合もあります。この欄にはチーム名を使わず、必ず個人名を記載してください。例：Jane Doe, John Doe | MR 作成者および貢献者 |
| technical_owner | テキスト | ツールの `administrators` 全員が Technical Owner です。アクセス権を付与・取り消しできる管理者権限を持つ人も、ツールの管理に必要な専門知識を持つ人も全員含まれます。例：Jane Doe, John Doe。管理者の役割が不要なシステムや、その役割がないシステムについては、[上記の説明](/handbook/business-technology/tech-stack-applications/#tech-stack-definitions)を参照してください。 | MR 作成者および貢献者 |
| data_classification | テキスト (Red, Orange, Yellow, Green) または Unknown** | Security チームが分類を決定するまでは `null` のままにしてください。詳しくは[データ分類標準](/handbook/security/policies_and_standards/data-classification-standard/)を参照してください。| Security Risk |
| authentication_method | テキスト (Okta SWA, Okta SAML, ID and password, other) または Unknown** | システムへのアクセスに使う認証方式です。[SWA](https://help.okta.com/en-us/content/topics/apps/apps_overview_of_managing_apps_and_sso.htm)、[SAML](https://support.okta.com/help/s/article/okta-saml?language=en_US)、直接アクセス（メールアドレスとパスワードでログイン）などがあります。 | MR 作成者および貢献者 |
|critical_systems_tier|テキスト (Tier 1 Mission Critical, Tier 2 Business Critical, Tier 3 Business Operational, Tier 4 Administrative, TBD) または Unknown**|GitLab の[重要システムの階層定義](/handbook/security/security-assurance/security-risk/storm-program/critical-systems/)に基づいてシステムを分類します。階層を割り当てるには、[事業影響度分析](/handbook/security/security-assurance/security-risk/storm-program/business-impact-analysis/)（BIA）のアンケートへの回答を完了する必要があります。システムを Tech Stack に追加する時点で BIA が済んでいない場合は、Security Risk Team が完了に向けて調整します。|Security Risk|
| collected_data | テキストまたは Unknown** | ツールによって収集されるデータ | MR 作成者および貢献者 |
| employee_or_customer_facing_app | テキスト (employee, customer) | GitLab チームメンバーだけがアクセスできる場合は `employee`、社外の人にもアクセス権を付与できる場合は `customer` と入力してください。 | MR 作成者および貢献者 |
| notes | テキストまたは Unknown** | 他の欄に記載していないシステムの補足情報を記入します。たとえば、導入や展開に使う GitLab のエピックなどです。 | 任意、MR 作成者および貢献者 |
| handbook_link | テキスト/Markdown または Unknown** | 機能やシステムの情報を掲載したハンドブックの `Tech Stack Guide` ページへのリンク。例：「Marketing ハンドブックには [Marketo Tech Stack ガイド](/handbook/marketing/marketing-operations/marketo/tech-stack-guide-marketo/)が掲載されています。」 | 任意、MR 作成者および貢献者 |
| external_link | テキスト/Markdown または Unknown** | アプリの公式 Web サイトへのリンク。例：[ContractWorks](https://www.contractworks.com/) | 任意、MR 作成者および貢献者 |
| google_group | テキストまたは Unknown** | Okta 経由でシステムへのアクセスを管理するために使う Google グループ | 任意、MR 作成者および貢献者 |
| accessibility | ブール値 | アプリケーションがアクセシビリティ機能に対応しているかどうかに応じて、Yes または No を選択してください（既存のアプリケーションには暫定的に「TBD」が設定されています）。 | MR 作成者および貢献者 |
| accessibility_description | テキスト | アクセシビリティ機能を有効にする手順、または有効化を申請する手順を記載します（ハンドブックページや申請窓口へのリンクも記載できます）。 | MR 作成者および貢献者 |
| now_id | テキスト/ServiceNow ID | ServiceNow との連携用 ID です。EntApps Engineer が入力するので空欄にしてください。 | 貢献者、Service Now Engineer |

- *ブール値の場合、`true` または `false` のいずれかを明示的に入力する必要があります。
- **Unknown: 情報が不明な場合は、フィールドを空欄にせず、代わりに `null` と入力してください。

### Tech Stack への新規システムの追加 {#adding-a-new-system-to-the-tech-stack}

新しいシステムを Tech Stack に追加する手続きは、すべて Compass に移行しました。`tech_stack.yml` ファイルのマージリクエストは作成せず、次の手順に従ってください。

1. **Compass → New Request → Service Catalog → Tech Stack Update [Tech Stack 更新](https://app.serval.com/new-request)** にアクセスします。
   *(Okta 経路: Okta → Compass → New Request → Service Catalog → Tech Stack Update)*

2. フォームを開き、**Add a New System** を選択します。
   システムの説明、責任者、Provisioner、アクセス権の詳細、データ分類などの必須項目がすべてフォームに自動表示されます。

3. 詳細を入力し、リクエストを送信します。

> **注意：** Legal、IT Compliance、Internal Audit、Security Risk、Business Systems の各チームが自動的にワークフローに加わり、リクエストが確定する前にそれぞれの担当欄に記入します。

### Tech Stack 内の既存システムの更新 {#updating-an-existing-system-in-tech-stack}

システム情報はすべて Compass で更新する必要があります。`tech_stack.yml` ファイルのマージリクエストは作成せず、次の手順に従ってください。

1. **Compass → IT → [Tech Stack 更新](https://app.serval.com/new-request)** に移動し、**Update an Existing System** を選択します。
2. 修正したいシステムを選択します。
3. 更新の種類に応じた追加の質問がフォームに自動的に表示されます。
4. 必要な変更を入力し、フォームを送信します。

該当するレビューグループが Compass のワークフローで更新内容を確認し、処理します。

### Tech Stack からのシステムの削除 {#removing-a-system-from-tech-stack}

Tech Stack からシステムを削除するには、`tech_stack.yml` ファイルのマージリクエストは作成せず、[Tech Stack 更新](https://app.serval.com/new-request)フォームを使用してください。

1. **Compass → IT → [Tech Stack 更新](https://app.serval.com/new-request)** にアクセスし、**Remove a System** を選択します。
2. 廃止やオフボーディングの背景と、手続きの開始に必要な情報を入力します。
3. この手続きでは、**Business Owner** は **Legal** および **IT Compliance** と連携し、データ削除に関する要件と契約上の要件をすべて満たす必要があります。
4. すべてのステップが完了し検証されると、**Compass Team / EntApps Team** がシステムを Tech Stack から削除します。

Tech Stack に掲載されているシステムを廃止することがあります。システムの使用を終了する場合や別のシステムに切り替える場合は、Compass の [Tech Stack 更新](https://app.serval.com/new-request)ワークフローで Remove a System リクエストを提出してください。

Business Owner は Legal および IT Compliance と協力し、ベンダーとの契約に従って、データ削除に関する要件と契約上の要件をすべて満たす必要があります。すべての手順の完了が確認されると、Compass のワークフローを通じてシステムが Tech Stack から削除されます。

## その他の関連プロセス {#other-related-processes}

### アクセスリクエスト {#access-requests}

システムへのアクセス権を申請する方法については、ハンドブックの[アクセスリクエスト](/handbook/eta/corporate-it/end-user-services/access-requests/access-requests/)を参照してください。目的に合ったテンプレートを選び、手順に従ってください。

### 調達 {#procurement}

新しいアプリケーションやシステムを調達する場合は、ハンドブックの[調達](/handbook/finance/procurement/)で手続きの始め方を確認してください。Tech Stack に追加できるのは、この手続きを経たアプリケーションだけです。

### サポート {#support}

アプリケーションやシステムに問題が発生した場合は、[Tech Stack](https://techstack.gtlb.com)の `Group Owner/Slack Channel` 欄で、サポートを依頼できる Slack チャンネルを確認してください。

### コンプライアンス {#compliance}

Tech Stack に掲載されている多くのアプリケーションは、規制対応やその他のコンプライアンス活動の対象となっています。詳細は以下の DRI までお問い合わせください。

- FedRAMP: Corey Oas (@corey-oas), Security Compliance
- GitLab SaaS SOC2: Liz Coleman (@lcoleman), Security Compliance
- GitLab Dedicated SOC2: Corey Oas (@corey-oas), Security Compliance
- ISO 27001: Liz Coleman (@lcoleman), Security Compliance
- SOX: Sean Brown (@sbrown10), Internal Audit

### オフボーディングテンプレートの更新 {#updating-the-offboarding-templates}

新しいシステムを Tech Stack に追加したら、オフボーディングテンプレートを更新する必要があります。GitLab がコンプライアンスを維持し、チームメンバーが退職したときにその人をシステムから削除できるようにするためです。更新方法は 2 通りあります。新しいシステムの利用状況に最も合う方法を選んでください。MR をマージできる状態になったら、People Operations チーム（`@gl-people-ops-team`）をタグ付けして承認とマージを依頼します。

<details>
<summary markdown="span">選択肢 1：複数の部門にわたり、全員または多くのチームメンバーが新しいシステムを使う場合</summary>

[チームメンバーのオフボーディング用メインテンプレート](https://gitlab.com/gitlab-com/people-group/employment-templates/-/blob/main/.gitlab/issue_templates/offboarding.md)を更新します。

メインテンプレートは 2 つのセクションに分かれています。最初の [Offboarding Tasks](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/offboarding.md#offboarding-tasks)は GitLab の全チームメンバーが対象です。Manager と People、Business Technology、Finance/Accounting の各チームがこのセクションの作業を担当します。

2 つ目は [Tech Stack System Deprovisioning / Offboarding](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/blob/main/.gitlab/issue_templates/offboarding.md#tech-stack-system-deprovisioning-offboarding-tasks-that-need-to-be-completed-within-5-days)です。このセクションに、Tech Stack に追加するシステムの情報を次の形式で記入してください。

```markdown
## Department that owns the new system. If new system is owned by multiple departments, list the department the main deprovisioner belongs to. Please make sure the department does not already exist within the template. If it does, ignore this header and just add the following information underneath the existing department header

#### <summary>Name of deprovisioner @usernameofdeprovisioner, Name of deprovisioner 2 @usernameofdeprovisioner2, etc. </summary>

<table >
 <tbody>
  <tr>
   <td> `System name`  </td>
   <td>

- [ ] Access Deprovisioned - System name
- [ ] Not Applicable to Team Member - System name

</td>
  </tr>
 </tbody>
</table>
```

更新が済んだら、「Tech Stack - Add New System」MR の「Access Tasks」セクションに、テンプレートを更新した MR へのリンクを追加してください。
</details>

<details>
<summary markdown="span">選択肢 2：同じ部門の限られたチームメンバーだけが新しいシステムを使う場合</summary>

このディレクトリ内の[部門別オフボーディングテンプレート](https://gitlab.com/gitlab-com/people-group/people-operations/employment-templates/-/tree/main/.gitlab/issue_templates/offboarding_tasks)を更新します。

上のリンクから、新しいシステムを担当する部門のテンプレートを探して更新します。たとえば、Security チームだけが新しいシステムにアクセスする場合は、[Security テンプレート](https://gitlab.com/gitlab-com/people-group/employment-templates/-/blob/main/.gitlab/issue_templates/offboarding_tasks/department_security.md)に次の形式でシステムを追加します。

`- [ ]  @usernameofdeprovisioner @usernameofdeprovisioner2: Remove the team member from System name`

更新が済んだら、「Tech Stack - Add New System」MR の「Access Tasks」セクションに、テンプレートを更新した MR へのリンクを追加してください。
</details>

### 例外 {#exceptions}

Tech Stack に技術を追加する際の例外には、個別に対応します。
