---
title: "Flow Registry"
status: ongoing
creation-date: "2025-06-05"
authors: ["@achueshev", "@mikolaj_wawrzyniak"]
coaches: []
dris: []
owning-stage: "~devops::ai-powered"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/ai_agent_registry/
upstream_sha: 6eef8dbb6a0d15167aa5378f476b04cd38b78675
translated_at: "2026-07-10T21:02:32+09:00"
translator: claude
stale: false
lastmod: "2026-07-07T12:09:18+01:00"
---


{{< engineering/design-document-header >}}


## 概要 {#summary}

このブループリントでは、拡大を続ける GitLab の Duo Agent Platform フローを一元管理するため、AI Gateway の一部として Flow Registry を実装する提案について説明します。
GitLab が既存の AI 機能をエージェント型へと進化させ、新たなエージェント機能を構築し続けるなかで、こうしたエージェント構成を構築・管理・オーケストレーションするための標準化されたアプローチが必要になっています。
提案する Flow Registry は、GitLab プラットフォーム全体におけるエージェント型 AI の開発とオーケストレーションの単一のエントリーポイントとして機能します。

## 前提知識 {#preamble}

このセクションでは、GitLab におけるエージェントとフローを定義する主要な概念の概要を説明します。
ここでは一般的な概念を解説し、具体的な実装の詳細については後続のセクションで説明します。

### 大規模言語モデル (LLM) {#large-language-models}

大規模言語モデル（Large Language Models: LLM）は、膨大な学習データ内のパターンを認識することでコードやテキストを処理・生成し、多様なトピックやタスクにわたって一貫性のある文脈に即した応答を生成できる AI システムです。
LLM は書籍、記事、Web コンテンツ、ソースコードリポジトリなどの膨大なテキストデータで学習されており、言語のパターンを習得して人間の知識に関する幅広い理解を備えています。
入力テキストを処理して次に続く最も適切な単語やフレーズを予測する仕組みで動作し、対話、質問への回答、コンテンツの作成、その他さまざまな言語関連タスクの支援を行えます。

### プロンプティング {#prompting}

LLM と効果的にやり取りするには、プロンプトと呼ばれる明確な指示を与える必要があります。
プロンプトとは、実行すべきタスク、担うべき役割、または期待する応答の形式を LLM に伝える入力テキストです。
たとえば、「親切なアシスタントとして、量子物理学を平易な言葉で説明してください」や「以下の記事を箇条書き 3 点で要約してください」といった指示がプロンプトにあたります。
プロンプトの質と具体性は LLM の出力に直接影響し、適切に設計されたプロンプトほど正確で有用な応答が得られます。
プロンプティングの手法は、単純な質問から推論プロセスを段階的に導く複雑な指示まで多岐にわたり、LLM の能力を最大限に引き出すうえで不可欠です。

### エージェント {#agents}

LLM はテキスト生成に優れている一方で、現実世界のシステムと直接やり取りすることはできません。
この制約を補うため、外部ツール（Web 検索、API、データベースクエリなど）を LLM に接続し、ツール利用を組み込んだ高度なプロンプトを実装します。
LLM がユーザーの入力に応じて使用するツールを判断し、システムが選択されたツールを実行することで、現実世界の実際のデータをユーザーに提供します。
たとえば、ユーザーが「ニューヨークの現在の天気は？」と尋ねた場合、LLM は Web 検索ツールの使用を選択します。
エージェントとは、このように LLM と外部ツールを組み合わせることで、現実世界でアクションを実行して特定の目標を達成できるようにした仕組みです。
これにより、オンラインでのトピック調査、メール送信、ソフトウェアアプリケーションの操作など、複数ステップにわたる複雑なタスクを実行できるようになり、実社会での課題解決において実用性が大きく高まります。

### マルチエージェント構成 {#multi-agent-setup}

