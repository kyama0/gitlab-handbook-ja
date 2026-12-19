---
title: "アクセスリクエスト（AR）"
build:
    list: never
    render: never
aliases:
  - /handbook/security/corporate/end-user-services/access-requests/access-requests/
upstream_path: /handbook/eta/corporate-it/end-user-services/access-requests/access-requests/
upstream_sha: 4684d72f27f3401d3ae72a26d72ae46eaeaab929
lastmod: "2026-10-16T19:52:00+02:00"
translated_at: "2026-10-18T21:07:28Z"
translator: codex
stale: false
---

アクセスリクエストは IT チームが担当し、オンボーディング、オフボーディング、社内異動のリクエストは People Operations Team が担当します。

アクセスリクエストについて質問がある場合は、Slack の Compass アプリかメールで IT にお問い合わせください。メールの宛先は it-help@gitlab.com です。Compass アプリは Slack 上部の検索バーに「Compass」と入力すると見つかります。

## アクセスリクエストに関連するページ {#access-requests-related-pages}

- [よくある質問](/handbook/eta/corporate-it/end-user-services/access-requests/#application-specific-templates)
- [ベースライン権限](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/baseline-entitlements/)
- [一時的なサービスプロバイダーのアクセスリクエストとオンボーディング](https://internal.gitlab.com/handbook/eta/corporate-it/end-user-services/access-request/temporary-service-providers/)

## お困りの場合 {#need-help}

- Issue で `@gitlab-com/gl-security/corp/helpdesk` をメンションしてください。特定の SLA は設けていません。
- お急ぎの場合は、Slack の Compass アプリかメールで IT にお問い合わせください。メールの宛先は it-help@gitlab.com です。Compass アプリは Slack 上部の検索バーに「Compass」と入力すると見つかります。

## どのテンプレートを使用すればよいですか？ {#how-do-i-choose-which-template-to-use}

### 個別または一括のアクセスリクエスト {#individual-or-bulk-access-request}

*[このテンプレート](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Individual_Bulk_Access_Request)で、1 人分のアクセス権を申請できます。複数人分をまとめて申請できるのは、全員が同じシステムへのアクセスを必要とする場合に限ります。必要なシステムが人によって異なる場合は、同じテンプレートを使って Issue を分けて作成してください。複数人分を申請する際、対象者の直属の Manager が異なっていても、全員が同じ部または部門に所属していれば、その部または部門の最上位の Manager（Director、Vice President、または Executive）から承認を得られます。*

{{% panel header="**手順**" header-bg="success" %}}
アクセス権が必要な人の情報を使って、Issue のタイトルを `Full Name, System(s), Role` の形式で入力してください。一括申請の場合は `Bulk Access, System(s), Role` とします。

**ステップ 1. 個人情報**

1. *個人情報：* アクセス権が必要な人を一覧にし、各人の必要事項を記入してください。
1. *SSH キー：* リクエストするアクセスの種類で必要な場合にのみ、SSH 公開鍵を追加してください。

**ステップ 2. アクセスリクエスト**

1. アクセスが必要なシステムに合わせて行を削除または追加してください。**必ずテンプレートの形式に従ってください（下記参照）**。必要なロール、ボルト、グループ、チャンネル、プロジェクトなどを記入し、どのアクセス権を申請するのかをできるだけ具体的に示してください。
1. 管理者権限の付与を申請する場合は、admin-access ラベルを追加してください。[最小権限レビュー](https://internal.gitlab.com/handbook/security/access-management-standard/#least-privilege-reviews-for-access-requests)に従って必要最小限のアクセス権を申請し、根拠欄にその権限が必要な理由を記入してください。
1. Infrastructure チームが管理するシステムへのアクセスを申請する場合は（[Tech Stack](/handbook/business-technology/tech-stack-applications/)を参照、`@gitlab-com/gl-infra/managers` をメンションし、~InfrastructureApproved ラベルを追加して承認するよう依頼してください。

   ```text
   - [ ] System name: Which vault, which group, which channel, which project, which role?
   - Justification for this access: Please explain why this access is needed.
   ```

**ステップ 3：Manager に Issue を割り当てて承認を依頼する**

1. Manager が直属の部下のアクセス権を申請する場合は、ステップ 4 に進んでください。
1. Issue に `AR-Approval::Needs Manager Approval` ラベルを追加してください。
1. Issue を自分の Manager に割り当ててください。複数人分を申請する際、対象者の直属の Manager が異なっていても、全員が同じ部または部門に所属していれば、その部または部門の最上位の Manager（Director、Vice President、または Executive）から承認を得られます。

**ステップ 4：Manager が行うこと**

1. アクセス権が必要な人の Manager であれば、Issue に `AR-Approval::Manager Approved` と `ReadyForProvisioning` のラベルを追加してください。自分自身のアクセス権を申請する場合は、必ず Issue を *自分の* Manager に割り当てて承認を依頼してください。承認する Manager は `AR-Approval::Manager Approved` と `ready for provisioning` のラベルを追加する必要があります。
1. 承認後、**Issue をシステムのプロビジョニング担当者に必ず割り当ててください**。担当者は [Tech Stack に記載されています](/handbook/business-technology/tech-stack-applications/)。

**ステップ 5：プロビジョニング担当者が行うこと**

1. チームメンバーに付与するアクセス権は、職務に必要な最小限の範囲にとどめるのが原則です。プロビジョニングの前に、申請されたアクセスレベルが必要か、より低いレベルでも十分かを判断してください。
1. アクセスレベルが適切な場合は、AR-Approval::Manager Approved ラベルがあることを確認してから、アカウントのプロビジョニングに進んでください。
1. ステップ 2 で、プロビジョニングしたシステムにチェックを入れてください。
1. 管理者権限を付与する場合は、Security Operations が誰に管理者権限があるかを把握できるよう、このリクエストに admin-access ラベルを追加してください。
   - GitLab.com の管理者権限を付与する場合は、ユーザーが GitLab Instance Administrators グループに追加されていることを確認してください。
   - 2 要素認証（2FA）は必須で、すぐに設定しないとロックアウトされることをユーザーに伝えてください。
{{% /panel %}}

---

### 共有アカウントのアクセスリクエスト {#shared-account-access-request}

{{% panel header="**手順**" header-bg="success" %}}
**申請の Issue を作成する前に**

1. [アクセス制御ポリシーと手順](/handbook/security/)を読み、申請内容が GitLab のポリシーと手順に沿っていることを確認してください。そのうえで共有アカウントが必要だと判断した場合は、テンプレートを使って Issue を作成してください。**PCI データを含むシステムでは共有アカウントを使用できません。**
1. 共有アカウントの申請には、IT Ops と、Tech Stack に記載されている Tech Stack Owner の双方によるレビューと承認が必要です。
**共有アカウントへの追加を申請するユーザーごとに、[例外申請](https://gitlab.com/gitlab-com/gl-security/security-assurance/sec-compliance/compliance/issues/new?issuable_template=Exception%20Request)を記録する必要があります。** 例外の有効期間は最長 90 日です（デバイスに関する例外のみ最長 365 日）。
有効期間が過ぎたら、改めて例外申請を提出し、レビューと承認を受ける必要があります。**例外申請の記録、レビュー、延長の承認のいずれかが欠けると、共有アカウントは無効になります。** 詳しくは、ハンドブックの[情報セキュリティポリシーの例外管理プロセス](/handbook/security/controlled-document-procedure/#exceptions)を参照してください。

**申請の Issue を作成する手順**

1. 自分の情報を使用して、Issue のタイトルを「Shared Account Request, Role, System(s)」とします。
1. `User Details` セクションに記入し、必要に応じて**行を削除または追加**してください。
1. 必要なシステムだけが Issue に残るよう、アクセスが必要なシステムの**行を追加**してください。**チェックを入れないでください。**
   - *[最小権限レビュー](https://internal.gitlab.com/handbook/security/access-management-standard/#least-privilege-reviews-for-access-requests)に従って必要最小限のアクセス権を申請してください。根拠欄には、その権限が必要な理由と申請するロール名を具体的に記入してください。*
1. アクセス権が必要な人の Manager であれば、Issue に `AR-Approval::Manager Approved` と `ready for provisioning` のラベルを追加してください。自分自身のアクセス権を申請する場合は、必ず Issue を *自分の* Manager に割り当てて承認を依頼してください。承認する Manager は `AR-Approval::Manager Approved` と `ready for provisioning` のラベルを追加する必要があります。
1. 承認後、**Issue をシステムのプロビジョニング担当者に必ず割り当ててください**。担当者は [Tech Stack に記載されています](/handbook/business-technology/tech-stack-applications/)。
1. 完了したら Issue をクローズしてください。
{{% /panel %}}

#### 共有アカウントに関する IT 向けの手順とガイダンス {#instructions-and-guidance-for-it-for-shared-accounts}

1. 共有アカウントのアクセスリクエストをレビューし、追加するユーザーごとに[例外申請](https://gitlab.com/gitlab-com/gl-security/security-assurance/sec-compliance/compliance/issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=Exception%20Request)があることを確認してください。各申請をレビューし、アクセスリクエストの Issue に例外の有効期間を記載してください。IT が承認したり共有アカウントを設定したりする前に、Security が例外申請をレビューし、承認したことを確認してください。
1. すべての共有アカウントを Okta で管理する必要があります。技術的な理由で Okta を利用できず、1Password を使う必要がある場合は、その旨をアクセスリクエストに明記してください。
1. 共有アカウントを Okta で管理する場合は、例外の有効期間に合わせて、共有アカウントのアクセス権を見直す日またはリマインダーの日付を Okta に設定し、Issue をクローズしてください。
   1. 例外の期限が近づいたという通知が Okta から届いたら、共有アカウントのアクセスリクエストを新たに作成し、Shared Account Owner に割り当てて対応を依頼してください。
1. 共有アカウントを 1Password で管理する場合は、例外の有効期間に合わせて Issue に期日を設定し、Issue はオープンのままにしてください。
   1. 例外の期限が近づいたという通知が `GitLab.com` から届いたら、既存の Issue をクローズしてください。共有アカウントのアクセスリクエストを新たに作成し、Shared Account Owner に割り当てて対応を依頼してください。

---

### アクセス変更リクエスト {#access-change-request}

チームメンバーが現在利用できるシステムへのアクセス権を必要としなくなった場合や、今より低い権限で十分になった場合（管理者権限から一般ユーザー権限への変更など）に、アクセス変更リクエストを記録します。
追加情報については、GitLab ハンドブックの [`For Total Rewards Analysts: Processing Promotions & Compensation Changes`](/handbook/people-group/promotions-transfers/) セクションを参照してください。

Okta ではアクセス権の付与と取り消しが自動化されていますが、Okta 上の情報が各システムでの実際の権限の状態をすべて正確に反映しているとは限りません。
Okta は、連携・導入済みのアプリケーションをユーザーのロールや所属グループに応じて割り当てるように設定されています。
この設定により、ユーザーは Okta 経由でアプリケーションにアクセスできますが、システムに直接アクセスできる場合もあります。
Okta で設定されているアプリケーションの一覧については、[Okta Application Stack](/handbook/business-technology/tech-stack-applications/)を参照してください。

具体的には、次のような流れになります。

1. GitLab チームメンバーが別のロールに異動します。
1. そのチームメンバーの Workday プロファイルが更新されます。
1. Workday での変更が、チームメンバーの Okta プロファイルに自動的に反映されます。
1. これにより、新しい部門とロールに基づいて、チームメンバーに新しいアプリケーションが割り当てられます。
1. 同時に、以前割り当てられていたアプリケーションのうち、新しいロールと関係のないものはすべて割り当てが解除されます。
1. また、Okta はユーザープロファイルの変更を管理者にメールで通知します（件名：1 existing user updated）。Okta はすでにバックグラウンドで自動処理を進めているため、このメールは通知のみを目的としています。

Okta ではこのようにアプリケーションの割り当てを自動で変更しますが、実際のアクセス権の付与や取り消しは、引き続きアクセス変更リクエストに基づいて対象の各システムで手動で行う必要があります。

---

### Google Groups、1Password のボルトやグループへのアクセスリクエスト {#google-groups-1password-vaults-or-groups-access-requests}

*[このテンプレート](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=googlegroup_1Passwordgroupvault)で、1 人分のアクセス権を申請できます。複数人分をまとめて申請できるのは、全員が同じシステムへのアクセスを必要とする場合に限ります。必要なシステムが人によって異なる場合は、同じテンプレートを使って Issue を分けて作成してください。複数人分を申請する際、対象者の直属の Manager が異なっていても、全員が同じ部または部門に所属していれば、その部または部門の最上位の Manager（Director、Vice President、または Executive）から承認を得られます。*

{{% panel header="**手順**" header-bg="success" %}}

1. Issue の**タイトル**を「Full Name - System - Role」の形式で入力してください（例：Laura Croft Google Group: adventurer）。
1. 必要なアクセス権に合わせて**行を削除または追加**してください。
1. 次のいずれかに該当する**場合**は、Issue を自分の Manager に割り当ててラベルによる承認を依頼してください（Manager は `AR-Approval::Manager Approved` と `ReadyForProvisioning` のラベルを付ける必要があります：
   - 1Password ボルトまたはグループへのアクセス
   - 管理者権限
   - 社外の人に付与する Slack グループへのアクセス権（共有 Slack チャンネルを含む）
   - Slack チャンネルから削除された社外の人が再びアクセスを求める場合は、新たなアクセスリクエストと Manager の承認が必要です。
1. 完了したら Issue を**クローズ**してください。
{{% /panel %}}

---

### 氏名変更リクエスト {#name-change-request}

*名前が変更された場合は、[このテンプレート](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/blob/master/.gitlab/issue_templates/Name_change_request.md)を使用できます。*

{{% panel header="**手順**" header-bg="success" %}}

1. Issue のタイトルを `Full Previous Name to Full New Name - Name Change Request` とします。
1. Issue テンプレートで説明されているとおり、該当するすべてのセクションに記入してください。
{{% /panel %}}

---

## アクセスリクエストへの対応 {#working-on-access-requests}

### 部門のアクセスリクエストボード {#department-access-request-boards}

- 完全に自動化できるまでの間に追加のラベルが必要な場合や、プロセス改善の提案がある場合は、[Issue を作成してください](https://gitlab.com/gitlab-com/it/end-user-services/issues/it-help-issue-tracker/-/issues/new)。
- AR には可能な限り部門ごとに担当者とラベルが自動で設定されます。1 つのツールに複数のプロビジョニング担当者がいる場合もあります。テンプレートで担当者を自動設定できない場合は、Business Technology がボードを用意します。プロビジョニング担当者はこのボードで自部門の Issue をラベル別に確認できます（例：`dept::to do`。誰が Issue を完了まで担当するかなど、作業の進め方は各部門が管理します。
- **Issue を別の列に移すと、移動元の列見出しに対応するラベルが外れ、移動先の列のラベルが付きます。列をまたいで Issue を移動する際は注意してください。**
- 部門は以下のボードを表示して、未解決のアクセスリクエスト Issue を確認できます。

{{% panel header="**AR ボード：対応待ち：**" header-bg="success" %}}

1. [Data](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319045)
1. [Finance](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319048)
1. [Infra](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262513)
1. [IT](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262521)
1. [Legal](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319051)
1. [PeopleOPs](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1318841)
1. [Prod+Eng](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319057)
1. [Marketing](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1284066)
1. [Sales](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1262518)
1. [Security](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319052)
1. [Support](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/boards/1319053)
{{% /panel %}}

## Tech Stack の新しい項目にアクセスリクエストプロセスを追加する {#adding-access-request-process-for-a-new-item-in-the-tech-stack}

Tech Stack の新しい項目についてアクセスリクエストの手続きを開始するには、以下の手順に従ってください。

1. ツールが [Tech Stack](/handbook/business-technology/tech-stack-applications/)に追加されていることを確認してください。
1. `provisioner` と `deprovisioner` にチームメンバーが登録されていることを確認してください。
1. アクセスリクエストの提出が必要であることを、関連するハンドブックの各ページに明記してください。
