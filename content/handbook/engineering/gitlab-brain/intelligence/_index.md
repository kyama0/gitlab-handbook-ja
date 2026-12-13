---
title: "GitLab Intelligence"
description: "GitLab Brain で推論を担います。ソフトウェアがどう作られたかを示す事実は、すべて GitLab に記録されています。私たちはその事実から、根拠を示して説明できる答えを導きます。"
upstream_path: /handbook/engineering/gitlab-brain/intelligence/
upstream_sha: "c43598c0bc8cddb7fa4359995779e9c4a935b508"
lastmod: "2026-12-13T16:09:00+05:30"
translated_at: "2026-12-14T06:03:20+09:00"
translator: codex
stale: false
---

## ビジョン {#vision}

FY28 末までに、ソフトウェアがどのように作られたか、AI への支出に見合う効果がどれだけあったかを示す正式な記録システムとして、GitLab を確立します。

GitLab.com、Self-Managed、Dedicated のいずれでも、GitLab にはソフトウェアのライフサイクル全体にわたり、人、GitLab Duo などの AI ツール、そして Software Factory が行った作業が記録されています。GitLab Intelligence はこの記録を使ってリーダーの問いに答えます。最初の実例が Software Factory です。リーダーは変更にかかる費用、成果をリリースするまでの速さ、品質を維持できているかを確認し、Software Factory の導入に見合う効果が得られているかを判断できます。

GitLab Intelligence は、必要な情報を 1 か所に集めます。すべてのビューは共通のフレームワークに基づいて同じ場所にあり、グループ別・プロジェクト別に加え、チーム別・部門別にも顧客の組織構成を反映します。どのビューにも、何が変わったのかを説明してリーダーの行動を支援するデータアナリストがあり、どの数値にも定義と出典を添えます。顧客が自社のデータを理解するために別の分析ベンダーを必要としないことを目指します。

私たちはまず、GitLab 上の仕事の測定で最高の水準を目指します。次に、顧客が GitLab と併用している計画ツール、インシデント対応ツール、AI ツールのデータを取り込み、GitLab Orbit と Data Analyst Agent で GitLab のデータと同等に扱います。これにより、1 つの問いに対し、共通の定義を使ってすべての情報源を横断して答えられるようにします。

## ミッション {#mission}

正式な記録を保持するシステムを、その記録から洞察を生み出すシステムに変えます。

## チーム {#team}

| 役職 | チームメンバー |
|---|---|
| Engineering Manager | {{< member-by-gitlab "ghosh-abhinaba" >}} |
| Product Manager | {{< member-by-gitlab "jburnsgitlab" >}} |
| Product Designer | {{< member-by-gitlab "diegocapetown" >}} |

このステージは 4 つのグループからなり、それぞれの方向性に Tech Lead が責任を持ちます。所属するエンジニアを以下にグループ別に記載します。

## ステージの構成 {#stage-structure}

GitLab Intelligence は、[GitLab Brain](/handbook/engineering/gitlab-brain/) セクションのステージの 1 つです。Event Platform が観測し、Data Infrastructure が記憶し、Search & Retrieval が記憶を呼び出します。このステージは推論を担い、他のステージが保持する情報を読み取って、人が行動に移せる形に変えます。

```mermaid
flowchart LR
    INT[Intelligence Integrations<br/>Third-party data and APIs]
    ENG[Intelligence Engine<br/>Semantic layer and GLQL]
    EXP[Intelligence Experience<br/>Views and insights]
    AGI[Agentic Intelligence<br/>Data Analyst Agent]
    USER([Leaders, teams and agents])

    INT --> ENG
    ENG --> EXP
    ENG --> AGI
    AGI --> EXP
    EXP --> USER
    AGI --> USER
```

### Intelligence Engine {#intelligence-engine}

