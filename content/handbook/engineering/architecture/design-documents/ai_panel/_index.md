---
title: "AI パネル"
status: ongoing
creation-date: "2025-11-21"
authors: [ "@fredericcaplette"]
coach: ["@ntepluhina"]
approvers: [ ]
owning-stage: "ai"
participating-stages: ["plan"]
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/ai_panel/
upstream_sha: b4eeb07f0d5f46e2fc5f8572be1a2547261aed89
translated_at: "2026-04-26T03:00:00Z"
translator: claude
stale: false
lastmod: "2025-12-04T18:27:42+01:00"
---


{{< engineering/design-document-header >}}


## 概要

AI パネルは、GitLab のさまざまな AI 機能に統一されたインターフェイスを提供するサイドパネルコンポーネントです。一貫したナビゲーションとレイアウト構造を維持しながら、各種サブアプリケーションを動的に読み込むコンテナとして機能します。

## 用語

### AI パネル

メインのコンテナコンポーネント (`ai_panel.vue`) で、パネル全体の状態、ナビゲーション、コンテンツのレンダリングを管理します。

### ナビゲーションレール

垂直方向のナビゲーションコンポーネント (`navigation_rail.vue`) で、AI パネルにタブベースのナビゲーションを提供します。さまざまな AI 機能（チャット、履歴、セッション、提案）用のアイコンボタンをレンダリングし、タブの切り替え、キーボードショートカット、無効化状態を処理します。ナビゲーションレールはレスポンシブにレイアウトを適応させ（デスクトップでは垂直、モバイルでは水平）、疎結合を保つためにイベントを介して AI パネルと通信します。

### コンテンツコンテナ

レンダリングレイヤーコンポーネント (`content_container.vue`) で、AI パネルのインフラストラクチャとサブアプリケーションの間に位置します。アクティブなタブのコンポーネントを動的にレンダリングし、パネルヘッダー（タイトル、戻るボタン、折りたたみ/最大化コントロール）を管理し、コンテキストデータの props パススルーパターンを維持しながら、サブアプリケーションとパネル間でイベントを中継します。

## 動機

FY26 を通じて GitLab の AI 機能が拡大するにつれ、AI を単にアプリケーション内に追加するだけでは不十分であり、ユーザーの移動先に常に AI とのやり取りが追従し、AI への作業委譲による生産性向上のメリットをいつでも受けられる仕組みに投資すべきであることが明らかになりました。その解決策として、GitLab プラットフォーム全体でレスポンシブに動作するサイドパネル型の UI コンポーネントを構築することにしました。

また、それとは別に、各 AI チームが開発した機能をパネル内に統合できるようにしたいという狙いもありました。このように開発を分離するには、パネルの UI や UX の振る舞いを特定の実装と密結合させることなく複数の AI 機能（チャット、エージェント、履歴、セッション）を組み込め、双方のチームが素早くイテレーションを回して迅速に対応できる柔軟なアーキテクチャが必要でした。アプリ間の境界を明確にして、あるチームの変更が意図せず他チームの機能を壊す事態を防ぐことで、各チームが安心して素早くイテレーションを進められる仕組みを構築・徹底しました。

## ゴール

- サブアプリケーションに依存せず、GitLab 全体のすべてのページで動作する再利用可能なパネルコンテナを提供する
- ユーザーの画面遷移に応じた動的なコンテンツ切り替えを実現する
- すべての AI 機能とページにわたって一貫したパネルの動作（開閉、最大化、ナビゲーション）を維持する
- パネルのロジックを重複させることなく、クラシックとエージェンティックの両方のチャットモードをサポートする

## 解決すべきハイレベルなアーキテクチャ上の問題

### 設定インジェクションパターン

AI パネルでは Vue の `provide/inject` メカニズムを使用し、Rails から渡される静的データを、AI Panel・Navigation Rail・Content container を経由して明示的にパススルーすることなく、そのデータを必要とするアプリへ直接注入します。たとえば、(`init_duo_panel.js`) でチャットコンポーネントを設定する場合、マウント時に以下の内容を含む `chatConfiguration` オブジェクトが作成され、コンポーネントツリーに注入されます。

- エージェンティックモードとクラシックモードの両方のチャット用のコンポーネント参照
- 各モードのタイトル
- すべてのチャットインスタンスで共有されるデフォルトの props

このパターンにより、パネル側をサブアプリケーションの実装に依存しない状態に保ちつつ、初期化レイヤーでフィーチャーフラグやユーザー権限に基づいて利用可能なコンポーネントを決定できます。

### Vue Router の統合

パネルは Vue Router と統合されており、AI 機能内でのディープリンクやナビゲーションを実現しています。ルーターは初期化時に作成され (`createRouter`)、エージェントセッション機能をはじめとして、パネルと各サブアプリケーションの間で共有されます。なお、Duo Chat は依然として独自の内部 `mode` 切り替えロジックに依存しているため、このルーターを使用していません。将来的にはこの独自ロジックを廃止し、ルートごとに単一のコンポーネントをサポートする形へ移行することが望ましいです。

この共有ルーターにより、次のことが実現できます。

- 特定のパネル状態への直接 URL アクセス（例: `/agent-sessions/`）
- パネル内でのブラウザの戻る/進むナビゲーション
- パネルを特定のルートに依存させない、ルートベースのコンポーネントレンダリング

`currentTabComponent.initialRoute` プロパティは、タブベースのナビゲーションとルーターベースのナビゲーションの橋渡しとして機能し、ルーティングの責務をパネルからサブアプリケーションへ委譲できるようにします。Duo Chat（ルートパス "/" を所有）以外のサブアプリケーションでは、初期ルートを定義しておくのが望ましいです。将来的には改善を重ね、初期ルーター設定から動的に読み込む仕組みにすることも可能です。

