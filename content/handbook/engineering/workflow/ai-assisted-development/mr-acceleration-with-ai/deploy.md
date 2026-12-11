---
title: "デプロイする"
description: "AI を使い、フィーチャーフラグで変更を保護しながら安全にリリースし、本番環境での動作を確認する方法を紹介します。"
weight: 4
upstream_path: /handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/deploy/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-09T13:43:17+02:00"
translated_at: "2026-12-12T08:32:26+09:00"
translator: codex
stale: false
---

<!-- Generated from https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/4_deploy.md (release v1.0.1). Changes made here are overwritten by the next sync. -->

このページでは、フィーチャーフラグのドキュメントと重複する説明は省いています。フラグの種類、オン・オフ両方の状態を対象とするテスト、ロールアウトの手順、ログ記録については、[開発ガイド](https://docs.gitlab.com/development/feature_flags/)と[ロールアウトの制御](https://docs.gitlab.com/development/feature_flags/controls/)で解説しています。以下の各項目では、それに加えてエージェントに何ができるかを説明します。

エージェントがフラグを変更するのはローカルの GitLab だけです。GitLab.com では、エージェントが ChatOps コマンドを用意し、担当者が実行します。

> [!warning]
> **他の人が作ったスキル、プラグイン、フックは、自分の権限で動作します。**
> あらゆるコマンドを実行でき、自分のトークンやファイルも読み取れます。インストール前に内容を読み、コミットまたはパッケージの正確なバージョンを固定してください。
> 自分のプロジェクトのリポジトリにあるものや、GitLab が公開したものを優先してください。プレイブックにリンクがあるという理由だけでインストールしないでください。

## 目次 {#contents}

1. [リリース時に大きな問題を起こしたくない](#i-dont-want-to-cause-big-issues-when-shipping)
1. [自分の変更が本番環境でどう動作するか分からない](#i-dont-know-how-my-change-behaves-in-production)
1. [ロールアウト後にフィーチャーフラグがたまっていく](#my-feature-flags-pile-up-after-rollout)

## リリース時に大きな問題を起こしたくない {#i-dont-want-to-cause-big-issues-when-shipping}

**まずはここから：** 次の MR を開く前に、本番で何がうまくいかなくなる可能性があるか、個々の変更をどう元に戻すかをエージェントに尋ねます。その回答を MR の説明欄に記載します。

**兆候**

- 変更がすべてのテストとレビューを通ったのに、本番環境で処理が遅くなりました。
- テストデータでは高速なクエリが、大規模なネームスペースでは低速です。
- インシデントの最中、ユーザーを待たせながら元に戻す方法を考えています。

**試してみる**

1. **フラグの適用範囲をエージェントに洗い出してもらいます。** エージェントは差分を読み、フラグで保護されるコードパス、保護の対象から漏れるパス、フラグがオフの状態をカバーしていないテストを列挙します。フラグの種類と適用対象のアクターは担当者が選びます。
2. **マージする前にリスクを尋ねます。** エージェントには、差分に含まれるエンドポイントとクエリの実行計画が分かっています。本番環境のどのトラフィックで、どのような問題が起き得るかを尋ねます。その回答をもとに停止基準とロールバック方法を決めます。
3. **ロールバックをレビューに組み込みます。** ローカルで使うレビュー指示に、テストやセキュリティの確認と並べてロールバックの確認を追加します。レビュー用エージェントは、すべての変更を元に戻す方法が MR に書かれているかを確認し、リバートしても残るデータを指摘します。
4. **ロールアウト用 Issue の下書きをエージェントに依頼します。** `bin/feature-flag` が提供するテンプレートから始めます。「何がうまくいかなくなる可能性があるか」、停止基準、ダッシュボードのリンク、ロールバックの手順、ロールアウトの各ステップに対応する ChatOps コマンド 1 つずつをエージェントが記入します。担当者が下書きをレビューし、Issue を作成してコマンドを実行します。
5. **最初のステップでどこまで有効にするかをエージェントに計算してもらいます。** 利用の多いパスにフラグを設ける場合、[割合の選び方に関するガイドライン](https://docs.gitlab.com/development/feature_flags/controls/#guideline-for-which-percentages-to-choose-during-the-rollout)では、全面ロールアウトで影響を受ける 1 分あたりのリクエスト数を見積もり、最初のステップの割合を計算するよう求めています。エージェントは [esquery](https://gitlab.com/gitlab-com/gl-infra/esquery) を使って変更対象のエンドポイントへのリクエストを数え、ロールアウト用 Issue で計算できます。*提案段階の方法で、未検証です。*

<details>
<summary>プロンプトの例</summary>

- フラグの適用範囲：「この差分で変更するすべてのコードパスを挙げてください。それぞれについて `<flag>` で保護されるかどうかを示してください。フラグがオフの状態をカバーしていないテストを挙げてください。まだテストは書かないでください。」
- リスク：「この差分のエンドポイントと MR の説明欄にあるクエリの実行計画をもとに、`<flag>` がオンのときに本番環境でどのような問題が起き得るかを挙げてください。リスクごとに、影響を受けるトラフィックと、どのログフィールドに問題が現れるかを示してください。」
- ロールバックの確認：「この MR の各変更を元に戻す方法を示してください。フラグ、リバート、マイグレーションのロールバックのどれを使いますか。新しいコードが書き込み、リバートしても残るデータがあれば指摘してください。」
- ロールアウト用 Issue：「上記のリスクを使い、`<flag>` 用のロールアウト Issue テンプレートを埋めてください。数値で表した停止基準、ロールバック手順、ロールアウトの各ステップに対応する ChatOps コマンドを 1 つずつ書いてください。コマンドの実行や Issue の作成はしないでください。」

</details>

**実践例**

- **レビューでフラグによる分岐を洗い出す。** [@eduardobonet](https://gitlab.com/eduardobonet) の [`/db-review`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/db-review) は変更されたクエリごとにフラグによる分岐を洗い出し、[`/create-mr`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/create-mr) はフラグを有効にするコマンドを QA 手順に記載します。*Claude Code。*
- **ロールアウトの安全性をマージの条件にする。** Artifact Central では、エージェントが書いた MR について、ロールアウトの安全性が[マージを止める指摘の分類](https://gitlab.com/gitlab-org/ops/artifact-registry/-/blob/main/docs/dev/agentic-development.md#what-blocks-a-merge)の 1 つになっています。
- **数値を見て全面展開を保留する。** [`dw_read_blobs_graphql` のロールアウト](#i-dont-know-how-my-change-behaves-in-production)では、50% のステップで比較したところ、ある GraphQL 操作はフラグがオンだと 2 倍の時間がかかっていました。全面的に有効にする前に、3 件の修正が本番に反映されました。次のロールアウトでも同じようにいったん停止できるよう、このチェックを停止基準としてロールアウト用 Issue に書きます。

**拡張機能（ツール、スキル、フックなど）**

- @eduardobonet の [`/db-review`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/db-review)：変更されたクエリごとに、フラグによる分岐を洗い出します（*Claude Code*）。
- [`bin/feature-flag`](https://gitlab.com/gitlab-org/gitlab/-/blob/master/bin/feature-flag)：フラグ定義を作成し、ロールアウト用 Issue のテンプレートを提供します。
- [ChatOps](https://docs.gitlab.com/development/feature_flags/controls/)：ロールアウトの各ステップを実行します。エージェントがコマンドを用意し、担当者が実行します（*組み込み*）。
- @eduardobonet の [`/create-mr`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/create-mr)：フラグを有効にするコマンドを QA 手順に記載します。MR の担当者を eduardobonet に設定するため、使う前に変更してください（*Claude Code、使用前に調整してください*）。
- [esquery](https://gitlab.com/gitlab-com/gl-infra/esquery)：CLI から変更対象のエンドポイントへのリクエストを数えます（*提案段階の方法で、未検証*）。

<details>
<summary>詳細とリンク</summary>

- 基本事項：[フィーチャーフラグの種類](https://docs.gitlab.com/development/feature_flags/#types-of-feature-flags)、[テストでのフィーチャーフラグ](https://docs.gitlab.com/development/feature_flags/#feature-flags-in-tests)、[変更のロールアウト](https://docs.gitlab.com/development/feature_flags/controls/#rolling-out-changes)、[Feature Flag Roll Out テンプレート](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Feature%20Flag%20Roll%20Out.md)。
- リバートするとコードは元に戻りますが、新しいコードが書き込んだデータはそのまま残ります。データがどのように処理されるかもレビュー用エージェントに尋ねてください。

</details>

> [!warning]
> **`/db-review` と esquery が扱う本番データは [RED データ](/handbook/security/policies_and_standards/data-classification-standard/#red)です。**
> Database Lab のクローンと本番ログには顧客データが含まれます。これらに使用するのは[承認済みの AI ツール](https://internal.gitlab.com/handbook/ai-security-at-gitlab/ai-tool-catalog)だけとし、MR、Issue、Slack に記載するのは集計値に限ってください。

## 自分の変更が本番環境でどう動作するか分からない {#i-dont-know-how-my-change-behaves-in-production}

**まずはここから：** 自分の MR で変更するエンドポイントについて、本番ログでフラグがオンのときとオフのときのリクエストを比較するようエージェントに依頼します。

**兆候**

- フラグをオンにしても、サービスのダッシュボードを見る限り問題はありません。
- フラグがオンのユーザーにとって、変更したエンドポイントが遅くなったかどうか分かりません。
- 自分の GDK ではクエリの実行計画に問題がなさそうですが、GitLab.com のデータでの動作は分かりません。

**試してみる**

エージェントは 3 種類の本番データソースを利用できます。それぞれ、答えられる問いが異なります。

| データソース | エージェントができること | 答えられる問い |
|---|---|---|
| [Kibana](https://log.gprd.gitlab.net) | フラグの状態ごとのフィルター、フィールド、エンドポイント別の内訳を選び、ダッシュボードを設計する | ロールアウト中に何を監視すればよいか？ |
| [esquery](https://gitlab.com/gitlab-com/gl-infra/esquery) | CLI から同じログを検索し、件数を数え、集計する | このステップでは変更は期待どおりに動作したか？ |
| [Database Lab](https://docs.gitlab.com/development/database/database_lab/) | [`postgresai` CLI](https://docs.gitlab.com/development/database/database_lab/#use-the-postgresai-cli) を使い、約 4 時間ごとに更新される本番データのコピーでクエリの実行計画を取得する | 実際のデータでもこのクエリは速いか？ |

1. **監視対象をエージェントに選んでもらいます。** 何を変更し、どんな問題が起こり得るかを伝えます。エージェントは差分からログフィールドとエンドポイントを選び、フラグの各状態における発生率を使って停止基準を書きます。担当者は最初のステップの前にそれらを承認します。
2. **エージェントにダッシュボードを設計してもらいます。** フラグの状態ごとの Kibana フィルター、パネルごとのフィールド、エンドポイント別の内訳を提示してくれます。[FF Observability](https://log.gprd.gitlab.net/app/visualize#/?s=FF%20Observability) の可視化を出発点にします。
3. **ステップとステップの間にエージェントにログを読んでもらいます。** [esquery](https://gitlab.com/gitlab-com/gl-infra/esquery) を使って、エンドポイントごとにフラグがオンのときとオフのときのリクエストを比較し、個々の停止基準を確認します。自分が選んだものに限らず、両方の状態で違いが出たエンドポイントをすべて挙げてもらいます。モデルはログに含まれるパターンを見つけるのが得意です。停止基準に達したら、まずフラグをオフにし、その後に調査します。アクターの一定割合を対象とするステップでは、アクターが無作為に選ばれるため、公平な比較ができます。特定のグループやユーザーを対象とするステップでは、フラグがオンのリクエストは参照するデータも、使われるエンドポイントの構成も異なります。その場合は、同じグループを対象にステップの前後を比較するようエージェントに依頼します。
4. **本番データを使ってクエリをテストしてもらいます。** [`postgresai` CLI](https://docs.gitlab.com/development/database/database_lab/#use-the-postgresai-cli) を使うと、ターミナルから Database Lab のクローンで `explain` を実行でき、`--json` を指定するとエージェントが読み取れる形式で出力されます。エージェントは最大規模のネームスペースなど最も条件の厳しいキーを選び、変更されたクエリごとに実行計画を取得します。マイグレーションを書く前に、`exec` を使ってクローン上でインデックスを試すこともできます。
5. **ロールアウト用 Issue に根拠を残します。** 各ステップの後、エージェントが数値、停止基準、次のステップをまとめたコメントの下書きを作成します。担当者は数値が集計値だけであることを確認してから投稿します。

<details>
<summary>プロンプトの例</summary>

- 監視対象：「この変更は `<what it does>` を行います。不具合が起きたらどの本番ログフィールドに現れますか。差分をもとにフィールドとエンドポイントを選び、`<flag>` の状態ごとの発生率で停止基準を書いてください。」
- 比較：「esquery で、過去 24 時間の `<flag>` がオンのリクエストとオフのリクエストを比較してください。GraphQL 操作ごとに、フラグのそれぞれの状態についてリクエスト件数、所要時間の p50、`json.db_duration_s` の p50 を示してください。両者の差が 20% を超えるすべての操作を挙げてください。」
- クエリの実行計画：「この差分で変更されるクエリごとに、`postgresai joe explain` に `--json` を指定し、`gitlab-production-main` で実行してください。見つけられる中で最も条件の厳しいキーを使ってください。所要時間とバッファー使用状況を要約し、`<N>` 個を超えるバッファーを読み取る計画を指摘してください。」
- ステップごとのコメント：「`<rollout issue>` の停止基準を過去 24 時間のログと照合してください。Issue に載せるコメントの下書きには集計値だけを使い、ユーザー名、パス、ID を含めないでください。投稿はしないでください。」

</details>

**実践例**

- **フラグの状態別にログを照会する。** [@eduardobonet](https://gitlab.com/eduardobonet) は、[esquery](https://gitlab.com/gitlab-com/gl-infra/esquery) とフラグの状態別に表示する Kibana ダッシュボードを、[エピック 22628](https://gitlab.com/groups/gitlab-org/-/work_items/22628) の `dw_read_blobs_graphql` フラグに使いました。`getUserWorkflows` の p50 はフラグがオンのときは 1.35 秒、オフのときは 0.65 秒でした。ステップごとの経緯は「詳細とリンク」にあります。
- **エージェントと一緒にログを調べる。** Eduardo の[探索プロセス](https://gitlab.com/eduardobonet/simple-agent-orchestration#1-explore)では、エージェントがログを照会し、パターンを探します。
- **最も条件の厳しいキーで実行計画を取り直す。** Eduardo の [`/db-review`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/db-review) は、最も条件の厳しいキーを使って、MR の説明欄にある実行計画を Database Lab で取り直します。*Claude Code。* [@jotolo_gl](https://gitlab.com/jotolo_gl) の [`joe-bot`](https://gitlab.com/jotolo_gl/skills/-/tree/main/skills/joe-bot) は `postgresai joe` を使って実行計画を取得し、MR の「Query plans」セクションを記述します。*OpenCode/Claude Code。*

**拡張機能（ツール、スキル、フックなど）**

- [Kibana](https://log.gprd.gitlab.net)：フラグの状態ごとのフィルター、フィールド、エンドポイント別の内訳を表示するダッシュボードです。
- [FF Observability](https://log.gprd.gitlab.net/app/visualize#/?s=FF%20Observability) の可視化：フラグ用ダッシュボードを作成する出発点です。
- [esquery](https://gitlab.com/gitlab-com/gl-infra/esquery)：CLI から同じログを検索し、件数を数え、集計します。
- [Database Lab](https://docs.gitlab.com/development/database/database_lab/)：クエリの実行計画の取得に使う本番データのコピーで、約 4 時間ごとに更新されます。
- [`postgresai` CLI](https://gitlab.com/postgres-ai/postgresai)：Database Lab のクローンで `explain` と `exec` を実行します。`--json` を指定すると、エージェントが読める形式で出力されます（*外部ツール*）。
- @eduardobonet の[探索プロセス](https://gitlab.com/eduardobonet/simple-agent-orchestration#1-explore)：エージェントにログを照会させ、パターンを見つけてもらいます。
- @eduardobonet の [`/db-review`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/db-review)：MR の説明欄にある実行計画を、最も条件の厳しいキーを使って取り直します（*Claude Code*）。
- @jotolo_gl の [`joe-bot`](https://gitlab.com/jotolo_gl/skills/-/tree/main/skills/joe-bot)：`postgresai joe` を使って実行計画を取得し、MR の「Query plans」セクションを記述します（*OpenCode/Claude Code*）。
- [`pgai` Ruby gem](https://docs.gitlab.com/development/database/database_lab_pgai/)：`psql` で Database Lab に直接アクセスします。アクセス申請が必要です。
- [Teleport](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/teleport/Connect_to_Database_Console_via_Teleport.md)：直近のスナップショットより新しいデータが必要なときに、本番環境のレプリカまたは [Rails コンソール](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/teleport/Connect_to_Rails_Console_via_Teleport.md)に接続できます。

<details>
<summary>詳細とリンク</summary>

- ログ：[フィーチャーフラグのログ記録](https://docs.gitlab.com/development/feature_flags/#logging)、[Kibana でのフラグの状態](https://docs.gitlab.com/development/feature_flags/#search-for-feature-flag-states-in-kibana)、[フラグを有効にした後に確認するメトリクス](https://docs.gitlab.com/development/feature_flags/controls/#verifying-metrics-after-enabling-feature-flag)。
- エージェントに次のヒントを伝えてください。件数ではなく割合を使います。GitLab.com では例外や Sentry イベントを含め、リクエストの 20% でフラグの状態がログに記録されます。クエリの変更には `json.db_duration_s` と `json.db_count`、リポジトリの読み取りには `json.gitaly_duration_s` と `json.gitaly_calls` が必要です。GraphQL は `json.graphql.operation_name.keyword` で、それ以外のリクエストは `json.meta.caller_id.keyword` で分けます。
- フラグのマイルストーンを過ぎていたら `log_state_changes: true` を設定します。設定しないとログにフラグの状態が残りません。
- トラフィックの少ないエンドポイントでは、十分な数のサンプルが集まるまでもっと長く待つ必要があります。
- Database Lab：[`postgresai` CLI](https://gitlab.com/postgres-ai/postgresai)（[GitLab での使い方](https://docs.gitlab.com/development/database/database_lab/#use-the-postgresai-cli)）はアクセス申請なしで使えます。[`pgai` Ruby gem](https://docs.gitlab.com/development/database/database_lab_pgai/) などを使って `psql` で直接アクセスする場合は、申請が必要です。直近のスナップショットより新しいデータが必要な場合は、Teleport を使って[本番のレプリカ](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/teleport/Connect_to_Database_Console_via_Teleport.md)または [Rails コンソール](https://gitlab.com/gitlab-com/runbooks/-/blob/master/docs/teleport/Connect_to_Rails_Console_via_Teleport.md)に接続します。

<details>
<summary>dw_read_blobs_graphql のロールアウトの経緯</summary>

[@eduardobonet](https://gitlab.com/eduardobonet) は、[エピック 22628](https://gitlab.com/groups/gitlab-org/-/work_items/22628)（増分チェックポイント）で以下のステップを踏みました。それぞれ、該当する解説へのリンクを示しています。

| ステップ | 実際に起きたこと |
|---|---|
| フラグで保護してリリースする（[リリース時に大きな問題を起こしたくない](#i-dont-want-to-cause-big-issues-when-shipping)） | GraphQL のチェックポイントフィールドを、`dw_read_blobs_graphql` フラグで保護した新しい読み取りパスに移しました。GitLab.com では 2026-08-26 に `gitlab-org` グループで、2026-08-28 にアクターの 50% でフラグを有効にしました（[ロールアウト用 Issue](https://gitlab.com/gitlab-org/gitlab/-/work_items/606989)）。すべての `dw_read_blobs_*` フラグで `log_state_changes: true` を設定するため（決定 `IC-D73`）、ログではフラグの状態ごとにリクエストを分けられます。 |
| フラグのオンとオフを比較する | Eduardo は、フラグの状態別に表示する Kibana ダッシュボードを作り、同じログに [esquery](https://gitlab.com/gitlab-com/gl-infra/esquery) を使いました。9 月 1～2 日の `getUserWorkflows` の p50 は、フラグがオンのときは 1.35 秒、オフのときは 0.65 秒でした。`db_duration_s` の p50 は 0.15 秒から 0.62 秒に増えていました。他の操作のうち 1 つは速くなり、残りはほぼ変わりませんでした。 |
| 性能劣化を修正する | セッション一覧では、チェックポイントを 1 行ずつ再構築していました。バックエンドで 3 件の修正を行いました。`latestCheckpoint` と `duoMessages` をページ単位で一括処理し（[#627867](https://gitlab.com/gitlab-org/gitlab/-/work_items/627867)）、`firstCheckpoint` を一括処理し（[#628051](https://gitlab.com/gitlab-org/gitlab/-/work_items/628051)）、blob の取得範囲を制限しました（[#627866](https://gitlab.com/gitlab-org/gitlab/-/work_items/627866)）。クライアント側の Issue では、非推奨のフィールドを IDE のクエリから削除します（[gitlab-lsp#3009](https://gitlab.com/gitlab-org/editor-extensions/gitlab-lsp/-/work_items/3009)）。 |
| 全面展開する | 3 件の修正が 2026-09-08 と 2026-09-09 に本番に反映されました。2026-09-10 に全員に対してフラグが有効になりました。 |
| 展開中のフラグを追跡する（[ロールアウト後にフィーチャーフラグがたまっていく](#my-feature-flags-pile-up-after-rollout)のステップ 4） | [`/epic-status`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/epic-status) でフラグとデプロイの状態を追跡しました。 |

![1 つのフラグを対象とした Kibana ダッシュボード。上段は件数、リクエストの所要時間、データベースの処理時間を時系列で表示します。下段は上位 5 つの GraphQL 操作について同じメトリクスを表示し、フラグがオンのときは青、オフのときは赤で示しています。](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/raw/v1.0.1/playbook/img/ff-kibana-dashboard.png)

**この例から学べること。** 50% のステップで比較して性能劣化を見つけ、3 件の修正がすべて本番に反映されるまでフラグの全面展開を待ちました。ロールアウト用 Issue に停止基準を書くことで、こうした保留を計画に組み込めます。アクターの 50% に展開する段階では、フラグをオンにするアクターは無作為に選ばれるので、公平に比較できます。ただし `gitlab-org` グループでは最初のステップから引き続きフラグがオンだったため、`gitlab-org` からのリクエストを除いても同じ結果になることをエージェントに確認してもらいます。

</details>

</details>

> [!warning]
> **本番ログと Database Lab のクローンは [RED データ](/handbook/security/policies_and_standards/data-classification-standard/#red)です。**
> これらには、GitLab で最も機密性の高い区分に当たる顧客データが含まれます。使用できるのは承認済みの AI ツールだけです。
> 生のデータ行、ユーザー名、プロジェクトのパス、ID は、MR、Issue、Slack、一般に公開される場所に載せないでください。
> 共有するのは、件数、所要時間、割合などの集計値です。
>
> 本番コンソールやレプリカのセッションは、エージェントを経由せず担当者自身が Teleport で開き、エージェントのプロンプトに貼り付けるのは集計値だけにしてください。
> アクセストークンは、それを使ってアクセスできるデータと同じ機密性を持ちます。プロンプト、ログ、コミットするファイルに含めないでください。

## ロールアウト後にフィーチャーフラグがたまっていく {#my-feature-flags-pile-up-after-rollout}

**まずはここから：** 次にフラグを追加する MR のレビュー準備が整ったら、その上にフラグを削除する MR をドラフトとして開くようエージェントに依頼します。

**兆候**

- フラグが 100% になって何週間もたつのに、フラグ用のコードが残っています。
- すべての場所でフラグがオンになった後も、ロールアウト用 Issue が開いたままです。
- Engineering Manager に届く古いフラグの月次レポートに、自分のフラグが載っています。

**試してみる**

1. **フラグを書いた直後に、削除する変更も書きます。** フラグを追加する MR の準備が整った時点なら、エージェントは変更の全容を把握しています。すべての参照、テスト、YAML 定義を含め、削除用の変更を最も少ない手間で書けるタイミングです。最初の MR に積み重ねるドラフト MR として開き、~"feature flag" ラベルを付けます。フラグが 100% になり安定したら、ドラフトを解除します。
2. **または、housekeeper 用にパッチを残します。** エージェントはフラグを追加する MR の中で、フラグの YAML と同じ場所に [`.patch` ファイル](https://docs.gitlab.com/development/feature_flags/#optionally-add-a-patch-file-for-automated-removal-of-feature-flags)を書けます。[`gitlab-housekeeper`](https://gitlab.com/gitlab-org/gitlab/-/blob/master/gems/gitlab-housekeeper/README.md) はフラグを単独で削除せず、削除用 MR を開きます。レビューとマージは引き続き担当者が行います。パッチがない場合は、フラグ名を含むファイルを 1 つずつモデルに編集させます。[設計文書](https://gitlab.com/gitlab-org/gitlab/-/blob/master/keeps/docs/delete_old_feature_flags.md)によると、このモデルは複数のファイルを横断して参照できず、使われなくなったコードが残ります。パッチがあれば、フラグの追加時に書いておいた削除用の変更を適用します。パッチはフラグが最終的に全面的にオンになる前提でフラグを削除し、パッチの作成後に追加されたコードは対象に含みません。パッチを適用できなくなった場合、housekeeper は MR を開きません。ロールアウト用 Issue からフラグの状態を読み取れる場合に限り MR を開くため、YAML には `rollout_issue_url` が必要です。また、フラグが全面的にオンまたはオフになり、フラグの作成から有効なものは 4 マイルストーン、無効なものは 12 マイルストーンが経過するまで待ちます。マイルストーンの待機を省くには、ロールアウト用 Issue に `feature flag::ready for removal` ラベルを追加します。その場合も、フラグが全面的にオンまたはオフになっている必要があります。
3. **削除を待つ必要があるか尋ねます。** フラグがデータの書き込み、キャッシュキー、または状態遷移を保護している場合、[異なるバージョンのノードが混在する](https://docs.gitlab.com/development/feature_flags/controls/#zero-downtime-upgrade-compatibility)環境では安全に削除できません。その場合は削除まで 2 マイルストーン待ちます。これに該当するかをエージェントに確認してもらい、答えをドラフト MR の説明欄に書いてもらいます。
4. **展開中のフラグをエージェントに追跡してもらいます。** *上級編。* 状態はすでに GitLab に記録されています。リリースツールがマージ済みの各 MR に `workflow::*` ラベルを付け、ChatOps がロールアウト用 Issue に `feature flag state::*` ラベルを付けます。これらのラベルを読み、どのフラグが 100% に達し、どの削除用 MR のドラフトを解除できるかをエージェントが知らせます。ダッシュボードを使う場合は、何も変わっていないときにモデルを実行せずに済むよう、データ更新用のスクリプトを書くよう依頼してください。
5. **マージ後に後始末まで済ませます。** 削除の変更がすべての環境にデプロイされたら、エージェントが `/chatops gitlab run feature delete` コマンドを用意し、担当者が実行します。担当者から依頼があれば、エージェントがロールアウト用 Issue をクローズします。

<details>
<summary>プロンプトの例</summary>

- 削除用 MR：「この MR で `<flag>` を追加します。この MR の上にブランチを作り、フラグが全面的に有効になった前提で、すべての参照、テスト、YAML 定義を含めてフラグを削除してください。~"feature flag" ラベル付きのドラフト MR として開き、ロールアウト用 Issue へのリンクを載せてください。」
- Housekeeper 用パッチ：「フィーチャーフラグのドキュメントに従って、`<flag>` 用の `.patch` ファイルを書いてください。他のファイルは変更しないでください。」
- 待機の要否：「`<flag>` は、ゼロダウンタイムアップグレード時に旧バージョンのノードと共有するデータの書き込み、キャッシュキー、または状態遷移を保護していますか。そうであれば、安全に削除できるマイルストーンを教えてください。」
- 展開状況：「過去 1 か月に私がマージしたフィーチャーフラグを追加する各 MR について、その `workflow::*` ラベルと、ロールアウト用 Issue の `feature flag state::*` ラベルを読んでください。フラグ、環境、状態、次のステップを表にしてください。」

</details>

**実践例**

- **フラグを削除する変更を、積み重ねた MR の次の 1 件にする。** [@mrincon](https://gitlab.com/mrincon) は、フラグの削除は機械的に処理できる繰り返し作業で、AI の効果が最も大きいと考えています。フラグを追加する MR のすぐ上に削除用 MR を積み重ね、エージェントがそれらを継続的にリベースします。次のようなプロンプトを使えます。
  - 「この MR の上に、`<flag>` と、そのフラグで保護しているコードを削除するドラフト MR を開いてください。下の MR または `master` に変更があればリベースしてください。」
  - 「全面的にロールアウト済みのフラグを列挙してください。1 つ選んでその削除用 MR を 1 件開き、マージされたらロールアウト用 Issue に『ロールアウト完了』と短いコメントを残してください。」
- **エピックごとに状況を一望する。** *上級編。* [@eduardobonet](https://gitlab.com/eduardobonet) の [`/epic-status`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/epic-status) は、マージ済みの各 MR のデプロイ用ラベルを読みます。フラグごとにデフォルトブランチの YAML、ロールアウト用 Issue、直近の ChatOps のコメントを読み、次のステップを提示します。クローズできるロールアウト用 Issue を列挙し、担当者が依頼したときにだけクローズします。*Claude Code。*
- **「ロールアウト済み」と「マージ済み」を区別する。** *OpenCode：* [@pedropombeiro](https://gitlab.com/pedropombeiro) の [`issue-state`](https://gitlab.com/pedropombeiro/gitlab-agent-skills/-/blob/e988d1cc5c4f8d5094cb27c4ea57a0291b53b9a8/skills/issue-state/SKILL.md) は「実装済み」「マージ済み」「ロールアウト済み」「本番で検証済み」を別々のチェック項目として扱い、マージしただけで Issue がクローズされるのを防ぎます。

**拡張機能（ツール、スキル、フックなど）**

- [`gitlab-housekeeper`](https://gitlab.com/gitlab-org/gitlab/-/blob/master/gems/gitlab-housekeeper/README.md)：フラグを削除する MR を開きます。フラグの YAML の隣に `.patch` ファイルがあれば使用します。レビューとマージは引き続き担当者が行います。
- [`/chatops gitlab run feature delete`](https://docs.gitlab.com/development/feature_flags/controls/#cleanup-chatops)：削除の変更がすべての環境にデプロイされた後、フラグを削除します。エージェントがコマンドを用意し、担当者が実行します（*組み込み*）。
- @eduardobonet の [`/epic-status`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/epic-status)：マージ済みの各 MR のデプロイ用ラベルを読み、フラグごとに YAML、ロールアウト用 Issue、直近の ChatOps のコメントを読んで、次のステップを提示します（*Claude Code*）。
- @pedropombeiro の [`issue-state`](https://gitlab.com/pedropombeiro/gitlab-agent-skills/-/blob/e988d1cc5c4f8d5094cb27c4ea57a0291b53b9a8/skills/issue-state/SKILL.md)：「マージ済み」「ロールアウト済み」「本番で検証済み」を別々のチェック項目として管理します（*OpenCode*）。

<details>
<summary>詳細とリンク</summary>

- Housekeeper：[gem の README](https://gitlab.com/gitlab-org/gitlab/-/blob/master/gems/gitlab-housekeeper/README.md) では、keep とは何か、どこで実行されるかを説明しています。[フラグ削除用 keep の設計文書](https://gitlab.com/gitlab-org/gitlab/-/blob/master/keeps/docs/delete_old_feature_flags.md)では、現在の仕組みがファイルごとにモデルを 1 回呼び出してフラグを削除する方法と、デフォルトでは無効で `FF_REMOVAL_USE_DUO=true` で有効になる Duo Agent Platform を使った処理を解説しています。削除用 MR を開く条件は、ソースコードの [`keeps/delete_old_feature_flags.rb`](https://gitlab.com/gitlab-org/gitlab/-/blob/master/keeps/delete_old_feature_flags.rb) にあります。
- 基本事項：[クリーンアップ](https://docs.gitlab.com/development/feature_flags/controls/#cleaning-up)と[クリーンアップ用 ChatOps](https://docs.gitlab.com/development/feature_flags/controls/#cleanup-chatops)。
- [フィーチャーフラグの変更のログ記録](https://docs.gitlab.com/development/feature_flags/controls/#feature-flag-change-logging)：フラグの YAML に `rollout_issue_url` がある場合に限り、ChatOps は状態を表すラベルを付けます。
- ロールアウト中に、削除用ドラフト MR が現在のコードに合わなくなることがあります。エージェントにリベースを依頼し、コードが大きく変わっていれば最初から作り直してもらいます。
- デプロイ用ラベルを付けないプロジェクトもあります。その場合は別の方法でデプロイを確認します。
- フラグだけでなく、自分のすべての MR を横断して管理する方法については、[作業を継続する](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/)を参照してください。

</details>
