---
title: GitLab Self-Managed のトライアルおよび延長の取り扱い
category: GitLab Self-Managed licenses
description: Self-managed トライアルを「延長」するためのライセンス発行
upstream_path: /handbook/support/license-and-renewals/workflows/self-managed/trials/
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
translated_at: "2026-12-20T09:51:20+09:00"
translator: claude
stale: false
lastmod: "2026-12-18T15:12:06-05:00"
---

## 概要 {#overview}

Self-managed のトライアルは延長できません。ライセンスを「延長」するためには **トライアル** ライセンスを発行してインスタンスに適用する必要があります。
一時的なキー、一時的な延長、一時ライセンス、トライアル延長のリクエストは、いずれもトライアルライセンスの生成を必要とします。

Sales は見込み客に代わって Self-Managed トライアルの期間を延長するように、[内部リクエスト / Zendesk チケット](https://gitlab-internal.zendesk.com/hc/en-us/requests/new?ticket_form_id=22783840298780)を通じて依頼してくることが多くあります。これらのチケットは常に GitLab Support End User `gitlab_support@example.com` から起票され、提出者がチケットに cc されます。これらに対応するには、以下のワークフローに従ってください。

チケットを開く際にいずれかのフィールドが正しく入力されていなかった場合は、不足している情報を提供するよう提出者に依頼するパブリックの返信をチケット上で送信してください。

> **注**： トライアル以外のライセンスは既存のサブスクリプションと一致している必要があり、これらのライセンスは
通常 1 年間有効です。複雑なサブスクリプションモデルをどのようにサポートするかについて
[継続中の議論](https://gitlab.com/gitlab-com/support/support-team-meta/-/issues/3817)が
行われています。

Support はトライアル以外のライセンスを発行することをできるだけ控えるようにしています。
トライアルライセンスは以下の理由から発行が許可されています。

- 過去のデータの追跡に影響を与えない
- 収益目的のサブスクリプションには紐づいていない

### 期限切れまたは期限切れ間近のライセンスを延長する方法 {#how-to-extend-an-expired-or-soon-to-expire-license}

**注**： [SaaS](/handbook/support/license-and-renewals/workflows/saas/trials_and_plan_change#extending-trials)とは異なり、Self-managed の延長では事前に存在するトライアルライセンスは **不要** です。代わりに、現在の期限切れ間近のライセンスまたは直近の期限切れライセンスから開始します。

1. 期限切れまたは期限切れ間近のライセンスを開きます。
1. 次のことを確認します。
    1. ライセンスがトライアル以外のライセンスであり、かつ：
        - ライセンスの有効期限が **今後 15 日以内** に切れる場合、`Deviation from SM License Extension Workflow` マクロを使用して営業担当者に SFDC 機能を使用するようリダイレクトし、チケットをクローズします。
        - 期限切れが **15 日より先** の場合、営業担当者は有効期限が 15 日以内になるまで待ってから SFDC 機能を使用する必要があります。`Deviation from SM License Extension Workflow` マクロを使用して営業担当者に SFDC 機能を使用するようリダイレクトし、チケットをクローズします。
        - ライセンスの有効期限が既に経過している場合は、ステップ 2 (2)に進みます。
    1. 顧客が有効な一時延長を持っていないこと：
        1. https://customers.gitlab.com/admin/temporary_extension_history にアクセスします。
        1. ライセンスに記載されていた `Subscription Name` を使用して検索します。
        1. 一時延長が存在し、**かつ** その有効期限が 5 日以内ではない場合、ライセンスの有効期限が 5 日以内になったときにリクエストを開くよう営業担当者に伝え、チケットをクローズします。
        1. 一時延長が存在し、**かつ** その有効期限が 5 日以内である場合、ステップ 2 (3)に進みます。
        1. 一時延長が存在しない場合、ステップ 2 (3)に進みます。
    1. チケットの種類が `Extend an (almost) expired subscription` であること。
        - 営業担当者が異なるフォーム（例： IR の `Other`）を選択している場合、`Deviation from SM License Extension Workflow` マクロを使用して新しいチケットを提出するようリダイレクトし、チケットをクローズします。
        - `I acknowledge that approval for this extension has been granted..` にチェックが入っており、依頼者が承認の証拠として Salesforce の承認済み Late Renewal Extension ケースへのリンクを添えていること。ケースには VP, Global Renewals またはその代理人による承認が記録されているはずです。2026 年 7 月 15 日より前に承認された場合は、Salesforce Chatter の承認リンクも引き続き有効です。提出者が承認の証拠を提示していない場合は、`Deviation from SM License Extension Workflow` マクロを使用してチケットをクローズします。
        - チケットの種類が正しく、かつライセンスの有効期限が経過している場合は、ステップ 3 にも進みます。
1. [ライセンスを複製する手順](/handbook/support/license-and-renewals/workflows/self-managed/creating_licenses/#duplicate-a-license)に従ってライセンスを作成します。
   複製できない場合は、[Legacy License を作成する手順](/handbook/support/license-and-renewals/workflows/self-managed/creating_licenses/#create-a-legacy-license)に従います。
   どちらの場合も、[ライセンスタイプ別の入力値](/handbook/support/license-and-renewals/workflows/self-managed/creating_licenses/#field-values-by-license-type)の「ライセンス延長」列の値を使います。

### 新しいトライアルライセンスを作成する方法 {#how-to-create-a-new-trial-license}

初めてトライアルを利用する場合は、ユーザー自身が次のリンクから申し込みます。<https://about.gitlab.com/free-trial/?hosted=self-managed>

**注**：現在、トライアルにはオンラインクラウドライセンスが発行されます。このライセンスを直接変更したり延長したりすることはできません。

- ユーザーまたは見込み客が GitLab Duo Agent Platform など、オンラインクラウドライセンスを必要とする機能を試したい場合は、Sales に相談する必要があります。Sales が 0 ドルのサブスクリプションを作成します。
- オンラインクラウド機能を含まないトライアルでよい場合、またはユーザーがすでにレガシートライアルライセンスを持っている場合は、次のいずれかの方法で、後続のレガシートライアルライセンスを手動で作成できます。
  - [ライセンスを複製する手順](/handbook/support/license-and-renewals/workflows/self-managed/creating_licenses/#duplicate-a-license)に従って既存のレガシートライアルライセンスを複製し、[ライセンスタイプ別の入力値](/handbook/support/license-and-renewals/workflows/self-managed/creating_licenses/#field-values-by-license-type)の「トライアル」列の値を使って変更します。
  - [Legacy License を作成する手順](/handbook/support/license-and-renewals/workflows/self-managed/creating_licenses/#create-a-legacy-license)に従って、新しいトライアルライセンスを作成します。

### 緊急の週末ライセンス {#emergency-weekend-licenses}

オンコール中で、ライセンスを生成する必要があるが CustomersDot インターフェイスにアクセスできない場合は、[週末の緊急対応 - ライセンスリクエスト](/handbook/support/license-and-renewals/workflows/self-managed/license_for_weekend_emergencies)ワークフローに従ってください。

### SFDC で生成されるトライアルライセンス延長 {#sfdc-generated-trial-license-extensions}

Account Executives（AEs）は、更新案件のクローズに想定以上の時間がかかっている場合に、SalesForce.com（SFDC）を使用して顧客に Self-managed の 21 日間ライセンス延長を発行できるようになりました。AE がこの機能を使用すると、ライセンスコードが自動的に生成され、L&R Support の関与なしに顧客に送信されます。[一時的な更新延長](/handbook/product/groups/fulfillment/#temporary-renewal-extensions)のハンドブックエントリにこのアプローチが文書化されています。この機能の悪用を防ぐためのガードレールが設けられており、その結果、更新イベントごとに発行できるライセンス延長は 1 回のみです。そのため、L&R Support がさらにライセンス延長を生成する必要がある場合があります。

#### 手動の一時延長に対する Sales AE のリクエスト {#sales-ae-requests-for-a-manual-temporary-extension}

Self-managed のライセンス延長が必要な場合、AE はまず [SFDC のプロセス](#sfdc-generated-trial-license-extensions)を使用することが期待されます。ただし、延長期間が経過した場合、AE は [L&R Internal Requests フォーム](https://gitlab-internal.zendesk.com/hc/en-us/requests/new?ticket_form_id=22783840298780)を使用して L&R Support に直接ライセンス延長をリクエストできます。`What category of request?` で `Self-Managed License Related (for paid customers only) > Extend an (almost) expired subscription` を選択してください。このプロセスにはいくつかの注意点があり、以下に記載します。

- AE が異なるフォーム（例： IR の `other`）を選択している場合、L&R Support engineer は `Deviation from SM License Extension Workflow` マクロを使用して新しいチケットを提出するよう AE にリダイレクトし、チケットをクローズする必要があります。
- AE が最初に SFDC のプロセスを利用していない場合、L&R Support engineer は `Deviation from SM License Extension Workflow` マクロを使用して AE をそちらに案内し、チケットをクローズする必要があります。

`Deviation from SM License Extension Workflow` マクロは、Self-managed のライセンス延長を顧客のために作成するプロセスから逸脱した事例を記録するために使用されます。顧客が Self-managed サブスクリプションのために短期延長を必要とする場合、割り当てられた account executive はまず SFDC のプロセスを利用して、21 日間有効な一時的な Self-managed ライセンスを自動的に作成する必要があります。これにより、サブスクリプション更新中もクライアントは GitLab へのアクセスを維持できます。このマクロは以下のような状況で使用する必要があります。

- Sales／CSM が誤ったフォームを選択した場合
- Sales／CSM が Zendesk 以外（Issue や Slack 経由）でサポートに接触してきた場合
- Sales／CSM が誤ったまたは不完全な情報を提供した場合
- Sales／CSM が SFDC を使用してライセンス延長を生成する前に IR を起票した場合

#### ライセンス延長に対する顧客のリクエスト {#customer-requests-for-a-license-extension}

顧客がライセンス延長をリクエストしてきた場合、曜日と顧客が Enterprise か SMB のどちらに分類されるかに基づいて、以下の手順に従ってください。

1. Account Owner を特定します：
    - Zendesk（ZD）チケット内で、`Organization Info` というラベルの内部メモを探して Account Owner を特定します：
        - Enterprise／Commercial の顧客の場合、特定の個人がリストされます。
        - SMB の顧客の場合、特定の個人ではなく `EMEA/AMER/APAC SMB Sales` と表示されます。

2. 曜日と顧客タイプに基づいて次のステップを判断します：

    | 曜日 | Enterprise/Commercial | SMB |
    |--|-----------------------|-----|
    | **平日** | Sales にリダイレクト | Sales にリダイレクト |
    | **週末／祝日** | Sales にリダイレクト | 一時延長を発行して Sales にリダイレクト |

3. Sales にリダイレクトする手順：

   - **Enterprise／Commercial の顧客：**
     - `Customer Request for SM License Extension` マクロを適用し、テンプレートを更新して AE のメールアドレスを含めてから顧客に送信します。
     - Account Executive（AE）がリクエストを把握できるよう、Chatter を通じて通知します。
   - **SMB の顧客：**
     - [Global Digital SMB Account Team との連携](/handbook/sales/commercial/high_velocity_sales_first_orders/#working-with-the-global-digital-smb-account-team)のハンドブックページに概説されているプロセスに従います。
     - Salesforce（SFDC）チケット ID を顧客に提供します。

4. 週末または祝日の SMB 顧客については、Sales にリダイレクトする前に一時的なライセンス延長を発行してください。

### 顧客の更新および新規販売が遅延した場合のライセンス発行経路 {#licensing-pathways-for-handling-customer-renewals-and-new-sales-that-have-become-delayed}

顧客の更新または新規顧客販売が遅延しているシナリオにおいて、L&R Support のプロセスワークフローはこれらの課題に対処するための柔軟性を提供します。次の表は、特定のユースケースに基づいて一時トライアルライセンスを発行するために利用可能なオプションをまとめたものです。

| ユースケース | 経路 |
| ------ | ------ |
|  顧客更新が想定より時間がかかる      | Sales AE（Account Executive）が SFDC 経由で 1 回限りの 21 日間 [一時的な更新延長](/handbook/product/groups/fulfillment/#temporary-renewal-extensions)を生成        |
|  顧客更新が追加の 21 日間を超える     |  営業担当の AE は更新商談の **Request Support > Deal Desk > Opportunity Help > Late Renewal Extension** から延長を申請します。申請は VP, Global Renewals に送られます。承認後、AE は L&R Support に新しい社内リクエスト（IR）チケットを起票し、承認済みケースへのリンクを添えて、トライアルライセンスの延長を最長 1 か月分依頼します。[更新の遅延](/handbook/sales/field-operations/order-processing/#late-renewals)を参照してください。      |
|  顧客更新が追加の 21 日間 + 1 ヶ月を超える     | 営業担当の AE は更新商談から Late Renewal Extension を再度申請し、L&R Support に新しい IR チケットを起票して、新たに承認されたケースへのリンクを添えます。VP, Global Renewals はケース上で承認します。チケットでの承認は行いません。       |
|  新規顧客の見込み販売     |  Sales AE は L&R Support との IR 経由で最大 1 ヶ月のトライアル延長をリクエストできる。|
|  新規顧客販売が 1 ヶ月を超える | Sales AE は SFDC で $0 ドルの案件を生成し、その後 L&R Support に新しい IR チケットを起票し、L&R Support はチケット経由で senior director of revenue @andrew_murray から承認を得る       |
