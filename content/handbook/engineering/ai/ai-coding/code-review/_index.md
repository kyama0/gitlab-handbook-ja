---
title: "AI Coding：Code Review"
description: "AI Coding 内の Code Review 組織。AI を活用したコードレビュー機能と、開発者のコードレビュー体験に注力しています。"
upstream_path: "/handbook/engineering/ai/ai-coding/code-review/"
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
lastmod: "2026-12-11T09:06:47Z"
translated_at: "2026-12-11T13:02:21+00:00"
translator: codex
stale: false
---

## 概要

AI Coding 内の Code Review 組織は、AI を通じてコードレビューをより高速で高品質にすることに注力しています。この組織は、中核となるコードレビューワークフローと AI を活用した Code Review 機能の両方にまたがっており、統一されたチーム構造に向けて取り組んでいます。

この組織には現在、2 つのファンクショナルチームがあります:

1. [Code Review Workflow](workflow/) - 中核となるコードレビューワークフロー機能。Create ステージから AI Coding に移行中です。
1. [DAP Code Review](dap/) - マージリクエスト向けの AI を活用した DAP Code Review 機能。

## 主な情報

| | |
|---|---|
| **Slack チャンネル** | `#g_code-review` |
| **Stage ラベル** | `devops::ai coding` |
| **Group ラベル** | `group::code review` |

## グループメンバー

以下のメンバーは、Code Review グループの常設メンバーです。

{{< team-by-manager-role role="Engineering Manager, Create:Code Review" team="Code Review" >}}

## ステーブルカウンターパート

以下は、他の機能チームに所属する私たちのステーブルカウンターパートです。

{{< engineering/stable-counterparts role="Code Review" manager-role="Engineering Manager, Create:Code Review" >}}

## 業務

### 作業方法 {#how-we-work}

私たちは通常、GitLab 標準の[エンジニアリングワークフロー](/handbook/engineering/workflow/)に従います。チームに連絡するには、該当するプロジェクト（通常は [GitLab](https://gitlab.com/gitlab-org/gitlab)）に Issue を作成し、`~"group::code review"` ラベルと、適切なカテゴリラベル（`~category:code review workflow` または `~category:dap code review`）を付けてください。必要に応じて、上記の Product Manager、Engineering Manager のいずれか、または両方に連絡できます。

急ぎの場合は、Slack の [#g_code-review](https://gitlab.slack.com/archives/g_code-review) にご連絡ください。

毎月 1 日に、次のマイルストーンの[計画用 Issue](https://gitlab.com/gitlab-org/create-stage/-/issues/?sort=created_date&state=opened&label_name%5B%5D=group%3A%3Acode%20review&label_name%5B%5D=Planning%20Issue)が自動的に作成されます。

対応が必要な優先度の高い Issue は、[EM ダッシュボード](https://gitlab.com/gitlab-com/create-stage/code-review-be/-/wikis/Project-Management/EM-dashboard)で追跡します。

### お知らせ用の Issue

チーム内で情報を共有しやすくし、透明性を高めるために、チーム全体へのお知らせには Slack の代わりに Issue を使います。定期配信ではなく、必要なときに作成します。

お知らせ用の Issue には `~Announcements` ラベルを付けます。通常の通知先はバックエンドエンジニアと Engineering Manager です。[お知らせ用 Issue のテンプレート](https://gitlab.com/gitlab-com/create-stage/code-review-be/-/issues/new?description_template=announcement)では、Product Manager やステーブルカウンターパートも通知先に追加できます。

この形式はチームの誰でも利用できます。簡単なお知らせや繰り返しの案内（マイルストーンごとの PTO のリマインダーなど）には、引き続き Slack も使えます。

### 振り返り {#retrospectives}

振り返りを定例で行う代わりに、チームで話し合いたい具体的なテーマがあるときに、その都度、振り返り用の Issue を作成します。
この方法を採用した背景は [#261](https://gitlab.com/gitlab-com/create-stage/code-review-be/-/work_items/261)に記載しています。

インシデントが発生したとき、プロジェクトが終了したとき、作業を遅らせるプロセスに気づいたときなど、話し合いたいことがあれば、チームの誰でも振り返り用の Issue を作成できます。
Issue にはテーマ、いくつかの質問、回答期限を記載します。