### コンポーネントの非依存性

`ai_panel.vue`、`content_container`、`navigation_rails` はいずれも、描画対象の具体的なサブアプリケーションに依存しないよう意図的に設計されています。これは以下の仕組みによって実現されています。

**動的なコンポーネント読み込み**: パネルは設定ベースのアプローチを採用しており、Rails から受け取る必要があるアプリケーション固有の情報は、前述の `provide/inject` パターンを通じて渡されます。これにより、パネル自体を変更することなく、異なる実装（クラシックとエージェンティック）を切り替えられます。

**タブベースのコンテンツマッピング**: `currentTabComponent` 算出プロパティがタブの識別子を対応するコンポーネントおよび props にマッピングし、パネルを個別機能の実装から切り離すルーティングレイヤーとして機能します。

**Props パススルーパターン**: パネルは汎用的な props (`userId`、`projectId`、`namespaceId` など) を受け取り、スプレッド演算子を介して子コンポーネントにそのまま渡すため、各サブアプリ固有の要件を把握する必要がありません。

**イベント駆動の通信**: パネルはイベント (`close-panel`、`go-back`、`switch-to-active-tab`) を介してサブアプリケーションと通信します。これらのイベントには、単一のアプリ専用の名前 (`close-chat`、`switch-to-chat-history` など) ではなく、汎用的なアクション名が付けられています。ai_panel レイヤーをビジネスロジックを持たない純粋な UI 要素に保つことは極めて重要です。これにより、パネル側でナビゲーション・状態管理・レイアウトの一貫した基盤を提供しつつ、各チームが個別の AI 機能を独立して開発し、イテレーションを進められます。

### ナビゲーションレールコンポーネント用のコンテナパターン

AI 機能が複雑化するにつれ、ナビゲーションレールの一部の項目では単純なボタン操作以上の処理が求められるようになります。エージェントセレクターや最近のチャットといったコンポーネントは、特定のアプリの体験（例: Duo Chat）の一部でありながら、独自の API 呼び出しや状態管理、複雑なロジックを必要とします。

アーキテクチャ上の境界を保ちつつ、こうした「ナビゲーションレール内のミニアプリ」を扱うため、パネル全体の責務とアプリ固有のナビゲーションロジックを明確に分離する**コンテナパターン**を採用します。

#### コンテナを使用するタイミング

アプリのナビゲーションレール項目で以下の要件がある場合は、コンテナコンポーネントを作成します。

- **API 呼び出しとデータ取得** - コンポーネントから GraphQL または REST エンドポイントへのクエリが必要になる場合
- **状態管理** - コンポーネントが単純な UI トグルにとどまらない独自の状態を管理する場合
- **複雑なインタラクション** - コンポーネントに複雑なロジック、イベント処理、またはユーザーワークフローがある場合
- **関連する複数の項目** - 同一アプリの複数のナビゲーションボタン間で状態やロジックを共有する場合

コンテナの導入が適している例:

- API 駆動のエージェントリストと選択状態を持つエージェントセレクター
- チャット履歴の取得と管理機能を持つ最近のチャット機能
- 未読カウントとリアルタイム更新を持つ通知センター

コンテナが不要な例:

- タブ切り替えイベントのみを送出するシンプルなナビゲーションボタン
- ツールチップ付きの静的アイコン
- 区切り線または視覚的な仕切り

#### コンテナの責務

ナビゲーションレールのコンテナコンポーネントは以下の責務を担います。

**アプリ固有の状態を保持する**

- そのアプリにのみ関係する状態（例: 選択中のエージェント、アクティブなチャットモード、チャットの利用可否）を管理する
- この状態をナビゲーションレールや他のアプリから分離して保つ
- 必要に応じて Apollo キャッシュの mutation またはコンポーネントデータを通じて状態を更新する

**アプリ固有のイベントとロジックを処理する**

- アプリのナビゲーション項目に固有のユーザー操作を処理する
- ナビゲーション機能に必要な API 呼び出しを行う
- ナビゲーションオプションを有効化/無効化するためのビジネスロジックを実装する

**関連するナビゲーション項目をグループ化する**

- 単一のアプリのすべてのナビゲーションボタン/コンポーネントをレンダリングする
- ナビゲーションレールと一貫したスタイリングとレイアウトを維持する
- アプリのナビゲーション要素に対する単一のエントリーポイントを提供する

**明確な境界を設ける**

- ナビゲーションレールにシンプルなインターフェイス（props の入力、イベントの出力）を公開する
- 複雑さを内部にカプセル化して、ナビゲーションレールをシンプルに保つ
- レールを変更することなく、将来のナビゲーション機能を追加できるようにする

#### ナビゲーションレールとの契約

コンテナは、最小限のインターフェイスを介してナビゲーションレールと通信します。

**ナビゲーションレールから受け取る props**:

- `activeTab` - 現在アクティブなタブの識別子
- `isExpanded` - パネルの展開状態
- アプリ固有の設定（例: `isChatDisabled`、`chatDisabledTooltip`）
- コンテキストデータ（例: `projectId`、`namespaceId`）

**ナビゲーションレールへ送出するイベント**:

- `handleTabToggle` - タブ切り替えの要求（パネルレベルの責務）
- パネルの更新を伴うアプリ固有のアクション（例: `new-chat`、`newChatError`）

ナビゲーションレールでは以下のことを避ける必要があります。

- コンテナの内部状態やロジックを関知すること
- コンテナ内部の機能実装方法を前提とすること
- コンテナコンポーネントやそのデータを直接操作したり、メソッドを直接呼び出したりすること

#### メリット

このパターンには以下のメリットがあります。