マルチエージェントシステムとは、特定の役割に特化した複数のエージェントを何らかの形でオーケストレーションした構成のことです。
単一のエージェントだけでは対処が難しい複雑なユーザータスクの解決において、マルチエージェント構成が極めて高い効果を発揮することは市場でも実証されています。
たとえば、Anthropic が公開した調査では、Claude Opus 4 をリードエージェント、Claude Sonnet 4 をサブエージェントとするマルチエージェント調査システムが、単一エージェントの Claude Opus 4 を [90.2%](https://www.anthropic.com/engineering/built-multi-agent-research-system) 上回る性能を示しました。
マルチエージェントシステムのアーキテクチャには、シーケンシャルチェーン、ポーリング、ピアツーピア、他のサブエージェントを統括するリードエージェント方式など多様な形態があります。
本 ADR は特定のマルチエージェントアーキテクチャに依存しない設計を目指しており、特定の方式を強制することなく幅広い選択肢をサポートします。

### Agent、Flow、Duo Agent Platform の違い

Agent（エージェント）とは、LLM が自身の処理手順やツールの使用を動的に制御し、タスクの達成方法を自律的にコントロールするシステムです。
Flow（フロー、旧称 Workflow）は、特定のタスクや目標を達成するために、あらかじめ定義されたコードパスに沿って 1 つ以上のエージェントと事前定義された決定論的アクション（コミット作成や API 呼び出しなど）を一連のステップとしてオーケストレーションする仕組みです。
Duo Agent Platform は、この Flow を実行するエンジンです。

用語の詳しい定義については、GitLab Duo Agent Platform 用語の[ドキュメント](https://docs.gitlab.com/development/ai_features/glossary/#gitlab-duo-agent-platform-terminology)を参照してください。

> 注: 継続中の開発やレガシーコードの関係で、現在も Workflow という用語が広く使われており、複雑なユーザータスクを解決するための単一またはマルチエージェント構成を指しています。

## 動機 {#motivation}

先ごろ、Duo Workflow Service から AI Gateway への移行が完了しました。
あわせて Duo Workflow のコードベースを用いて Duo Chat を再実装し、Duo Workflow の基盤をさまざまなエージェントベースの構成に対応できる柔軟なエンジンへと転換する最初の取り組みに成功しました。
この進化をより的確に表すため、Duo Workflow の名称を **Duo Agent Platform** へ変更しました。
既存の Software Developer 構成は、新しい Flow の[概念](https://docs.gitlab.com/development/ai_features/glossary/#gitlab-duo-agent-platform-terminolog)を示す基本的な実例となっています。
これらの変更により、Duo Agent Platform を通じて多様なエージェントやフローをスケーラブルかつ効率的に構築するための明確な道筋が整いました。

しかし、個別のエージェント実装にとどまらず、複雑で新しいエージェント型フローの開発を加速させていくにつれ、拡大する AI スタック全体を一元的に管理・オーケストレーションする仕組みが不可欠になってきました。

この要件に応えるため、AI Gateway には以下の機能を備えた **Flow Registry** が必要です。

- 利用可能な Flow の**検索・発見のしやすさ（ディスカバラビリティ）**
- **ガバナンス**とバージョン管理
- プラットフォーム全体にわたる、さまざまな複雑度の新しい Flow の**シームレスな実装**

## ゴール {#goal}

複雑さやオーケストレーション方式の異なるさまざまなエージェント型フロー構成を容易に構築・実行・管理できるよう、AI Gateway 内に一元的な Flow Registry を構築する。

## 目標 {#objectives}

上記のゴールと動機に基づき、以下の目標を定めます。

1. AI Gateway および Workflow Service の一部として Flow Registry を構築する。
1. レジストリ実装の一環として、Python ベースのカスタム API または YAML 構文のいずれかを使って Flow を構築できる内部メカニズムを提供する。
1. 開発者が新しい Flow を構築・保守できるよう、わかりやすいドキュメントを整備する。

## 対象外 {#non-goals}

1. 顧客向け DSL の実装。本ブループリントでは、AI Gateway 内でスケーラブルに Flow を実装するための内部向け YAML ベース DSL を構築します。
   この DSL は完全に社内開発向けであり、既存の AI スタックを改善するためのものです。顧客が独自のカスタム Flow を構築するための顧客向け DSL の提供は本ブループリントのスコープ外とします。ただし、本提案で構築した仕組みは、将来 AI Catalog チームが顧客向けに機能を拡張する際に再利用できます。

## 実装の詳細 {#implementation-details}

GitLab では、有向グラフを用いて複雑でステートフルなマルチエージェント構成を構築できる、LangChain ベースのフレームワーク LangGraph を使用しています。
各グラフは、個別のロジック（LLM 呼び出し、ツール実行、Python コードなど）を持つノードと、実行順序を制御してノード間をオーケストレーションするエッジで構成されます。
これにより、異なるコンポーネントをつなぎ合わせて複雑なエージェントの振る舞いを構築できます。
また、グラフ全体でデータを共有するため、各ノードから読み書きできる共有の state オブジェクトが LangGraph から提供されます。

GitLab で開発するあらゆるエージェント構成（単一・マルチエージェントを問わず）は、固有の状態（state）を持つグラフとして表現できます。
以降のセクションでは、開発・検索・管理が容易で、再利用性と保守性に優れたエージェント型フローを組み立てるために Flow Registry が提供するプリミティブを定義します。

### Agent Flow Graph の構成 {#agent-flow-graph-composition}

エージェント型 AI 開発に向けて Flow Registry がサポートするプリミティブを以下に定義します。

1. Components
1. Routers
1. State
1. Prompts
1. Tools

提案するフレームワークは [PoC](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/2881) によって早期検証されており、以下のデモ録画のベースとなっています。

- [Python API](https://gitlab.zoom.us/rec/share/MvGkn2wnv4OohOYJhzN9EQXnXiJBZEyz87yPB0r9D49yrvXwmpZtEf1HDrweMdgi.dbSRQylaJ7OcoNdr?startTime=1750073407000)
- 内部向け YAML ベース DSL（TODO: リンクを追加）

#### 1\. Components

Components（コンポーネント）は、エージェント型フローを構成する最小の操作単位であり、プロセス内で特定の役割を担うエンティティを表します。
たとえば、あるコンポーネントがマージリクエストのレビューを担当し、別のコンポーネントがプロジェクトのテストカバレッジを高めるための新規ユニットテスト作成を担当するといった構成が可能です。
コンポーネントは、ビジネスプロセス内のさまざまなタスクを委任できる「組織内の担当者」にたとえられます。委任されるタスクの複雑さは、単発のやり取り（例: メール送信）のような単純なものから、マージリクエストのレビューのような高度なものまでさまざまです。ここで重要なのは、各コンポーネントはフロー内で**単一の役割**のみを担わなければならないという点です。
たとえば機能開発において、機能の実装はエンジニアが担当し、ユーザー向けドキュメントの作成はテクニカルライターが担当します。
それぞれのペルソナが自身の専門領域に専念することで、出力の品質が担保されます。

##### 実装

技術的な観点では、コンポーネントとは特定のカテゴリーの課題を解決するために一定のアーキテクチャで配置された LangGraph ノードの集まりです。
循環型（Cyclic）エージェント、単発（One-off）エージェント、HiTL（Human-in-the-loop）コンポーネント、あるいはプロセス内の事前定義された非 AI ステップとして動作するコンポーネントなどを作成できます。
これらのコンポーネントの図解例を後述の[セクション](#proposed-components)に示します。

##### 提案するコンポーネント {#proposed-components}

提案フレームワークの出発点となる汎用コンポーネントの例（すべてを網羅するものではありません）:

1. Cyclic agent

```mermaid
flowchart LR
    input(( )) --> LLMCall
    LLMCall --> End
    LLMCall --> RunTools
    RunTools --> LLMCall
    End --> output(( ))

    subgraph Component
        LLMCall[LLM Call]
        RunTools[Run Tools]
        End[END]
    end
```

1. One-off agent

```mermaid
flowchart LR
    input(( )) --> LLMCall
    LLMCall --> RunTools
    RunTools --> output(( ))

    subgraph Component
        LLMCall[LLM Call]
        RunTools[Run Tools]
    end
```

1. HiLT

```mermaid
flowchart LR
    input(( )) --> Prompt
    Prompt --> Process
    Process --> output(( ))

    subgraph HiLT Component
        Prompt[Ask Human<br> for input]
        Process[Process<br> Human response]
    end
```

1. Deterministic step

```mermaid
flowchart LR
    input(( )) --> RunTools
    RunTools --> output(( ))

    subgraph Component
        RunTools[Run Tools]
    end
```

##### 入力 {#inputs}

コンポーネントには必須入力のセットを定義できます。
コンポーネントの入力は、グローバルなグラフの [state](#3-state) オブジェクト内の属性に対応しており、そのコンポーネントが役割を果たすために不可欠な情報を受け渡します。

##### 出力 {#outputs}

コンポーネントには、実行中に変更または追加するグローバルなグラフの [state](#3-state) オブジェクト内の属性セットを指定することを推奨します。これにより、グラフ内の後続コンポーネントが必要とする入力データが確実に揃うようになります。

##### Components のカスタマイズ

一部の[コンポーネント](#proposed-components)は、異なる役割で再利用できる柔軟なカスタマイズ用ブループリントとして機能します。汎用コンポーネントを特定の役割に特化させるには、[prompt](#4-prompts)を割り当てたうえで、モデル化されたプロセス内でその役割の担当者に許可するアクションを制限する [tools](#5-tools)のセットを割り当ててコンポーネントの能力を定義します。

以下の図は、役割の定義（特化）を表しています。

```mermaid
flowchart LR
    %% External input/output
    input(( )) --> LLMCall
    End --> output(( ))

    %% Prompts
    Prompt["You are expert<br>software<br>engineer ..."] --> LLMCall
    subgraph Prompts
        direction TB
        style Prompts stroke-dasharray: 4 4, stroke:#3CB371
        Prompt
    end

    %% LLM and internal component
    LLMCall --> End
    LLMCall --> RunTools
    RunTools --> LLMCall

    subgraph Component
        direction LR
        LLMCall[LLM Call]
        RunTools[Run Tools]
        End[END]
    end

    %% Tools
    EditFile --> RunTools
    ReadFile --> RunTools

    subgraph Tools
        direction LR
        style Tools stroke-dasharray: 4 4, stroke:#1E90FF
        EditFile[Edit file]
        ReadFile[Read file]
    end
```

カスタマイズしたコンポーネントの実装例

```python
agent_component = AgentComponent(
    name="agent",
    prompt_id="agents/awesome",
    prompt_version="^1.0.0",
    toolset=agents_toolset,
    inputs=["context:task"],
    output_type=AgentFinalOutput,
    output="context:agent.answer"
)
```

#### 2\. Routers

Routers（ルーター）は、Components を事前定義された構造へオーケストレーションし、Flow 構成内の実行順序を制御します。
Flow 構成は複数の Components から成り立ちますが、効果的なビジネスプロセスをモデル化するにはそれらを特定の構造で配置する必要があります。
Routers は異なるコンポーネント間の遷移を制御し、定められた実行順序が確実に守られるようにします。

技術的な観点では、Routers はコンポーネント同士を結ぶ LangGraph のエッジをラップし、Flow 構成全体で正しい実行フローを強制するロジックを実装します。
また、直前のコンポーネントのステータスやメッセージなど、Flow 構成の state 内の属性に基づいて経路選択を判断します。
一例として、1 つのエージェントがリード役となり、他のエージェントがサブエージェントとして個別の小さなタスクを実行するスーパーバイザー（supervisor）方式が挙げられます。

Router の図解例を以下に示します。

```mermaid
flowchart LR
    Start[IssueTriageComponent] --> Router{"Router<br><br>Inspects final message<br>from IssueTriageComponent<br>based on select_path tool call<br>argument directs execution"}
    Router --> Proceed[SecurityExpertComponent]
    Router --> Error[DeveloperComponent]
```

#### 3\. State

各 Flow 構成は、異なるコンポーネント間で情報を受け渡すためのグローバルな State オブジェクトを持ちます。

##### 実装

State オブジェクトは、事前定義された必須属性と柔軟な _context_ 属性を含む辞書（dict）です。
context はネストされた辞書であり、Flow 構成内の各コンポーネントが出力結果をキーと値のペアとして書き込み、後続のコンポーネントがそれを参照できるようにします。

```python
class AgentState(TypedDict):
    status: AgentStatusEnum
    conversation_history: Annotated[
        dict[str, list[BaseMessage]]
    ]
   ui_chat_log: Annotated[list[UiChatLog]]
   context: dict[str, str | int | float]
```

#### 4\. Prompts

Prompts（プロンプト）は、汎用コンポーネントに具体的な役割を与えるためのテキストテンプレートです。
設定時に、汎用コンポーネントは _prompt id_ を介してプロンプトに紐付ける必要があります。
プロンプトテンプレートには動的な値を埋め込むためのプレースホルダーフィールドを含めることができます。プレースホルダーを使用する場合、その名前はコンポーネントの[入力](#inputs)と一致している必要があります。

##### 実装

すべてのプロンプトは、AI Gateway 内で定義されたプロンプトレジストリに配置する必要があります。

#### 5\. Tools

Tools（ツール）は、コンポーネントが実行中に外部環境に対して行えるアクションを表します。
たとえるなら、ツールは個人が持つスキルのようなものです。組織内で任命された役割を果たすには、その職務記述書に見合った適切なスキルセットを備えている必要があります。
たとえば、CFO は組織全体を代表して財務諸表を発行でき、データベース管理者はデータベースサーバーを再起動できます。これと同様に、Flow 構成においても各コンポーネントの役割に応じて適切なツールを割り当てる必要があります。

##### 実装

本提案では、ツールの開発および管理に関する既存の設計方針は変更しません。
ツールの実装方法はこちらの[ドキュメント](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/blob/main/docs/adding_new_tool.md?ref_type=heads)に、ツールの権限と設定については Duo Workflow アーキテクチャの[ブループリント](../duo_workflow/_index.md)に記載されています。

## 今後の展望 {#future-evolution}

次のステップとして、顧客向け DSL の実装が検討対象となります。
これには追加の開発工数と、AI Catalog チームとの連携が必要になります。
