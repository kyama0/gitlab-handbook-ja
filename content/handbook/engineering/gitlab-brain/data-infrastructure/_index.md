---
title: "Data Infrastructure"
description: "GitLab のデータストアとデータ移動を内部サービスとして運用します。ここにあるすべてのシステムには、SLO、キャパシティ、コスト、アップグレードに責任を持つオーナーがいます。"
upstream_path: /handbook/engineering/gitlab-brain/data-infrastructure/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-05T08:11:49+00:00"
translator: codex
stale: false
---

## 担当範囲 {#scope}

Data Infrastructure は、[GitLab Brain](/handbook/engineering/gitlab-brain/) セクションのステージの 1 つです。私たちは、GitLab のデータストアとデータ移動を内部サービスとして運用します。各システムには、SLO、キャパシティ、コスト、アップグレードに責任を持つオーナーがいます。私たちはプロダクトのクエリやビジネスロジックを記述しません。[Event Platform](/handbook/engineering/gitlab-brain/event-platform/)がこのレイヤーに書き込み、[GitLab Intelligence](/handbook/engineering/gitlab-brain/intelligence/)がここから読み取ります。

私たちは **Data Insights Platform (DIP)** を運用しています。このステージは以前 Platform Insights グループの一部だったため、リポジトリ、ランブック、ダッシュボード、古いドキュメントでは、チームの名称としても DIP がよく使われています。

## グループ {#groups}

このステージには 2 つのグループがあります。

### Data Storage {#data-storage}

