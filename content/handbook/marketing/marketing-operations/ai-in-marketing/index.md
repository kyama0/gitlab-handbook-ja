---
title: "マーケティングにおける AI"
description: "Marketing のチームメンバーによる AI のアイデアの提出、AI Marketplace でのスキルとプラグインの共有、Claude での MCP 接続や API 接続の申請方法、および Marketing の AI の取り組みの担当者。"
upstream_path: /handbook/marketing/marketing-operations/ai-in-marketing/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T12:47:33+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T17:17:55-05:00"
---

## 概要 {#overview}

このページでは、Marketing のチームメンバーから特によく寄せられる質問を扱います。

1. [AI のアイデアを提出する](#submit-an-ai-idea)
1. [AI Marketplace にスキルやプラグインを追加する](#add-a-skill-or-plugin-to-the-ai-marketplace)
1. [Claude での MCP 接続や API 接続を申請する](#request-an-mcp-or-api-connection-in-claude)
1. [役割と責任](#roles-and-responsibilities)：Marketing の AI の取り組みを誰が所有、構築、承認するか

これらはすべて、GitLab の [Hub & Spoke & Hub](/handbook/eta/ai/strategy/hub-and-spoke/) モデルに従います。Enterprise AI は、プラットフォーム、ガバナンス、セキュリティレビューを担当します。Marketing の [AI Transformation Owner（ATO）](/handbook/eta/ai/strategy/hub-and-spoke/ato/)は、Marketing のどの問題を AI で解決するか、その順序とともに決定します。

質問は、Slack の [#ai-in-marketing](https://gitlab.slack.com/archives/C07GGMS6C57) で尋ねてください。

## AI のアイデアを提出する {#submit-an-ai-idea}

新しいユースケースやプロジェクトの作業、あるいは自分のチームやほかのチームのために AI で解決できそうな問題を提案するときは、この手順を使ってください。すべてのアイデアは [#ai-in-marketing](https://gitlab.slack.com/archives/C07GGMS6C57) で Claude にメッセージを送るところから始まり、Marketing ATO がトリアージします。アイデアは Enterprise AI に直接提出せず、必ず先に ATO を通してください。この受付手順はチームに役立つアイデアを扱います。個人のプロンプトや Claude の設定について相談したい場合は、チャンネルで質問してください。

```mermaid
%%{init: { "fontFamily": "GitLab Sans" }}%%
flowchart LR
    accTitle: How a Marketing AI idea moves through intake
    accDescr: A team member tags Claude in the ai-in-marketing Slack channel and Claude interviews them in a thread. The Marketing ATO reviews it, scores it, and decides whether it needs engineering. Ideas that need engineering go to the team that will build them, and that team creates the issue, which is the formal approval.

    A[Tag Claude in #ai-in-marketing] --> B[Claude interviews you in the thread]
    B --> C{ATO: ready for scoring?}
    C -->|No| D[Rework or table]
    C -->|Yes| E[ATO scores it and posts the result]
    E --> F{Needs engineering?}
    F -->|No| G[You or the ATO build it]
    F -->|Yes| H[Buy or build decision]
    H --> I[Receiving team creates the issue]
```

1. **[#ai-in-marketing](https://gitlab.slack.com/archives/C07GGMS6C57) で `@Claude` にメンションし**、新しいメッセージに自分の言葉でアイデアを書きます。Claude がスレッドで返信し、その後のやり取りもすべて同じスレッドで行います。
1. **使いたいツールではなく、解決したい問題を説明します。** Claude は、現在何がうまくいっていないか、今の作業方法、何も変えない場合の影響、関係するシステム、希望するスケジュールについて、いくつかの質問に分けて尋ねます。数値を添えると優先順位を付けやすくなります。「わかりません」と答えても構いません。
1. **要約を確認し、`submit` と返信します。** Claude が回答を 1 画面にまとめて投稿します。誤りを訂正してから `submit` と返信すると、ATO に提出されます。
1. **Marketing ATO が 2 営業日以内にレビューします。** ATO は修正を求めるか、理由を示して保留にするか、価値と実現可能性を採点して結果をスレッドに投稿します。
1. **決定事項はスレッドに投稿されます。** 規模の大きい依頼は、まず Exec Sponsor に送ります。エンジニアリングが必要なアイデアについては、Director, Marketing Engineering & Operations が購入するか自社で構築するかを決めます。その後、[構築の担当範囲](#who-builds-what)に従って Marketing Operations、Marketing Engineering、Enterprise AI のいずれかが作業を引き受けます。エンジニアリングが不要な場合は、あなたか ATO が構築します。
1. **作業を引き受けたチームが Issue を作成します。** これが正式な承認となり、Issue へのリンクがスレッドに投稿されます。

バグ、セキュリティ上の問題、プラットフォームへのフィードバックは、この受付手順の対象外です。Slack の `#ent-ai-champions` に投稿してください。

**詳細：**

- 各種のリクエストの提出先については、[運用サイクル：振り分けルール](/handbook/eta/ai/strategy/hub-and-spoke/operating-rhythm/#champion-model)
- ATO の担当範囲については、[AI Transformation Owner](/handbook/eta/ai/strategy/hub-and-spoke/ato/)

## AI Marketplace にスキルやプラグインを追加する {#add-a-skill-or-plugin-to-the-ai-marketplace}

AI Marketplace は、GitLab のチームメンバーが Claude のスキルやプラグインを共有し、誰もがそれらを見つけてインストールできる場所です。スキルは、毎回同じ方法で行う 1 つのタスクを Claude に教えます。プラグインは、ある役割に関連するスキルをまとめたもので、1 回のインストールですべてを利用できます。

全社向けのプラグインは、マーケットプレイスの [`global/`](https://gitlab.com/gitlab-com/marketplace/-/tree/main/global) フォルダー（社内限定）にあり、すでにすべてのチームメンバーにインストールされています。`/build-marketplace-skill` もその 1 つです。ブランド、デザインシステム、検索コンテンツなど、GitLab の全員が対象のプラグインだけを `global/` に配置します。Marketing のプロセスを支援するスキルは、汎用ツールに見えても Marketing のプラグインに配置します。

自分用のスキルは承認なしで作成できます。チームが依存するようになれば、それは共有プロセスになるため、マーケットプレイスとそのレビューを通します。理由については、[プロンプトはプロセス](/handbook/eta/ai/strategy/prompts-are-process/)を参照してください。

```mermaid
%%{init: { "fontFamily": "GitLab Sans" }}%%
flowchart LR
    accTitle: How to add a skill to the AI Marketplace
    accDescr: Check the marketplace first. If nothing fits, build the skill with the build-marketplace-skill command in Claude, open a merge request, and the Marketing ATO reviews it. Once merged, it appears in the marketplace.

    A{Already in the marketplace?} -->|Yes| B[Install it, or add to it]
    A -->|No| C[Build it with /build-marketplace-skill]
    C --> D[Open a merge request]
    D --> E[Marketing ATO reviews]
    E --> F[Live in the marketplace within a day]
```

1. **既存のものを確認します。** [AI Marketplace](https://marketplace.entai.gtlb.com/)（社内限定）を確認します。すでに目的を果たすプラグインがあれば、それをインストールするか、そのプラグインにスキルを追加します。
1. **作成します。** Claude で [`/build-marketplace-skill`](https://marketplace.entai.gtlb.com/#/explore/global%2Fmarketplace%2Fbuild-marketplace-skill) と入力します。類似のスキルの確認、プラグインフォルダーの設定、マーケットプレイスの基準に沿ったスキルの作成を支援し、マージリクエストを作成します。
1. **[AI Marketplace リポジトリ](https://gitlab.com/gitlab-com/marketplace)（社内限定）にマージリクエストを作成します**。
1. **レビューします。** Marketing ATO が `marketing/` ディレクトリ内のスキルをレビューします。新しいプラグインや、MCP サーバー、フック、エージェントなど影響の大きいコンポーネントは、AI Marketplace のメンテナーによるレビューも必要です。
1. **公開します。** マージされると、1 日以内に AI Marketplace に表示されます。

スキルのアイデアはあるものの、自分では作成しない場合は、**Plugin or skill idea** テンプレートを使って[マーケットプレイスに Issue を作成してください](https://gitlab.com/gitlab-com/marketplace/-/issues/new?issuable_template=Plugin%20or%20skill%20idea)（社内限定）。

**詳細：**

- [Claude のスキルとプラグインの貢献ガイド](https://internal.gitlab.com/handbook/eta/ent-ai/claude-skills)（社内限定）
- テンプレート、規約、レビューの振り分けについては、[AI Marketplace 貢献ガイド](https://gitlab.com/gitlab-com/marketplace/-/blob/main/CONTRIBUTING.md)（社内限定）
- [プロンプトはプロセス](/handbook/eta/ai/strategy/prompts-are-process/)

## Claude での MCP 接続や API 接続を申請する {#request-an-mcp-or-api-connection-in-claude}

コネクター（MCP サーバーや API 接続）を使うと、Claude が Salesforce や Marketo など別のツールから情報を読み取ったり、そこで操作したりできます。Claude の管理者がコネクターを一元的に追加し、それぞれを利用できる役割を決めるため、自分でチーム用のコネクターを追加することはできません。

```mermaid
%%{init: { "fontFamily": "GitLab Sans" }}%%
flowchart LR
    accTitle: How to request a connector in Claude
    accDescr: Check whether the connector already exists. If it does, use it in Claude. If not, tag Claude in the ai-in-marketing Slack channel with a data or access request. The Marketing ATO takes it to Enterprise AI as an admin request, with security review if the tool is not already approved.

    A{Already available?} -->|Yes| F[Use it in Claude]
    A -->|No| B[Tag Claude in #ai-in-marketing: data or access request]
    B --> C[Marketing ATO takes it to Enterprise AI]
    C --> D[Security review, if the tool is new]
    D --> E[Admin adds the connector]
```

1. **すでに存在していないか確認します。** Claude ですでに利用できるコネクターを確認し、[AI Marketplace](https://marketplace.entai.gtlb.com/)（社内限定）で目的を果たすプラグインがないか調べます。
1. **[#ai-in-marketing](https://gitlab.slack.com/archives/C07GGMS6C57) で `@Claude` にメンションし**、データまたはアクセスに関するリクエストだと伝えます。ツール名、Claude が読み取りまたは変更するデータ、接続によって支援できる作業を記載します。
1. **Marketing ATO が管理者向けのリクエストとして** Enterprise AI に引き継ぎます。
1. **新しいツールには、まずセキュリティレビューが必要です。** ツール、または利用したい AI 機能が [Tech Stack](https://techstack.gtlb.com/)（社内限定）ですでに承認されていない場合、接続する前にセキュリティとプライバシーのレビューを受けます。該当する場合は ATO が知らせます。

未レビューの MCP サーバーを自分で Claude Code に追加しないでください。そのレビューを迂回してしまうためです。Claude は Orange 以下のデータについて承認されているため、Red データを Claude に取り込むコネクターを申請しないでください。

**詳細：**

- Claude の承認範囲については、[GitLab での Claude](/handbook/eta/ai/tools/claude/)
- [データ分類標準](/handbook/security/policies_and_standards/data-classification-standard/)

## 役割と責任 {#roles-and-responsibilities}

Marketing は、*どの* AI の取り組みを実施するかと、*なぜ*実施するかを担当します。Enterprise AI は、*どのように*構築し、ガバナンスを適用するかを担当します。このセクションでは、[Hub & Spoke & Hub](/handbook/eta/ai/strategy/hub-and-spoke/) モデルを Marketing に適用し、すべての AI リクエストに 1 人のオーナー、1 人の構築担当者、1 人の承認者を置きます。

### 役割 {#roles}

| 役割 | 担当すること | 担当しないこと |
|---|---|---|
| **VP, Growth Marketing**（Exec Sponsor） | Marketing の AI の優先事項と、AI の取り組みを評価する事業指標です。リソースを割り当てる前に、大規模な依頼や部門横断の依頼を承認します。経営陣に対して Marketing の AI の取り組みを推進します。 | 日々のトリアージや技術的なアプローチ |
| **Director, Enterprise AI**（Platform Hub のリード） | 全社で承認された AI ツールと共有コンポーネント（プラグイン、スキル、MCP コネクター）、ツールの選定、標準、ベストプラクティスです。セキュリティ、データ、ガバナンスのレビューも担当します。Enterprise AI Engineer を Marketing に割り当て、部門横断の構築を担当します。 | Marketing 内のユースケースの優先順位付け |
| **Director, Marketing Engineering & Operations**（部門内のデリバリーリード） | ATO、Marketing Engineering、Marketing Operations を管理します。AI ロードマップに各チームの稼働を割り当て、構築の担当範囲に関する判断を下します。 | プラットフォーム、ツール、ガバナンスに関する決定 |
| **[Marketing AI Transformation Owner（ATO）](/handbook/eta/ai/strategy/hub-and-spoke/ato/)**（Spoke） | Marketing の AI ロードマップです。ユースケースの適格性と優先順位を判断し、既存のものを確認し、構築担当者を推薦し、部門内の構築を実施前に審査し、リクエストをトリアージし、Champions を選び、オフィスアワーを開催し、Exec Sponsor に価値を報告します。 | プラットフォーム、ツールの選定、すべてを自ら構築すること |
| **Marketing Engineering**（部門内の主な構築担当） | Marketing のエコシステム内で、スキル、プラグイン、エージェント、連携などの AI ソリューションを構築し、保守します。依頼に応じて、Marketing Operations のツール内で技術的に複雑な構築を引き受けます。構築したものをサポートします。 | — |
| **Marketing Operations**（マーケティングテクノロジーとプロセスのオーナー） | [管理するマーケティングテクノロジーツール](/handbook/marketing/marketing-operations/#marketing-technology-stack)の設定、データアクセス、連携の承認を担当します。それらのツール内で AI を構築します。ATO が再設計するマーケティングプロセスを所有します。 | — |
| **Enterprise AI Engineer**（Marketing に割り当てられた Hub の構築担当） | ATO とともにユースケースを探索し、プロトタイプを作成します。部門横断のソリューションを構築し、構築したものをサポートします。 | — |
| **Champions** | Marketing の各サブチームに 1 人配置します。ユースケースを見いだし、試行し、チームメンバーを指導し、バグを報告します。 | — |

### 誰が何を構築するか {#who-builds-what}

Director, Marketing Engineering & Operations は、次のルールで構築担当者を割り当てます。技術的なアプローチは、どの場合も Enterprise AI が定めます。構築に着手する前に、ATO が既存のものを確認します。

| 作業の範囲… | 構築担当 | 相談先 |
|---|---|---|
| Marketing Operations が所有するマーケティングテクノロジーツール内 | Marketing Operations | 技術的に複雑な場合は Marketing Engineering |
| 1 つの Marketing Operations のツールを超える、Marketing のエコシステム内 | Marketing Engineering | Marketing Operations、Enterprise AI Engineer |
| 部門横断（Marketing と他部門） | Enterprise AI Engineer | Marketing Engineering、Marketing Operations |

### RACI {#raci}

各活動の最終責任者は必ず 1 人です。**R** = 作業を実行する · **A** = 承認し、成果に責任を持つ · **C** = 意見を提供する · **I** = 情報共有を受ける。

| 活動 | VP, Growth Marketing | Director, Enterprise AI | Director, Mktg Eng & Ops | Marketing ATO | Marketing Engineering | Marketing Operations | Enterprise AI Engineer |
|---|---|---|---|---|---|---|---|
| Marketing の AI の優先事項と成功指標を定める | A | I | C | R | | | |
| Marketing の AI ロードマップを所有し、優先順位を付ける | C | I | C | A/R | C | C | |
| 大規模な依頼や部門横断の依頼を承認する | A | C | C | R | | | |
| Mktg Eng と Marketing Operations の稼働を割り当てる | I | | A/R | C | | | |
| 技術的なアプローチとベストプラクティスを定める | | A | C | C | C | C | R |
| プラットフォームとツールを選定する | | A/R | C | C | C | | |
| セキュリティ、データ、ガバナンスをレビューする | | A/R | I | I | C | C | |
| Marketing Operations が所有するマーケティングテクノロジーツール内で構築する | | I | A | I | C | R | C |
| Marketing のエコシステム内で構築する | | I | A | I | R | C | C |
| 部門横断のソリューションを構築する | I | A | C | C | C | C | R |
| 部門内の構築が方針に沿っているか実施前に審査する | | C | I | A/R | I | I | |
| マーケティングテクノロジーのデータアクセスと連携を承認する | | C | A | I | C | R | |
| AI でマーケティングプロセスを再設計する | I | | A | R | C | C | C |
| Champions を選ぶ | | | C | A/R | C | C | |
| 価値を報告する | I | C | C | A/R | | | |

### エスカレーション {#escalation}

- **ユースケースのリクエスト**は ATO に提出し、Enterprise AI に直接提出することはありません。[AI のアイデアを提出する](#submit-an-ai-idea)を参照してください。
- **バグ、セキュリティ上の問題、プラットフォームの障害**は、`#ent-ai-champions` または Serval を通じて Enterprise AI に直接連絡します。
- **構築の担当範囲や稼働配分に関する対立**は、Director, Marketing Engineering & Operations に連絡し、次に Exec Sponsor に連絡します。

このセクションは、四半期ごと、またはチーム体制が変わったときにレビューします。
