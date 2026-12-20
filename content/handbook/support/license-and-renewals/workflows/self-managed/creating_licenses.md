---
title: ライセンスキーの作成
description: "GitLab ライセンスキーの作成方法"
category: GitLab Self-Managed licenses
upstream_path: /handbook/support/license-and-renewals/workflows/self-managed/creating_licenses/
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
translated_at: "2026-12-20T09:51:20+09:00"
translator: claude
stale: false
lastmod: "2026-12-18T15:12:06-05:00"
---

## 概要

ユーザーエラーやシステムエラーが原因で、新しいライセンスキーを生成する必要が頻繁に発生します。

セルフマネージドライセンスは [CustomersDot](https://customers.gitlab.com/admin/license) で管理されています。
このアプリケーションへのアクセスは Okta 経由で管理されます。アクセスをリクエストするには、[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Individual_Bulk_Access_Request)を作成し、
[このリンク](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/blob/master/.gitlab/issue_templates/role_baseline_access_request_tasks/department_customer_support/role_support_engineer.md)を参照して、自分のロールがアクセス権を持つことを示してください。

### ライセンスタイプ {#license-types}

各種ライセンスタイプの概要については、こちらの[ハンドブックページ](https://internal.gitlab.com/handbook/product/fulfillment/provision)（社内専用）をご覧ください。

サブスクリプションのバージョンに紐付くライセンスオブジェクトのタイプは、以下の情報で識別できます。

| ライセンスタイプ | Turn On Cloud Licensing |
| ------ | ------ |
| Cloud License | 'Yes' |
| Offline License | 'Offline' |
| Legacy License | 'No' または null |

### ライセンスを複製する {#duplicate-a-license}

ライセンスを再発行するには：

1. [CustomerDot](https://customers.gitlab.com/admin/license) にログインします。
1. 顧客のメールアドレスまたは会社名で検索してライセンスを特定します。
1. 右側の `Duplicate license` ボタン（コピーシンボルのような形）をクリックします。
   **注意:** 現時点で複製可能なのは Legacy License のみです。
1. 正しいライセンスタイプを選択します（詳細は[ライセンスタイプの概要](#license-types)を参照）。
1. 必要な値を変更します。
   - 入力する値は[ライセンスタイプ別の入力値](#field-values-by-license-type)を参照してください。
1. `Notes` フィールドに Zendesk チケットへのリンクを追加します。該当する GitLab Issue がある場合は、代わりにその Issue へのリンクを追加します。
1. `Save` をクリックします。

ライセンスはすぐにメールで送信されます。ライセンスは常にエンドユーザーに送るべきであることに注意してください。
GitLab のチームメンバーやリセラーにライセンスをメール送付してはいけません。
**注意:** 異なるメールアドレスにライセンスを送りたい場合は、代わりに[このハンドブックページ](/handbook/support/license-and-renewals/workflows/self-managed/sending_license_to_different_email)を使用してください。

### 新しいライセンスを作成する {#create-a-new-license}

[既存のライセンスを複製](#duplicate-a-license)できない場合は、`Add new License` をクリックし、以下の手順に従って [Legacy License](#create-a-legacy-license) または [Offline Cloud License](#create-an-offline-cloud-license)を作成します。

**注意:**

- Zuora サブスクリプション ID を入力する際（タイプの要件によります）、Zuora に対してそのサブスクリプションの存在チェックが行われ、見つからない場合は失敗します。
- Zuora サブスクリプション ID が入力されていると、ライセンス作成時にサブスクリプション名が自動的に設定されます。

#### ライセンスタイプ別の入力値 {#field-values-by-license-type}

| フィールド | 有償ライセンス | ライセンス延長 | トライアル |
|-------|--------------|-------------------|-------|
| `Zuora subscription ID` | 既存の有償ライセンスを変更する場合のみ、サブスクリプション ID を入力 | 空欄 | 空欄 |
| `Users count` | サブスクリプションのシート数 | 期限を迎えるライセンスのシート数。依頼者が別の数を指定した場合はその数 | 100。依頼者がユーザー数を指定した場合はその数 |
| `Previous users count` | 前年のサブスクリプションのシート数。初回のライセンスでは空欄 | 空欄 | 空欄 |
| `Trueup count` | サブスクリプションのトゥルーアップ数 | 空欄。依頼者がトゥルーアップを希望する場合は、その数を `Users count` に加算 | 空欄 |
| `Plan code` | サブスクリプションのプラン | 期限を迎えるライセンスと同じプラン | Ultimate。依頼者が別のプランを指定した場合はそのプラン |
| `Trial` | チェックを外す | チェックを入れる | チェックを入れる |
| `Starts at` | サブスクリプションの現在の契約期間の開始日 | 本日の日付 | 本日の日付 |
| `Expires at` | サブスクリプションの現在の契約期間の終了日 | 依頼者が指定した日付 | 依頼者が指定した日付 |

> **注意:** ライセンスは `Expires at` に指定した日の 0:00 に失効します。

#### Legacy License を作成する {#create-a-legacy-license}

以下で特に記載がない限り、すべてのフィールドが必須です。

1. `License type` ドロップダウンで `Legacy License` を選択します。
1. [ライセンスタイプ別の入力値](#field-values-by-license-type)に従い、Zuora サブスクリプション ID を入力します。
   表で「空欄」となっている場合は、複製元のライセンスから引き継いだ ID を削除します。
1. `Name`、`Company`、`Email` を入力します。Zuora サブスクリプション ID が入力されている場合、これらの値はサブスクリプションの情報で上書きされます。
1. [ライセンスタイプ別の入力値](#field-values-by-license-type)に従い、残りのフィールドを入力します。
1. `Notes` フィールドに Zendesk チケットへのリンクを追加します。該当する GitLab Issue がある場合は、代わりにその Issue へのリンクを追加します。
1. `Save` をクリックします。ライセンスに記載されたメールアドレスに、ライセンスが自動送信されます。
1. 別の連絡先に送る場合は、[別のメールアドレスにライセンスを送信する手順](/handbook/support/license-and-renewals/workflows/self-managed/sending_license_to_different_email/)に従い、`Forward license email` タブを使用します。

#### Offline Cloud License を作成する {#create-an-offline-cloud-license}

Offline License を作成する際は、事前に以下が揃っている必要があります。

- 入力する Zuora サブスクリプションがクラウドライセンスに対応していること（`Turn on seat reconciliation` フィールドが存在）。
- 入力する Zuora サブスクリプションが Offline Cloud License または無効化された Cloud License であること（`Turn On Cloud Licensing` が `Offline` または `No` に設定されている）。
- そのサブスクリプションに対するアクティベーションコードが存在していること（通常は Zuora サブスクリプション作成時に CustomersDot へのコールバック経由で生成されます）。

1. `License type` ドロップダウンで `Offline Cloud` を選択します。
1. Zuora サブスクリプション ID を入力します。
   **注意:** Offline Cloud License ではこのフィールドが必須です。ID を入力すると、`Name`、`Company`、`Email` にはサブスクリプションのデータが使われるため、これらのフィールドは表示されません。
1. [ライセンスタイプ別の入力値](#field-values-by-license-type)の「有償ライセンス」列に従い、残りのフィールドを入力します。
1. `Notes` フィールドに Zendesk チケットへのリンクを追加します。該当する GitLab Issue がある場合は、代わりにその Issue へのリンクを追加します。
1. `Save` をクリックします。ライセンスに記載されたメールアドレスに、ライセンスが自動送信されます。
1. 別の連絡先に送る場合は、[別のメールアドレスにライセンスを送信する手順](/handbook/support/license-and-renewals/workflows/self-managed/sending_license_to_different_email/)に従い、`Forward license email` タブを使用します。

#### Online Cloud License を作成する

[Strict Cloud Licensing](https://gitlab.com/groups/gitlab-org/-/epics/7088) により、Online Cloud Subscription はアクティベーションコードのみを送信します。ライセンスは提供されなくなったため、このタイプのライセンス作成はサポートされません。
