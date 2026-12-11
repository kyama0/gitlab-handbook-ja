---
title: "GitLab における ClickHouse の使用"
status: proposed
creation-date: "2023-02-02"
authors: [ "@nhxnguyen" ]
coach: "@grzesiek"
approvers: [ "@dorrino", "@nhxnguyen" ]
owning-stage: "~devops::data stores"
participating-stages: ["~section::ops", "~section::dev"]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/clickhouse_usage/"
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
translated_at: "2026-12-11T13:03:53+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T11:55:09-06:00"
---


{{< engineering/design-document-header >}}


## 概要

[ClickHouse](https://clickhouse.com/) はオープンソースの列指向データベース管理システムです。大量の行にわたる効率的なフィルタリング、集計、集計演算が可能です。FY23 に、GitLab は ObservabilityとAnalyticsなどのビッグデータと書き込みが多い要件を持つ機能の標準データストアとして ClickHouse を選択しました。このブループリントは[ClickHouse ワーキンググループ](../../../../company/working-groups/clickhouse-datastore/)の成果物です。GitLab での ClickHouse 採用のハイレベルなブループリントとして機能し、特定の ClickHouse 関連の技術的課題に対応する他のブループリントを参照しています。

## 動機

FY23-Q2 に、Monitor:Observability チームはエラートラッキングや他のオブザービリティ機能のデータを保存・クエリするための [ClickHouse データプラットフォーム](https://gitlab.com/groups/gitlab-org/-/epics/7772)を開発・出荷しました。他のチームも現在または計画中のアーキテクチャに ClickHouse を組み込み始めています。製品開発チーム全体での ClickHouse への関心の高まりを踏まえると、ClickHouse を使用した機能開発の一貫した戦略を持つことが重要です。これにより、チームが ClickHouse をより効率的に活用できるようになり、SaaS とセルフマネージドのお客様向けにこの機能を効果的に維持・サポートできるようになります。

### ユースケース

GitLab の多くの製品チームが、新機能の開発や既存機能のパフォーマンス改善において ClickHouse を検討しています。

ClickHouse ワーキンググループの開始時に、[既存および潜在的なユースケースをドキュメント化](https://gitlab.com/groups/gitlab-com/-/epics/2075#use-cases)し、すべての DevSecOps ステージグループのチームから ClickHouse への関心があることを確認しました。

### 目標

ClickHouse はすでに GitLab での使用に選択されているため、現在の主な目標は GitLab 全体での ClickHouse の採用を成功させることです。この目標を製品開発ワークフローの異なるフェーズに分解すると便利です。

1. 計画: 開発チームが ClickHouse が自分の機能に適しているかどうかを理解しやすくします。
1. 開発とテスト: ClickHouse バックエンドの機能を開発するためのベストプラクティスとフレームワークをチームに提供します。
1. リリース: SaaS とセルフマネージド向けの ClickHouse バックエンド機能をサポートします。
1. 改善: ClickHouse の使用を成功裏にスケールさせます。

### 非目標

この設計書では、個々の機能や各機能の ClickHouse スキーマは扱いません。それらは機能ごとの設計ドキュメントに記載します。

### 製品ロードマップ

#### FY24 H2（過去）

FY24 Q2 に、開発中の複数の機能をサポートするために GitLab.com と ClickHouse の統合作業を開始しました（[Issue](https://gitlab.com/gitlab-com/www-gitlab-com/-/issues/34299) を参照）。セルフマネージドインスタンスのコストと管理要件が不明確なため、現時点ではセルフマネージドとの統合には進みませんでした。この近期実装はセルフマネージドユーザーへの指針のためのベストプラクティスと戦略の開発に使用されます。また、早期に ClickHouse をオンボードしたいセルフマネージドインスタンスに対する推奨事項を継続的に形成します。FY24 Q3 時点で ClickHouse は GitLab.com で使用可能になっています。

#### FY25 H1（過去） {#fy25-h1-past}

GitLab.com で ClickHouse を自分たちで管理するためのベストプラクティスを確立した後、[Elasticsearch に対するアプローチ](https://docs.gitlab.com/ee/integration/advanced_search/elasticsearch.html#install-elasticsearch-or-aws-opensearch-cluster)と同様に、Self-Managed インスタンスで ClickHouse を自ら運用したい利用者に向けて、GitLab がサポートする推奨構成の案内を始めました。

#### 現状 {#current-state}

- ClickHouse は Self-Managed インスタンスで一般提供されています。GitLab Dedicated ではベータ版として提供されており、対応リージョンの対象テナントでは [ClickHouse Cloud をプロビジョニングできます](https://docs.gitlab.com/subscriptions/gitlab_dedicated/#clickhouse-cloud)。[GitLab Orbit](https://docs.gitlab.com/orbit/) などの機能には ClickHouse が必要です。
- [Siphon](../siphon/) は NATS を介して PostgreSQL から ClickHouse にデータを複製します。GitLab.com では一般提供されており、GitLab Dedicated のテナントへの展開が進んでいます。
- [Data Insights Platform](../data_insights_platform/) は、イベントを ClickHouse に取り込むための抽象化を提供します。アプリケーションからの読み取りには [Query API](../data_insights_platform_querying_api/) を推奨します。
- GitLab Brain の [Data Infrastructure](/handbook/engineering/gitlab-brain/data-infrastructure/) ステージが、SLO、キャパシティ、コスト、アップグレードを含む ClickHouse の運用を担当します。

#### Act 2 の優先事項 {#act-2-priorities}

Act 2 の R&D 優先事項に基づき、ClickHouse 関連の作業には、それぞれが支える区分に応じて優先順位を付けます。

- **Foundational 1：** Cells 上での ClickHouse の運用。
- **Revenue 1：** 収益化に必要な利用状況レポートと、ClickHouse から GitLab データを読み取る GitLab Orbit。
- **Strategic 1：** DORA や VSA 形式のレポート、受け入れられた変更 1 件あたりのコストを含む Analytics と、Eventing プリミティブ。

ClickHouse の当初の用途の 1 つだった従来の GitLab Observability 機能（GitLab Observability Backend でのトレーシング、ログ、メトリクス）は対象範囲から外れ、[手放した Analytics カテゴリーの廃止計画](https://gitlab.com/groups/gitlab-org/-/epics/17195)に沿って削除が進んでいます。

#### 長期

セルフマネージドユーザーのコスト増加を最小限に抑えて管理が容易な ClickHouse のパッケージ化されたリファレンスバージョンに向けて取り組みます。ClickHouse の管理についてユーザーに確実に指示し、使用に対する正確なコストを提供できるようになるはずです。これにより、いかなる機能も ClickHouse に依存でき、エンドユーザーへのエクスポージャーを低下させません。

## ベストプラクティス

ClickHouse を使用したパフォーマンス、セキュリティ、スケーラブルな機能開発のためのベストプラクティスとガイドラインは、[ClickHouse 開発者向けドキュメント](https://docs.gitlab.com/ee/development/database/clickhouse/index.html)に記載されています。

## コストと保守分析

ClickHouse コンポーネントのコストと保守分析は [ClickHouse セルフマネージドコンポーネントのコストと保守要件](self_managed_costs_and_requirements.md)にあります。