各指標を一度だけ定義し、どこでも利用できるようにします。セマンティックレイヤー、[Data Infrastructure](/handbook/engineering/gitlab-brain/data-infrastructure/)が運用する Query API 上の集計エンジン、[GLQL](https://gitlab.com/gitlab-org/glql)を担当します。

| 役職 | チームメンバー |
|---|---|
| Tech Lead | {{< member-by-gitlab "pshutsin" >}} |
| エンジニア | {{< member-by-gitlab "syarynovskyi" >}} {{< member-by-gitlab "rastonit" >}} |

### Intelligence Experience {#intelligence-experience}

分析で得られた洞察を表示するビューを構築します。ユーザー体験を支えるフレームワーク、AI Impact や DORA などの専用ダッシュボード、カスタムダッシュボード、GLQL ビューに加え、誰がどのレベルのデータを閲覧できるかも担当します。

| 役職 | チームメンバー |
|---|---|
| Tech Lead | {{< member-by-gitlab "blabuschagne" >}} |
| エンジニア | {{< member-by-gitlab "ekigbo" >}} {{< member-by-gitlab "apennells" >}} {{< member-by-gitlab "rcrespo3" >}} {{< member-by-gitlab "anshitbansal" >}} |

### Agentic Intelligence {#agentic-intelligence}

Data Analyst Agent を開発します。自然言語による分析、エージェントが作成するビューと要約レポート、MCP を介して利用する分析エージェント、評価用のテスト基盤を担当します。

| 役職 | チームメンバー |
|---|---|
| Tech Lead | {{< member-by-gitlab "drosse" >}} |
| エンジニア | {{< member-by-gitlab "antimatter96_gitlab" >}} {{< member-by-gitlab "ansingh7" >}} |

### Intelligence Integrations {#intelligence-integrations}

GitLab Intelligence を周辺のツールと接続します。サードパーティーコネクター、同一人物を識別するための名寄せ、組織の階層構造、指標 API、エクスポート、MCP サーバーを担当します。

| 役職 | チームメンバー |
|---|---|
| Tech Lead | {{< member-by-gitlab "pranjaljn" >}} |
| エンジニア | {{< member-by-gitlab "tjain10" >}} |

## アーキテクチャの概要 {#architecture-overview}

以下の図は、分析データがデータソースから利用先に届くまでの流れを示しています。

### 現在の構成 {#current-state}

![現在の構成。利用状況イベント、Siphon が複製した PostgreSQL のデータ、モノリスのワーカーが生成したデータは、モノリスが管理する ClickHouse の生データテーブルに入ります。生データテーブルから加工済みテーブルにデータが渡り、モノリスの GraphQL API が SQL で問い合わせます。ダッシュボードと Data Analyst Agent は GLQL を使うか、GraphQL を直接利用します。Orbit は ClickHouse から読み取ります。](/images/handbook/engineering/gitlab-brain/intelligence/current-state.svg)

現在はモノリスが経路全体を管理しています。モノリスが ClickHouse にデータを書き込み、生データテーブルから加工済みテーブルへの変換を行い、自身の GraphQL API を通じてデータを提供します。[Data Insights Platform](/handbook/engineering/gitlab-brain/data-infrastructure/)（DIP）のうち、モノリスが利用しているのは、PostgreSQL のデータを ClickHouse に複製する [Siphon](/handbook/engineering/architecture/design-documents/siphon/) だけです。

### 目標とする構成 {#desired-target-state}

![目標とする構成。EventsDot のデータ、Siphon が複製した PostgreSQL のデータ、External Ingestion サービスからの外部データは、DIP が管理する ClickHouse の生データテーブルに入ります。生データテーブルから加工済みテーブルにデータが渡り、DIP の Query API が問い合わせます。ダッシュボードと Data Analyst Agent は GLQL クエリを Query API に直接送信します。Orbit は ClickHouse から読み取ります。将来の設計には、Query API の結果を補完する DIP のデータ拡充サービス、認可とアクセス管理のための独立したサービス、External Ingestion サービスによる PostgreSQL への書き込み、Orbit による Query API からの読み取りが含まれます。](/images/handbook/engineering/gitlab-brain/intelligence/target-state.svg)

データの取り込み、保存、変換、および Query API は DIP が管理します。ダッシュボードと Data Analyst Agent は [GLQL](https://gitlab.com/gitlab-org/glql) クエリを Query API に直接送信します。将来の設計では、DIP にデータ拡充の機能を追加し、認可とアクセス制御を担う独立したサービスを設けます。

### 目標とする構成での主な変更点 {#key-differences-in-desired-target-state}

- ClickHouse の管理をモノリスから DIP に移します。
- ClickHouse 内のデータ変換の責任をモノリスから DIP に移します。
- 従来の利用状況データのパイプラインを廃止し、EventsDot パイプラインに切り替えます。
- 外部データの取り込みは External Ingestion サービスが担当します。
- 分析データへの問い合わせ窓口を Query API に一本化します。
- ダッシュボードで分析クエリを記述する方法を GLQL に統一します。
- 将来の設計では、独立したサービスが認可とアクセス制御を担当します。
- 将来の設計では、DIP がデータ拡充を担当します。

## ポータルとロードマップ {#portal--roadmap}

四半期ごとの方向性は [Atlas ポータル](https://gitlab-org.gitlab.io/analytics-section/optimize-group/atlas-portal/)（社内限定）で確認できます。活動方針、ロードマップ、現在の状況を 1 か所にまとめています。
