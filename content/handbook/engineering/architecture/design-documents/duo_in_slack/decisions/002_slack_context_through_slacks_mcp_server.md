---
title: "GitLab Duo in Slack ADR 002：Slack がホストする MCP サーバーを通じて、アカウントを接続したユーザーの権限で Slack のコンテキストを読み取る"
description: "GitLab Duo は、Slack がホストする MCP サーバーを通じて、アカウントを接続したユーザーの権限で Slack のコンテキストを読み取ります。対象はパブリックチャンネルに限ります。"
status: accepted
creation-date: "2026-11-30"
authors: [ "@jannik_lehmann" ]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/duo_in_slack/decisions/002_slack_context_through_slacks_mcp_server/"
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
lastmod: "2026-12-14T09:02:12Z"
translated_at: "2026-12-15T06:18:16+09:00"
translator: codex
stale: false
---

## ステータス {#status}

採択済みです。19.6 で `slack_duo_mcp_server` フィーチャーフラグを使って実装しました。GitLab.com では有効で、19.7 以降はデフォルトで有効です。

## 背景 {#context}

スレッドで適切に回答するために、GitLab Duo は Slack でメンションされたスレッド、そのスレッドからリンクされたスレッド、関連する会話を読み取る必要があります。これまで GitLab for Slack アプリにあったのはボットスコープだけで、このスコープでは個々のユーザーではなく、アプリとして動作します。

Slack からの読み取りは、技術面だけでなくセキュリティ面でも判断が必要です。パブリックチャンネルのメッセージには、氏名や個人に関する情報が含まれることがあり、それらのメッセージは GitLab Duo とそのモデルプロバイダーに送信されます。この変更の社内ドッグフーディングを始めるには、Corporate Security、Privacy、Application Security の承認が必要でした。

## 決定事項 {#decision}

GitLab Duo は、Slack がホストする MCP サーバー（`https://mcp.slack.com/mcp`）を通じて Slack のコンテキストを読み取ります。

- 各ユーザーは自分の Slack アカウントを接続します。GitLab Duo はそのユーザーの権限で読み取り、そのユーザーがすでに閲覧できる内容だけを参照します。
- アプリは初めてユーザースコープを要求します。対象は `channels:history` と `search:read.public` です。プライベートチャンネルと DM は対象外です。ボットスコープに変更はなく、アプリが新たに投稿する内容もありません。
- Slack の MCP サーバーには書き込みツールもあります。利用にはアプリが要求していないスコープが必要なため、GitLab Duo はこれらのツールを使えません。
- Slack トークンを使えるのは、そのトークンの発行対象となったワークスペースだけです。GitLab は使用前に、そのトークンがどのワークスペースに属するかを Slack に問い合わせ、一致しない場合は Slack サーバーをセッションから除外します。
- Slack の読み取りツールは事前承認済みのため、承認カードは表示されません。
- `slack_duo_mcp_server` は機能の有効化を制御し、緊急時の停止スイッチにもなります。グループの Owner は Slack サーバーをブロックできます。

Slack MCP サーバーは GitLab for Slack アプリ専用のサーバーです。AI Catalog の MCP 接続の仕組みを再利用しますが、有効化の条件は引き継ぎません。

- 利用にあたって GitLab Duo のベータ機能や AI Catalog は不要です（[!269529](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269529)）。
- `mcp_client` が無効でも、セッションではこのサーバーを利用できます（[!273944](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273944)）。
- `ai_catalog_mcp_servers` が無効でも、管理者が GitLab for Slack アプリの設定を保存すると、このサーバーが作成されます（[!273945](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273945)）。

## 影響 {#consequences}

- Slack のコンテキストは `mcp_client` や `ai_catalog_mcp_servers` に依存しません。`slack_duo_mcp_server` を有効にすれば、これらのフラグの有効化を待たずに GitLab.com、Self-Managed、Dedicated で Slack のコンテキストを利用できます。
- ユーザーは最初のセッションを開始する前に Slack アカウントを接続する必要があります。
- GitLab はユーザーごとに 1 つの Slack MCP トークンを保持します。2 つのワークスペースでアカウントを連携したユーザーが Slack のコンテキストを取得できるのは、トークンが属するワークスペースだけです。
- Slack アカウントの連携を解除すると、Slack MCP トークンは失効します。
- 利用するサーバーの一覧に Slack サーバーを含めるカスタムエージェントには、引き続き AI Catalog が必要です。
- 新しいスコープや書き込みアクセスを追加する場合は、改めてセキュリティレビューを行い、新しい ADR を作成する必要があります。

## 代替案 {#alternatives}

**ボットスコープを使う。** アプリの権限で読み取ります。アプリが閲覧できる範囲はメンションしたユーザーよりも広いため、ユーザーが参加していないチャンネルまで読み取れてしまいます。

**独自の Slack 読み取りツールを用意する。** 読み取る内容を完全に制御できます。Slack がすでにホストしているツールを使う場合より開発と保守の負担が大きく、同じセキュリティレビューが必要です。

**AI Catalog の有効化条件を Slack のコンテキストにも引き続き適用する。** 特別扱いが不要になります。Self-Managed と Dedicated では引き続き Slack のコンテキストを利用できず、ベータ機能を利用していないユーザーもアクセスできないため、一般提供に移行できません。

## 参考資料 {#references}

- [アプリのインテグレーションリクエスト 5909](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/work_items/5909)（社内限定）
- [AppSec レビュー 484](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/appsec-reviews/-/work_items/484)（社内限定）
- [Slack MCP のマージリクエスト !259676](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259676)
- [作業アイテム 640010](https://gitlab.com/gitlab-org/gitlab/-/work_items/640010)
- [MCP サーバー ADR 006：私たちの MCP サーバーをオプトインの対象外にする](../../mcp_server_ssot_for_dap_tools/decisions/006_no_opt_in_for_our_mcp_server.md)
