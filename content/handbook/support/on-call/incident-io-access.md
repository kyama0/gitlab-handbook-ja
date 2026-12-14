---
title: Support の incident.io アクセスガイド
description: >-
  Support のチームメンバーが、オンコール対応、スケジュール管理、ステータスページでの情報公開に必要な
  incident.io のアクセス権を取得、使用、返却する方法を説明します。
upstream_path: /handbook/support/on-call/incident-io-access/
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
lastmod: "2026-12-14T20:05:57Z"
translated_at: "2026-12-14T21:05:23+00:00"
translator: codex
stale: false
---

Support では、オンコールの呼び出しに使用する PagerDuty とステータスページに使用する Status.io から、[incident.io](https://app.incident.io/gitlab)に移行しています
（[incident.io 移行プログラム](https://gitlab.com/gitlab-com/support/support-project-portfolio/-/work_items/173)）。
このページでは、incident.io で必要なアクセス権とその取得方法、ローテーションを外れるとき、リージョンを移るとき、GitLab を退職するときの手順を説明します。

オンコールのスケジュールと呼び出しについては、**自分のリージョンが移行するまで、引き続き PagerDuty を正式な情報源として使用してください**。
現在のオンコールの仕組みは、[オンコールガイド](/handbook/support/on-call)を参照してください。
<!-- TODO: add which tool to act on while both post, and the fallback if incident.io is down, once decided (due 18 Dec). -->

## アクセスレベル {#access-levels}

| アクセスレベル | 対象者 | できること |
|---|---|---|
| [オンコールシート](#on-call-seat) | シャドーイング中のメンバーを含む、Support のローテーション参加者全員 | スケジュールに入る、呼び出しを受ける、アラートに応答してエスカレーションする（シャドーイング中の権限は要確認）、自分の通知ルールを設定する |
| [Team Admin](#team-admin) | Support Manager、Support Director、CSS（TJ Pais） | `support` チームのスケジュール、エスカレーション経路、アラートのルーティング、API キーを管理する |
| [CMOC publisher](#cmoc-publisher) | CMOC ローテーションのメンバー | GitLab.com のステータスページに最新情報を公開する |
| [API キー](#api-keys) | incident.io のデータを読み取る、または変更する Support ツールの所有者 | ツールから、スコープを限定したキーで incident.io API を呼び出す |

Workspace Admin（ワークスペースの設定、カスタムロール、ワークフロー、ステータスページ）は、引き続き Infrastructure が担当します。

### オンコールシート {#on-call-seat}

ローテーションに参加するには、オンコールシートが必要です。次の手順で取得してください。

1. [オンコールガイド](/handbook/support/on-call#your-first-on-call-shift)に従って、参加するローテーション（CEOC または CMOC）のトレーニングを修了し、マネージャーの同意を得ます。
1. マネージャー、または Support の [Team Admin](#team-admin)の誰かに、incident.io のローテーションへの追加を依頼します。
1. オンコールシートを取得します。シートが割り当てられると incident.io から通知が届きます。
   - **PagerDuty からの移行時点ですでに Support のローテーションに参加している場合**（シャドーイング中のメンバーを含む）、自分のリージョンが移行する前にシートが割り当てられます。申請は不要です。
   - **後からローテーションに参加する場合：** <!-- TODO: confirm how seats are assigned for new rotation members (automatic on schedule add, or requested via Lumos) and who approves. Team Admin can't assign seats. --> **確認中の事項：** シートの取得方法と承認者。

自分のローテーションが移行する前に、incident.io アプリをインストールし、通知ルールを設定して、自分宛てにテストの呼び出しを送ってください。メンバー全員がこの作業を終えてから、そのローテーションを incident.io に切り替えます。
<!-- TODO: confirm whether the mobile app requires the device to be enrolled in Okta. -->

### Team Admin

Team Admin は、`support` チームが所有するリソースを対象とする incident.io のカスタムロールです。次の操作ができます。

- オンコールスケジュールの作成、更新、削除、およびオーバーライドとスケジュール同期の管理
- エスカレーション経路、アラートのルーティング、アラートの送信元の管理
- チームのメンバーシップと他のユーザーの通知設定の管理
- アラートとエスカレーションへの対応
- API キーの管理

Team Admin の担当者は、runbooks プロジェクトの [`services/teams.yml` の `support` エントリ](https://gitlab.com/gitlab-com/runbooks/-/blob/master/services/teams.yml)に個別に記載されています。今後は Slack の `@supportmanagers` グループに移行する予定です。
このファイルへの MR がマージされると、担当者一覧が incident.io に同期されます。

Team Admin を追加または削除するには、`services/teams.yml` の `team_admins_slack`（Slack ユーザー名）を変更する MR を開き、Infrastructure にレビューを依頼してください。
例として [runbooks!12186](https://gitlab.com/gitlab-com/runbooks/-/merge_requests/12186)を参照してください。

Team Admin の権限には、ステータスページ、カスタムロール、ワークフローの管理やシートの割り当ては含まれません。これらは Infrastructure の Workspace Admin が担当します。

### CMOC publisher {#cmoc-publisher}

デフォルトでは、対応者ロールを持つ人は誰でも incident.io のステータスページに情報を公開できます。CMOC publisher ロールができるまでは、勤務中の CMOC だけがステータスページに最新情報を公開します。
ステータスページ移行の一環として、CMOC 専用のカスタム公開担当者ロールを準備しています
（[CMOC publisher ロールの Issue](https://gitlab.com/gitlab-com/support/support-project-portfolio/-/work_items/272)）。
ロールを作成したら、このセクションを更新します。

### API キー {#api-keys}

incident.io のデータを読み取る、または変更する Support ツール（スケジュールの照会やオーバーライドを行うツールなど）には、スコープを限定した API キーを使います。

次の手順でキーを申請してください。

1. ツールの用途、読み取りまたは変更が必要なデータ、その操作に必要な最小限のスコープを説明し、マネージャーの承認を得ます。
1. Compass の **Specialized Access & Account Requests** フォームで **API Token Request** を選び、サービスに incident.io を指定してキーを申請します。 <!-- TODO: confirm who provisions incident.io API keys once a request is approved (see https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/work_items/30474). --> **確認中の事項：** 申請の承認後にキーを作成する担当者。
1. キーを Vault に保存します。 <!-- TODO: confirm the Vault location with Infrastructure. --> **確認中の事項：** Vault 内の保存先。

キーはツールごとに 1 つ申請し、申請にはツールの所有者の名前を記載してください。個人単位での申請は不要です。Agent Capabilities 経由で incident.io を利用する場合は、MCP サーバーが利用者自身のアカウントでサインインするため、キーは不要です。

## ローテーションから外れる場合、リージョンを移る場合、GitLab を退職する場合 {#leaving-a-rotation-changing-region-or-leaving-gitlab}

incident.io のユーザー情報は Slack から同期されます。Slack でユーザーを無効化すると、incident.io のアカウントも無効になりますが、
**スケジュールやエスカレーション経路にはそのまま残ります**。手動で削除しないと、その人のシフト中は呼び出しが誰にも届きません。

メンバーがローテーションから外れる場合、リージョンを移る場合、または GitLab を退職する場合は、そのメンバーのマネージャーか Support の Team Admin が次の作業を行います。

1. 今後予定されているシフトの代わりの担当者を手配し、本人を、参加しているすべての Support スケジュールから削除します。
1. 本人が直接指定されているすべてのエスカレーション経路から、その人を削除します。
1. リージョンを移る場合は、新しいリージョンのスケジュールに追加します。
1. ローテーションから外れる場合や GitLab を退職する場合は、その人のオンコールシートの解放を Infrastructure に依頼します。 <!-- TODO: confirm who releases seats. -->
1. 本人が API キーを使う Support ツールの所有者だった場合は、所有権を移管するか、キーを失効させます。
1. 本人が Team Admin だった場合は、`team_admins_slack` から削除する MR を開きます。

## 問い合わせ先 {#getting-help}

- incident.io のアクセス権や設定については、マネージャーに尋ねるか、`#support_leadership` で問い合わせてください。 <!-- TODO: confirm the right public channel. -->
- Support の incident.io ワークスペースに関する Infrastructure の窓口： <!-- TODO: confirm named counterpart (tracked on https://gitlab.com/gitlab-com/support/support-project-portfolio/-/work_items/331). --> **確認中です。**