このグループは [ClickHouse](#clickhouse-datastore)をはじめとする GitLab の分析用データストアを運用します。複雑なサブシステムを扱うグループとして、限られた領域に深い専門知識を持っています。SLO、キャパシティ、コスト、アップグレードを担い、プロダクトのクエリやビジネスロジックには関与しません。また、GitLab アプリケーションがこれらのデータストアから読み取る経路となる [Query API](/handbook/engineering/architecture/design-documents/data_insights_platform_querying_api/)の中核部分を運用します。最初の利用者は [Intelligence Engine](/handbook/engineering/gitlab-brain/intelligence/#intelligence-engine)です。

### Messaging & Replication {#messaging--replication}

このグループはデータの転送経路を運用します。[NATS JetStream](/handbook/engineering/architecture/design-documents/data_insights_platform/)は、すべてのイベントと変更が通るメッセージング基盤です。[Siphon](/handbook/engineering/architecture/design-documents/siphon/)は、GitLab の[トランザクションデータベース](/handbook/engineering/data-engineering/database-excellence/)から Data Storage へのレプリケーションと変更データキャプチャ（CDC）を担います。プロデューサーは [Event Platform](/handbook/engineering/gitlab-brain/event-platform/)の取り込み処理を通じて書き込みます。下流のすべてのシステムは、共通の公表された遅延値を基準に、ここからデータを読み取ります。

## 責任の分担 {#what-we-own}

| | 内容 |
|---|---|
| 私たちが担当 | Siphon と NATS、ClickHouse と分析用データストア、[Query API](/handbook/engineering/architecture/design-documents/data_insights_platform_querying_api/)の中核部分（サービス、物理テーブル、公開するオントロジーを含む）、およびすべてのデプロイ形態（GitLab.com、Dedicated、Self-Managed、Cells）で稼働する DIP と Siphon。 |
| 他チームと分担 | Query API の設計とドメイン定義。[Intelligence Engine](/handbook/engineering/gitlab-brain/intelligence/#intelligence-engine) などの利用チームが、Query API でどのような問いに答えられるようにするか、その設計に関わり、各機能チームが Query API 上に構築する GraphQL API と REST API を担当します。GitLab モノリス内の ClickHouse ツール（ClickHouse クライアント、ClickHouse データベーススキーマ、マイグレーションフレームワーク）は、GitLab Intelligence および [ClickHouse メンテナー](https://gitlab.com/groups/gitlab-org/maintainers/clickhouse/-/group_members)と共同で担当します。サードパーティーデータ用のプラットフォームは Event Platform および Intelligence Integrations と共同で担当します。 |
| 当面は私たちが担当 | エラートラッキング、アラート、インシデント、オンコールスケジュール、ステータスページなど、Platform Insights と Observability から引き継いだ Rails 機能。それぞれの機能が Cells に対応するか、削除されるか、他チームに引き継がれるまで担当します。 |
| 他チームが担当 | ダッシュボード、Data Analyst Agent、GLQL、集計エンジン、セマンティックレイヤー（GitLab Intelligence）、取り込み処理とデータ契約（Event Platform）、Knowledge Graph（Orbit）。これらのチームは私たちのサービスの利用者です。 |

## 重点項目 {#focus}

- すべてのデプロイ形態で DIP と Siphon を一般提供し、SLO、担当者を指定して呼び出すアラート、SRE に引き渡せる水準のランブックを整備します。
- Cells 上で ClickHouse と DIP を稼働させ、Siphon、NATS、ClickHouse はそれぞれのセル内で完結させます。
- GitLab Intelligence、Orbit、Usage Billing、Analytics Instrumentation のすべてに共通するデータ鮮度を公表します。
- Snowplow パイプラインを DIP に移行し、重複する読み書きの経路を廃止します。
- サードパーティーデータを扱うためにプラットフォーム側が担うランタイム、コネクターの書き込み契約、データの受け入れ領域を整備します。

### R&D の優先事項における私たちの仕事の位置付け {#where-our-work-sits-in-the-rd-priorities}

私たちは R&D の優先区分に照らして業務に優先順位を付けます。私たちが運用するプラットフォームは、次の 3 区分すべてを支えています。

- **Foundational 1：** Cells。Siphon、NATS、ClickHouse、そして私たちが引き継いだ Rails 機能は、すべてのセルで動作する必要があります。
- **Revenue 1：** DIP 上で動作する収益化のための利用状況レポートと、Siphon、NATS、ClickHouse を通じて GitLab データを読み取る GitLab Orbit。
- **Strategic 1：** GitLab Platform の基本要素の 1 つであるイベント処理と、受け入れられた変更 1 件あたりのコストを含む分析。どちらも、このステージが転送・保存するデータに依存しています。

どの優先区分にも該当しない業務には、これらの区分に人員を配置してから着手します。

私たちの活動方針、優先事項、オンボーディングについては、[社内ハンドブック](https://internal.gitlab.com/handbook/engineering/data-engineering/analytics-platform/analytics-data-infrastructure/)（社内限定）に記載しています。長期的な方向性については、[Data Insights Platform の今後の方針](https://gitlab.com/groups/gitlab-org/analytics-section/-/work_items/19)を参照してください。

## プラットフォーム内のデータの流れ {#how-data-moves-through-the-platform}

イベントは Event Platform の取り込み処理を、Postgres の変更は Siphon を経由し、どちらも NATS を通って ClickHouse に入ります。GitLab Intelligence は私たちが運用する Query API を通じてこれらを読み取ります。図で強調表示した枠が私たちの担当です。

```mermaid
flowchart LR
    subgraph EV["Event path (Event Platform)"]
        ES[Event sources] --> ING[Ingesters]
    end

    subgraph CD["CDC path (Data Infrastructure)"]
        PG[(PostgreSQL)] --> SP[Siphon producer]
    end

    ING --> NATS[[NATS JetStream]]
    SP --> NATS
    NATS --> ENR[Enricher and exporters]
    NATS --> SC[Siphon consumer]
    ENR --> CH[(ClickHouse)]
    SC --> CH
    CH --> QA[Query API]
    QA --> RAILS[GitLab Rails]
    RAILS --> PROD[Dashboards and Data Analyst Agent]

    classDef ours stroke-width:3px
    class SP,NATS,SC,CH,QA ours
```

## チーム {#team}

| 役職 | チームメンバー |
|---|---|
| Engineering Manager | {{< member-by-gitlab "sripagidi" >}} |

### チームメンバー {#team-members}

| チームメンバー | 役職 |
|---|---|
| Arun Sori | Staff Backend Engineer、Tech Lead |
| Patrick Taylor | Senior Staff Software Engineer |
| Nikhil Erkimutt | Senior Backend Engineer |
| Appunni Mohanan | Senior Backend Engineer |
| Ankit Bhatnagar | Principal Engineer、DIP の Tech Lead |
| Adam Hegyi | Principal Engineer、Siphon と ClickHouse の Tech Lead |

## 私たちの働き方 {#how-we-work}

私たちは GitLab の[運営原則](/handbook/company/operating-principles/)である「品質を伴うスピード」「当事者意識」「顧客の成果」に沿って業務を進めます。

- **私たちはプラットフォームチームです。** 利用チームは自分たちのプロダクトを担当し、私たちはその基盤を担当します。私たちの期限は、利用チームのマイルストーンで決まります。
- **信頼性を最優先します。** 緊急の阻害要因や、インシデント、利用チームのリリースなど全社レベルの P1 事項には、計画済みの作業より先に対応します。計画済みの作業には影響度と期限に応じて優先順位を付けます。
- **自分たちが運用するシステムには、オンコールも含めて責任を持ちます。** 各システムには SLO、キャパシティ、コスト、アップグレードに責任を持つオーナーがいます。呼び出しを伴うアラートはすべて、あらかじめ指定した担当者に届きます。サービスがエラーバジェットを使い切った場合は、機能開発よりも信頼性の改善を優先します。
- **コードを書くのはエージェントです。** FY28（2027 年 2 月）からは、コードを手で編集する代わりに、エージェントを使ってソフトウェアを作成、テスト、改善します。タスクは丸ごと委任します。私たちが成果、制約、受け入れ基準を決め、次の確認時点まではエージェントに作業を任せます。リリースするものの設計、品質、セキュリティ、信頼性には引き続きエンジニアが責任を持ちます。EM もエージェントを使って、私たちのコードに改善を加えてリリースします。
- **エンジニアは自分の仕事の DRI です。** 現在のマイルストーンから作業を選び、関係者が進捗を問い合わせずに済むよう、エピックを最新の状態に保ちます。
- **リスクに応じてレビューします。** 私たちは R&D のリスクベースのレビューモデルを使います。低リスクの変更は、自動チェックに合格し、Duo の未解決の指摘がなくなればマージします。中リスクの変更には人間のレビュアーが 1 人、高リスクの変更にはさらに、独立した 2 人目のレビュアーが必要です。SOX の対象リポジトリでは、所定のレビューを引き続き実施します。
- **サービスはモジュール化しています。** DIP は GitLab モノリスとは別にデプロイするサービスです。

私たちは [GitLab Brain](/handbook/engineering/gitlab-brain/#how-we-work)のプロセスに従って計画を立てます。日々の業務、アクセス、オンコールについては、[社内ハンドブック](https://internal.gitlab.com/handbook/engineering/data-engineering/analytics-platform/analytics-data-infrastructure/)（社内限定）に記載しています。

## ClickHouse データストア {#clickhouse-datastore}

分析機能では、大量のデータを扱い、高頻度の挿入を処理する必要があります。Postgres や Redis はこうした要件には適していません。[ClickHouse](https://github.com/ClickHouse/ClickHouse)は、大量の行を効率よく絞り込み、集計し、合計を求められるオープンソースの列指向データベースです。GitLab では、これらの機能の標準データストアとして使っています。GitLab の構成で Postgres や Redis を置き換えることは想定していません。

GitLab.com では ClickHouse Cloud を使用します。分析用の ClickHouse サービスには、Siphon が Postgres からデータを取り込み、モノリスが一部のデータを定期的に同期し、DIP がイベントをエクスポートします。定期同期は従来の経路であり、今後 NATS と DIP に移行します。サーバーは ClickHouse Cloud が管理し、SLO、キャパシティ、コスト、アップグレードには私たちが責任を持ちます。現在、ClickHouse の [Cells](/handbook/engineering/infrastructure-platforms/tenant-scale/cells-infrastructure/)への導入を進めています。

詳しくは、[ClickHouse Datastore Working Group](/handbook/company/working-groups/clickhouse-datastore/)および [GitLab における ClickHouse](https://docs.gitlab.com/development/database/clickhouse/clickhouse_within_gitlab/)を参照してください。

## プロジェクト {#projects}

| プロジェクト | 概要 |
|---|---|
| [DIP コア](https://gitlab.com/gitlab-org/analytics-section/platform-insights/core) | Data Insights Platform。取り込み処理、エンリッチャー、エクスポーター、Query API の DIP 側の実装を 1 つの Go バイナリにまとめています |
| [Siphon](https://gitlab.com/gitlab-org/analytics-section/siphon) | Postgres CDC のプロデューサーとコンシューマー |
| [レプリケーション対象のテーブル](https://gitlab.com/gitlab-org/gitlab/-/tree/master/db/siphon/tables) | Siphon が複製する Postgres テーブルを定義します。GitLab の各リリースに含まれます |
| [DIP のランブック](https://gitlab.com/gitlab-com/runbooks/-/tree/master/docs/data-insights-platform)と [Siphon のランブック](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/siphon/README.md) | プラットフォームの運用方法 |

設計ドキュメントは、[Data Insights Platform](/handbook/engineering/architecture/design-documents/data_insights_platform/)、[Siphon](/handbook/engineering/architecture/design-documents/siphon/)、[Query API](/handbook/engineering/architecture/design-documents/data_insights_platform_querying_api/)、[Siphon と DIP によるリアルタイム分析](/handbook/engineering/architecture/design-documents/analytics_with_siphon_data_insights_platform/)を参照してください。

## 私たちへの相談・依頼 {#working-with-us}

- Slack チャンネル [#g_analytics_platform_insights](https://gitlab.slack.com/app_redirect?channel=g_analytics_platform_insights)（社内限定）
- DIP に関する質問は [#data-insights-platform](https://gitlab.slack.com/app_redirect?channel=data-insights-platform)、Siphon に関する質問は [#f_siphon](https://gitlab.slack.com/app_redirect?channel=f_siphon)（社内限定）
- [platform-insights/general](https://gitlab.com/gitlab-org/analytics-section/platform-insights/general/-/issues)で Issue を作成してください。