- **明確な関心の分離** - パネルレベルのロジックはナビゲーションレールに留まり、アプリ固有のロジックはコンテナ内に収まる
- **保守性の向上** - あるアプリのナビゲーションを変更しても、他のアプリやレールに影響しない
- **高い拡張性** - レールを変更することなく、コンテナに新しい機能を追加できる
- **テスト容易性の向上** - コンテナをナビゲーションレールから切り離して単体テストできる

### ナビゲーションレール

`navigation_rail.vue` コンポーネントには、異なる AI 機能間のナビゲーションを提供することと、AI パネル全体の体験をカスタマイズすることという 2 つの役割があります。エンジニアリングの観点からは、Duo Chat のような単一アプリ固有の機能ではなく、複数のアプリケーションにまたがる関心事のみをこのコンポーネントで扱うのが望ましいです。

#### 現在のアーキテクチャの制限

現在、すべてのナビゲーション項目（new chat、current chat、history、sessions、suggestions）はナビゲーションレール内の同じ階層でレンダリングされています。アプリケーションの規模が大きくなるにつれ、このフラットな構造の設計上の課題が浮き彫りになりました。Duo Chat 固有のナビゲーション項目 (`new_chat`、`current_chat`、`history`) がパネルレベルのナビゲーション (sessions、suggestions) と混在しているため、Duo Chat 固有の状態とロジックを管理しにくくなっています。

#### Duo Chat へのコンテナパターンの適用

前述の **ナビゲーションレールコンポーネント用のコンテナパターン** に従い、Duo Chat 関連のナビゲーション項目をすべてカプセル化する新しい `duo_chat_navigation_container.vue` コンポーネントを導入することを推奨します。

このコンテナでは、次のようにパターンを実装します。

**Duo Chat ナビゲーションの状態を保持する**

- アクティブなチャットモード（クラシック vs エージェンティック）の管理
- チャットの利用可否と無効化状態の追跡
- エージェント選択状態の処理（エージェンティックモード用）

**関連するナビゲーション項目をグループ化する**

- エージェントセレクター機能を持つ `new_chat` ボタン
- アクティブな会話を開く `current_chat` ボタン
- チャット履歴を開く `history` ボタン

**ナビゲーションレールの契約を維持する**

- props の受け取り: `activeTab`、`isExpanded`、`isChatDisabled`、`chatDisabledTooltip`、`projectId`、`namespaceId`
- イベントの送出: `handleTabToggle`、`new-chat`、`newChatError`

これにより、コンポーネントの階層が次のように整理されます。

- **ナビゲーションレール** はパネルレベルの関心事（レイアウト、sessions、suggestions）を扱う
- **Duo Chat ナビゲーションコンテナ** はチャット固有の関心事（チャットモード、history、new chat）を扱う
- **個々のナビゲーションボタン** はシンプルで表示専用の（プレゼンテーショナルな）コンポーネントに徹する

パネル全体で共有する必要があるロジックはナビゲーションレールや AI パネルコンポーネントへ引き上げられるため、各コンポーネントを適切な抽象度で動作させることができます。

**コード例**

`navigation_rail.vue` をリファクタリングして、Duo Chat ナビゲーションを独自のコンテナに抽出する方法は次のとおりです。

```vue
<!-- navigation_rail.vue - Simplified to focus on panel-level concerns -->
<template>
  <div
    class="gl-ml-3 gl-flex gl-items-center gl-gap-3..."
    role="tablist"
    aria-orientation="vertical"
  >
    <!-- Duo Chat navigation container handles all chat-related items -->
    <duo-chat-navigation-container
      :active-tab="activeTab"
      :is-expanded="isExpanded"
      :is-chat-disabled="isChatDisabled"
      :chat-disabled-tooltip="chatDisabledTooltip"
      :project-id="projectId"
      :namespace-id="namespaceId"
      @handleTabToggle="toggleTab"
      @new-chat="handleNewChat"
      @newChatError="handleNewChatError"
    />

    <!-- Panel-level navigation items remain in the rail -->
    <template v-if="showSessionsButton">
      <div class="gl-my-3 gl-h-5 gl-w-1..." name="divider"></div>
      <gl-button
        v-gl-tooltip.left
        icon="session-ai"
        :class="['ai-nav-icon', { 'ai-nav-icon-active': activeTab === 'sessions' }]"
        @click="toggleTab('sessions')"
      />
    </template>

    <gl-button
      v-if="showSuggestionsTab"
      v-gl-tooltip.left
      icon="suggestion-ai"
      class="!gl-rounded-lg max-lg:gl-ml-auto lg:gl-mt-auto"
      :class="['ai-nav-icon', { 'ai-nav-icon-active': activeTab === 'suggestions' }]"
      @click="toggleTab('suggestions')"
    />
  </div>
</template>

<script>
import DuoChatNavigationContainer from './duo_chat_navigation_container.vue';

export default {
  name: 'NavigationRail',
  components: {
    DuoChatNavigationContainer,
  },
  // ... rest of component logic
};
</script>
```

