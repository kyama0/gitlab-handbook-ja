---
title: "Event Platform"
description: "GitLab でイベントが発生してから、安全にキューに格納されるまでを担当します。対象は計装、取り込み、イベントが満たすべき契約です。"
upstream_path: /handbook/engineering/gitlab-brain/event-platform/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-05T08:11:49+00:00"
translator: codex
stale: false
---

## 担当範囲 {#scope}

Event Platform は、[GitLab Brain](/handbook/engineering/gitlab-brain/) セクションのステージの 1 つです。GitLab のどこかでイベントが発生してから、そのイベントが安全にキューに格納されるまでを、このステージが担当します。具体的には、アプリケーションへの計装、取り込み処理の運用、イベントが満たすべき契約の定義です。イベントが [Data Infrastructure](/handbook/engineering/gitlab-brain/data-infrastructure/)のデータ移動レイヤーに到達した後は、そのステージが引き継いで転送します。

## グループ {#groups}

このステージには 4 つのグループがあります。

### Events Instrumentation {#events-instrumentation}

内部イベント、計装 SDK、収集バックエンドを担当します。このグループのプロセスと参考資料は、[Analytics Instrumentation](/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/)のページに記載しています。

### Event Ingestion {#event-ingestion}

このグループは、プロデューサーが生成するイベントをメッセージキューに取り込みます。対象は Snowplow と CloudEvents の取り込み処理、およびサードパーティーとの連携です。キュー自体は Data Infrastructure の [Messaging & Replication](/handbook/engineering/gitlab-brain/data-infrastructure/#messaging--replication)が担当し、このグループがそこに書き込みます。

### Ontology & Data Contracts {#ontology--data-contracts}

Iglu スキーマ、オントロジー、イベントの分類体系、SDK 契約を担当します。このグループの役割は承認の窓口になることではなく、他のチームが自力で作業を進められるようにすることです。そのためにリンター、CI チェック、テンプレートを提供します。このグループでレビュー待ちの列ができるようなら、進め方に問題があります。

### Cost Attribution {#cost-attribution}

利用量とコストを結び付けるモデルを担当します。

## チーム {#team}

| 役職 | チームメンバー |
|---|---|
| Engineering Manager | {{< member-by-gitlab "abilgi" >}} |

### チームメンバー {#team-members}

{{< team-by-manager-slug "abilgi" >}}

## 私たちへの相談・依頼 {#working-with-us}

- Slack チャンネル [#g_analytics_analytics_instrumentation](https://gitlab.slack.com/app_redirect?channel=g_analytics_analytics_instrumentation)（社内限定）
