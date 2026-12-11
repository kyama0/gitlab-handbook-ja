---
title: Duo Chat グループ
description: "Duo Chat グループは、Web と IDE の各サーフェスで提供する、GitLab プラットフォームへの AI 自然言語インターフェースを構築し、DevSecOps の生産性向上に取り組みます。"
upstream_path: /handbook/engineering/ai/ai-clients/duo-chat/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-04T13:18:24-08:00"
translated_at: "2026-12-12T07:58:30+09:00"
translator: codex
stale: false
---

## 🚀 ビジョン {#-vision}

Duo Chat グループは、他のプロダクトグループや幅広いコミュニティによる機能の統合を支援し、GitLab Duo Chat をプラットフォームとして開発することに注力しています。GitLab の製品カテゴリとしての Duo Chat について詳しくは、[製品カテゴリの方向性](https://about.gitlab.com/direction/ai-powered/duo_chat/)ページをご覧ください。

このグループは、[AI Clients ステージ](/handbook/engineering/ai/ai-clients/)の一部です。

---

## 👨‍💻 チームメンバー {#-team-members}

{{< group-by-slugs donaldcook enrique-alcantara tomasbulva rfrederico evakadlecova kaveh_nejad_gitlab john-slaughter >}}

---

## 🤝 安定したカウンターパート {#-stable-counterparts}

私たちの[安定したカウンターパート](/handbook/leadership/#stable-counterparts)は以下のとおりです。

{{< group-by-slugs dashaadu nickleonard >}}

---

## 💬 連絡先 {#-where-to-find-us}

### Slack {#slack}

- **Duo Chat ラウンジ：** [#duo-chat-lounge](https://gitlab.enterprise.slack.com/archives/C06LWENL58F)
- **公開ステージチャンネル：** [#s_ai-clients-questions](https://gitlab.enterprise.slack.com/archives/C058YCHP17C) — 質問と連絡
- **内部ステージチャンネル：** [#s_ai-clients](https://gitlab.enterprise.slack.com/archives/C0BFY0ZRR7W) — チームの同期専用

---

## 🏠 機能別チーム {#-functional-teams}

| チーム | 範囲 | チャンネル |
|---|---|---|
| [Web Chat](/handbook/engineering/ai/ai-clients/duo-chat/web-chat/) | GitLab Web UI の Duo Chat | [#duo-chat-lounge](https://gitlab.enterprise.slack.com/archives/C06LWENL58F) |
| [Chat Engine](/handbook/engineering/ai/ai-clients/duo-chat/chat-engine/) | すべてのサーフェスで Duo Chat を支えるコアチャットエンジン | [#duo-chat-lounge](https://gitlab.enterprise.slack.com/archives/C06LWENL58F) |

---

## 📚 働き方 {#-how-we-work}

### ホストシステム {#host-systems}

ホストシステムとは、Duo Chat が統合されるプラットフォームです。現在存在するすべてのホストシステムを以下に示します。

| ホストシステム | 説明 | リポジトリへのリンク |
| -------- | ------- | ------- |
| GitLab Web UI | Duo Chat の Web ベースのユーザーインターフェース | [gitlab-org/gitlab](https://gitlab.com/gitlab-org/gitlab) |
| VS Code | Duo Chat を統合する Visual Studio Code 拡張機能 | [gitlab-org/gitlab-vscode-extension](https://gitlab.com/gitlab-org/gitlab-vscode-extension) |
| Visual Studio | Duo Chat を統合する Visual Studio 拡張機能 | [gitlab-org/editor-extensions/gitlab-visual-studio-extension](https://gitlab.com/gitlab-org/editor-extensions/gitlab-visual-studio-extension) |
| JetBrains | Duo Chat 用の JetBrains IDE プラグイン | [gitlab-org/editor-extensions/gitlab-jetbrains-plugin](https://gitlab.com/gitlab-org/editor-extensions/gitlab-jetbrains-plugin) |

### Duo Chat 統合のオーナーシップとメンテナンス {#ownership-and-maintenance-of-duo-chat-integrations}

ここでは Duo Chat 統合のオーナーシップとメンテナンスの責任を定義し、Duo Chat チームと Developer Clients チームの役割を詳しく説明します。

| システム部分 | 担当グループ |
| -------- | ------- |
| Duo-UI の共有 UI コンポーネント | Duo Chat グループ |
| VS Code - Chat Webview | Duo Chat グループ（サポート：Developer Clients） |
| VS Code - Chat ビジネスロジック | Developer Clients グループ |
| Visual Studio - Chat Webview（Web ページ） | Duo Chat グループ（サポート：Developer Clients） |
| Visual Studio - Chat ビジネスロジック | Developer Clients グループ |
| JetBrains - Chat Webview（Web ページ） | Duo Chat グループ（サポート：Developer Clients） |
| JetBrains - Chat ビジネスロジック | Developer Clients グループ |

#### 責任 {#responsibilities}

1. 単純なコンポーネントの更新：UI コンポーネントグループ（Duo Chat グループ）が担当します。
2. 複雑な機能の統合：UI コンポーネントグループ（Duo Chat グループ）が統合を主導し、ダミーデータを使用して拡張機能との通信用スタブを作成します。Developer Clients グループは IDE プラグインへの統合作業を支援します。
3. 破壊的変更：すべての破壊的変更を早い段階で伝える必要があります。IDE 拡張機能のワークフローへの影響を避けるため、可能な限り新機能を任意で利用できるようにすることを検討してください。

#### ツール {#tools}

- [GitLab Duo ホストステータスページ](https://jannik_lehmann.gitlab.io/gitlab-ui-hosts-status-page/)：各ホストシステムが使用する GitLab UI と Duo UI のバージョンを追跡します。

### エージェントとの働き方 {#working-with-agents}

私たちは手作業でコードを編集する代わりに、エージェントでコードを作成、テスト、改善します。以下の計画、見積もり、進捗報告は、この働き方を前提としています。

- **タスクを丸ごと委任します。** 成果、制約、受け入れ基準を明確にしてタスク全体をエージェントに渡してください。自分でコードを編集する代わりに、節目で結果を確認し、必要な調整を指示します。
- **並行して進められる単位に分けます。** Issue を分解するときは、複数のエージェントセッションを同時に実行できるよう、互いに依存しないタスクを見つけてください。
- **成果には自分で責任を持ちます。** 変更の設計、品質、セキュリティ、信頼性は、エージェントに指示したエンジニアの責任です。
- **うまくいかない点を報告します。** 私たちは社内の Software Factory を利用して開発します。作業の妨げになったことは、改善につながるよう報告してください。

### 計画プロセス {#planning-process}

このフローチャートは、Duo Chat チームの計画プロセスを示しています。

![Duo Chat 計画フローチャート](/images/duo_chat_planning_flowchart.png)

チャートの上部は、正式なマイルストーン計画の前に行うことを示しています。こうした事前計画活動は、新しい Issue が作成されるたびに、継続的に行う必要があります。

図の下部は、マイルストーンに Issue を正式に追加し、全体の負荷を評価して成果物の提供を確約する、暦月の最初の 2 週間に行うことを示しています。

**計画の詳細化**ステップでは、ウェイトを割り当てる前に、エンジニアが以下の質問に答えられる必要があります。

- 要件は明確かつ具体的であり、提供を期待されているものを完全に理解していますか？
- 要件は包括的で、あまり明白ではない実行経路も網羅していますか？（エッジケース、パッケージング、エラー処理など、いわゆる「ハッピーパス」以外の経路）。
- 非機能要件に関する考慮事項は盛り込まれていますか？ たとえば、スケーラビリティ、アクセシビリティ、コンプライアンス、セキュリティ、計測などです。
- 品質への期待や、テストおよび評価のレベルに関する要件は明確で、理解されていますか？
- Issue の妥当な見積もりを提示できる技術的な実装経路が見えていますか？ たとえば、技術的な不明点がすべて解決しているか、追加の技術調査スパイクなしで対処できますか？
- この Issue をそのままエージェントに渡せますか？ つまり、対話を挟まずに着手できるほど、成果、制約、受け入れ基準が明確ですか？

これらの質問のいずれかに対する答えが「いいえ」の場合、その Issue は `~workflow::refinement` に戻す必要があります。

### Issue の見積もり {#issue-estimation}

タスクの見積もりには、次のシステムを使用します。

- **0 - ほとんど、またはまったく作業が不要** Issue を作成するよりも短時間で完了できるもの。
- **1 - 極小** エンジニアがほとんどの要件を理解し、比較的容易だと考えているもの。おそらくマイルストーン内で最小の項目であり、1 日で完了する可能性が最も高いものです。
- **2 - 小** 多少の検討、作業、問題解決が必要ですが、エンジニアが要件を確信しているものです。
- **3 - 平均** エンジニアが何度も経験しており、必要な作業を把握しているもの。いくつか追加の手順があるかもしれませんが、それだけです。
- **5 - 大** 複雑な作業、またはエンジニアがあまり頻繁に行わない作業です。ほとんどのエンジニアは、チームの他のメンバーによる支援を必要とします。おそらく、1 つのマイルストーン内で完了できる最大級の項目です。
- **8 - 特大** 時間と調査を要し、おそらく 1 つのマイルストーン内で完了するには複数のエンジニアが必要です。この規模では、より小さな Issue やタスクに分割する方法を検討する必要があります。
- **13+ - 大きすぎる** この Issue は複雑すぎる、大きすぎる、または定義が不十分です。このウェイトのものはすべて `~workflow::refinement` に戻して詳細化し、より管理しやすい単位に分割する必要があります。

### ステータス更新 {#status-updates}

ステークホルダーに情報を提供し、非同期コラボレーションを支援するため、**現在のマイルストーン**に含まれる成果物のステータス更新はすべて、以下の標準テンプレートを使用して、成果物の Issue に直接報告する必要があります。

#### 更新を投稿するタイミング {#when-to-post-an-update}

作業の開始、リスクの特定、スコープ変更の検討、マイルストーン中の定期的なチェックインなど、ステータスに意味のある変化があるたびに更新を投稿します。少なくとも、毎週 1 回は更新を投稿してください。

#### テンプレート {#template}

Issue にコメントとして更新を投稿するときは、次のテンプレートを使用します。

```markdown
## Async issue update

- Current status: <describe the deliverable's status>.
- Shipping this milestone: <yes/no>
- Scope reduction opportunities: <yes/no>

/health_status <on_track|at_risk>
/cc <stakeholders for this deliverable>
```

- **現在のステータス** — 現在の状況を簡潔に説明します。完了したこと、進行中のこと、提供に影響を与える可能性があるブロッカーや依存関係を含めてください。
- **このマイルストーンで提供するか** — 成果物を現在のマイルストーン内で提供できる見込みなら `yes`、遅れる場合は `no` を指定します。答えが `no` の場合は、現在のステータス欄に短い説明を追加してください。
- **スコープ縮小の機会** — マイルストーンの期限に間に合わせるために成果物の一部をスコープから外せる場合は `yes`、現在のスコープが実用最小限の提供内容である場合は `no` を指定します。`yes` の場合は、縮小できる内容を簡潔に説明してください。
- **`/health_status`** — 成果物が期待どおり進んでいる場合は `on_track`、期日どおり、または完全なスコープで提供できるか不確かな場合は `at_risk` を適用します。
- **`/cc`** — この更新を通知する必要があるチームメンバーやステークホルダー（PM、EM、デザイナー、ダウンストリームチームなど）をタグ付けします。

---

## Duo Chat のトラブルシューティング {#troubleshooting-duo-chat}

Duo Chat で起きた問題の調査手順は、[Duo Chat Runbook ページ](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/duo-chat/README.md?ref_type=heads)にまとまっています。

ギャップに気付いた場合は、Duo Chat グループに気軽に連絡するか、ランブックへの変更を含む MR を作成してください。

## Duo Chat にサポートを求める方法 {#how-to-ask-for-support-from-duo-chat}

他の GitLab 機能と同様、サポートの第一線は GitLab サポートチームと Zendesk チケットにアサインされたエンジニアであるべきです。しかし、より深い専門性が顧客の懸念を解決するために必要な場合があり、Duo Chat エンジニアの関与が必要になります。このセクションでは、Duo Chat について顧客から寄せられた問題で、チームにサポートを依頼するときのプロセスと期待を説明します。

### ヘルプを求める前に {#before-requesting-help}

サポートに連絡する前に、まずあなたの問い合わせが Duo Chat の動作とサポートされている機能および／または要件に関連しているかどうかを検討してください。その場合は、Duo Chat の [ドキュメント](https://docs.gitlab.com/ee/user/gitlab_duo_chat/) をレビューしてください。

ユーザーから報告された特定のエラーコードがある場合は、[トラブルシューティングページ](https://docs.gitlab.com/ee/user/gitlab_duo_chat/troubleshooting.html) もレビューできます。

顧客から報告された問題を調査しているサポートエンジニアの場合は、開発チームに連絡する前に [Duo Chat Runbook](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/duo-chat/README.md?ref_type=heads) を確認してください。これにより、ヘルプを求めた際に Duo Chat エンジニアがあなたをよりよくサポートできます。

### 一般的な質問をする {#asking-a-general-question}

答えが見つからない一般的な質問がある場合は、Slack の *#g_duo_chat* チャンネルで気軽に質問してください。このチャンネルには、Duo Chat の使い方と機能について幅広い知識を持つ多数のステークホルダーがいます。

Duo Chat エンジニアはこのチャンネルを定期的にモニタリングしてサポートを提供しています。エンジニアはあなたをサポートし、思いつく範囲で質問に答えるよう最善を尽くしますが、より多くの調査が必要だったり、より複雑なシナリオに対処する必要がある場合は、Duo Chat サポート Issue を作成する必要があります（次のセクションを参照）。

### バグの提出 {#submitting-a-bug}

あなたのリクエストが実際にソフトウェアバグに関するものかを検討してください。バグとは、Duo Chat がサポートする機能のギャップであり、機能仕様に従ってユーザーエクスペリエンスを完成させるために対処すべきものです。この場合、サポート Issue を作成する代わりに、`/gitlab` プロジェクトで「bug」タイプの Issue を作成してください。問題を再現するためのすべての詳細を提供し、グループラベルを Duo Chat にアサインしてください。トリアージのため EM と PM にメンションしてもよいです。トリアージされたバグは、その重大度とチームの他の優先度に応じて、解決のために対応する将来のイテレーションにアサインされます。

### サポートリクエスト Issue の作成 {#create-a-support-request-issue}

私たちは、顧客やその代理で問い合わせる人が Duo Chat チームから支援を必要とし、それが単純な質問に答える以上の場合に Issue を使用することを好みます。これは、作業に優先順位を付け、Slack のメッセージ保存期間が過ぎても履歴と経緯を把握できるようにするためです。これらのリクエストは [Duo Chat Support プロジェクト](https://gitlab.com/gitlab-org/ai-powered/duo-chat/support) で作成されます。

Duo Chat エンジニアは Slack ワークフロー自動化を活用して Issue の作成を支援できます。Slack スレッドがサポート Issue（つまり単なる一般的な質問ではない）と判断されると、エンジニアは会話をサポートリクエストに移動するよう提案し、Slack スレッドから Issue のドラフトを作成します。ヘルプを求めている個人はその後、Zendesk リンク、ログファイル、その他の問題や質問に関する補足証拠などの詳細を追加できます。

または、複雑なリクエストがあることが分かっている場合は、直接 Issue を開いて時間を節約し、Slack でリンクと共にチームにメンションすることもできます。
リクエストに優先度ラベルをアサインすることもできます。Duo Chat チームメンバーまたは PM が Issue のトリアージ中にこの優先度割り当てをレビューします。優先度レベルと予想される応答時間の参考として、以下の表を使用してください。

| 優先度 | 通常の用途 | 予想される解決 |
|----------|--------------------|------------------------------|
| P4 | Slack 上で Duo Chat エンジニアが思いつく範囲では簡単に答えられず、もう少し調査が必要な一般的な質問。緊急ではない顧客の問題（つまり簡単な回避策がある、非常にニッチ、または断続的に発生する） | 1 週間以内 |
| P3 | 広範囲ではないがエスカレーションされた顧客の問題（つまりキー顧客や重要なビジネス機会に紐づく） | 72 時間以内 |
| P2 | 時間的に重要で、回避策がなく、持続的な顧客の問題。さらに、その問題が顧客側で意思決定や進捗を大きくブロックしている。 | 36 時間以内 |
| P1 | Duo Chat の障害（SaaS または SM） | できるだけ早く |

\* サポート対応時間は、チームメンバーがいるタイムゾーン（AMER、EMEA、APAC）の通常の営業時間内（祝日を除く平日）でのチームメンバーの可用性に基づきます。通常のチームメンバーの可用性外の障害やその他の緊急事項は、GitLab の [インシデント管理](/handbook/engineering/infrastructure-platforms/incident-management/) プロセスを通じて対処されるべきです。

### サポートエンジニアのペアリング {#support-engineer-pairing}

顧客から寄せられる複雑な問題のなかには、Duo Chat エンジニアが特に力を発揮できるものがありますが、すべてのリクエストに GitLab サポートエンジニアが関与することが重要です。これにより、彼らはこの種類の問題に慣れ、デバッグして解決する方法について学習する機会を得られます。

このため、サポートエンジニアは Duo Chat サポート Issue にアサインされるべきです。サポートエンジニアは対応の経過を追いながら、Duo Chat エンジニアと協力して問題を解決します。サポートエンジニアの関与は、顧客の必要なコンテキストを提供し、顧客のステークホルダーとのステータス更新やコミュニケーションを処理する上でも非常に価値があります。

---

## 🔗 その他の便利なリンク {#-other-useful-links}

### 📝 ダッシュボード（社内限定） {#-dashboards-internal-only}

- [Duo Chat xAU、リテンション、イベント数、応答時間](https://10az.online.tableau.com/#/site/gitlab/views/AiFeatures/Focusview?:iid=3)
- [スラッシュコマンドの使用状況とユーザー数](https://10az.online.tableau.com/#/site/gitlab/views/SlashUseDuo/SlashUseDashboard/3e8fd0ba-f45b-4dd0-b649-84db3636553d/8db30355-e2c0-4636-9c43-5429bb952a41?:iid=4)
- [Elastic の Duo Chat エラー率](https://log.gprd.gitlab.net/app/dashboards#/view/5f334d60-cfd7-11ee-bc6b-0b206b291ea1?_g=(refreshInterval:(pause:!t,value:60000),time:(from:now-2d,to:now)))
- [Grafana の Duo Chat エラーバジェット](https://dashboards.gitlab.net/d/stage-groups-detail-duo_chat/6c28d63a-60e8-5db3-9797-39f988a1900b?orgId=1)
- [Duo フィードバック](https://10az.online.tableau.com/#/site/gitlab/views/DuoFeedbackDashboard/DuoFeedbackDashboard?:iid=1)
- [Duo Chat の質問分類](https://10az.online.tableau.com/#/site/gitlab/views/DuoCategoriesofQuestions/DuoCategory?:iid=1)
- [Chat QA 評価](https://gitlab.com/gitlab-org/ai-powered/ai-framework/qa-evaluation)
- [AI Gateway レポート](https://10az.online.tableau.com/#/site/gitlab/views/AIGatewayReporting/Overview/61d07174-d973-4552-a582-48be74efea8c/f463620d-a659-4cfb-9700-952a5c103fa8?:iid=1)

### サポート {#support}

- [Duo Chat Runbook](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/duo-chat/README.md?ref_type=heads)
- [Duo Chat サポートプロジェクト](https://gitlab.com/gitlab-org/ai-powered/duo-chat/support)