```vue
<!-- duo_chat_navigation_container.vue - New component for chat navigation -->
<template>
  <div class="gl-flex gl-items-center gl-gap-3 lg:gl-flex-col">
    <new-chat-button
      :project-id="projectId"
      :namespace-id="namespaceId"
      :active-tab="activeTab"
      :is-expanded="isExpanded"
      :is-chat-disabled="isChatDisabled"
      :is-agent-select-enabled="isAgenticMode"
      :chat-disabled-tooltip="chatDisabledTooltip"
      @new-chat="$emit('new-chat', $event)"
      @toggleTab="$emit('handleTabToggle', $event)"
      @newChatError="$emit('newChatError', $event)"
    />

    <gl-button
      v-gl-tooltip.left="{ title: formattedDuoShortcutTooltip, html: true }"
      icon="duo-chat"
      :class="['ai-nav-icon', { 'ai-nav-icon-active': activeTab === 'chat' }]"
      @click="$emit('handleTabToggle', 'chat')"
    />

    <gl-button
      v-gl-tooltip.left
      icon="history"
      :class="['ai-nav-icon', { 'ai-nav-icon-active': activeTab === 'history' }]"
      @click="$emit('handleTabToggle', 'history')"
    />
  </div>
</template>

<script>
import { duoChatGlobalState } from '~/super_sidebar/constants';
import { CHAT_MODES } from 'ee/ai/tanuki_bot/constants';
import NewChatButton from './new_chat_button.vue';

export default {
  name: 'DuoChatNavigationContainer',
  components: {
    NewChatButton,
  },
  props: {
    activeTab: { type: String, default: null },
    isExpanded: { type: Boolean, default: true },
    isChatDisabled: { type: Boolean, default: false },
    chatDisabledTooltip: { type: String, default: '' },
    projectId: { type: String, default: null },
    namespaceId: { type: String, default: null },
  },
  data() {
    return {
      duoChatGlobalState,
    };
  },
  computed: {
    isAgenticMode() {
      return this.duoChatGlobalState.chatMode === CHAT_MODES.AGENTIC;
    },
    formattedDuoShortcutTooltip() {
      // Chat-specific tooltip logic moved here
      // ...
    },
  },
};
</script>
```

このリファクタリングにより、以下のメリットが得られます。

- **明確な関心の分離**: チャットのナビゲーションロジックがパネル全体のナビゲーションから切り離される
- **保守性の向上**: チャットのナビゲーションを変更しても sessions や suggestions に影響しない
- **高い拡張性**: レールを変更することなく、新しいチャット機能をコンテナに追加できる
- **テスト容易性の向上**: チャットのナビゲーションをパネル全体のナビゲーションと切り離してテストできる

### コンテンツコンテナ

`content_container.vue` コンポーネントは、AI パネルのインフラストラクチャとサブアプリケーションの間のレンダリングレイヤーとして機能し、以下を処理します。

**コンポーネントのレンダリング**

- Vue の `<component :is>` パターンを使用して、アクティブなタブのコンポーネントを動的にレンダリングする
- Vue コンポーネントと静的 HTML 文字列（エラーメッセージや利用不可状態用）の両方をサポートする
- チャットモードを含む算出プロパティ `componentKey` を使用し、クラシックチャットとエージェンティックチャットの切り替え時にコンポーネントを強制的に再生成することで、モード変更後に前の状態が残るのを防ぐ

**ヘッダー管理**

- アクティブなタブのタイトルを表示し、`change-title` イベントによる動的なタイトル更新にも対応する
- `showBackButton` が true の場合、戻るボタンの機能を提供する
- パネル状態管理のための折りたたみと最大化/最小化コントロールを備える

**Props パススルー**

コンテンツコンテナはコンテキストの props (`userId`、`projectId`、`namespaceId` など) を受け取り、`v-bind="activeTab.props"` を使用してサブアプリケーションに渡すことで、コンテナ側で各サブアプリ固有の要件を把握する必要がない非依存パターンを維持します。

**イベントの中継**

サブアプリケーションと AI パネルの間でイベントを中継します。

- `@switch-to-active-tab` - サブアプリケーションから他のタブへの切り替えをトリガーできるようにする
- `@change-title` - サブアプリケーションからパネルヘッダーのタイトルを動的に更新できるようにする
- `@closePanel` および `@toggleMaximize` - パネル状態の変更を親コンポーネントへ中継する

**アクセシビリティ**

- すべてのインタラクティブ要素に適切な ARIA ラベルを使用する
- ボタンアクション用のツールチップディレクティブを実装する
- `<aside>` や見出し要素を用いたセマンティックな HTML 構造を維持する

コンテンツコンテナは意図的にシンプルに保ち、描画処理に専念させることで、一貫した UI 基盤を提供しつつビジネスロジックはすべてサブアプリケーションに委譲しています。

### モノリシックなアプリではなく、サブアプリケーションを分離する理由

AI パネルアーキテクチャでは、サブアプリケーションを単一のモノリシックなアプリケーションに統合するのではなく、意図的に分離した構成をとっています。

**メリット**

1. **チームの自律性と開発速度** - 複数のチーム（Duo Chat、Agent foundations、Project Studio）が、リリースの調整や他チームの完了待ちをすることなく、独立して変更をデプロイできます。

1. **結合度の低減** - ある機能への変更が他チームの機能を壊すリスクが下がり、チームをまたぐ大規模なテストの必要性が減ります。

1. **移行と進化のしやすさ** - すべてのサブアプリケーションに同時変更を強いることなく、新しい AI 機能の追加やレガシー機能の廃止を進められます。

**許容しているトレードオフ**

- 状態の共有には Apollo キャッシュを介した明示的な連携が必要になる
- サブアプリケーション間で一部のコードが重複する可能性がある
- 機能間のナビゲーションにイベントベースの通信が必要になる
- モノリシックなアプローチに比べて初期セットアップが複雑になる

パネル基盤が十分な共通機能（ナビゲーション、レイアウト、状態管理パターン）を提供しているため、各アプリの独立性を保ちながら重複を最小限に抑えられます。

### グローバル状態管理

AI パネルにはすでに、すべてのアプリ間で共有されるグローバル状態として `vue-apollo` が存在します。VueX、Pinia、Observables などの他の状態管理手法の導入は極力避ける必要があります。

**レガシー VueX ストア**

現在 `init_duo_panel.js` ファイルには、クラシックとエージェンティックの両方の Duo Chat 実装で使用されている VueX ストアが含まれています。この VueX ストアを新機能やサブアプリケーションで拡張・利用することは避け、既存のチャット実装からも完全に削除することを目指します。状態管理にはすべて、後述する Apollo Client のキャッシュを使用する必要があります。

**マイグレーション計画: VueX から Apollo へ**

