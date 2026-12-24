---
title: アカウント削除＆データアクセスリクエスト - ワークフロー
category: GitLab.com
subcategory: Legal
description: "アカウント削除およびデータアクセスのリクエスト処理を行う方法"
controlled_document: true
upstream_path: "/handbook/support/workflows/account_deletion_access_request_workflows/"
upstream_sha: 3648f36ca0cbccf725678428a8d1e6a5fb123053
translated_at: "2026-12-24T21:04:30.979Z"
translator: codex
stale: false
lastmod: "2026-12-24T08:56:38+11:00"
---

{{< label name="Visibility: Audit" color="#E24329" >}}

## 目的 {#purpose}

このドキュメントには、アカウント削除やデータアクセスを含む、各種データ主体リクエストを処理する方法に関する手順が記載されています。**送信処理**と**リクエスト処理**の 2 つのステージに分かれており、この順序で実施します。**すべてのリクエストは、データ主体の管轄区域に応じて法的に許容される期間内に履行する必要があります。**

## スコープ {#scope}

この手順は、データ主体が [Privacy Center](https://privacy.gitlab.com)を通じて提出したアカウント削除およびデータアクセスリクエストを処理する Support Engineers、Console Engineers、Support Readiness Specialists に適用されます。GitLab.com アカウント（個人ユーザーおよびエンタープライズユーザー）、Customers Portal アカウント、Zendesk アカウント、GitLab forum アカウントを対象とします。

## 役割と責任 {#roles--responsibilities}

| 役割 | 責任 |
|------|-----------------|
| Support Engineer (GitLab Deletion) | GitLab.com ユーザーアカウントを削除できるか判断し、削除を実行する |
| Support Engineer (Zendesk/cDot Deletion) | データ主体の Customers Portal アカウントおよび／または Zendesk アカウントが存在するか判断する |
| Support Engineer (Access) | アクセスおよびエクスポートリクエストに対応し、Zendesk と Customers Portal が保管するデータ主体の個人データを収集して提供する |
| Console Engineer | Customers Portal アカウントの削除を実行する |
| Support Readiness Specialist | Zendesk アカウントの削除を実行する |
| Privacy Team | エスカレーションをレビューし、死亡したアカウントオーナーのリクエストにおける代理権を検証し、アクティブなサブスクリプションに関するリクエストを管理する |

## 手順 {#procedure}

### **Stage 1:** 提出処理 {#stage-1-submission-handling}

プライバシーリクエストは [Privacy Center](https://privacy.gitlab.com/)を通じて送信された場合にのみ処理できます。それ以外の方法でリクエストを受け取った場合は、そのリクエストをクローズし、Privacy Center の `Make a Privacy Request` ボタンからリクエストを開くようユーザーに案内します。Privacy Center は Transcend によって提供されており、「システム」への言及は、プライバシーリクエストが取り込まれ処理される Transcend プラットフォームを指します。

ユーザーが Privacy Center を通じてリクエストを送信すると、*GitLab アカウントが存在しない場合でも*、システムが自動的に新しいリクエストを作成します。ユーザーとのすべてのコミュニケーションはプライバシーリクエスト内で行われます。

<details>
<summary markdown="span">プライバシーリクエスト内でデータ主体にメッセージを送信するには</summary>

- Incoming Request ビューから該当のリクエストをクリックします
- Messages タブに移動します
- 左側の青い Email アイコンをクリックします
- 上部の Template ドロップダウンボックスから目的のテンプレートを選択します
- 必要に応じてメールの本文を調整します
- Send ボタンをクリックします

</details>

このステージの目的は、Privacy Center を通じて送信されなかったリクエストをクローズする方法を説明することです。

#### Zendesk への提出 {#zendesk-submissions}

サポートチケットとして Zendesk を通じてリクエストを受け取った場合は、以下のいずれかを行います。

- チケットが**アカウント削除**リクエストに関するものである場合は、[Support::SaaS::Gitlab.com::Account Deletion Instructions - GitLab.com](https://gitlab.com/gitlab-com/support/zendesk-global/macros/-/blob/master/active/Support/SaaS/GitLab.com/Account%20Deletion%20Instructions-%20GitLab.com.md?ref_type=heads)マクロを適用し、チケットを solved としてマークします。

- チケットが**データアクセス**リクエストに関するものである場合は、[General::Personal Data Access Request Instructions - GitLab.com](https://gitlab.com/gitlab-com/support/zendesk-global/macros/-/blob/master/active/General/Personal%20Data%20Access%20Request%20Instructions%20-%20GitLab.com.md?ref_type=heads)マクロを適用して、GitLab の [Privacy Center](https://privacy.gitlab.com)を使ってリクエストを送信するようユーザーをリダイレクトし、チケットを solved としてマークします。

- チケットが**データポータビリティ**リクエストに関するものである場合は、ユーザーにさらに確認します。ポータビリティリクエストは、ユーザーが GitLab から別のプラットフォームへ移行したい場合にのみ適用されます。その場合、GitLab は Project Import and Export 機能によるセルフサービス向けの手順を提供します。あるプラットフォームから別のプラットフォームへ移行またはポートするためにユーザーが必要とする移行ドキュメントは、通常、移行先プラットフォームが提供します。

- チケットが**データエクスポート**リクエストに関するものである場合は、アクセスリクエストとして扱う必要があります。[General::Personal Data Access Request Instructions - GitLab.com](https://gitlab.com/gitlab-com/support/zendesk-global/macros/-/blob/master/active/General/Personal%20Data%20Access%20Request%20Instructions%20-%20GitLab.com.md?ref_type=heads)マクロを適用して、GitLab の [Privacy Center](https://privacy.gitlab.com)を使ってリクエストを送信するようユーザーをリダイレクトし、チケットを solved としてマークします。

### **Stage 2:** リクエスト処理 {#stage-2-request-processing}

リクエストの種類に基づき、以下の適切なワークフローを見つけてプライバシーリクエストを処理します。

- [削除リクエスト](#deletion-requests)
- [データアクセスリクエスト](#data-access-requests)
- [データポータビリティリクエスト]*(近日提供予定)*

#### **削除リクエスト** {#deletion-requests}

以下はユーザーが送信できるリクエストの種類です。各リンクをクリックすると、そのリクエストを処理するための関連ワークフローに移動します。

- [個人ユーザーによる削除](#individual-user-deletion)（GitLab.com アカウント、Zendesk、Customer Portal、およびすべてのマーケティングシステムの個人データを削除します）
- [エンタープライズユーザーによる削除](#enterprise-user-deletion)（GitLab.com アカウント、Zendesk、Customer Portal、およびすべてのマーケティングシステムの個人データを削除します。Enterprise Account Owner の承認が必要です）
- [Customer Portal アカウント削除](#portal-account-deletion)（customers.gitlab.com 内の個人データのみを削除します）
- [故人ユーザーの削除](#deceased-account-owner-deletion)（GitLab.com アカウント、Zendesk、Customer Portal、およびすべてのマーケティングシステムの個人データを削除します。権限を有する代理人が送信する必要があります）
- [マーケティング削除](#marketing-deletion)（マーケティングおよび営業関連の個人データのみを削除します）

現在、個人ユーザーまたはエンタープライズユーザーによる削除のみが、送信時に自動チェックで検証されます。マーケティング削除は自動的に処理されます。故人ユーザーの削除リクエストは、代理権の証明に関連する法的要件のため、追加の検証ステップを経ます。

##### **個人ユーザーの削除** {#individual-user-deletion}

このワークフローは、データ主体が自身を個人ユーザーであると申告した削除リクエストに適用されます。以下のフォーム入力項目を確認する必要があります。

- メールアドレス（存在する必要があります）
- ユーザー名（存在する必要があります）
- ユーザー名とメールアドレスが同一アカウントで一致する必要があります
- アカウントが Enterprise User ではないこと（[バッジ付き](https://docs.gitlab.com/user/enterprise_user/)でも[サポート定義の Enterprise User](https://gitlab.com/gitlab-com/content-sites/handbook/blob/main/content/handbook/support/workflows/gitlab-com_overview.md#enterprise-users)でもないこと）。
- アカウントに[有効なサブスクリプションがない](#step-3-check-non-enterprise-user-paid-subscription-status)こと

送信後、GitLab アカウントが見つかった場合、自動チェックはリスクレーティングを返します。リスクレーティングは、ユーザーアカウントを削除するために追加の検証が必要かどうかを判断するために使用されます。Support Engineers は、リスクレーティングが計算される方法を [サポートワークフローページ](https://internal.gitlab.com/handbook/support/workflows/data-subject-requests/) *（社内限定）* で確認できます。自動チェックでユーザーアカウントが見つからない場合、システムが生成するメールメッセージでユーザーに通知されます。

###### **Step 0:** 重複リクエストのチェック {#step-0-check-for-duplicate-requests}

Incoming Request ビューに移動し、コア識別子を使って検索することで、ユーザーからの既存リクエストを確認します。同じ種類の既存リクエストが表示された場合は、そのリクエスト自体をクリックして Status タブを確認し、元のリクエストの進捗を判断します。既存のリクエストがまだ `compiling` または `deleting` ステージを進行中の場合：

1. `Duplicate Request` メッセージをユーザーに送信します。
1. メッセージを送信した後、Transcend で `Cancel Request` をクリックして、重複リクエストを明示的にキャンセルします。Duplicate Request メッセージを送信しただけではリクエストは自動的にクローズされません。手動でキャンセルする必要があります。

![Transcend の Cancel Request ボタン](/images/support/workflows/assets/transcend-cancelrequest.png)

注意： 削除リクエストに関して Support Engineers に割り当てられるタスクは 2 つあります。

`Support Engineer (GitLab Deletion)` は、GitLab ユーザーアカウントを**削除できる**かどうかを判断し、削除できる場合は削除を実行する役割を担います。*現在、ステップごとのアクションはタスクを配信するメールにも表示されます。*

`Support Engineer (Zendesk/cDot Deletion)` は、ユーザーの Customers Portal アカウントおよび/または Zendesk アカウントが存在するかどうかを判断する役割を担います。このタスク内では削除は行われません。ただし、Customers Portal の削除を実行する Console Engineers と、Zendesk アカウントを削除する Support Readiness に対し、後続のタスクが割り当てられるトリガーとして機能します。

###### **Step 1:** リスク評価のレビュー、アカウントタイプの確認、追加検証質問の送信 {#step-1-review-risk-rating-confirm-account-type-and-send-additional-verification-questions}

**Request Details** セクションで、確認に使うアカウントとメールアドレスについて Privacy チームからの注記がないか確認します。メールアドレスは、コア識別子と異なる場合があります。

1.1. アカウントが Enterprise User かどうか

リクエストの Details タブで、データ主体の種類が `Enterprise User` であり、**かつ**自動チェックでもアカウントが Enterprise User のものであると示されている場合は、ここで中止して直接 [エンタープライズユーザーの削除](#enterprise-user-deletion)に進みます。
[エンタープライズユーザーのサポート定義](https://gitlab.com/gitlab-com/content-sites/handbook/blob/main/content/handbook/support/workflows/gitlab-com_overview.md#enterprise-users)も適用される点に注意してください。

1.2 リスクレーティングの確認

自動チェックで `medium` または `high` のリスクレーティングが判定された場合、ユーザーがプライベートプロジェクトを持っている場合に限り、`Medium Risk GitLab Account Verification Question` メッセージまたは `High Risk GitLab Account Verification Question` メッセージを送信します。プライベートプロジェクトがない場合は、追加の検証質問を送信しません。ユーザーには、これらの質問に回答するために 7 暦日の期間があります。この期間中、`Support Engineer (GitLab Deletion)` タスクは開いたままにしておく必要があります。

タスクに `Risk Verification Question message sent, 7-day end date is <date>` というメモを追加します。

###### 応答なし {#no-response}

ユーザーが 7 暦日以内に回答しない場合は、`Failed Verification` メッセージを送信し、ユーザーが検証に回答しなかった旨のメモを追加して、タスクを `Exception` としてマークします。

###### **Step 2:** ブロックまたは禁止されたアカウント {#step-2-blocked-or-banned-accounts}

ユーザーが自身でアカウントを削除したことによってブロックされている場合は、`Blocked Account Deletion Request` メッセージを送信し、`Support Engineer (GitLab Deletion)` タスクを Complete としてマークします。

それ以外のすべてのブロックまたは禁止されたアカウントについては、Step 3 に進みます。

###### **Step 3:** 非 Enterprise ユーザーの有償サブスクリプションステータスの確認 {#step-3-check-non-enterprise-user-paid-subscription-status}

1. アカウントが Enterprise user で**ない**ことを確認します。Enterprise user である場合は、[エンタープライズユーザーの削除](#enterprise-user-deletion)のステップに従います。
1. メールアドレスを使って Customers Portal を検索します。
1. Customers Portal アカウントが存在しない場合は、Step 4 に進みます。
1. Customers Portal アカウントが見つかり、かつ `Subscription` バッジがある場合：
    1. `Zuora Subscriptions` タブをクリックします。
    1. `End Date` と `Auto-renew` の値を記録します。Auto-renew が yes の場合、自動更新が有効になっています。それ以外の場合は無効です。
1. **いずれかの**サブスクリプションの `End Date` が将来の日付である場合：
    1. リクエストの `Details` タブに次の形式でメモを追加します： `Cdot account has active subscription (A-S000xxxx) which expires on 202x-xx-xx auto-renewal is <dis/en>abled - https://customers.gitlab.com/admin/customer/<ID>`
    1. `help-transcend` チャンネルで Bronwyn Barnett および/または Stephanie Ebbert をタグ付けして、リクエストに追加したメモを Privacy に通知します
    1. Gitlab.com アカウント、Zendesk アカウント、CDot アカウントの削除は一切行いません。Step 4 に進まないでください。
1. **すべての**サブスクリプションの `End Date` が過去である場合、またはサブスクリプションが一覧に表示されていない場合は、Customers Portal アカウントへのリンクを付けたメモを追加します。Step 4 に進みます。

アクティブなサブスクリプションを持つ非エンタープライズユーザーに属する削除リクエストの場合：

- Privacy チームは、サブスクリプションの終了日まで Transcend 内でアカウント削除リクエストを一時停止します。
- Privacy チームは、アクティブなサブスクリプションが存在する間はアカウント削除（マーケティングアカウントデータを除く）を処理できないことをデータ主体に通知します。これは、アカウントデータを処理する私たちの法的根拠が契約上の義務の履行であり、その義務に早期解約条項が含まれていないためです。
- 自動更新期間を含むサブスクリプションの終了後、Privacy チームはアカウント削除プロセスを再開します。その時点で、Support Engineers は該当する GitLab.com アカウント、Zendesk アカウント、または CDot アカウントの削除を進められます。
- Privacy チームは、サブスクリプション終了後に有料の非エンタープライズユーザーアカウントを Zuora から削除するよう、30 日ごとに Billing/Accounts チームに通知します。

###### **Step 4:** 削除を実行する {#step-4-proceed-with-deletion}

GitLab.com アカウントが見つかった場合は Step 4.1 を実行します。アカウントが見つかったかどうかにかかわらず、Step 4.2 に従って GitLab Data Platform のデータを削除します。

4.1 - **GitLab アカウントの削除**

- 削除を妨げているグループ（ユーザーが唯一のオーナーであるグループなど）を削除します。GitLab.com では[グループ削除](https://docs.gitlab.com/user/gitlab_com/#delayed-group-deletion)に 30 日の遅延があるため、グループを削除した後は Advanced Settings に移動し、`Delete group immediately` を選択して削除を完了します。
- `Delete user and contributions` でユーザー削除を開始します。これは、ユーザーが参加していてユーザーが唯一のオーナーではないプロジェクトは削除しない点に注意してください。ただし、ユーザーが作成した個人プロジェクトはすべて削除されます。
- 削除は遅延する場合があるため、ユーザーが完全に削除されたことを確認します。

4.2 - **GitLab Data Platform でのデータ削除**

- [runbook](https://gitlab.com/gitlab-data/runbooks/-/blob/main/gdpr_deletions/gdpr_deletions.md?ref_type=heads#deleting-data)の [Deleting Data](https://gitlab.com/gitlab-data/runbooks/-/blob/main/gdpr_deletions/gdpr_deletions.md?ref_type=heads#deleting-data)セクションのみに従って、GitLab Data Platform で削除を実行するための .csv を追加または既存のものを編集します。
- 最新バージョンの .csv を GDPR フォルダにアップロードします。

4.3 - `Support Engineer (GitLab Deletion)` タスクでの対応：

- アカウントが見つかり、該当する削除手順をすべて完了したら、タスクを `Complete` にします。
- アカウントが見つからない場合は、タスクを `Not Found` にし、`No GitLab.com account found` というメモを追加します。
- ユーザーが追加の検証質問に失敗した場合は `Exception` としてマークし、例外としてマークした理由を示すメモをタスクに追加します。

###### **Step 5:** Zendesk と Customers Portal でアカウントを確認する {#step-5-check-zendesk-and-customers-portal-for-account}

- 両方のシステムでアカウントが見つかった場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを Complete としてマークします。
- どちらのシステムでもアカウントが見つからない場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを Not Found としてマークします。
- 片方のシステムでのみアカウントが見つかった場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを Exception としてマークし、どのシステムでアカウントが見つかったかを示すメモを追加します。

Support Engineers は Zendesk または Customers Portal アカウントの削除を行いません。`Support Engineer (Zendesk/cDot Deletion)` タスクが解決された後、Console Engineers が Customers Portal アカウントを削除するための、および/または Support Readiness Specialist が Zendesk アカウントを削除するための、別個のタスクがトリガーされます。

すべてのタスクが完了すると、システムは自動的にユーザーへリクエストが履行された旨のメッセージを送信します。

##### Enterprise ユーザーの削除 {#enterprise-user-deletion}

このワークフローは、データ主体が自身をエンタープライズユーザーであると申告した削除リクエストに適用されます。以下のフォーム入力項目は、組み込みの自動チェックを使用して検証されます。

- メールアドレス（存在する必要があります）
- ユーザー名（存在する必要があります）
- ユーザー名とメールアドレスが同一アカウントで一致する必要があります
- アカウントが Enterprise User であること

Enterprise ユーザーは、ドメイン検証済みの [Enterprise User](https://docs.gitlab.com/user/enterprise_user/)バッジがあるか、[サポートにおける Enterprise User の定義](https://gitlab.com/gitlab-com/content-sites/handbook/blob/main/content/handbook/support/workflows/gitlab-com_overview.md#enterprise-users)に該当するかによって識別できます。GitLab はエンタープライズユーザーの Controller ではありません。したがって、エンタープライズユーザーのアカウントは Top-level Enterprise Group owner の許可なしには削除できません。ただし、送信時に自動チェックが実行され、アカウントが見つかり Enterprise User であることが確認された場合はリスクレーティングが返されます。リクエストが `Enterprise User` のデータ主体種別として送信されたものの、自動チェックではアカウントが Enterprise User ではないと検証される場合があります。その場合、リクエストは個人ユーザーによって送信されたものとして扱う必要があります。

エンタープライズユーザーに、削除ではなく復旧によって解決できるアカウントアクセスや類似の問題を記載した既存の Zendesk チケットがあるかどうかを確認します。問題に応じた適切な解決プロセスを、既存のチケット上で、または下記 Step 1 のグループオーナー宛のアウトバウンドチケット上で実施します。

自動チェックでユーザーアカウントが見つからない場合、システムが生成するメールメッセージでユーザーに通知されます。

###### **Step 1:** 許可の取得 {#step-1-obtain-permission}

削除リクエストがエンタープライズユーザーに関するものである場合は、`Enterprise User` メッセージをデータ主体に送信します。データ主体には、組織のシステム管理者への連絡を試みてほしいかどうかを示すために 7 日間の回答期間があります。Action Item に `Enterprise User message sent, 7-day end date is <date>` というメモを残します。リクエストは Open のままにします。

- データ主体が 7 日以内に回答せず、かつ組織管理者がサポートチケットを通じてアカウント削除の書面による指示を提供していない場合は、`No Enterprise Admin Permission-Deletion` メッセージを送信し、タスクを Exception としてマークします。
- データ主体が、アカウント削除の許可を得るために組織管理者への連絡を試みるよう依頼した場合は、エンタープライズユーザーアカウントのオーナーに連絡するための [このワークフロー](/handbook/support/workflows/account_changes/#request-from-an-enterprise-user-that-may-or-may-not-be-part-of-the-group)の `Step 5. Contact Owner` を使ってこれを行います。管理者には 10 暦日の回答期間を与えます。
  - 許可が与えられた場合は、サポートチケットへのリンクを付けたメモを `Support Engineer (GitLab Deletion)` タスクに追加し、下記の Step 2 に記載されているとおりエンタープライズユーザーアカウントの削除を進めます。
  - 許可が与えられない場合は、`No Enterprise Admin Permission - Deletion` メッセージを送信します。許可が得られなかったことを記録するためにサポートチケットへのリンクを付けたメモを作業項目に追加し、タスクを Exception としてマークします。

###### **Step 2:** 削除を実行する {#step-2-proceed-with-deletion}

GitLab.com アカウントが見つかった場合は Step 2.1 を実行します。アカウントが見つかったかどうかにかかわらず、Step 2.2 に従って GitLab Data Platform のデータを削除します。

2.1 - **GitLab アカウントの削除**

- 削除を妨げているグループ（ユーザーが唯一のオーナーであるグループなど）を削除します。GitLab.com では[グループ削除](https://docs.gitlab.com/user/gitlab_com/#delayed-group-deletion)に 30 日の遅延があるため、グループを削除した後は Advanced Settings に移動し、`Delete group immediately` を選択して削除を完了します。
- `Delete user and contributions` でユーザー削除を開始します。これは、ユーザーが参加していてユーザーが唯一のオーナーではないプロジェクトは削除しない点に注意してください。ただし、ユーザーが作成した個人プロジェクトはすべて削除されます。
- 削除は遅延する場合があるため、ユーザーが完全に削除されたことを確認します。

2.2 - **GitLab Data Platform でのデータ削除**

- [runbook](https://gitlab.com/gitlab-data/runbooks/-/blob/main/gdpr_deletions/gdpr_deletions.md?ref_type=heads#deleting-data)の [Deleting Data](https://gitlab.com/gitlab-data/runbooks/-/blob/main/gdpr_deletions/gdpr_deletions.md?ref_type=heads#deleting-data)セクションのみに従って、GitLab Data Platform で削除を実行するための .csv を追加または既存のものを編集します。
- 最新バージョンの .csv を GDPR フォルダにアップロードします。

2.3 - `Support Engineer (GitLab Deletion)` タスクでの対応：

- アカウントが見つかり、該当する削除手順をすべて完了したら、タスクを `Complete` にします。
- アカウントが見つからない場合は、タスクを `Not Found` にし、`No GitLab.com account found` というメモを追加します。

###### **Step 3:** Zendesk と Customers Portal でアカウントを確認する {#step-3-check-zendesk-and-customers-portal-for-account}

- 両方のシステムでアカウントが見つかった場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを Complete としてマークします。
- どちらのシステムでもアカウントが見つからない場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを Not Found としてマークします。
- 片方のシステムでのみアカウントが見つかった場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを Exception としてマークし、どのシステムでアカウントが見つかったかを示すメモを追加します。

Support Engineers は Zendesk または Customers Portal アカウントの削除を行いません。`Support Engineer (Zendesk/cDot Deletion)` タスクが解決された後、Console Engineers が Customers Portal アカウントを削除するための、および/または Support Readiness Specialist が Zendesk アカウントを削除するための、別個のタスクがトリガーされます。

すべてのタスクが完了すると、システムは自動的にユーザーへリクエストが履行された旨のメッセージを送信します。

##### マーケティング削除 {#marketing-deletion}

Support Engineers にはマーケティング削除リクエストにおけるタスクはありません。この種類のリクエストでは、システムからサポートにタスクが割り当てられることはありません。

##### **Portal アカウントの削除** {#portal-account-deletion}

このワークフローは、データ主体が自身を customers portal アカウント（customers.gitlab.com）のオーナーであると申告した削除リクエストに適用されます。

- customers portal アカウントが見つかった場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを complete としてマークします。
- customers portal アカウントが見つからない場合は、`Support Engineer (Zendesk/cDot Deletion)` タスクを not found としてマークします。

Support Engineers は customers portal アカウントの削除を行いません。`Support Engineer (Zendesk/cDot Deletion)` タスクが解決された後、Console Engineers がアカウントを削除するための別個のタスクがトリガーされます。

すべての関連タスクが完了すると、システムは自動的にユーザーへリクエストが履行された旨のメッセージを送信します。

#### 死亡したアカウントオーナーの削除 {#deceased-account-owner-deletion}

このワークフローは、個人ユーザーに関して、権限を有する代理人または [Designated Account Successor](https://docs.gitlab.com/user/profile/account/account_succession/)によって送信された削除リクエストに適用されます。このワークフローは、Designated Account Manager によって送信された削除リクエストには適用されません。その権限はアカウントオーナーの死亡をもって消滅するためです。

以下のフォーム入力項目は、組み込みの自動チェックを使用して検証されます。

- メールアドレス（存在する必要があります）
- ユーザー名（存在する必要があります）
- ユーザー名とメールアドレスが同一アカウントで一致する必要があります
- アカウントが Enterprise アカウントでないこと

注意： フォームでは、メールアドレスを以下の優先順位で尋ねています。

1) アカウント上のプライマリまたはセカンダリのメールアドレス（権限を有する代理人がアカウントオーナーのメールアドレスにアクセスできる場合に使用）
2) Account Success のメールアドレス（権限を有する代理人が Designated Account Successor として追加された場合に使用）
3) 権限を有する代理人のメールアドレス（権限を有する代理人が、Designated Account Successor として追加された際にどのメールアドレスが含まれていたか分からない場合、またはアカウントに紐づくメールアドレスが分からない場合に使用）。

送信後、GitLab アカウントが見つかった場合、自動チェックはリスクレーティングを返します。Support Engineers は、リスクレーティングが計算される方法を [サポートワークフローページ](https://internal.gitlab.com/handbook/support/workflows/data-subject-requests/) *（社内限定）* で確認できますが、このリスク計算は、リクエストを送信した個人の権限が Privacy チームによって検証された後にのみ考慮する必要があります。

自動チェックでユーザーアカウントが見つからない場合、すべてのシステムタスクが完了した後、システムが生成するメールメッセージで依頼者に通知されます。

システムにさらなる自動化が追加されるにつれて、権限を有する代理人または Designated Account Successor によって送信された削除リクエストは、Privacy チームが法的要件が満たされたことを検証するまで保留されます。この検証が完了すると、リクエストが再開され、[個人ユーザーの削除](#individual-user-deletion)ワークフローに従う必要があります。

すべてのタスクが完了すると、システムは自動的に依頼者へリクエストが履行された旨のメッセージを送信します。

#### **データアクセスリクエスト** {#data-access-requests}

アクセスリクエストは、GitLab が処理している個人データに関する情報をデータ主体に提供するものです。アクセスリクエストを送信できるのは個人ユーザーのみです。GitLab はエンタープライズユーザーの個人データの Controller ではないため、アカウントがエンタープライズユーザーとして指定されている場合はアクセスリクエストを履行できません。以下のフォーム入力項目は、組み込みの自動チェックを使用して検証されます。

- メールアドレス（存在する必要があります）
- ユーザー名（存在する必要があります）
- ユーザー名とメールアドレスが同一アカウントで一致する必要があります
- アカウントがエンタープライズユーザーでないこと

送信後、GitLab アカウントが見つかった場合、自動チェックはリスクレーティングを返します。リスクレーティングは、ユーザーアカウントを削除するために追加の検証が必要かどうかを判断するために使用されます。Support Engineers は、リスクレーティングが計算される方法を [サポートワークフローページ](https://internal.gitlab.com/handbook/support/workflows/data-subject-requests/) （*社内限定*） で確認できます。自動チェックでユーザーアカウントが見つからない場合、システムが生成するメールメッセージでユーザーに通知されます。

アクセスリクエストに関して Support Engineers に割り当てられるタスクは 1 つですが、2 つの別個のシステムからのデータのクエリと抽出を兼ねています。

いずれかのシステムでアカウントが特定された場合：

- [Personal Data Requests 共有ドライブフォルダー](https://drive.google.com/drive/folders/0AA4kcF3prJ6pUk9PVA)から cDot/Zendesk の Google スプレッドシートのテンプレートをダウンロードし、システムにあるフィールド値を入力します。
- 必ず空白のシートテンプレートをダウンロードし、入力済みのシートを共有ドライブに保存しないようにします。
- 入力後、シートを `Support Engineer (Access)` タスクにアップロードし、complete としてマークします。

いずれのシステムでもアカウントが特定されない場合は、`Support Engineer (Access)` タスクを not found としてマークします。

すべてのタスクが完了すると、システムは自動的にユーザーへリクエストが履行された旨のメッセージを送信します。

#### **データエクスポートリクエスト（ポータビリティの権利）** {#data-export-requests-right-to-portability}

このワークフローはデータエクスポートリクエストにのみ適用され、データポータビリティリクエストには適用されません。このデータ主体リクエストの種類は、現時点では [Privacy Center](https://privacy.gitlab.com)では利用できない点に注意してください。FY27Q1 に提供される見込みです。ただし、データエクスポートまたはデータポータビリティリクエストのサポートチケットについては、個人の GitLab アカウントオーナー（無料および有料）に対してこのワークフローを使用する必要があります。

データポータビリティは、個人が GitLab から別のプラットフォームへ移行したい場合に適用されます。現時点で GitLab は、Project Import and Export 機能によるセルフサービス向けの手順のみを提供します。あるプラットフォームから別のプラットフォームへ移行またはポートするためにユーザーが必要とする移行ドキュメントは、移行先プラットフォームが提供します。GitLab はこれに関する手順やサポートを提供できません。

データエクスポートリクエストは、範囲を狭めたうえで、アクセスリクエストと同様のワークフローに従います。私たちが対応できるのは、個人プロジェクト、またはユーザーが*唯一の*メンバーであるグループ内のプロジェクトに対するエクスポートリクエストのみです。リクエストでユーザーの国がキューバ、イラン、北朝鮮、シリア、ロシア、ベラルーシ、またはウクライナのクリミア、ドネツク、ルハンスク地域であると示されている場合、このワークフローは完了できません。これらは禁輸対象国であり、貿易コンプライアンス法の下で私たちはこれらの地域の個人と関わることを許可されていないためです。質問がある場合は、[#privacy-team_help](https://gitlab.slack.com/archives/C04357HVCJD) Slack チャンネルで問い合わせてください。

##### **Step 1:** ユーザーの地域を確認する {#step-1-verify-user-region}

ユーザーの地域が上記の禁輸対象国のいずれでもないことを確認します。禁輸対象国である場合は、`Embargoed Country` メッセージを送信し、タスクを exception としてマークします。

##### **Step 2:** セルフサービスの指示を提供する {#step-2-provide-instruction-for-self-service}

`Project Export Self-Serve` メッセージをユーザーに送信します。ユーザーには、セルフサービスのステップに関する問題を回答するために 7 日間の期間があります。この期間中、`Support Engineer (Access)` タスクは開いたままにしておく必要があります。

- ユーザーが 7 日後も回答しない場合は、回答が得られなかった旨のメモを `Support Engineer (Access)` タスクに追加し、exception としてマークします。
- ユーザーがさらなる支援を求め、かつリクエストが medium または high のリスクレーティングを持つ場合は、`Medium Risk GitLab Account Verification Question` メッセージ（ユーザーがプライベートプロジェクトを持っている場合に限る）または `High Risk GitLab Account Verification Question` メッセージのいずれかをデータ主体に送信します。ユーザーはこれらの質問に対して 7 暦日以内に回答する必要があります。この期間中、`Support Engineer (Access)` タスクは開いたままにしておく必要があります。

注意： データのエクスポートで問題が発生した無料ユーザーに対して、データエクスポートのサポートを拒否することはできません。ただし、すべての支援とコミュニケーションは、Zendesk サポートチケットではなくプライバシーリクエスト内で行う必要があります。

##### **Step 3:** エクスポートを開始する {#step-3-begin-the-export}

必要に応じてユーザーが追加の検証に合格したら、プロジェクトエクスポートを取得するためのプロセスを開始します。

- ユーザーがサインインできない場合は、[UI](https://docs.gitlab.com/user/project/settings/import_export/#export-a-project-and-its-data)または [API](https://docs.gitlab.com/api/project_import_export/#schedule-an-export)を使って、個人ネームスペースのプロジェクト、またはユーザーが唯一のメンバーであるグループ内のプロジェクトのみをエクスポートします。
- エラーが発生した場合は、[顧客向けのプロジェクトエクスポート](/handbook/support/workflows/exporting_projects/)ワークフローに従います。追加のトラブルシューティングの支援やアイデアが必要な場合は、有料顧客による過去のプロジェクトエクスポートチケットの例を ZenDesk で検索できます。
- プロジェクトエクスポートを `Support Engineer (Access)` タスクにアップロードし、`Project Export Complete` メッセージを送信して、タスクを complete としてマークします。

## 例外 {#exceptions}

リクエストの処理中に、リクエストを Privacy チームにエスカレーションする必要が生じる特定のシナリオが発生することがあります。これらのシナリオで最も一般的なものは、[Privacy Escalation Meta Issue](https://gitlab.com/gitlab-com/gdpr-request/-/blob/master/.gitlab/issue_templates/Privacy%20Escalation%20Meta%20Issue.md)テンプレートに記載されています。リクエストを Privacy チームにエスカレーションする必要がある場合は、以下を行います。

1. [Privacy Escalation Meta Issue](https://gitlab.com/gitlab-com/gdpr-request/-/blob/master/.gitlab/issue_templates/Privacy%20Escalation%20Meta%20Issue.md)テンプレートを使用して、新しい関連 Issue を作成します。

特定のシナリオでエスカレーションが必要かどうか分からない場合は、`#privacy-team_help` Slack チャンネルで Privacy チームに問い合わせてください。

## フォーラムユーザーの削除 {#forum-user-deletion}

データ主体は、自身の GitLab forum アカウントの削除を追加で要求できます。私たちは GitLab forum からのユーザー削除のみが可能であり、Discourse プラットフォームに対する制御権はありません。このリクエスト種別は現時点では Privacy Center 経由では利用できませんが、サポートチケットを通じてリクエストが来ることがあります。フォーラムユーザーを削除するには：

1. ユーザーに、ユーザープロフィールのリンク、フォーラムのユーザー名、メールアドレスを尋ねます。送信元のメールアドレスはユーザー名のものと一致している必要があり、ユーザーは少なくとも一度は返信している必要があります。
1. Issue 上の内部コメントで [フォーラム管理者](https://forum.gitlab.com/about)の 1 人をタグ付けし、そのユーザーと関連する投稿を削除するよう依頼します。
1. ユーザーが削除された旨を返信します。

## 参考資料 {#references}

1. [Controlled Document Procedure](/handbook/security/controlled-document-procedure/)
1. [GitLab プライバシーポリシー](https://about.gitlab.com/privacy/)
1. [Privacy Center](https://privacy.gitlab.com)
1. [Privacy Escalation Meta Issue テンプレート](https://gitlab.com/gitlab-com/gdpr-request/-/blob/master/.gitlab/issue_templates/Privacy%20Escalation%20Meta%20Issue.md)
1. [GDPR 削除 Runbook](https://gitlab.com/gitlab-data/runbooks/-/blob/main/gdpr_deletions/gdpr_deletions.md)
