---
title: "GitLab Intelligence"
description: "GitLab Brain で推論を担います。ソフトウェアがどう作られたかを示す事実は、すべて GitLab に記録されています。私たちはその事実から、根拠を示して説明できる答えを導きます。"
upstream_path: /handbook/engineering/gitlab-brain/intelligence/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-05T08:11:49+00:00"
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

## ポータルとロードマップ {#portal--roadmap}

四半期ごとの方向性は [GitLab Intelligence ポータル](https://gitlab-intelligence-portal-70eb0d.gitlab.io/)（社内限定）で確認できます。活動方針、ロードマップ、現在の状況を 1 か所にまとめています。
