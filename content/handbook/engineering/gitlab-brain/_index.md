---
title: "GitLab Brain"
description: "GitLab Brain は、GitLab に蓄積された知識を、開発に携わるすべての人とエージェントが活用できるインテリジェンスに変えます。"
upstream_path: /handbook/engineering/gitlab-brain/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-05T08:11:49+00:00"
translator: codex
stale: false
---

## ミッション {#mission}

私たちは、開発に携わるすべての人とエージェントのために、GitLab のインテリジェンスを支えます。

## ビジョン {#vision}

エージェントの時代における GitLab の強みは、コード、レビュー、パイプライン、そしてそれらを管理する権限モデルについて、GitLab が知識を持っていることです。GitLab Brain は、その知識を活用する頭脳として働きます。出来事を発生と同時に観測し（イベント）、永続的なインフラストラクチャに記憶し（ストレージ）、即座に呼び出し（検索）、推論によって洞察を導きます。こうして GitLab は、知識から洞察を生み出すシステムになります。

## 組織構造 {#organization-structure}

GitLab Brain は 4 つのステージからなるセクションです。各ステージは脳の機能を 1 つずつ担います。Event Platform は観測し、Data Infrastructure は処理して記憶し、Search & Retrieval は記憶を呼び出し、GitLab Intelligence は推論します。各ステージは複数のグループで構成されます。

```mermaid
flowchart LR
    BRAIN[GitLab Brain]
    click BRAIN "/handbook/engineering/gitlab-brain/"

    BRAIN --> EP[Event Platform]
    click EP "/handbook/engineering/gitlab-brain/event-platform/"
    BRAIN --> DI[Data Infrastructure]
    click DI "/handbook/engineering/gitlab-brain/data-infrastructure/"
    BRAIN --> SR[Search & Retrieval]
    click SR "/handbook/engineering/gitlab-brain/search/"
    BRAIN --> INT[GitLab Intelligence]
    click INT "/handbook/engineering/gitlab-brain/intelligence/"

    EP --> EI[Events Instrumentation]
    click EI "/handbook/engineering/gitlab-brain/event-platform/analytics-instrumentation/"
    EP --> IS[Event Ingestion]
    click IS "/handbook/engineering/gitlab-brain/event-platform/#event-ingestion"
    EP --> DC[Ontology & Data Contracts]
    click DC "/handbook/engineering/gitlab-brain/event-platform/#ontology--data-contracts"
    EP --> CA[Cost Attribution]
    click CA "/handbook/engineering/gitlab-brain/event-platform/#cost-attribution"

    DI --> DS[Data Storage]
    click DS "/handbook/engineering/gitlab-brain/data-infrastructure/#data-storage"
    DI --> MQ[Messaging & Replication]
    click MQ "/handbook/engineering/gitlab-brain/data-infrastructure/#messaging--replication"

    SR --> GSE[Search Experience]
    click GSE "/handbook/engineering/gitlab-brain/search/#search-experience"
    SR --> SI[Search Infrastructure]
    click SI "/handbook/engineering/gitlab-brain/search/#search-infrastructure"

    INT --> IE[Intelligence Engine]
    click IE "/handbook/engineering/gitlab-brain/intelligence/#intelligence-engine"
    INT --> II[Intelligence Integrations]
    click II "/handbook/engineering/gitlab-brain/intelligence/#intelligence-integrations"
    INT --> IX[Intelligence Experience]
    click IX "/handbook/engineering/gitlab-brain/intelligence/#intelligence-experience"
    INT --> AGI[Agentic Intelligence]
    click AGI "/handbook/engineering/gitlab-brain/intelligence/#agentic-intelligence"
```

## ステージ {#stages}

| ステージ | 責任者 | 担当範囲 |
|---|---|---|
| [Event Platform](/handbook/engineering/gitlab-brain/event-platform/) | {{< member-by-gitlab "abilgi" >}} | 計装、イベントの取り込み、イベントが満たすべき契約。 |
| [Data Infrastructure](/handbook/engineering/gitlab-brain/data-infrastructure/) | {{< member-by-gitlab "sripagidi" >}} | データストアとデータ移動を内部サービスとして運用。 |
| [Search & Retrieval](/handbook/engineering/gitlab-brain/search/) | {{< member-by-gitlab "johnmason" >}}（代行） | あらゆるコンテンツタイプを横断する検索と、その基盤となるインデックス。 |
| [GitLab Intelligence](/handbook/engineering/gitlab-brain/intelligence/) | {{< member-by-gitlab "ghosh-abhinaba" >}} | クエリレイヤー、インテグレーション、ダッシュボード、エージェント。 |

セクションの責任者は {{< member-by-gitlab "siva-gl" >}} です。

## 私たちへの相談・依頼 {#working-with-us}

まず、相談したい内容を担当するステージを確認してください。各ステージのページには、所属するグループ、チームの構成、依頼方法を記載しています。

## 私たちの働き方 {#how-we-work}

私たちは、R&D の優先区分である Foundational、Revenue、Strategic に照らして施策に優先順位を付けます。イベント処理と分析（受け入れられた変更 1 件あたりのコストを含む）は、Strategic 1 の優先事項です。

- [ポートフォリオと人員数の計画](/handbook/engineering/gitlab-brain/portfolio-and-headcount-planning/)：ポートフォリオ、ロードマップ、採用を 1 つのスプレッドシートで計画する方法です。閲覧またはダウンロードできるテンプレートも用意しています。その中のサンプルデータは架空のものです。
- [四半期計画](/handbook/engineering/data-engineering/quarterly-planning/)：四半期の計画方法です。キャパシティの上限内で、優先順位を付け、適切な規模に調整した施策を計画し、14 日ごとに 20 分間のレビューを実施します。施策を入れ替えたり優先順位を下げたりする際のルールと、四半期末の say/do スコアも扱います。
- [優先事項トラッカーのガイド](/handbook/engineering/data-engineering/priorities-tracker/)：トラッカースプレッドシートの補足リファレンスです。タブ、2 ページ資料、各行の列、キャパシティの計算方法、計画確定前に各行が満たすべきチェック項目を説明します。
- [リリースのプレモーテム](/handbook/engineering/data-engineering/pre-mortems/)：リリース前にそのリリース固有のリスクを洗い出すための、任意の 45 分間の取り組みです。実施するかどうかはリリースの DRI が判断します。