現在の Duo Chat の VueX ストアは、メッセージの状態とチャットのやり取りを管理しています。Apollo Client のキャッシュへ移行する手順は以下のとおりです。

**現在の VueX の用途**

現在、VueX ストアは以下の処理を担っています。

- チャットメッセージ（送受信両方）の保持
- 送信中（保留状態）メッセージの状態管理
- 会話履歴の追跡

**マイグレーションのアプローチ**

1. **メッセージはすでに Apollo キャッシュに存在する** - チャットメッセージは GraphQL クエリで取得されるため、すでに Apollo キャッシュ内に存在しています。VueX で状態を二重管理する代わりに、この既存のキャッシュを活用できます。

1. **メッセージ状態をコンポーネントデータに移す** - `agentic_duo_chat` のルートコンポーネントでメッセージをデータプロパティとして保持し、子コンポーネントへ props として渡すことで、この用途でのグローバルストアが不要になります。あるいは、子コンポーネントから Apollo キャッシュを直接クエリし、最新データをリアクティブに取得することも可能です。

1. **送信中のメッセージを楽観的レスポンスで処理する** - メッセージ送信時には、Apollo 組み込みの [optimisticResponse](https://apollo.vuejs.org/api/apollo-mutation.html#optimisticresponse) 機能を使って送信待ち状態を処理します。

```javascript
// In chat component
async sendMessage(content) {
  await this.$apollo.mutate({
    mutation: sendMessageMutation,
    variables: { content, conversationId: this.conversationId },
    optimisticResponse: {
      __typename: 'Mutation',
      sendMessage: {
        __typename: 'ChatMessage',
        id: `temp-${Date.now()}`,
        content,
        author: this.currentUser,
        timestamp: new Date().toISOString(),
      }
    },
    // Apollo automatically updates queries that include ChatMessage
    // and replaces the optimistic response with real data when it arrives
  });
}
```

Apollo がこのライフサイクルを自動的に処理します。

- 楽観的メッセージを即座にキャッシュへ追加する（UI へ即時にフィードバック）
- 実際のレスポンスが返ってきた時点で、楽観的エントリを自動的に削除する
- サーバーから返された実際のメッセージデータに置き換える
- 手動のクリーンアップやフィルタリングが不要になる

**マイグレーションのメリット**

- **信頼できる唯一の情報源** - 状態の二重管理（VueX + Apollo）を解消できる
- **自動キャッシュ更新** - Apollo のリアクティブキャッシュにより、すべてのコンポーネントへ変更が伝播する
- **複雑性の軽減** - VueX ストアを GraphQL レスポンスと手動で同期する必要がなくなる
- **パフォーマンスの向上** - Apollo 組み込みのキャッシングと正規化を活用できる
- **一貫性** - AI パネル全体のアーキテクチャと整合する

**マイグレーション手順**

1. クライアント専用の保留中メッセージ状態に対する GraphQL 型定義を作成する
2. Apollo Client 設定で保留中メッセージ用のローカルリゾルバーを実装する
3. チャットコンポーネントを更新し、VueX ストアではなく Apollo キャッシュから読み取るようにする
4. VueX のアクションを Apollo の mutation とキャッシュ更新に置き換える
5. `init_duo_panel.js` から VueX ストアの初期化処理を削除する
6. メッセージの送信、受信、保留中状態が正しく動作することをテストする
7. クラシックモードとエージェンティックモードの両方でチャット機能にリグレッションがないことを確認する

#### グローバル状態管理の提案

AI パネルでは、すべてのサブアプリケーションにまたがる共有状態の信頼できる唯一の情報源として、Apollo Client のキャッシュを活用することを推奨します。このアプローチにより、新たな状態管理ライブラリを追加することなく、既存の GraphQL インフラストラクチャとの一貫性を保てます。

**共有 Apollo Provider**

`apolloProvider` は `init_duo_panel.js` での初期化時に一度だけ作成され、Vue インスタンスに注入されます。これにより、すべてのサブアプリケーション（chat、agents、sessions）が同じ Apollo Client インスタンスとキャッシュを共有するようになり、以下が実現します。

- アクティブなすべてのサブアプリケーションへ伝播する自動キャッシュ更新
- 一貫したデータ取得とキャッシュの挙動
- 共有キャッシュのヒットによるネットワークリクエストの削減

**ローカルリゾルバーを用いたクライアント専用フィールド**

サブアプリケーション間で共有する必要がある UI 状態（例: アクティブなエージェント選択、パネル設定、一時的なフラグ）には、Apollo の `@client` ディレクティブとローカルリゾルバーを使用できます。

まず、GraphQL クエリファイル `graphql/queries/get_ai_panel_state.query.graphql` を作成します。

```graphql
query GetAiPanelState {
  aiPanelState @client {
    selectedAgent
    userPreferences
  }
}
```

次に、`init_duo_panel.js` で型定義とリゾルバーを使用して Apollo Client を構成します。

```javascript
import aiPanelStateTypeDefs from './graphql/typedefs/ai_panel_state.typedefs.graphql';
import getAiPanelStateQuery from './graphql/queries/get_ai_panel_state.query.graphql';

const resolvers = {
  Query: {
    aiPanelState: () => ({
      __typename: 'AiPanelState',
    }),
  },
};

const apolloProvider = new VueApollo({
  defaultClient: createDefaultClient({
    typeDefs: aiPanelStateTypeDefs,
    resolvers,
  }),
});

// Initialize cache with default values
apolloProvider.defaultClient.cache.writeQuery({
  query: getAiPanelStateQuery,
  data: {
    aiPanelState: {
      __typename: 'AiPanelState',
      selectedAgent: null,
      userPreferences: null,
    },
  },
});
```

型定義ファイル `graphql/typedefs/ai_panel_state.typedefs.graphql` を作成します。

```graphql
extend type Query {
  aiPanelState: AiPanelState!
}

type AiPanelState {
  selectedAgent: Agent
  userPreferences: PanelPreferences
}
```

サブアプリケーションは、Vue Apollo のコンポーネントオプションを使用して、この共有状態を読み書きできます。

```vue
<script>
import getAiPanelStateQuery from './graphql/queries/get_ai_panel_state.query.graphql';

export default {
  name: 'AgentSelector',
  apollo: {
    aiPanelState: {
      query: getAiPanelStateQuery,
    },
  },
  computed: {
    selectedAgent() {
      return this.aiPanelState?.selectedAgent;
    },
  },
  methods: {
    selectAgent(agent) {
      this.$apollo.provider.defaultClient.cache.writeQuery({
        query: getAiPanelStateQuery,
        data: {
          aiPanelState: {
            __typename: 'AiPanelState',
            selectedAgent: agent,
          },
        },
      });
    },
  },
};
</script>

<template>
  <div>
    <p v-if="selectedAgent">Selected: {{ selectedAgent.name }}</p>
    <button @click="selectAgent(newAgent)">Select Agent</button>
  </div>
</template>
```

このパターンには以下のメリットがあります。

- GraphQL スキーマによる型安全な状態管理
- 同じキャッシュフィールドを監視するすべてのコンポーネントへのリアクティブな更新
- Apollo をすでに利用している開発者にとって馴染みのある GraphQL パターン
- 追加の状態管理ライブラリへの依存が不要
- サーバーデータとクライアント専用 UI 状態の明確な分離

### 権限

AI パネルのアーキテクチャでは、権限に関する責務を Rails バックエンド、パネル基盤、各サブアプリケーションの 3 つのレイヤーに分離しています。

**ユーザースコープの権限**

AI パネルはユーザースコープで動作します。つまり、GitLab 内のあらゆるページ（各種プロジェクト、グループ、設定ページなど）に表示され、ユーザーがアプリケーション内を遷移しても維持されます。このように全体に常駐するため、権限チェックは特定のプロジェクトやグループに紐付けるのではなく、すべてユーザー単位で実行する必要があります。

これには以下のような重要な意味があります。

- 権限チェックで特定のプロジェクトやグループのコンテキストを前提にできない
- 各機能はユーザー単位の利用資格（例: GitLab Duo Pro サブスクリプション、シート割り当て）を検証する必要がある
- コンテキスト固有の権限（例: プロジェクト単位のフィーチャーフラグ）は、パネル基盤ではなくサブアプリケーション側で処理するのが望ましい
- ユーザーの画面遷移に伴う権限コンテキストの変化を、パネル側で適切に処理する必要がある

**Rails レイヤー（バックエンド）**

Rails バックエンドは、以下を担当します。

- AI パネルをそもそもレンダリングするかどうかを判定する（レイアウト/ビューロジックによる）
- `#duo-chat-panel` 要素のデータ属性を介して初期設定を提供する
- ネームスペース/プロジェクトレベルでチャット機能が無効になっている場合に `chatDisabledReason` prop を設定する
- `agenticAvailable` や `agenticUnavailableMessage` などの props を通じて機能の利用可否を制御する

バックエンドは、要素の dataset を通じて権限関連のデータをフロントエンドに渡します。

```javascript
const {
  chatDisabledReason,
  agenticAvailable,
  agenticUnavailableMessage,
  // ... other config
} = el.dataset;
```

**AI パネルレイヤー（インフラストラクチャ）**

パネル基盤は、UI レベルでの権限制御を担当します。

- `navigation_rail.vue` コンポーネントが `chatDisabledReason` を受け取り、ナビゲーションボタンに無効化状態を適用する
- `isChatDisabled` が true の場合、パネルはタブの切り替えを抑止し、機能が利用できない理由を説明するツールチップを表示する
- パネル自体は権限の判定を行わず、バックエンドから渡された状態を反映するのみとする

**サブアプリケーションレイヤー（機能固有）**

個々のサブアプリケーション（Duo Chat、Agentic Chat、Sessions）は、以下を担当します。

- 機能固有の権限をチェックする
- 一部の機能のみ利用可能な場合にグレースフルデグラデーション（段階的な機能縮退）を行う
- 適切なエラーメッセージまたはフォールバック UI を表示する

たとえば、`init_duo_panel.js` の `chatConfiguration` では、読み込むチャットコンポーネントを次のように決定します。

```javascript
const chatConfiguration = {
  agenticComponent: parseBoolean(agenticAvailable)
    ? DuoAgenticChat
    : agenticUnavailableMessage || __('Chat is not available.'),
  classicComponent: DuoChat,
  // ...
};
```

このレイヤー構造により、以下の点が担保されます。

- 権限ロジックを確実に適用できるバックエンド側に集約できる
- パネル基盤を特定の機能に依存しない再利用可能な状態に保てる
- サブアプリケーション側で機能固有の権限処理を実装できる
- 関心の明確な分離により、複数レイヤーでの権限チェックの重複を防げる

### コンテキストの受け渡し

AI パネルは Rails バックエンドからページのコンテキストを受け取り、サブアプリケーションへ渡すことで、コンテキストに応じた AI 機能を実現します。現在、このコンテキストは主に Duo Chat で利用されており、ユーザーが開いているページに応じた適切なサポートを提供するために使われています。

**コンテキストデータのフロー**

コンテキストは Rails → パネル初期化 → AI パネルコンポーネント → サブアプリケーションへと流れます。

1. **Rails バックエンド** が `#duo-chat-panel` 要素にコンテキストデータ属性を設定する。

```ruby
# Example: Rails view rendering the panel element
<div id="duo-chat-panel"
     data-user-id="<%= current_user.id %>"
     data-project-id="<%= @project.id %>"
     data-namespace-id="<%= @project.namespace.id %>"
     data-root-namespace-id="<%= @project.root_namespace.id %>"
     data-resource-id="<%= @resource.id %>"
     data-metadata="<%= @metadata.to_json %>">
</div>
```

1. **パネル初期化** (`init_duo_panel.js`) はデータセットからコンテキストを抽出する。

```javascript
const {
  userId,
  projectId,
  namespaceId,
  rootNamespaceId,
  resourceId,
  metadata,
  // ...
} = el.dataset;
```

1. **AI パネルコンポーネント** はコンテキストを props として受け取り、props パススルーパターンを介してサブアプリケーションに渡す。

```javascript
// In ai_panel.vue currentTabComponent computed property
return {
  component: this.currentChatComponent,
  props: {
    mode: chatMode,
    ...this.chatConfiguration.defaultProps  // Contains context props
  },
};
```

1. **サブアプリケーション** は `chatConfiguration.defaultProps` で定義された props を介してコンテキストを受け取る。

```javascript
const chatConfiguration = {
  defaultProps: {
    isEmbedded: true,
    userId,
    projectId,
    namespaceId,
    rootNamespaceId,
    resourceId,
    metadata,
    // ...
  },
};
```

**動的なコンテキストの更新**

一部のコンテキスト値は実行時に動的に更新されます。例えば、`resourceId` は利用可能な場合、アクティブなワークアイテム ID で上書きされます。

```javascript
render(createElement) {
  const latestActiveWorkItemId = activeWorkItemIds.value[activeWorkItemIds.value.length - 1];
  return createElement(AIPanel, {
    props: {
      resourceId: latestActiveWorkItemId ?? resourceId,
      // ...
    },
  });
}
```

**コンテキストの利用**

現在、このコンテキストを主に利用しているのは **Duo Chat** であり、以下の用途に活用しています。

- プロジェクト固有の提案やサポートを提供する
- ユーザーの現在のワークスペース（プロジェクト、ネームスペース）を把握する
- リソース固有の情報（例: 現在開いている Issue、マージリクエスト）にアクセスする
- 現在のページに関するメタデータに基づいてレスポンスを調整する

他のサブアプリケーション（Sessions）ではすべてのコンテキスト props を必要としない場合もありますが、パススルーパターンを通じて受け取っているため、将来必要になった際にもパネル基盤を変更せずにコンテキストへアクセスできます。

**このアプローチのメリット**

- コンテキストが初期化時に一度渡され、コンポーネントツリーを通じて自然に伝播する
- どのコンテキスト props がどのサブアプリケーションで意味を持つかをパネル側で関知せずに済む
- パネルコンポーネントを変更することなく、新しいコンテキストプロパティを追加できる
- サブアプリケーション側で必要なコンテキストのみを選択して利用できる

#### 問題点

現在のコンテキスト受け渡しの実装にはいくつか大きな制限があり、GitLab 全体でコンテキストに応じたサポートを提供するうえで課題となっています。

**ページカバレッジの不足**

現在、コンテキストの受け渡しが確実に機能するのはワークアイテムページのみです。以下のページでは、パネルとサブアプリケーションがコンテキストを認識できません。

- リポジトリページ（ワークフロー作成時には `projectId` を利用できるものの、コンテキストや `resourceId` が渡されない）
- ジョブページ（誤ったプロジェクトを推測してしまうことが多い）
- パイプラインページ
- ワークアイテム以外のほとんどの GitLab ページ

このため、一部の画面では AI 機能がうまく機能する一方、他の画面ではユーザーのコンテキストを把握できないという一貫性のないユーザー体験が生じています。

**SPA における静的なコンテキスト**

現在の実装はコントローラーベースであり、ページ読み込み時に Rails のデータ属性を介して一度だけコンテキストが設定されます。そのため、Single Page Application (SPA) では以下の問題が生じます。

- ユーザーが SPA 内を遷移してもコンテキストが更新されない
- パネル側でルートの変更や状態の遷移を検知できない
- 動的なコンテンツの切り替え（例: リストビューで別のマージリクエストに切り替える操作）によってコンテキストの更新がトリガーされない

**一貫性のない実装パターン**

ページによって、コンテキストを渡す仕組みが異なっています。

- 一部のページでは Rails コントローラーで `Gitlab::ApplicationContext.push(ai_resource_id)` を使用している
- 古いページでは（Project Studio 以前の）HAML の `provide` メカニズムを使用している
- ワークアイテムでは `activeWorkItemIds` observable を介して動的に `resourceId` を更新している
- 新規ページ向けの標準化されたアプローチが存在しない

**主要機能におけるコンテキストの欠如**

網羅的なコンテキストが不足しているため、いくつかの重要なユースケースに対応できていません。

- **オンボーディングフロー**: ユーザーが Duo 無効のグループページにいるのか、Duo 有効のプロジェクトページにいるのかを判別できない
- **Suggestions タブ**: 現在開いているページのコンテキストに応じた提案を表示できない（現在未実装）
- **Duo Chat の精度**: ワークアイテム以外のコンテキストで正確な回答を返す能力が限られる
- **将来の AI 機能**: ページのコンテキストを必要とする新しいパネル機能もすべて同じ制限を受ける

**オーナーシップとチーム間調整の課題**

- 各ページのコンテキスト提供はそれぞれの担当チームに委ねられている
- コンテキスト戦略全体のオーナーシップが明確でない
- 統一された解決策がないまま長年（数年単位で）残っている課題である

**提案する解決策: 3 段階のコンテキスト収集**

手動でのチーム間調整を最小限に抑えつつ網羅的にコンテキストをカバーするため、複数の戦略を組み合わせるアプローチを推奨します（[Issue #573737](https://gitlab.com/gitlab-org/gitlab/-/issues/573737)を参照）。

**ティア 1: コントローラーからの初期データ（低コスト・高価値）**

ページ読み込み時にデータ属性を介して、Rails コントローラーから初期コンテキストを渡します。最小限の労力でベースラインのコンテキストを提供できる方法で、すでに一部実装されています。GitLab 全体のページで対象エンティティタイプ（`@group`、`@project`、`@merge_request`、`@pipeline` など）のカバレッジを拡大します。これはすでに実施中です。

**ティア 2: SPA ナビゲーション向けの URL 監視（中コスト・AI チーム主導）**

`window.location` の変化を監視して、アプリ内の画面遷移を検知します。URL が変化した際に以下を実行します。

1. メインのエンティティコンテキストが変わっていないか確認する（例: 同じプロジェクト内のままかどうか）
1. 正規表現パターンを使って URL パスを解析し、より詳細なコンテキストを抽出する。

```javascript
const contextPatterns = [
  {
    pattern: /\/merge_requests\/(\d+)/,
    extract: (match) => ({ type: 'merge_request', iid: match[1] })
  },
  {
    pattern: /\/issues\/(\d+)/,
    extract: (match) => ({ type: 'issue', iid: match[1] })
  },
  {
    pattern: /\/pipelines\/(\d+)/,
    extract: (match) => ({ type: 'pipeline', id: match[1] })
  },
  {
    pattern: /\/blob\/([^\/]+)\/(.+)/,
    extract: (match) => ({ type: 'file', ref: match[1], path: match[2] })
  }
  // Add patterns incrementally for high-value routes
];
```

1. メインコンテキストが変化した場合（例: パイプラインからワークアイテムへの遷移）は、GraphQL クエリを発行して新しいエンティティデータを取得し、Apollo キャッシュを更新する。現在のクラスター SPA アプローチではまれなケースですが、将来的に発生する可能性があります。
1. Apollo キャッシュの mutation を介して AI パネルのコンテキストを更新する

このアプローチにより、AI チーム側で URL パターンマッチングを管理でき、他チームとの調整なしにカバレッジを段階的に拡大できます。

**ティア 3: アプリ間通信のためのブラウザイベント（個別対応）**

コンテキストの変化が標準のルーティングパターンに従わないエッジケースには、ブラウザネイティブの `CustomEvent` を使用して対応します。GitLab では同一ページ上に複数の独立した Vue アプリ（AI パネル、ワークアイテムドロワー、メインアプリなど）が存在し、それぞれが独自の Vue インスタンスと Apollo provider を持っており、同じ Apollo キャッシュインスタンスを共有していないため、この仕組みが必要になります。また、ドロワーはあらゆるアプリ上に表示されるため、ページ上の他のアプリと常に同じ Apollo キャッシュを共有させることも簡単ではありません。

エッジケースの例:

- ワークアイテムドロワーの開閉（クエリパラメーターで `window.location` を更新するが、ルーターでは制御されない）
- コンテキスト情報を持つモーダルダイアログ
- URL の変化を伴わずに読み込まれる動的コンテンツ

どの Vue アプリからでも、ブラウザイベントを介してコンテキストの更新を送出できます。

```javascript
// In work item drawer wrapper (or any other Vue app)
window.dispatchEvent(new CustomEvent('ai-panel:context-update', {
  detail: {
    resourceId: workItemId,
    resourceType: 'work_item',
    subContext: 'drawer_view',
  }
}));
```

AI パネルはこれらのイベントをリッスンし、独自の Apollo キャッシュを更新します。

```javascript
// In AI panel initialization (init_duo_panel.js)
window.addEventListener('ai-panel:context-update', (event) => {
  const context = event.detail;

  // Update AI panel's Apollo cache
  apolloProvider.defaultClient.cache.writeQuery({
    query: getAiPanelContextQuery,
    data: {
      aiPanelContext: {
        __typename: 'AiPanelContext',
        ...getCurrentContext(), // Preserve existing context
        ...context, // Merge in new context
      },
    },
  });
});
```

このアプローチがすべての Vue アプリ間で機能する理由は以下のとおりです。

- ブラウザイベントはグローバルであり、特定の Vue インスタンスに限定されない
- アプリ間で共有の依存関係やインポートが不要
- イベントの命名規則が明確で、実装とデバッグがシンプル
- `detail` プロパティを介して構造化データを渡せる
- 想定どおりのタイミングで適切なブラウザイベントが送出されているかを確認するだけで容易にデバッグできる

### テストと CI

この作業に関連するテストインフラストラクチャと CI/CD 設定の情報については、以下を参照してください。

- **メインのエピック**: [Project Studio スイッチオーバー](https://gitlab.com/groups/gitlab-org/-/epics/19140)
- **スイッチオーバーのタイムライン**: [タイムラインとタスク](https://gitlab.com/gitlab-org/gitlab/-/work_items/578461)（信頼できる情報源として維持）

**将来のメンテナンスタスク**:

Project Studio フィーチャーフラグが削除された場合:

- CI 設定からクラシック UI ジョブを削除する
- テストファイルから ProjectStudio の条件分岐を削除する

Project Studio バナーが削除された場合:

- バナー表示を処理するテストコードを削除する

上記のタスクでテスト/CI コードを削除するための詳細（一部は重複または相互依存する可能性があります）:

1. CI ジョブ `rspec system pg16 classic-ui` および `rspec-ee system pg16 classic-ui` を削除する
1. `GLCI_OVERRIDE_PROJECT_STUDIO_ENABLED` とすべての参照/使用を削除する
1. `Users::ProjectStudio.enabled_for_user?` とすべての参照/使用を削除する
1. `Users::ProjectStudio` モジュール全体とすべての参照/使用を削除する
1. `paneled_view` フィーチャーフラグとすべての参照/使用を削除する
