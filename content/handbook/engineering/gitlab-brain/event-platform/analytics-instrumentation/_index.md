---
title: Analytics Instrumentation グループ
description: "Analytics Instrumentation グループは、GitLab の各プロジェクトで機能を強化し、プライバシーを重視したプロダクト分析を実装します。"
upstream_path: /handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-05T08:13:59+00:00"
translator: codex
stale: false
---

## 私たちの役割 {#what-we-do}

Analytics Instrumentation は、GitLab の各チームがプライバシーに配慮してプロダクトの利用状況データを収集できるよう、ツールを開発しています。
対象は内部イベント、請求イベント、Service Ping です。

私たちの活動方針とロードマップは、[社内ハンドブック](https://internal.gitlab.com/handbook/engineering/data-engineering/analytics-platform/analytics-instrumentation/)（社内限定）に記載しています。

## 私たちの働き方 {#how-we-work}

私たちは GitLab の[運営原則](/handbook/company/operating-principles/)である「品質を伴うスピード」「当事者意識」「顧客の成果」に沿って業務を進めます。

仕事の進め方は、社内ハンドブックの [Analytics Instrumentation の働き方](https://internal.gitlab.com/handbook/engineering/data-engineering/analytics-platform/analytics-instrumentation/how-to/how-we-work/)（社内限定）に記載しています。
ボード、ワークフローの各段階、ウェイト、ラベル、測定対象については、このページを唯一の正式な情報源としています。

## 問い合わせ先 {#how-to-reach-us}

質問がある場合は、まず Analytics Instrumentation グループの Product Manager に @ メンションするか、グループの Issue ボードで Issue を作成してください。

## 担当業務 {#responsibilities}

### 内部イベント {#internal-events}

私たちは、GitLab の各サービスでプロダクトの利用イベントを計測するためのツールを提供しています。「内部イベント」と呼ぶこの仕組みでは、基盤として [Snowplow のイベント収集インフラストラクチャ](https://snowplow.io/)を利用します。
計測対象のイベントはすべて[メトリクス辞書](https://metrics.gitlab.com/snowplow)で確認できます。
イベントは各領域に固有のため、作成と保守は各エンジニアリンググループが担当します。Analytics Instrumentation では、ペアプログラミングやコードレビューを通じて随時支援しています。

私たちは [Monte Carlo のアラートと Tableau のダッシュボード](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/monitoring_troubleshooting/#snowplow)を使って、内部イベントの稼働状況を継続的に監視しています。

#### Analytics Instrumentation のエージェントとフロー {#analytics-instrumentation-agents-and-flows}

私たちは、各エンジニアリンググループによる内部イベント計装の計画、実装、レビューを支援するために、GitLab Duo Agent Platform のエージェントとフローを保守しています。
各エージェントとフローの役割や起動方法は、[Analytics Instrumentation のエージェントとフロー](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/reference/agents-and-flows/)を参照してください。

### 請求イベント {#billing-events}

GitLab の各サービスが内部イベントの仕組みを通じて請求イベントも送信できるよう、ツールを提供しています。詳しくは [Usage Billing のドキュメント](https://docs.google.com/document/d/1uJXz4PaRysMPS6yAo8V9W_gOFp4qb27a-q0VYGz1-04/edit?tab=t.0#heading=h.wgt8cuxlxai7)を参照してください。

### Service Ping のメトリクス {#service-ping-metrics}

私たちは、SaaS と Self-Managed のインスタンスで毎週動作する、信頼性の高い [Service Ping](https://docs.gitlab.com/ee/development/internal_analytics/service_ping/)の提供に責任を持ちます。Service Ping のデータを自社のデータウェアハウスに届けられるよう、メトリクス収集のツールと自動化を担当します。
メトリクスは各領域に固有のため、作成と保守は各エンジニアリンググループが担当します。Analytics Instrumentation では、ペアプログラミングや[オフィスアワー](https://docs.google.com/document/d/13GHTIfaPTHKh_eYXAhhCyYHHisZQvKlVNqhlo6EyqbE)を通じて随時支援しています。
すべてのメトリクスの一覧は [metrics.gitlab.com](https://metrics.gitlab.com/)で確認できます。

特定のメトリクスやその定義・実装については、そのメトリクスを担当するグループの Product Manager に問い合わせてください。メトリクスの[データカテゴリー](/handbook/legal/privacy/customer-product-usage-information/)、xMAU メトリクスに該当するかどうか、担当グループなどは、[メトリクス辞書](/handbook/product/product-processes/analytics-instrumentation-guide/)で確認できます。
私たちは [Monte Carlo のアラートと Tableau のダッシュボード](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/monitoring_troubleshooting/#monitoring-1)を使って、Service Ping の稼働状況を継続的に監視しています。

### プロジェクト {#projects}

GitLab のメインのコードベースに携わるほか、私たちは次の主要なプロジェクトを保守しています。

1. [Version App](https://gitlab.com/gitlab-org/gitlab-services/version.gitlab.com)
1. [メトリクス辞書](https://gitlab.com/gitlab-org/analytics-section/analytics-instrumentation/metric-dictionary)と [Growth グループのメトリクス辞書](https://gitlab.com/gitlab-org/growth/product-intelligence/metric-dictionary)。
1. [Snowplow の仮名化](https://gitlab.com/gitlab-org/analytics-section/analytics-instrumentation/snowplow-pseudonymization)
1. [GitLab 用 Iglu スキーマリポジトリ](https://gitlab.com/gitlab-org/iglu)

## チームメンバー {#team-members}

以下は Analytics Instrumentation グループの常任メンバーです。

{{< engineering/stable-counterparts role="Analytics.+Analytics.Instrumentation" >}}

## エラーバジェット {#error-budget}

私たちは、イベントを追跡するために、`service_ping` 機能の [UsageData API エンドポイント](https://docs.gitlab.com/ee/administration/settings/usage_statistics.html)を保守しています。そのため、[エラーバジェットの消費状況](/handbook/engineering/error-budgets/)を監視する必要があります。

バジェットの消費状況を調べるには、Analytics Instrumentation の Grafana ダッシュボードで[概要](https://dashboards.gitlab.net/d/stage-groups-analytics_instrumentation?orgId=1)と[詳細](https://dashboards.gitlab.net/d/stage-groups-detail-analytics_instrument?orgId=1)を確認してください。また、Kibana で `service_ping` 機能に絞り込むと、バジェットを消費したリクエストを確認できます。[Kibana ビューの例](https://log.gprd.gitlab.net/goto/8e82ff10-ecb8-11ec-8656-f5f2137823ba)を参照してください。

バジェットの消費量は、Apdex の目標を満たさなかったリクエストやエラーで失敗したリクエストの割合に応じて決まります。目標をどれだけ超過したかは計算に影響しません。たとえば、あるエンドポイントのリクエスト処理時間の目標が 1 秒の場合、処理時間を 10 秒から 5 秒に短縮しても、バジェットの消費状況は改善しません。

## インシデント {#incidents}

インシデント対応の手順は、[社内ハンドブック](https://internal.gitlab.com/handbook/engineering/data-engineering/analytics-platform/analytics-instrumentation/)（社内限定）に記載しています。

## 不在時の業務引き継ぎ {#out-of-office-coverage-process}

不在時の業務を引き継ぐ手順があれば、休みに入る準備で「何もかも覚えておく」負担を減らせます。この手順に沿って、休みの前に終えるべき作業を整理し、チームが円滑に業務を続けられるようにします。

[Analytics Instrumentation プロジェクト](https://gitlab.com/gitlab-org/analytics-section/analytics-instrumentation/internal/-/issues/new?issuable_template=out_of_office_coverage_template)で [`out_of_office_coverage_template`](https://gitlab.com/gitlab-org/analytics-section/analytics-instrumentation/internal/-/blob/master/.gitlab/issue_templates/out_of_office_coverage_template.md)を使って新しい Issue を作成してください。

## オンボーディング {#onboarding}

Analytics Instrumentation の各チームでは、新しいチームメンバー全員に、分析ツールに慣れるためのオンボーディング用 Issue を用意しています。新しく加わった方は、`engineer_onboarding` テンプレートを使って [gitlab-org/analytics-section/analytics-instrumentation/internal プロジェクト](https://gitlab.com/gitlab-org/analytics-section/analytics-instrumentation/internal/-/issues)で自分のオンボーディング用 Issue を作成してください。

## クイックリンク {#quick-links}

| リソース | 説明 |
|-----------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------|
| [内部アナリティクスのドキュメント](https://docs.gitlab.com/ee/development/internal_analytics/) | GitLab で内部アナリティクスの計装を行う方法 |
| [Analytics Instrumentation の監視とトラブルシューティング](monitoring_troubleshooting.html) | Analytics Instrumentation のインフラストラクチャの問題を調査する方法 |
| [Analytics Instrumentation のインフラストラクチャ](infrastructure.html) | 私たちが運用するインフラストラクチャの概要 |
| [内部イベントのデータフロー](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/internal-events-data-flows/) | デプロイ形態ごとの内部データフローの説明 |
| [Service Ping のデータフロー](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/service-ping-data-flows/) | デプロイ形態ごとの Service Ping のデータフローの説明 |
| [Service Ping ガイド](https://docs.gitlab.com/ee/development/internal_analytics/service_ping/) | Service Ping の実装ガイド |
| [プライバシーポリシー](https://about.gitlab.com/privacy/) | 収集するデータとその取り扱いを定めた私たちのプライバシーポリシー |
