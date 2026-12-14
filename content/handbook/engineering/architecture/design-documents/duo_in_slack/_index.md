---
title: "GitLab Duo in Slack"
description: "GitLab Duo in Slack と GitLab for Slack アプリのアーキテクチャ上の決定をまとめます。セッションの実行先と課金先、Duo が Slack のコンテキストを読み取る仕組みを説明します。"
status: proposed
creation-date: "2026-11-30"
authors: [ "@jannik_lehmann" ]
coaches: []
dris: [ "@jannik_lehmann" ]
owning-stage: "~devops::agent foundations"
participating-stages: []
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/duo_in_slack/"
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
lastmod: "2026-12-14T09:02:12Z"
translated_at: "2026-12-15T06:18:16+09:00"
translator: codex
stale: false
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->
{{< engineering/design-document-header >}}

{{% alert title="ドラフト" color="warning" %}}
この文書では、GitLab Duo in Slack のアーキテクチャ上の決定をまとめます。ADR 001 と ADR 002 に記載した内容はすでに決定済みで、フィーチャーフラグで有効化できる形で実装されています。この文書は、レビューと承認が完了するまでドラフトとします。
{{% /alert %}}

## 概要 {#summary}

GitLab Duo in Slack では、Slack のスレッドで `@GitLab` にメンションすると、GitLab Duo セッションが始まります。このセッションではスレッドを読み取り、GitLab 上で操作を実行し、GitLab Duo Developer などのフローを開始できます。GitLab Duo in Slack は、通知やスラッシュコマンドも提供する [GitLab for Slack アプリ](https://docs.gitlab.com/user/project/integrations/gitlab_slack_application/)を基盤としています。

この機能の動作を左右する事項について、同じ判断を繰り返さずに済むよう、決定とその理由をこの文書にまとめます。

## 動機 {#motivation}

GitLab Duo in Slack に関する決定は、作業アイテム、マージリクエストのスレッド、セキュリティレビュー、Slack のスレッドに分散しています。新たに開発に加わる人や、マージリクエストを 1 件ずつ確認するレビュアーから、次の質問が繰り返し寄せられます。

- なぜセッションは、自分のデフォルトグループではなく、ワークスペースのグループで実行されるのですか？
- なぜ Duo は Slack の MCP サーバー経由で Slack を読み取るのですか？ なぜ対象はパブリックチャンネルに限られるのですか？

答えはすでにありますが、見つけにくい状態です。ADR を使えば、決定ごとにその背景、影響、代替案を 1 か所にまとめられます。

## 目標 {#goals}

- GitLab Duo in Slack の動作やアクセスできる対象を変える決定を、それぞれ ADR として記録します。
- 各 ADR から、その決定を実装する作業アイテムとマージリクエストにリンクします。
- 未決定の事項を明示し、次のマージリクエストで成り行きで決まることを避け、意図をもって判断できるようにします。

## 対象外 {#non-goals}

- 機能の実装方法を説明すること。実装方法は [GitLab Duo in Slack の開発ドキュメント](https://docs.gitlab.com/development/ai_features/duo_in_slack/)で説明しています。
- 作業を計画する場として、作業アイテムに取って代わること。

## 決定事項 {#decisions}

| ADR | 決定事項 | ステータス |
|---|---|---|
| [001](decisions/001_one_duo_group_per_slack_workspace.md) | 同じ Slack ワークスペースから開始した GitLab Duo セッションはすべて、1 つのトップレベルグループで実行され、そのグループに課金されます | 採択済み、19.7 以降はデフォルトで有効 |
| [002](decisions/002_slack_context_through_slacks_mcp_server.md) | GitLab Duo は、Slack がホストする MCP サーバー経由で、アカウントを接続したユーザーの権限で Slack のコンテキストを読み取ります。対象はパブリックチャンネルに限ります | 採択済み、19.7 以降はデフォルトで有効 |

## ADR の候補 {#candidate-adrs}

すでに決定しており、まだ ADR にまとめていない事項は次のとおりです。

- GitLab Duo in Slack は常に Slack API フロー（`slack_assistant/v1`）を実行します。Developer フローは Slack からのエントリーポイントとしては使われなくなりました。[作業アイテム 633566](https://gitlab.com/gitlab-org/gitlab/-/work_items/633566)で決定しました。
- GitLab Duo in Slack を利用するために必要な最低限のロールと、Guest に対する `create_duo_workflow` 権限の付与。

## ADR の書き方 {#writing-an-adr}

- `decisions/` に 1 件の決定につき 1 ファイルを作成し、通し番号を付けます。
- セクションは「ステータス」「背景」「決定事項」「影響」「代替案」とします。
- 決定に至った作業アイテムやマージリクエスト、または決定を実装する作業アイテムやマージリクエストにリンクします。
- 採択済みの ADR を変更する決定をした場合は、新しい ADR で置き換えます。古い ADR はステータスを「置き換え済み」に変更して残します。
