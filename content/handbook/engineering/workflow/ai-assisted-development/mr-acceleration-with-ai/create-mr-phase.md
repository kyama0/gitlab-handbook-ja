---
title: "MR の作成とセルフレビュー"
description: "AI を活用し、レビューコメントを減らして短期間で合意に至るマージリクエストを作成するための実践方法。"
weight: 2
upstream_path: /handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-09T13:43:17+02:00"
translated_at: "2026-12-12T08:27:14+09:00"
translator: codex
stale: false
---

<!-- Generated from https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/2_create-mr-phase.md (release v1.0.1). Changes made here are overwritten by the next sync. -->

担当者：[@jotolo_gl](https://gitlab.com/jotolo_gl)、[@narendran-kannan](https://gitlab.com/narendran-kannan)。

各カードの**まずはここから**には、次の MR で試せる手順があります。**試してみる**には、どのエージェント実行環境でも使える方法を、手軽なものから手の込んだものまで順に掲載しています。**実践例**では、他の人がどこまで実践したかを紹介します。例は選択肢であり、すべてのツールをそろえる必要はありません。注意が必要な例には次のラベルを付けています。

- *個人用*：他の人向けにパッケージ化されていません。アイデアとして取り入れるか、同様のものを作るよう自分のエージェントに依頼してください。
- *使用前に調整*：公開されていますが、特定の人の設定やリポジトリ向けに書かれています。実行前にパスやリポジトリ固有の情報を変更してください。
- *OpenCode* または *Claude Code*：その実行環境でのみ動作します。
- *自律性が高い*：ツールが確認なしにプッシュや投稿を行います。先に自分の承認を求めるよう調整してください。

> [!warning]
> **他の人が作成したスキル、プラグイン、フックは、あなたの権限で実行されます。**
> どのようなコマンドでも実行でき、トークンやファイルを読み取れます。インストール前に内容を読み、コミットまたはパッケージの正確なバージョンを固定してください。プロジェクトのリポジトリにあるものか、GitLab が公開しているものを優先し、プレイブックにリンクがあるという理由だけでインストールしないでください。

## 目次 {#contents}

1. [自分の MR にコメントが多すぎる](#my-mrs-get-too-many-comments)
1. [コード自体はおおむね正しいが、既存の実装になじまない](#the-code-is-kind-of-correct-but-does-not-make-sense-in-context)
1. [実装内容を理解できていない](#i-dont-understand-the-implementation)
1. [自分の MR が大きすぎる](#my-mrs-are-too-big)
1. [エージェントが同じ検索や間違いを繰り返す](#my-agent-repeats-the-same-search-or-the-same-mistake)
1. [セッションをまたぐと作業の続きがわからなくなる](#i-lose-the-thread-between-sessions)
1. [エージェントが現状と異なる古い情報を書く](#my-agent-writes-facts-that-are-no-longer-true)
1. [スクリーンショットの撮影を自動化したい](#i-want-my-screenshots-automated)
1. [クエリの実行計画を適切に記載するのが難しい](#its-difficult-to-write-proper-query-plans)
1. [ちょっとしたことでマージチェックが失敗する](#merge-checks-are-red-on-trivial-things)
1. [レビューを繰り返しても収束しない](#review-rounds-dont-converge)

## 自分の MR にコメントが多すぎる {#my-mrs-get-too-many-comments}

**まずはここから：** レビュアーを割り当てる前に、新しいセッションに Issue と差分だけを渡してレビューを実行します。

**兆候**

- レビューのたびに新しい問題が見つかる。
- ツールでも検出できる問題をレビュアーが指摘している。
- MR のレビューが 3 回以上必要になる。

**試してみる**

1. **MR を小さく保ちます。** MR が大きいと、人も AI もレビューの質が下がります。[自分の MR が大きすぎる](#my-mrs-are-too-big)を参照してください。
2. **まず自分でレビューします。** 新しいセッションまたはサブエージェントに Issue と差分（または MR）だけを渡してレビューします。判断の経緯を知っているレビュアーは、その判断を受け入れがちです。何を確認したか分かるよう、問題を疑ったものの問題なしと判断した箇所と、それぞれの根拠を 1 行ずつ最後に記載させます。
3. **指摘を一つずつ確認します。** コードを開き、正しさに関する指摘は失敗する spec で裏付け、誤った指摘は除外します。
4. **新しい spec が有効か確かめます。** 修正を元に戻した状態かベースブランチで、新しい spec を実行してください。各 spec がそこで失敗し、変更を適用すると成功する必要があります。
5. **Duo の承認を得ます。** GitLab Duo Code Review を依頼します。Duo のすべてのスレッドに、修正内容とそのコミットへのリンク、または指摘が誤っている根拠を返信します。返信してからスレッドを解決し、その後に人間のレビュアーを割り当ててください。
6. **別のモデルでもレビューします。** 別のベンダーのモデル、または別の実行環境で同じレビューを行い、指摘を比較します。見落とす点はモデルによって異なります。

<details>
<summary>プロンプトの例</summary>

- セルフレビュー：「この差分を Issue に照らしてレビューしてください。私がこうした判断をした理由は知らないものとして扱ってください。各指摘にファイル、行、問題が起こるシナリオを記載してください。最後に、問題を疑ったものの問題なしと判断した箇所について、根拠をそれぞれ 1 行で示してください。どこにも投稿しないでください。」
- 裏付け：「正しさに関する指摘ごとに、このブランチで失敗する spec を書いてください。裏付けられない指摘は除外し、どの指摘を除外したか教えてください。」
- 修正を元に戻す：「修正を元に戻して新しい spec を実行し、それでも成功するものを列挙してください。ファイルは変更しないでください。」

</details>

**実践例**

- **先に Duo、続いて人が 1 回レビュー。** [@jotolo_gl](https://gitlab.com/jotolo_gl) は、155 行の MR を人に見せる前に Duo にレビューさせました。Duo の二つの指摘を受けて、説明にクエリプランを追加し、失敗時の動作を確かめる spec を追加しました。Duo の承認後、人間のレビュアーが割り当てられ、1 回のコメントのやりとりで MR がマージされました。
- **適用したルールを引用するレビュアー。** リポジトリ内の [`gitlab-coding-principles`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/gitlab-coding-principles) は、変更したパスを、整理されたリポジトリの原則に対応付けます。Narendran の [`mr-reviewer`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/narendran-kannan/mr-reviewer.agent.md) エージェントは適用したルールを引用します。*OpenCode、使用前に調整。*
- **自分で読む前に指摘を絞り込む。** [`/pr-review-toolkit:review-pr`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/pr-review-toolkit) を実行し、その後 Dima の [`/review-digest`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/dmeshcharakou/skills/review-digest/SKILL.md) で誤った指摘を取り除きます。Kerri の [`review-swarm`](https://gitlab.com/kerrizor/review-swarm) は複数の観点でレビューし、事前の文脈を知らない役にも指摘を再検証させます。*Claude Code、使用前に調整。*
- **別のベンダーのモデル。** [@10io](https://gitlab.com/10io) は、ヘッドレスモードの OpenCode を使い、別のベンダーのモデルが反対の立場から検証する工程をレビューに加えています。[@pedropombeiro](https://gitlab.com/pedropombeiro) は、エッジケースの検出では、あるモデルがもう一方よりはるかに優れていたことを確認しました。
- **自動で回るレビューループ。** あるエージェントがレビューを行い、別のエージェントが指摘に対応します。指摘がなくなるか、回数の上限に達するまで繰り返します。作成者とレビュアーには異なるモデルまたは実行環境を使い、結果を他の人に見せる前に自分で確認してください。David の [`/x-ar-implement`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/david-fernandez.md#writing-code) は、[`/feature-dev`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/feature-dev)、[`/code-review xhigh`](https://code.claude.com/docs/en/code-review-local)、[`/verify`](https://code.claude.com/docs/en/skills#run-and-verify-your-app) をつなぎ、計画の 1 ステップを MR として届けるまで進めます。*Claude Code、個人用。*

**拡張機能（ツール、スキル、フックなど）**

- [GitLab Duo Code Review](https://docs.gitlab.com/user/project/merge_requests/duo_in_merge_requests/)：人より先に MR をレビューします。Duo の各スレッドには修正か根拠を示します（*組み込み*）。
- [`gitlab-coding-principles`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/gitlab-coding-principles)：変更したパスを、整理されたリポジトリの原則に対応付けます。
- @narendran-kannan の [`mr-reviewer`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/narendran-kannan/mr-reviewer.agent.md) エージェント：適用するルールを引用します（*OpenCode、使用前に調整*）。
- [`/pr-review-toolkit:review-pr`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/pr-review-toolkit)：後で指摘を絞り込むためのレビューを実行します（*Claude Code*）。
- @dmeshcharakou の [`/review-digest`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/dmeshcharakou/skills/review-digest/SKILL.md)：各指摘を対象コミットで再確認し、誤ったものを除外します（*Claude Code、使用前に調整*）。
- @kerrizor の [`review-swarm`](https://gitlab.com/kerrizor/review-swarm)：事前の文脈を知らない役に指摘を再検証させながら、複数の観点でレビューします（*使用前に調整*）。
- @10io の [`/x-ar-implement`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/david-fernandez.md#writing-code)：`/feature-dev`、`/code-review xhigh`、`/verify` をつないで、計画の 1 ステップを MR として届けるまで進めます（*Claude Code、個人用*）。
- @10io の[別の視点から検証するレビュー工程](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/david-fernandez.md#checking-correctness-tests-security-and-performance)：別のベンダーのモデルが [OpenCode のヘッドレスモード](https://opencode.ai/docs/cli/)で変更をレビューします（*OpenCode、個人用*）。
- [`/feature-dev`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/feature-dev)：実装前にコードを読み、質問します（*Claude Code*）。
- [`/code-review xhigh`](https://code.claude.com/docs/en/code-review-local)：`xhigh` の推論レベルで変更をレビューします（*Claude Code*）。
- [`/verify`](https://code.claude.com/docs/en/skills#run-and-verify-your-app)：変更が動作することを確認します（*Claude Code*）。

<details>
<summary>詳細とリンク</summary>

- 先に Duo、続いて人が 1 回レビューした事例：[gitlab-org/gitlab!269356](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269356)、4 ファイル、155 行。

</details>

> [!warning]
> **別のモデルを使う前に、そのコードを扱うための[承認済みツール](https://internal.gitlab.com/handbook/ai-security-at-gitlab/ai-tool-catalog)かどうかを確認してください。**
> 二つ目のモデルや実行環境を使うと、差分が別のベンダーに送られます。機密 Issue、セキュリティ修正の MR、顧客データは、そのデータ分類について GitLab の承認を受けていないツールに送らないでください。

## コード自体はおおむね正しいが、既存の実装になじまない {#the-code-is-kind-of-correct-but-does-not-make-sense-in-context}

**まずはここから：** エージェントがコードを書く前に、変更が及ぶすべての箇所を「場所、問題、修正」の表にまとめるよう依頼します。

**兆候**

- レビュアーから「なぜここで？」「それなら既に X がある」と言われる。
- 修正が既存のヘルパーと重複していたり、表面に現れた症状にしか対処していなかったりする。

**試してみる**

1. **最初に調査します。** 変更が及ぶすべての箇所を表にするようエージェントに依頼します。表の各項目を、レビューで確認する点が一つの MR にします。
2. **最新のコードを読みます。** 古いブランチをチェックアウトしたローカル環境や未コミットの実験を含むツリーではなく、関連する既存コードと最新のデフォルトブランチ（`git show origin/master:<path>`）を読ませます。ある計画用エージェントは、ローカルの実験用コードを master にあるかのように引用してしまいました。
3. **根本原因に届くまで「なぜ？」と問い続けます。** 最初に思いつく修正は、症状にしか対処していないことがよくあります。
4. **先に質問をまとめます。** 無人で実行する前に、未解決の質問を一度にすべて出させます。実行中の残りの判断はエージェントに任せ、一つずつ `Assumed: X because Y` と記録させます。後から確認できるようにするためです。

<details>
<summary>プロンプトの例</summary>

- 調査：「コードを書く前に `origin/master` を読み、この変更が及ぶ箇所をすべて、場所、問題、修正の表にしてください。修正に再利用すべき既存のヘルパーやパターンも挙げてください。」
- 質問：「この計画について未解決の質問を今すべて、一つの一覧にして尋ねてください。それ以降は残りの判断を自分で行い、それぞれ `Assumed: X because Y` と記録してください。」

</details>

**実践例**

- **一つの表から三つの小さな MR へ。** [@jotolo_gl](https://gitlab.com/jotolo_gl) はコードを書く前に、Jira の Issue を調査表にまとめさせました。見つかった三つの不足点をそれぞれ別の MR にし、最大でも 98 行に収めました。どの MR にも 6〜10 件のコメントが付き、三つとも 1 週間以内にマージされました。
- **こちらに質問する計画ツール。** Pedro の [`grill-me`](https://github.com/pedropombeiro/dotfiles/blob/6bd59a59f096495c42c858c79a6ab33f0c64a178/.agents/skills/grill-me/SKILL.md) は計画を問い直します。Kerri の読み取り専用の [`researcher`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/kerri-miller.md#b1-agents-one-orchestrator-many-specialists) エージェントは調査して方針を提案し、コードは書きません。*個人用*です。[`/feature-dev`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/feature-dev) プラグインは、実装前にコードを読んで質問します。*Claude Code* 用です。[Generate Workplan](https://docs.gitlab.com/user/work_items/workplan/) フローは作業アイテム上に計画案を作成します。
- **セッション終了後も残る判断。** Eduardo の[意思決定ログ](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/decisions)はワークストリームごとに一つのログを残します。*Claude Code、使用前に調整。*

**拡張機能（ツール、スキル、フックなど）**

- [`git show`](https://git-scm.com/docs/git-show)：古いブランチをローカルにチェックアウトしたものではなく、`origin/master` からファイルを読みます。
- @pedropombeiro の [`grill-me`](https://github.com/pedropombeiro/dotfiles/blob/6bd59a59f096495c42c858c79a6ab33f0c64a178/.agents/skills/grill-me/SKILL.md)：エージェントがコードを書く前に計画を問い直します（*個人用*）。
- @kerrizor の読み取り専用の [`researcher`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/kerri-miller.md#b1-agents-one-orchestrator-many-specialists) エージェント：調査して方針を提案し、コードは書きません（*個人用*）。
- [`/feature-dev`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/feature-dev)：実装前にコードを読み、質問します（*Claude Code*）。
- [Generate Workplan](https://docs.gitlab.com/user/work_items/workplan/) フロー：作業アイテム上に計画案を作成します（*組み込み*）。
- @eduardobonet の[意思決定ログ](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/decisions)：判断がセッション終了後も残るよう、ワークストリームごとに一つのログを保存します（*Claude Code、使用前に調整*）。

<details>
<summary>詳細とリンク</summary>

- 一つの表から三つの小さな MR を作成した事例：[gitlab-org/gitlab!261507](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261507)（98 行）、[gitlab-org/gitlab!261514](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261514)（16 行）、[gitlab-org/gitlab!261543](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261543)（57 行）。

</details>

## 実装内容を理解できていない {#i-dont-understand-the-implementation}

**まずはここから：** エージェントに変更内容の説明を求めます。次に「なぜ？」「もっと簡単に説明して」と質問し、同僚に 3 文で説明できるようにします。

**兆候**

- 自分の変更を 3 文で説明できない。
- エージェントに聞かないと、レビュアーの質問に答えられない。

**試してみる**

1. **一度に読み切れる大きさの MR にします。** [自分の MR が大きすぎる](#my-mrs-are-too-big)を参照してください。
2. **レビュアーを割り当てる前に変更内容を説明します。** 説明できるようになるまで、レビュアーの割り当てを待ってください。
3. **MR の説明を書く際に、次のルールをエージェントに伝えます。**
   - 何を変更したか、その理由は何かを 2 文で書きます。もっと長くなる場合、MR に 2 つの変更が含まれている可能性があります。
   - どのように検証したかを書きます。
   - レビュアーに重点的に見てほしい箇所を書きます。この文は自分で書いてください。
   - 設計上の選択、代替案、計画は `<details>` ブロックにまとめます。
   - すべての MR と Issue に完全な Markdown リンクを使い、`!123` だけの参照は避けます。

<details>
<summary>プロンプトの例</summary>

- 説明：「この変更を初めて見る人にも分かるように説明してください。それから、各ファイルを変更した理由を教えてください。」
- 追加の質問：「まだ分かりません。もう少し簡単な言葉で、分かりやすく説明してください。」
- MR の説明文：「MR の説明文を下書きしてください。何を変えたかとその理由を 2 文で書き、検証方法を示し、残りは `<details>` ブロックに入れてください。レビュアーに重点的に見てほしい箇所は、後で書き込めるよう空けてください。MR はまだ作成しないでください。」

</details>

**実践例**

- **短い 3 段落。** [@jotolo_gl](https://gitlab.com/jotolo_gl) は、Jira Connect の修正について、不具合、修正内容、手本にした既存のコードを 3 つの短い段落で説明しています。
- **説明文を作るスキル。** Narendran の [`mr-description`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/narendran-kannan/mr-description.SKILL.md) は、差分と計画内の該当ステップから説明文を下書きします（*OpenCode、使用前に調整*）。Eduardo の [`/create-mr`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/create-mr) を使うと、MR を作成する前に自分で下書きをレビューできます（*Claude Code、使用前に調整*）。

**拡張機能（ツール、スキル、フックなど）**

- @narendran-kannan の [`mr-description`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/narendran-kannan/mr-description.SKILL.md)：差分と計画内の該当ステップを使って MR の説明文を下書きします（*OpenCode、使用前に調整*）。
- @eduardobonet の [`/create-mr`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/create-mr)：MR を作成する前に、自分で説明文の下書きをレビューできます（*Claude Code、使用前に調整*）。

<details>
<summary>詳細とリンク</summary>

- 短い 3 段落：[gitlab-org/gitlab!269356](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269356)。

</details>

## 自分の MR が大きすぎる {#my-mrs-are-too-big}

**まずはここから：** `AGENTS.md` または `CLAUDE.md` に、たとえば 200 行といったサイズの上限を記載します。変更がその上限を超えそうになると、エージェントは作業を止めて分割案を提示します。

**兆候**

- 差分が 200 行を超えている。
- 1 つの MR に複数の目的がある。

**試してみる**

1. **1 項目につき 1 つの MR にします。** レビュアーが短時間で確認できるよう、各 MR はシンプルに保ち、焦点を一つに絞ります。
2. **エージェントに明確なサイズの上限を設けます。** ハンドブックの[マージリクエストを小さく保つ方法](/handbook/engineering/workflow/iteration/#how-to-keep-a-merge-request-small)には、どこで変更を分けられるかが記載されています。[水平分割と垂直分割](/handbook/engineering/workflow/iteration/#tradeoffs-between-horizontal-and-vertical-slicing)では、どのような場合にレイヤー単位または機能単位で分割するかを説明しています。
3. **依存関係のある項目は、積み重ねた MR としてリリースします。** 新しい処理経路の追加、その経路への切り替え、古い経路の削除というように、それぞれを個別にマージできる段階に分けて届けます。MR を積み重ねると、子の MR は親のマージを待つ必要があり、親に変更が入るたびにリベースが必要になります。
4. **すでに作業しているブランチを分割します。** 分割案をエージェントに依頼してください。

<details>
<summary>プロンプトの例</summary>

- 分割：「このブランチは大きすぎてレビューが困難です。レビュアーが見るポイントを一つに絞り、個別の spec を備えた、各 200 行以下の MR に分割する案を出してください。変更に着手する前に計画を見せてください。」

</details>

**実践例**

- **1 日で 11 件の MR。** [@narendran-kannan](https://gitlab.com/narendran-kannan) は、ある機能を 25 ステップの計画に分け、各ステップを 1 件の MR にしました。最初の 11 件は同じ日にオープンしました。ステップをまとめ直して 1 件の MR にしても利点はありませんでした。「ステップをまとめて節約した時間以上に、レビューに時間がかかった」のです。
- **特に大きい MR は数週間。** 調査対象では、500 行を超える MR の一部は、マージまでに数週間かかりました。
- **分割用スキル。** リポジトリにある [`split-mr`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/split-mr) は、現在のブランチの分割案を提示します。
- **実際の数値。** このプレイブックの執筆者 8 人は、2026 年 6 月から 11 月にかけて `gitlab-org/gitlab` で 1,598 件の MR をマージしました。単一のスクリプトまたはスキルで機械的に作成した 469 件を除くと、残りは 1,129 件です。小さな MR はおよそ 1 日でマージされましたが、500 行を超える MR は 6 日かかりました。大きな MR ほど 1 行あたりのレビューも少なくなりました。MR の行数の中央値は 40 行から 810 行へと 20 倍になったのに対し、人が書いたレビューコメントの中央値は 3 件から 10 件と、約 3 倍にとどまりました。

  積み重ねた MR では子の MR が親を待つため、サイズにかかわらずマージまでにほぼ同じ時間がかかる場合があります。また、大きな MR ほど変更自体が難しい場合も多いため、これらの数値は傾向を示すものとして読んでください。

**拡張機能（ツール、スキル、フックなど）**

- [`AGENTS.md`](https://opencode.ai/docs/rules/) または [`CLAUDE.md`](https://code.claude.com/docs/en/memory)：サイズの上限を記録すると、エージェントは作業を止めて分割案を提示します。
- [`split-mr`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/split-mr)：現在のブランチの分割案を提示します。

<details>
<summary>グラフ：MR のサイズ別に見たマージまでの時間とレビューコメント数</summary>

```mermaid
xychart-beta
    title "Median hours to merge"
    x-axis ["Up to 200 lines", "201 to 500 lines", "More than 500 lines"]
    y-axis "Hours" 0 --> 160
    bar [31, 102, 145]
```

```mermaid
xychart-beta
    title "Median human review notes per 100 lines"
    x-axis ["Up to 200 lines", "201 to 500 lines", "More than 500 lines"]
    y-axis "Notes" 0 --> 8
    bar [7.5, 1.7, 1.1]
```

</details>

<details>
<summary>グループ全体の数値</summary>

このプレイブックの執筆者 8 人が 2026 年 6 月から 11 月にかけて `gitlab-org/gitlab` でマージした MR をまとめて集計しています。行数は追加行数と削除行数の合計です。人が書いたレビューコメントとは、MR の作成者以外が残したコメントで、ボットアカウントと、`gitlab-bot` のように名前にボットを含むアカウントによるものは除いています。値はすべて中央値です。単一のスクリプトまたはスキルが機械的に作成した一連の MR、すなわち ESLint 違反の修正、`let_it_be` の段階的な変更、使用されていないコードの削除は除外しています。これらの 469 件を除くと、1,129 件が残ります。

| MR のサイズ | MR 数 | マージまでの時間 | 100 行あたりの人によるレビューコメント数 |
|---|---|---|---|
| 200 行以下 | 835 | 31 時間 | 7.5 |
| 201～500 行 | 189 | 102 時間 | 1.7 |
| 500 行超 | 105 | 145 時間 | 1.1 |

</details>

<details>
<summary>詳細とリンク</summary>

- 1 日で 11 件の MR：[S14 の計画](https://gitlab.com/gitlab-org/ops/artifact-registry/-/blob/5b23356e4bc7545407dd59d1189ff1ed9c811716/docs/plans/monolith/2026-08-11-version-list.md)。

</details>

## エージェントが同じ検索や間違いを繰り返す {#my-agent-repeats-the-same-search-or-the-same-mistake}

**まずはここから：** 次にエージェントの間違いを指摘するときは、「また同じことを言う必要があるだろうか」と自問してください。そう思う場合は、`AGENTS.md` または `CLAUDE.md` に 1 行追加します。

**兆候**

- 同じ指摘を再び入力している。
- エージェントが昨日調べた事実をまた調べている。

**試してみる**

ピラミッドの最下段から始めます。その段だけでは対処できなくなったら、次の段に上がります。

```plaintext
             memory plugin             <- advanced
           worklog per feature
         hook that refuses a command
       skill for a prompt you retype
     memory file for a fact
   one line in AGENTS.md or CLAUDE.md  <- start here
```

1. **指示ファイルに 1 行書きます。** 同じ間違いを繰り返し指摘するときに使います。
2. **メモリファイルを使います。** エージェントが同じ事実を再び調べる場合は、事実を一つ、その根拠、適用方法を記録します。セッション開始時にインデックスが読み込まれます。たとえば「作業ツリーは古いブランチを使っているので、spec は作業ツリーからではなく `origin/master` から読んでください」と書けます。
3. **スキルを使います。** クエリプラン、動画の録画、レビュー手順など、繰り返し入力しているプロンプトに使います。
4. **フックを使います。** エージェントが同じルールを 2 回破ったときに使います。フックはコマンドを拒否し、理由を 1 行で示します。たとえば `PreToolUse` フックを使って `git add -A` をブロックします。ステップの多いスキルの場合は、ステップごとに完了の証拠を求めるチェックリストファイルと、未完了のステップがある間は処理を終了させないスクリプトまたは `Stop` フックを使います。
5. **1～2 週間ごとに振り返ります。** 最近のセッションを読み、繰り返した間違いと、あなたが複数回入力したプロンプトを一覧にするようエージェントに依頼してください。それぞれ、対処できるいちばん低い段で改善します。Claude Code はデフォルトでセッションを 30 日間保存するため、過去のセッションを読み返せます。新しい世代のモデルが登場したら、現在の設定をレビューし、削除できるルールを提案してもらいます。
6. **月に 1 回、設定を点検します。** 設定したもの（スキル、フック、メモリ、ループ）を列挙し、それぞれに要した時間やトークン、節約できたものを書き出します。使わなかったものは削除します。

上の 2 段については、[セッションをまたぐと作業の経緯が分からなくなる](#i-lose-the-thread-between-sessions)を参照してください。

<details>
<summary>プロンプトの例</summary>

- 記憶：「これをメモリに保存してください。事実を一つ、その根拠、適用方法を記録してください。」
- 振り返り：「過去 2 週間のセッションを読んでください。繰り返した間違いと、私が複数回入力したプロンプトを一覧にしてください。それぞれについて、指示ファイルへの 1 行の追加、メモリファイル、スキル、フックのうち、対処できるいちばん低い段を提案してください。まだファイルを変更しないでください。」
- 点検：「あなたのために私が設定したスキル、フック、メモリファイル、ループを一覧にしてください。最近のセッションを根拠に、それぞれに要した時間やトークンと、節約できたものを示してください。私が使わなかったものには削除候補の印を付けてください。ファイルは変更しないでください。」

</details>

**実践例**

- **13 回から 0 回へ。** [@jotolo_gl](https://gitlab.com/jotolo_gl) のエージェントは `git add -A` ですべての変更をステージする操作を繰り返し、60 日で 13 回実行しました。そこで彼は、コマンドを拒否して理由を 1 行で示すフックを追加しました。次の 60 日間の実行回数は 0 回でした。一方、フックがないリポジトリでは 15 回から 19 回に増加しました。
- **実行環境に組み込まれた機能。** Claude Code には、自分で記述する `CLAUDE.md` ファイルと、Claude Code が自動で管理する[自動メモリ](https://code.claude.com/docs/en/memory)があります。必要に応じて[スキル](https://code.claude.com/docs/en/skills)や[フック](https://code.claude.com/docs/en/hooks)を追加してください。OpenCode は `AGENTS.md` などの[ルール](https://opencode.ai/docs/rules/)ファイルを読み込み、[スキル](https://opencode.ai/docs/skills/)を読み込みます。組み込みのメモリがないので、メモリファイルか[プラグイン](https://opencode.ai/docs/plugins/)を使ってください。プラグインはフックとしても機能し、コマンドをブロックできます。
- **レビューコメントをルールにします。** Eduardo の [`/cleanup`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/cleanup) は、マージ済み MR のレビューコメントをルールに変換します。*Claude Code、使用前に調整*。*個人用*。

**拡張機能（ツール、スキル、フックなど）**

- [`AGENTS.md`](https://opencode.ai/docs/rules/) または [`CLAUDE.md`](https://code.claude.com/docs/en/memory)：指示ファイルです。OpenCode は `AGENTS.md` を、Claude Code は `CLAUDE.md` を読みます。
- [Claude Code の自動メモリ](https://code.claude.com/docs/en/memory)：事実を自動的に記憶します。OpenCode には組み込みのメモリがないため、メモリファイルまたは[プラグイン](https://opencode.ai/docs/plugins/)を使ってください。
- [スキル](https://code.claude.com/docs/en/skills)：繰り返し入力するプロンプトをパッケージ化したものです（*Claude Code*）。
- [`PreToolUse` フック](https://code.claude.com/docs/en/hooks)：コマンドを拒否して理由を 1 行で示します。たとえば `git add -A` を拒否します（*Claude Code*）。
- [ルール](https://opencode.ai/docs/rules/)：`AGENTS.md` など、OpenCode が読み込むファイルです（*OpenCode*）。
- [スキル](https://opencode.ai/docs/skills/)：繰り返し入力するプロンプトをパッケージ化したものです（*OpenCode*）。
- @eduardobonet の [`/cleanup`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/cleanup)：マージ済み MR のレビューコメントをルールに変換し、マージ済みの作業ツリーを削除します。`--dry-run` が利用できます（*Claude Code、使用前に調整*）。
- @kerrizor の [ガードレール](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/kerri-miller.md#e2-guardrails-are-where-the-real-leverage-is)：指摘をルールに変える別の方法です（*OpenCode、個人用*）。
- @mrincon の[フック](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/miguel-rincon.md#hooks-over-advice)：指摘をルールに変える別の方法です（*個人用*）。
- @pedropombeiro の[修正に関するルール](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/pedro-pombeiro.md#turn-corrections-into-reusable-instructions)：エージェントは指摘の内容をルールにするかを確認し、トピック別のファイルに保存します（*OpenCode、個人用*）。

> [!warning]
> **セッションには、貼り付けた内容やエージェントが読んだ情報が残っています。**
> エージェントがセッションの内容をルールやメモリファイル、作業ログに変換する際、トークンやお客様の情報を、後に残るファイルにコピーする可能性があります。保存する前に提案された行を一つずつ読み、コミットする指示ファイルにトークンや認証情報、お客様の情報を入れないでください。

## セッションをまたぐと作業の続きがわからなくなる {#i-lose-the-thread-between-sessions}

**まずはここから：** 機能ごとにファイルを 1 つ用意し、毎回のセッションで最初にそのファイルを読み、最後に更新するようエージェントに伝えます。

**兆候**

- 機能が複数の MR にまたがり、新しいセッションのたびに計画、オープン中の MR、直近の決定を説明し直す必要があります。

**試してみる**

1. **作業ログをつけます。** プロジェクトまたは機能ごとに 1 ファイルを用意し、毎回のセッションで最初に読み、最後に更新します。現在のステップ、オープン中の MR、次のアクション、決定事項を記録します。たとえば「次にすること：ステップ 1 がマージされたらステップ 3 をリベースする。決定事項：サービス内の `where` を禁止する cop があるため、モデルのスコープを使う」のように書きます。セッションごとに内容が変わるため、`.git/info/exclude` を使ってリポジトリの管理対象から外します。
2. **進行中の作業をメモリーファイルに残します。** 未完了の案件ごとにファイルを 1 つ作り、理由と適用方法を記録します。例は「Vue 2 を削除する一連の MR：MR X 待ち」です。新しいセッションでそれを読み、続きを引き継ぎます。セッションを終えるときには、学んだことをメモリーファイルに保存し、プッシュしていない作業と作業が完了したワークツリーを列挙して締めくくります。
3. **後から見つけて再開できるように、セッションに名前をつけます。** 名前は作業に合わせます。自分の MR なら `!12345`、Issue なら `#67890`、他の人の MR なら番号だけを使います。Claude Code では `claude -n '!12345 address feedback'` で名前付きセッションを開始し、`/rename <name>`（または `/resume` の選択画面で `Ctrl+R`）で名前を変更し、`claude --resume '<name>'` または `/resume <name>` で再開します。[opencode-forgekeeper](https://www.npmjs.com/package/opencode-forgekeeper) プラグインを参照してください。
4. **過去のセッションを保存し、検索できるようにします。** セッションは通常のファイルで、何か月もたってからレビュアーに尋ねられるかもしれない、当時の判断の理由が残っています。必要な期間保存し、エージェントや選択画面から検索します。保存場所、保存期間、検索や再開の方法については、Claude Code の[セッション管理](https://code.claude.com/docs/en/sessions)と [`cleanupPeriodDays` の設定](https://code.claude.com/docs/en/settings-reference#cleanupperioddays)、OpenCode の [CLI](https://opencode.ai/docs/cli) と[トラブルシューティング](https://opencode.ai/docs/troubleshooting)のドキュメントを参照してください。
5. **メモリー用のプラグインを使います。** ファイルが増えて読み切れなくなったら、たとえば過去のセッションを意味で検索できるストアを使います。

今どのセッションで自分の対応が必要かを把握するには、[作業の切り替えが難しい、あるいは情報が多すぎて迷う](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#i-struggle-with-context-switching-or-i-get-lost-in-information)を参照してください。

<details>
<summary>プロンプトの例</summary>

- 開始時：「この機能の作業ログを読み、現在のステップ、オープン中の MR、次のアクションを教えてください。」
- 終了時：「作業ログを更新してください。何が変わったか、次のアクション、私たちが決めたこととその理由を書いてください。」
- 振り返り：「終了前に、学んだことをメモリーファイルに保存してください。各ファイルに事実を 1 つずつ、その根拠と適用方法も記録してください。続いて、まだプッシュしていない作業と、作業が完了したワークツリーを列挙してください。プッシュや削除はしないでください。」
- 命名：「この作業のセッション名を提案してください。作業を示す接頭辞 `!<MR number>` または `#<issue number>` で始め、続けてこのステップを数語で表してください。`/rename` に貼り付けられるように出力してください。名前などの変更はしないでください。」
- 保存：「`~/.claude/settings.json` を読み、`cleanupPeriodDays` の設定値を教えてください。未設定なら、その旨とデフォルトが 30 日であることを教えてください。ファイルは変更しないでください。」
- 検索：「ラベルイベントの GET 時の書き込みを修正する話をした過去のセッションを探してください。セッションファイルを検索し、一致度が高い 3 件について、名前、日付、最初のプロンプトと、それぞれを再開するコマンドを表示してください。セッションは編集も削除もしないでください。」
- 無人実行：「最初に作業ログ `<path>/worklog.md` を読んでください。これが複数の MR にまたがる作業状況の正本です。このセッションでは作業ログを編集しないでください。」

</details>

**実践例**

- **88 のセッションを 1 つの作業ログで管理。** [@narendran-kannan](https://gitlab.com/narendran-kannan) は Artifact Registry の作業に、OpenCode、Claude Code、無人実行用の VM に共通する作業ログを 1 つ使っています。無人実行の翌朝、セッションを読み返さずに 3 件のドラフトの作業を引き継げました。*個人用。*
- **すべての MR に `claude -r` で再開するボタンを用意。** [@mrincon](https://gitlab.com/mrincon) は未完了の作業をメモリーファイルに残します。どのセッションがどのブランチにプッシュしたかはフックが記録します。手元のアプリでは MR ごとに `claude --resume ...` コマンド全体をコピーするボタンが表示されます。1 週間後にレビュアーからコメントが来ても、それまでの文脈をすべて引き継いで再開できます。*個人用、Claude Code。*
- **約 2 秒でセッションを発見。** [@pedropombeiro](https://gitlab.com/pedropombeiro) は OpenCode の [`opencode-session-finder`](https://www.npmjs.com/package/opencode-session-finder) プラグインを使っています。ローカルセッションのテキストを検索できます。`/search-session` を実行するか、`Ctrl+X` に続けて `F` を押します。現在のプロジェクトを先頭に最大 30 件の候補が表示され、その中の 1 件を開けます。これでエージェントのターンを消費することはありません。`Enter` で選択したセッションを開き、`Ctrl+S` で候補の要約をエージェントに依頼するプロンプトをキューに入れます。以前は 5～10 分かかり、見つからずに諦めて作業を最初からやり直すこともありました。現在は本人の見積もりで、たいてい約 2 秒です。*個人用、OpenCode。*

**拡張機能（ツール、スキル、フックなど）**

- [`.git/info/exclude`](https://git-scm.com/docs/gitignore)：作業ログをリポジトリの管理対象から外します。

> [!warning]
> **セッションファイルはプレーンテキストで、エージェントが読んだものがすべて残ります。**
> `~/.claude/projects/` や `opencode.db` には、貼り付けたトークン、シークレット、顧客データも含まれます。
> セッションファイルの保存先は会社管理の端末（業務用ノート PC または業務用 VM）に限り、同期や共有は決してしないでください。
> `cleanupPeriodDays` は過度に大きな値を避け、必要な日数に設定します。
> セッションファイルに使用できるのは[承認済みの AI ツール](https://internal.gitlab.com/handbook/ai-security-at-gitlab/ai-tool-catalog)だけです。

## エージェントが現状と異なる古い情報を書く {#my-agent-writes-facts-that-are-no-longer-true}

**まずはここから：** 指示ファイルに「MR がマージ済みまたはオープン中だと書く前に、`glab api` で確認してください」という 1 行を加えます。

**兆候**

- マージ済みの MR について、説明欄に「まだマージされていない」と書いてあります。
- レビュアーが記述の裏を取ると、すでに情報が古くなっています。

**試してみる**

1. **状態を書く前に確認します。** MR、Issue、パイプラインの状態を書くときは、セッションの記憶を頼りにせず、書く時点で API から取得します。
2. **1 行の指示で足りなければ、メモリーファイルにします。** セッションの実行中にも状態が変わるという理由を書きます。
3. **立ち止まって質問するようエージェントに伝えます。** 推測も確認済みの事実のように読めてしまうため、黙って推測させません。代わりにどうするかは、担当者がその場にいるかどうかによります。
   - **担当者が端末の前にいる場合。** 必要な情報が足りないか確認できなければ、エージェントは安全な状態で停止して質問します。その際、何が不足し、どこを調べたかを明示します。
   - **無人実行の場合。** 質問はすべて開始前に済ませます。開始後に選択が必要になったら、作業ログとは別の実行メモに `Assumed: X because Y` と書いて続行します。そうすれば翌朝、個々の判断を確認できます。プッシュ、削除、マージを推測だけで実行することはありません。そこで停止し、該当項目を担当者に提示します。
4. **出力だけでなく入力も確認します。** Issue の説明、スプレッドシート、過去の指摘はいずれも未検証の記述として扱い、計画に含める前にコードと照合します。コードはローカルのツリーではなく `origin/master` から読みます。エージェントがキャッシュした状態（マージ状態のフラグや取得済みの参照）を信用するときは、再確認させます。変更の残った作業ツリーでは計画担当が作業を始めず、`git status` の結果が空であることを求めるようにします。1 行の指示では足りない場合はフックを使います（[エージェントが同じ検索や間違いを繰り返す](#my-agent-repeats-the-same-search-or-the-same-mistake)を参照）。MR の説明欄に対しては、`get`/`put` スクリプトで現在の説明を読み直し、人が変更していたら上書きを拒否します。

<details>
<summary>プロンプトの例</summary>

- 確認：「MR や Issue の状態を書く前に、`glab api` で確認し、その応答を引用してください。」
- 停止して質問：「必要な情報が足りない、または確認できない場合は、作業を止めて質問してください。不足している情報と調べた場所を示してください。推測はしないでください。」
- 無人実行中の仮定：「実行中は席を外します。質問は開始前の今のうちにすべてしてください。その後で選択を迫られた場合は、作業ログではなく実行メモに `Assumed: X because Y` と記録してください。黙って推測しないでください。プッシュ、削除、マージ、データやシークレットに触れる操作は、どれも推測で進めず、作業を止めて一覧を提示してください。」
- 再確認：「計画を立てる前に `git status` を実行してください。出力が空でなければ、停止してどこに変更が残っているか知らせてください。次に、Issue に書かれた内容を一つひとつ `origin/master` と照合し、『確認済み』『誤り』『未確認』のいずれかを付けてください。まだ計画は書かないでください。」
- 説明欄の保護：「MR の説明を更新する前に、現在の説明を読み直してください。前回読んだ内容と違っていたら作業を止め、差分を見せてください。上書きしないでください。」

</details>

**実践例**

- **3 回の誤りを受けてルールを追加。** ある仕様の MR が 4 回のレビューを経るうちに、[@narendran-kannan](https://gitlab.com/narendran-kannan) のエージェントは同じ作業アイテムについて 3 回誤った内容を書きました。現在はメモリーファイルの指示により、どの状態を書く場合も先に API で確認します。
- **記述は検証して初めて事実とわかる。** [@jotolo_gl](https://gitlab.com/jotolo_gl) は Issue の説明、スプレッドシート、過去の指摘を未検証の記述として扱い、計画に含める前にそれぞれをコードと照合します。確認すると、全部あるいは一部が間違っているものがかなりあります。使い捨ての環境（たとえば [gdkbox](https://gitlab.com/jotolo_gl/gdkbox)）で、レビュー用エージェントにすべての指摘を検証させます。*個人用。*
- **メモリーからフックへ。** [@mrincon](https://gitlab.com/mrincon) には同じ事柄について注意を促すメモリーが多数あり、必要なタイミングで適切なメモを思い出さなければならないため、数が増えると対応しきれませんでした。フックなら思い出す必要がありません。説明欄を保護する彼の仕組みは、人が変更した説明の上書きを拒否し、スクリーンショットのない「GDK で確認済み」という記述も受け付けません。*個人用、Claude Code。*

**拡張機能（ツール、スキル、フックなど）**

- [`glab api`](https://docs.gitlab.com/cli/api/)：記述する時点の MR、Issue、パイプラインの状態を取得します。

> [!warning]
> **仮定は許可の代わりにはなりません。**
> 書き込み権限を持つ無人のエージェントに、プッシュ、削除、マージ、データやシークレットに触れる操作を独断で決めさせてはいけません。
> 席を外す前に制限を決め（[作業を継続する](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#i-want-things-that-dont-need-my-input-to-happen-even-when-i-am-not-there)を参照）、事前の質問にそれらの制限を含めます。
> 無人実行に使うのは[承認済みの AI ツール](https://internal.gitlab.com/handbook/ai-security-at-gitlab/ai-tool-catalog)だけです。

## スクリーンショットの撮影を自動化したい {#i-want-my-screenshots-automated}

**まずはここから：** 次に UI の変更をプッシュする前に、変更前後のスクリーンショットを撮り、それぞれにコミット SHA を添えるようエージェントに依頼します。

**兆候**

- スクリーンショットを手作業で撮っています。
- 見た目を変える MR にスクリーンショットがありません。

**試してみる**

1. **エージェントにページを操作させます。** 自分の GDK で Playwright を使い、変更前後を撮影します。
2. **GDK で変更後の状態を表示できるうちに撮影します。** 後になるとその状態は失われます。
3. **再現できるようにします。** 各画像にコミット SHA を添え、撮影方法を `<details>` ブロックに記載します。
4. **一連の操作は動画に記録します。** ブラウザーを画面に表示し、1600×900 程度のサイズ、通常速度で、字幕を付けて録画します。

<details>
<summary>プロンプトの例</summary>

- スクリーンショット：「私の GDK で、`master` とこのブランチのそれぞれでこのページを開いてください。ライトモードとダークモードでそれぞれスクリーンショットを撮り、各状態のコミット SHA を添えた変更前後の比較表にしてください。」

</details>

**実践例**

- **動画でレビュー前にバグを発見。** [@jotolo_gl](https://gitlab.com/jotolo_gl) は、レポートの生成に失敗するとメッセージを出さず横ばいの線を表示していたバーンアップチャートを修正しました。エージェントが `master`、修正後の状態、対照用のマイルストーンを字幕付き動画に記録しました。動画を見ると、新しいアラートの文字がアイコンに重なっており、同じ MR の中で修正できました。
- **スクリーンショットで「見た目の変更なし」を確認。** [@mrincon](https://gitlab.com/mrincon) は、マージリクエストの **Pipelines** タブのマウント方法を変更しました。見た目は元のままのはずです。一時的な機能テストで変更前後のページ全体をライトモードとダークモードで撮影し、表が 1 回だけ描画されることを確認できました。Miguel はこの作業に [`/mr-screenshot-verification`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/mr-screenshot-verification/SKILL.md) を使っています。*個人用。*
- **仕様に挙がったすべての状態を確認。** Narendran の [browser-verifier](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/narendran-kannan.md#cut-the-spec-into-one-mr-steps) エージェントは、仕様にあるすべての状態を実際に表示し、それぞれのスクリーンショットを返します。*個人用。* Playwright MCP サーバーはどのエージェント実行環境でも動作します。

**拡張機能（ツール、スキル、フックなど）**

- [Playwright](https://playwright.dev) と、どの実行環境でも動作する [Playwright MCP サーバー](https://github.com/microsoft/playwright-mcp)：GDK のページを操作し、変更前後を撮影します。
- @mrincon の [`/mr-screenshot-verification`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/mr-screenshot-verification/SKILL.md)：一時的な機能テストを実行し、変更前後のスクリーンショットを撮ります（*個人用*）。
- @narendran-kannan の [browser-verifier](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/narendran-kannan.md#cut-the-spec-into-one-mr-steps) エージェント：仕様にあるすべての状態を表示し、それぞれのスクリーンショットを返します（*個人用*）。

<details>
<summary>詳細とリンク</summary>

- 動画でレビュー前にバグを発見： [gitlab-org/gitlab!265775](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265775)。説明欄の動画は 3 部構成で、1600×900 の画面にブラウザーを表示して Playwright を実行した様子を記録しています。
- スクリーンショットで「見た目の変更なし」を確認： [gitlab-org/gitlab!269491](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269491)。説明欄の表に、マージベースと MR の先頭コミットを示しています。

</details>

## クエリの実行計画を適切に記載するのが難しい {#its-difficult-to-write-proper-query-plans}

**まずはここから：** 新しいクエリの生の SQL をテストまたは Rails のログから取得するようエージェントに依頼します。

**兆候**

- データベースのレビュアーから実行計画を求められます。
- GDK のデータの行数が少なすぎて、実際の実行計画を確認できません。

**試してみる**

1. テストまたは Rails のログから**生の SQL を取得します。**
2. **本番と同規模のデータで実行します。** PostgresAI CLI を使い、Database Lab にある本番環境のクローンで実行します。
3. 本番環境に対象のケースに当てはまる行がなければ、**クローンにシードデータを投入し**、その旨を MR に記載します。
4. **実行計画へのリンクを説明欄に貼ります。** インデックスを追加する場合は、追加前後の実行計画を載せます。

<details>
<summary>プロンプトの例</summary>

- 実行計画：「この変更で加わる SQL を取得し、Database Lab のクローンで `EXPLAIN (ANALYZE, BUFFERS)` を実行して、『Query plans』セクションに実行計画へのリンクと生の SQL を追加してください。シードデータを投入した場合はその内容も記載してください。」

</details>

**実践例**

- **人によるレビューの前に実行計画を追加。** [@jotolo_gl](https://gitlab.com/jotolo_gl) の MR の説明欄には、2 つのクエリについて、クエリごとに 1 件の postgres.ai セッションとシードデータの説明があります。人間のレビュアーが割り当てられる前に、Duo に実行計画を求められたので追加したものです。
- **リポジトリにあるスキル。** [`gitlab-query-plans`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/gitlab-query-plans) と [`postgresai`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/postgresai) です。GDK と認証済みの `postgresai` CLI が必要です。

**拡張機能（ツール、スキル、フックなど）**

- [Database Lab](https://docs.gitlab.com/development/database/database_lab/)：実行計画を取得するために使う、本番データのクローンです。
- [`postgresai` CLI](https://gitlab.com/postgres-ai/postgresai)：Database Lab の本番環境クローンで `EXPLAIN` を実行します（*外部ツール*）。
- [GitLab Duo Code Review](https://docs.gitlab.com/user/project/merge_requests/duo_in_merge_requests/)：人間のレビュアーが割り当てられる前に実行計画を求めました（*組み込み*）。
- [`gitlab-query-plans`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/gitlab-query-plans)：MR の説明欄に載せる実行計画を用意するスキルです。GDK と認証済みの `postgresai` CLI が必要です。
- [`postgresai`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/.claude/skills/postgresai)：クローンで実行計画を取得するスキルです。GDK と認証済みの `postgresai` CLI が必要です。

<details>
<summary>詳細とリンク</summary>

- 人によるレビューの前に実行計画を追加： [gitlab-org/gitlab!269356](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269356)。

</details>

> [!warning]
> **Database Lab のクローンは RED データで、実行計画にデータの値が記載されることがあります。**
> クローンに使うのは[承認済みの AI ツール](https://internal.gitlab.com/handbook/ai-security-at-gitlab/ai-tool-catalog)だけです。実行計画を MR や Issue に貼る前に、
> ユーザー名、メールアドレス、非公開プロジェクトのパスなど、結果の行からコピーされた値が含まれていないことを確認してください。
> [自分の変更が本番環境でどう動作するかわからない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/deploy/#i-dont-know-how-my-change-behaves-in-production)を参照してください。

## ちょっとしたことでマージチェックが失敗する {#merge-checks-are-red-on-trivial-things}

**まずはここから：** プッシュする前に、変更したファイルに対して lint と Prettier を実行します。

**兆候**

- lint、Prettier、または以前から不安定なテストが原因でパイプラインが失敗します。
- 自分で気づくまで失敗したままです。

**試してみる**

1. **ローカルで失敗を検出します。** コミットやプッシュのたびに、その前に変更箇所をカバーするテストを実行し、変更したファイルに lint と Prettier を実行します。たとえば [Lefthook](https://docs.gitlab.com/development/contributing/style_guides/#pre-commit-and-pre-push-static-analysis-with-lefthook) を使うと、`git push` 時に自動で実行されます。
2. **lint のジョブが失敗したらすぐに修正します。** パイプラインの残りを待つ必要はありません。どのみち修正すると新しいパイプラインが開始されます。
3. **オープン中の MR を一つずつエージェントに監視させます。** 機械的に対処できる失敗（lint、Prettier、生成ファイルの更新漏れ）を修正してプッシュし、コミットへのリンクを添えて返信します。判断が必要なものはすべて担当者の手元に戻します。不在中も監視を続ける方法は、[作業を継続する](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#i-want-things-that-dont-need-my-input-to-happen-even-when-i-am-not-there)を参照してください。
4. **既知の障害を最初に確認します。** 修正に取りかかる前に、エージェントが [CI の稼働状況に関するインシデント](https://gitlab.com/gitlab-org/quality/analytics/ci-health-incidents/-/issues)と不安定なテストの追跡情報を確認します。既知の障害であればコードを変更せずリンクを付けます。
5. **症状を隠すだけの修正は採用しません。** `sleep` の挿入、タイムアウトの延長、再試行は失敗を覆い隠します。

<details>
<summary>プロンプトの例</summary>

- 監視：「この MR の最新のパイプラインを確認してください。失敗したジョブごとに、まず該当する CI のインシデントや不安定なテストの Issue を探してください。lint、Prettier、生成ファイルの失敗だけを修正し、残りは一覧にしてください。」

</details>

**実践例**

- **ループが自分の起こした失敗を修正。** [@jotolo_gl](https://gitlab.com/jotolo_gl) の [`eslint-flow`](https://gitlab.com/jotolo_gl/skills/-/tree/main/agents/eslint-flow) は 2 時間ごとに ESLint の修正を行う複数の MR を順に処理します。そのうちの 1 件で自身が起こした Prettier の失敗を見つけ、修正をプッシュしました。*Claude Code、高い自律性。*
- **マージされるまで見守る仕組み。** David の [`x-mr-watch`](https://gitlab.com/10io/10io-ai-skills/-/blob/main/plugins/x-mr-watch/skills/x-mr-watch) は、MR がマージされるまで様子を見ます。機械的に対処できる修正だけを自動で反映し、質問には出典を添えて回答し、それ以外は判断が必要な事項として一覧にして返します。*Claude Code、高い自律性。* Dima の [`/mr-watch`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#babysitting-the-mr) も同様の働きをします。*個人用。*

**拡張機能（ツール、スキル、フックなど）**

- [Prettier](https://prettier.io/docs/)：プッシュする前に、変更したファイルの書式をチェックします。
- [ESLint](https://eslint.org/docs/latest/)：`eslint-flow` はこのリンターが検出した違反を 1 件の MR ずつ修正します。
- [Lefthook](https://docs.gitlab.com/development/contributing/style_guides/#pre-commit-and-pre-push-static-analysis-with-lefthook)：`git push` 時に lint と Prettier を自動で実行します。
- @jotolo_gl の [`eslint-flow`](https://gitlab.com/jotolo_gl/skills/-/tree/main/agents/eslint-flow)：2 時間ごとに ESLint の修正を行う複数の MR を順に処理します（*Claude Code、高い自律性*）。
- @10io の [`x-mr-watch`](https://gitlab.com/10io/10io-ai-skills/-/blob/main/plugins/x-mr-watch/skills/x-mr-watch)：スクリプトで 5 分ごとに MR を確認し、パイプラインの失敗、セキュリティに関するスレッド、または `blocking:` コメントがあるときだけモデルを起動します（*Claude Code、高い自律性、個人用*）。
- @dmeshcharakou の [`/mr-watch`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#babysitting-the-mr)：同様の方法で MR を見守ります（*個人用*）。

<details>
<summary>詳細とリンク</summary>

- ループが自分の起こした失敗を修正： [gitlab-org/gitlab!268608](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268608)。

</details>

## レビューを繰り返しても収束しない {#review-rounds-dont-converge}

**まずはここから：** 次のレビューでは、各スレッドへの対応を最小限の編集にとどめ、まとめて 1 回でプッシュします。

**兆候**

- レビューのたびに新しいスレッドが立ち、その多くが前回の修正で加えた文章に関するものです。
- レビュアーが、その MR では変更していない箇所にまでコメントしています。

**試してみる**

1. **最小限の編集で答えます。** ある記述に説明を重ねるよりも削除を選びます。レビュアーが表現を提案してくれたときは検証してから使います。ローカルで適用し、影響を受けるテストとリンターを実行してから、提案を採用するか、根拠を添えて辞退します。文章を足すと、次のレビューで新たに指摘する箇所が生まれます。エージェントには簡潔かつ率直に返答し、その MR に不要な内容を加えないように伝えます。
2. **プッシュする内容そのものをレビューし、1 回でプッシュします。** その回の対応をプッシュする前に、レビュアーが見た先頭コミットではなく、これからプッシュする文章に対してもう一度[セルフレビュー](#my-mrs-get-too-many-comments)を行います。
3. **対象範囲を維持します。** 変更に必要な場合を除き、MR の範囲を広げません。レビュアーがファイル内の MR で変更していない箇所を指摘し始めたら、この MR の対象は今回の変更と、その修正で触れた文章であることをコメントで明示します。それ以外の内容はフォローアップの Issue にまとめ、リンクを貼ります。

<details>
<summary>プロンプトの例</summary>

- 回答：「未解決のスレッドごとに、それに答えるために必要な最小限の編集と、1～2 文の返信を提案してください。文言の提案があればローカルで適用し、影響を受けるテストとリンターを実行してください。両方通ったら採用してください。そうでなければ、出力を根拠にして回答してください。プッシュや投稿はしないでください。」

</details>

**実践例**

- **1 回のレビューに 1 回のプッシュで対応。** [@jotolo_gl](https://gitlab.com/jotolo_gl) の MR で、メンテナーが 1 件の質問と、マージを妨げない提案を 3 件残しました。質問のおかげで実際に不足していた箇所が見つかりました。4 件とも 1 回のプッシュで対応し、各返信にそのコミットのリンクを貼ると、10 分後にメンテナーが承認しました。
- **13 件のスレッド中 10 件が新しく追加した文章への指摘。** [@narendran-kannan](https://gitlab.com/narendran-kannan) の仕様の MR は 4 回のレビューを経て、それぞれのスレッド数は 18 件、21 件、13 件、4 件でした。3 回目には 13 件中 10 件が、2 回目の修正で追加した文章に関するものでした。
- **対象範囲の説明がなく、指摘が増加。** 同じ人の別の仕様の MR では、3 回目のレビューで、MR が一度も変更していない文章について 3 件の指摘がありました。その時点ではまだ、対象範囲を説明していませんでした。
- **スレッド対応ツール。** Eduardo の [`/address-mr-comments`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/address-mr-comments) はスレッドごとにコミットを 1 つ作り、返信の下書きを用意します。*Claude Code、使用前に調整してください。* Narendran の [`mr-review-response`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/narendran-kannan.md#what-did-not-work) は、返信する準備ができた時点で未解決のスレッドを取得します。*個人用。*

**拡張機能（ツール、スキル、フックなど）**

- @eduardobonet の [`/address-mr-comments`](https://gitlab.com/eduardobonet/simple-agent-orchestration/-/tree/main/skills/address-mr-comments)：スレッドごとにコミットを 1 つ作り、返信の下書きを用意します（*Claude Code、使用前に調整してください*）。
- @narendran-kannan の [`mr-review-response`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/narendran-kannan.md#what-did-not-work)：返信する準備ができた時点で未解決のスレッドを取得します（*個人用*）。

<details>
<summary>詳細とリンク</summary>

- 1 回のレビューに 1 回のプッシュで対応： [gitlab-org/gitlab!269356](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269356)。修正コミットは [d4b247f2ef8d](https://gitlab.com/gitlab-org/gitlab/-/commit/d4b247f2ef8d090f50fb9e687e45a272cd494dad) です。
- 13 件のスレッド中 10 件が新しく追加した文章への指摘： [gitlab-org/ops/artifact-registry!3177](https://gitlab.com/gitlab-org/ops/artifact-registry/-/merge_requests/3177)。
- 対象範囲の説明がなく、指摘が増加： [gitlab-org/ops/artifact-registry!3335](https://gitlab.com/gitlab-org/ops/artifact-registry/-/merge_requests/3335)。

</details>
