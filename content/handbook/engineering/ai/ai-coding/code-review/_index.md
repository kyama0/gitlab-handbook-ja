---
title: "AI Coding：Code Review"
description: "AI Coding 内の Code Review 組織。AI を活用したコードレビュー機能と、開発者のコードレビュー体験に注力しています。"
upstream_path: "/handbook/engineering/ai/ai-coding/code-review/"
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
lastmod: "2026-12-14T18:04:39Z"
translated_at: "2026-12-15T06:08:50+09:00"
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

## メトリクスと KPI {#metrics-and-kpis}

### 可用性とパフォーマンスの監視 {#monitoring-availability-and-performance}

Code Review グループは、一部の API エンドポイントとコントローラーアクションの可用性とパフォーマンスを維持する責任を負います。具体的には、エラーや 500 応答を返さず、レイテンシが目標値を下回る状態を維持します。

#### 可用性ダッシュボード {#availability-dashboards}

私たちは、エラーバジェットや機能の利用者に影響する問題を監視・特定するために、以下のダッシュボードを使用します。

- [(Grafana) Code Review: group error budget detail](https://dashboards.gitlab.net/d/stage-groups-detail-code_review)（社内のみ）
- [(Sentry) Code Review Workflow - Users experiencing errors](https://new-sentry.gitlab.net/organizations/gitlab/dashboard/27/?dataset=events&project=3&statsPeriod=24h)（社内のみ）
- [(Sentry) MR Homepage - Users experiencing errors](https://new-sentry.gitlab.net/organizations/gitlab/dashboard/33)（社内のみ）

根本原因分析のために、サイト全体やインフラの不安定性が問題を引き起こしていないかを以下の方法で確認します。

- 他のステージグループでも同じ apdex / エラーパターンが見られないか確認: [stage groups](https://dashboards.gitlab.net/dashboards/f/stage-groups/stage-groups)
- 影響を見るためにシステム別のダッシュボードを確認:
  - [sidekiq: Overview](https://dashboards.gitlab.net/d/sidekiq-main/sidekiq3a-overview)
  - [sidekiq: Shard detail](https://dashboards.gitlab.net/d/sidekiq-shard-detail/sidekiq3a-shard-detail)
- [gitlab-com/gl-infra/production/-/issues](https://gitlab.com/gitlab-com/gl-infra/production/-/issues?sort=created_date&state=opened&first_page_size=100)で最近のインシデントを検索

#### 監視の自動化 {#monitoring-automation}

私たちの機能カテゴリーに影響するイベントのアラートは、Slack チャンネル [#g_create_code-review_alerts](https://gitlab.enterprise.slack.com/archives/C082E78PJJK)に投稿されます。

- Prometheus SLO 違反アラート（[設定](https://gitlab.com/gitlab-com/runbooks/-/blob/aab93b33baa1da414f4d03454f887c78d7222463/services/teams.yml#L253-262)）
- ユーザーがエラーに遭遇していることを示す Sentry アラート:
  - すべての Code Review Workflow エラー（[設定](https://new-sentry.gitlab.net/organizations/gitlab/alerts/rules/details/9)）
  - MR ホームページ API エラー（[設定](https://new-sentry.gitlab.net/organizations/gitlab/alerts/rules/details/16)）

毎週月曜日には、過去 1 週間の 7 日エラーバジェットが [#g_create_code-review](https://gitlab.enterprise.slack.com/archives/C01EMBKS5DW)に自動的に投稿されます。

以下のデータベース関連の問題については、Issue が自動で作成されます。

- [テーブルの成長異常](https://gitlab.com/gitlab-com/gl-infra/capacity-planning-trackers/gitlab-com/-/issues/?state=opened&label_name%5B%5D=anomaly&label_name%5B%5D=group%3A%3Acode_review)
- [テーブルサイズが上限に近づく / 超えている](https://gitlab.com/gitlab-org/gitlab/-/issues/?state=opened&label_name%5B%5D=database%3A%3Atable%20size&label_name%5B%5D=group%3A%3Acode%20review)

#### パフォーマンスダッシュボード {#performance-dashboards}

エンドポイント / アクションでグループ化し、P90（遅い順）でソートされた Kibana ダッシュボード:

- [Create::Code Review Controller Actions](https://log.gprd.gitlab.net/app/visualize#/edit/f21d2820-8643-11eb-966b-2361593353f9?_g=(filters%3A!()%2CrefreshInterval%3A(pause%3A!t%2Cvalue%3A0)%2Ctime%3A(from%3Anow-7d%2Cto%3Anow)))（社内のみ）
- [Create::Code Review: API Endpoints](https://log.gprd.gitlab.net/app/visualize#/edit/89f9a6f0-8644-11eb-a990-d72c312ff8e9?_g=(filters%3A!()%2CrefreshInterval%3A(pause%3A!t%2Cvalue%3A0)%2Ctime%3A(from%3Anow-7d%2Cto%3Anow)))（社内のみ）
- [Create::Code Review: Sidekiq Workers](https://log.gprd.gitlab.net/goto/b73a4a65e136eeedfa00b404a009e31f)（社内のみ）

Grafana ダッシュボード:

- [general: Application SLI Violations](https://dashboards.gitlab.net/d/general-application-sli-violations/general3a-application-sli-violations?orgId=1&from=now-1h&to=now&timezone=utc&var-PROMETHEUS_DS=mimir-gitlab-gprd&var-environment=gprd&var-environment-2=gprd&var-stage=main&var-product_stage=$__all&var-stage_group=code_review&var-component=$__all): エンドポイントごとの apdex とエラー率
- [stage-groups: Code Review: Group dashboard](https://dashboards.gitlab.net/d/stage-groups-code_review/stage-groups-group-dashboard-create-code-review?orgId=1): 各アクションやエンドポイントのより詳細な情報

AI 機能の監視に特化したダッシュボードもあります: [Create: Code Review: AI Features](https://log.gprd.gitlab.net/app/dashboards#/view/f959393c-82c1-4b69-a4d3-2446aab9476c?_g=(refreshInterval%3A(pause%3A!t%2Cvalue%3A60000)%2Ctime%3A(from%3Anow-7d%2Cto%3Anow)))（社内のみ）。このダッシュボードは Code Review の AI 機能のパフォーマンスを監視しており、特に Sidekiq と GraphQL の操作の P50（中央値）の所要時間を追跡します。
