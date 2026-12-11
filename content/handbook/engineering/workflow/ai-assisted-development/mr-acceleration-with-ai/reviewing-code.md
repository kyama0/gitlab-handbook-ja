---
title: "コードをレビューする"
description: "AI を使い、背景をより深く理解してマージリクエストを迅速にレビューする方法。"
weight: 3
upstream_path: /handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/reviewing-code/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-09T13:43:17+02:00"
translated_at: "2026-12-12T08:32:26+09:00"
translator: codex
stale: false
---

<!-- Generated from https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/3_reviewing-code.md (release v1.0.1). Changes made here are overwritten by the next sync. -->

担当者：[@kerrizor](https://gitlab.com/kerrizor)、[@dmeshcharakou](https://gitlab.com/dmeshcharakou)。

各カードの「**まずはここから**」には、今日から取り組める手順があります。「**試してみる**」では、どのハーネスでも使える実践方法を紹介します。「**実践例**」では、他の人がどこまで実践したかを紹介します。例に挙げたものは選択肢であり、すべてのツールをそろえる必要はありません。注意が必要な例には次のラベルを付けています。

- *個人用*：他の人がそのまま使える形にはなっていません。アイデアを取り入れるか、エージェントに似たものを作ってもらってください。
- *使用前に調整*：公開されていますが、特定の人の環境やリポジトリに合わせて書かれています。実行する前に、パスやリポジトリ固有の設定を変更してください。
- *OpenCode* または *Claude Code*：指定のハーネスでのみ動作します。
- *提案段階・未検証*：まだ誰も実行していないアイデアです。
- *自律性が高い*：ツールが確認を求めずにプッシュや投稿を行います。先に自分の承認を求めるように調整してください。

> [!warning]
> **他の人が作ったスキル、プラグイン、フックは、あなたの権限で動作します。** 任意のコマンドを実行でき、トークンやファイルも読み取れます。インストール前に内容を読み、特定のコミットまたはパッケージの厳密なバージョンに固定してください。自分のプロジェクトのリポジトリにあるものや、GitLab が公開したものを優先してください。プレイブックにリンクがあるという理由だけでインストールしないでください。

## 目次 {#contents}

1. [レビューする MR が多すぎる](#i-have-too-many-mrs-to-review)
1. [AI が生成するコメントが長すぎる](#my-ai-generated-comments-are-too-verbose)
1. [MR をレビューするための背景情報が足りない](#i-dont-have-enough-context-to-review-an-mr)
1. [エージェントが適切にレビューしているか確信が持てない](#i-am-not-confident-that-the-agents-are-doing-a-good-review)

## レビューする MR が多すぎる {#i-have-too-many-mrs-to-review}

**まずはここから：** 未対応のレビュー依頼を変更の大きさとリスクで並べ替えるよう、エージェントに依頼します。最もリスクの高いものからレビューします。

**兆候**

- 処理するより速いペースでレビュー依頼がたまります。
- 1 行の修正にも 40 ファイルに及ぶリファクタリングにも、同じだけ注意を払っています。
- 新しいレビュー依頼に気づくまで、丸 1 日たってしまいます。

**試してみる**

1. **開く前に優先順位を付けます。** 自分に合った基準で依頼を並べ替えます。どのツールを使うかは変更の規模と複雑さで判断します。1 行の修正と大規模なリファクタリングとでは、必要なレビューの仕方が異なります。
2. **基本的な確認は自動レビューに任せます。** Duo Code Review とセキュリティレビューで、MR が基本的な基準を満たしているかを確認します。自分の時間は、ツールでは判断できない部分に使います。
3. **修正が有効であることをエージェントに確かめてもらいます。** MR の再現手順をローカルで試すよう依頼します。バグを再現できない場合は、差分を読む前に把握しておきます。
4. **MR の重要な変更を絞り込みます。** 名前の変更、スペックのメッセージの更新、生成ファイルなどの機械的な変更と、重要な変更や影響の大きい変更を分けるようエージェントに依頼します。重要な変更は自分で読みます。
5. **新しいレビュー依頼に気づけるようにします。** 新しい依頼が他の作業に埋もれないよう、ダッシュボードや通知を使います。

<details>
<summary>プロンプトの例</summary>

- 優先順位付け：「未対応のレビュー依頼を規模とリスクで並べ替えてください。それぞれに適したレビューツールとその理由を示してください。MR を開いたり、コメントしたり、承認したりしないでください。」
- 再現：「この MR の再現手順をローカルの GDK で試してください。最初は `master`、次は MR のブランチで行ってください。それぞれの手順で観察したことを報告してください。プッシュや投稿はしないでください。」
- 絞り込み：「この MR の変更を、動作を変えるものと機械的なものに分けてください。動作が変わる箇所は、それぞれファイルと行を示してください。」

</details>

**実践例**

- **変更の重要度に応じてレビュー方法を選びます。** [3 つのレビューモードとその使い分け](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/kerri-miller.md#c1-three-modes-picked-by-stakes)を活用します。小さな変更に対する単一エージェントの標準レビュー、反論を通じて問題を探すレビュー、そしてごく単純な変更以外に使う `/review-swarm` があります。*個人用。*
- **寝ている間にレビューを進めます。** [`night-watch`](https://gitlab.com/jotolo_gl/skills/-/tree/main/agents/night-watch) エージェントは、自分にレビュー依頼が来た MR を調べるので、朝には初回レビューの結果が用意されています。*Claude Code、自律性が高い：* 指摘を自動的に投稿します。自分が承認するための下書きを作成するように調整してください。
- **作業を妨げている要因別にレビューを整理します。** [mr-dashboard](https://gitlab.com/narendran-kannan/mr-dashboard) はオープン中の MR とレビューを妨げている要因別に並べ、各行に理由と次のアクションを表示します。

**拡張機能（ツール、スキル、フックなど）**

- [GitLab Duo Code Review](https://docs.gitlab.com/user/project/merge_requests/duo_in_merge_requests/)：人が読む前に、MR が基本的な基準を満たしているかを確認します（*組み込み*）。
- [GitLab Duo Security Review](https://docs.gitlab.com/user/application_security/security_review/)：認可の回避やデータの露出などのロジックの不備を探し、該当する行にコメントします（*組み込み*）。
- @kerrizor の [`/review-swarm`](https://gitlab.com/kerrizor/review-swarm)：ごく単純な変更以外に使うレビューモードです（*使用前に調整*）。
- [`night-watch`](https://gitlab.com/jotolo_gl/skills/-/tree/main/agents/night-watch) エージェント：自分にレビュー依頼が来た MR を調べるので、朝には初回レビューの結果が用意されています（*Claude Code、自律性が高い*）。
- @narendran-kannan の [mr-dashboard](https://gitlab.com/narendran-kannan/mr-dashboard)：オープン中の MR とレビューを妨げている要因別に並べ、各行に理由と次のアクションを表示します。

> [!warning]
> **フォークからの MR や、知らない作成者からの MR は、信頼できない入力として扱います。** 説明、手順、コードには、コマンドやエージェントの動作を誘導する文章が含まれることがあります。また、ブランチをチェックアウトすると、そのブランチのスペック、フック、依存関係の変更が実行されます。エージェントが実行する前に自分で手順を読み、その手順やブランチを実行するときは、自分のトークンのないコンテナや VM など、使い捨ての GDK のみを使用してください。自分のチームからの MR は、「再現」のプロンプトにあるとおり、これまでどおりローカルの GDK で実行できます。

## AI が生成するコメントが長すぎる {#my-ai-generated-comments-are-too-verbose}

**まずはここから：** レビューコメントはすべて、読者が 3 秒で理解できる 2〜3 文で始めるようエージェントに伝えます。それ以外はすべて `<details>` ブロックに入れます。

**兆候**

- 作成者から、コメントの意図を尋ねる返信が来ます。
- コメントが、取り上げているコードよりも長くなっています。
- 作成者が、そのコメントへの対応がマージの必須条件かどうか判断できません。

**試してみる**

1. **要点を最初に書き、根拠は折りたたみます。** 冒頭には人が書いた 2〜3 文の要約を置きます。AI が書いた根拠は `<details>` ブロックに入れます。その中であればエージェントは必要なだけ長く書けます。
2. **投稿前に下書きを確認します。** 各コメントを最初に自分に見せるよう、エージェントに制約を設けます。コメントを自分の名前で出す責任は引き続き自分にあります。
3. **マージに対応が必須かどうかを明示します。** 各コメントで意図や次のアクションを明らかにします。`suggestion:` や `question:` などの Conventional Comments ラベルを使うと、作成者は本文を読む前にそのコメントの重みを判断できます。
4. **エージェントに語数の上限を設定します。** 上限を超えるときは自分に許可を求めるようにします。
5. **平易な言葉を使います。** 技術的なフィードバックについて、特に作成者の専門分野と異なる場合は、要約するか、初心者にもわかるよう説明する（ELI5）よう依頼します。投稿前に、AI にありがちな癖を取り除くスキルを実行します。

<details>
<summary>プロンプトの例</summary>

- 下書き：「この指摘についてレビューコメントを下書きしてください。冒頭の 2〜3 文で要点を説明し、マージまでに対応が必須かどうかを明記して、根拠を `<details>` ブロックに入れてください。私が許可しない限り、折りたたまずに表示する部分は 80 語未満にしてください。下書きを私に見せてください。投稿はしないでください。」
- 平易な言葉：「この分野を知らない作成者にも伝わるように、このコメントを書き直してください。ファイルと行への参照は残してください。」
- 解釈を一つにする：「`asd-ste100` スキルの STE 風モードで、このコメントを書き直してください。断定を避けている表現や、ファイルと行への参照はすべて残してください。」

</details>

**実践例**

- **AI が下書きし、人が投稿します。** [レビューツールをチャット内で使う](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/kerri-miller.md#c3-the-ai-drafts-i-decide-what-to-post)と、ツールが MR に投稿することはありません。不要な指摘を除き、確かめられたものを自分が投稿します。[このレビューコメント](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268907#note_4262203041)が記述例です。まず 2 つの依頼を平易に書き、それぞれの根拠を `<details>` ブロックに置き、最後に任意の項目を記載しています。
- **文章を短くし、AI 特有の表現を取り除きます。** [`/i-have-adhd`](https://github.com/ayghri/i-have-adhd/tree/main) は文章を短くして次のアクションを冒頭に置き、[`humanizer`](https://github.com/blader/humanizer) は「X ではなく Y」という対比や、最後に大げさな一文を置くといった AI にありがちな癖を取り除きます。こうしたスキルを実行します。
- **機械が読み取れる接頭辞を使います。** レビューコメントを `blocking:` や `question:` といった接頭辞で始めるチームもあります。作成者はコメントの重みをひと目で判断でき、[`/mr-watch`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#babysitting-the-mr) のような監視ツールは、どの指摘に対応し、どれを作成者に戻すかを接頭辞で判断します。
- **コメントの解釈が一つになるように書きます。** ASD-STE100（Simplified Technical English）は航空宇宙・防衛業界で生まれた制御言語の規格です。複数の意味を持つ語や、構文を複数の形に解釈できる文を取り除きます。主な規則には、能動態を使う、1 文には指示を 1 つだけ書く、指示は 20 語以内、説明は 25 語以内にする、といったものがあります。[`asd-ste100`](https://github.com/danyuchn/asd-ste100-skill) スキルは、これらの規則に沿って文章を書き直し、リンターも備えています。STE 風モードはレビューコメントや MR の説明に適しています。このスキルには公式の STE 辞書が含まれていないため、各語を承認済みの語の一覧と照合することはできません。

**拡張機能（ツール、スキル、フックなど）**

- [`asd-ste100`](https://github.com/danyuchn/asd-ste100-skill)：Simplified Technical English の規則に従って文章を書き直します。リンターも備えています（*外部*）。
- [`/i-have-adhd`](https://github.com/ayghri/i-have-adhd/tree/main)：文章を短くして、次のアクションを冒頭に置きます（*外部*）。
- [`humanizer`](https://github.com/blader/humanizer)：「X ではなく Y」といった対比など、AI にありがちな癖を取り除きます（*外部*）。
- @dmeshcharakou の [`/mr-watch`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#babysitting-the-mr)：コメントの接頭辞を使って、どの指摘に対応し、どれを作成者に戻すかを判断します（*個人用*）。

## MR をレビューするための背景情報が足りない {#i-dont-have-enough-context-to-review-an-mr}

**まずはここから：** エージェントに MR の URL を渡し、何が問題で、なぜ重要で、どのような選択肢があるかを要約するよう依頼します。

**兆候**

- 差分を読んでも、なぜその変更が必要なのかわかりません。
- リンク先の Issue を開き、次にエピックを開き、さらに 3 件の Issue を開きます。
- 変更を理解したからではなく、特に問題が見つからなかったから承認しています。

**試してみる**

1. **要約や初心者向けの説明（ELI5）を求め、質問を続けます。** 会話として進めます。他のエンジニアに自分で変更を説明できるまで、「なぜ」と質問します。
2. **エージェントに Issue やエピックを読んでもらいます。** これで、変更の内容に加え、変更が必要な理由も説明できます。
3. **MR の中心となる変更を見つけます。** 大半の MR には大きな変更が一つあり、他の部分がそれを中心に組み立てられています。どこにあるかをエージェントに示してもらい、そこから読み始めます。
4. **それでも難しい場合は、より適したレビュアーを探します。** このコードを直近に変更した人、最も頻繁に変更した人、あるいは MR の `group::` ラベルに該当する人をエージェントに尋ねます。[`Ranked Reviewers`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/narendran-kannan/reviewers/SKILL.md) スキルにレビュアーの候補と優先順位を提案してもらう方法もあります。

<details>
<summary>プロンプトの例</summary>

- 要約：「この MR について、何が問題で、なぜ重要で、どのような選択肢があるのかを要約してください。」
- 追加の質問：「まだわかりません。もっとわかりやすく簡単に説明してください。」
- 中心となる変更：「この MR の他の部分が依存している中心的な変更を一つ示してください。ファイルと行を教えてください。」
- レビュアー：「これらのファイルを直近に変更した人、最も頻繁に変更した人、MR の `group::` ラベルに該当する人を踏まえ、レビュアーを提案してください。割り当てはしないでください。」

</details>

**実践例**

- **まず理解してからレビューします。** [Issue に取り組むときと同じ方法でレビューを始め](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#understanding-the-change)、AI と一緒に問題を理解する時間を取ります。仕様や Architecture Design Review の MR では、ドキュメントを現在のコードや他の仕様と照合する `/design-review` も実行します。*Claude Code、個人用。*
- **自分で説明できるまで質問します。** 他のエンジニアにその問題を短く説明できるかどうかで判断します。「なぜ」という問いに明確に答えられないときは、Issue や仕様の情報が足りないことがよくあります（[プロンプトの例](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#understanding-the-problem)）。

**拡張機能（ツール、スキル、フックなど）**

- [`Ranked Reviewers`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/narendran-kannan/reviewers/SKILL.md) スキル：レビュアー候補を提案し、優先順位を付けます（*個人用*）。
- [`/design-review`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/dmeshcharakou/skills/design-review/SKILL.md)：仕様や Architecture Design Review のドキュメントを、現在のコードや他の仕様と照合します（*Claude Code、個人用*）。

## エージェントが適切にレビューしているか確信が持てない {#i-am-not-confident-that-the-agents-are-doing-a-good-review}

**まずはここから：** 前回の AI レビューから指摘を一つ選び、ファイルを開いて該当する行を自分で確認します。

**兆候**

- レビューレポートには「Critical」という指摘が長々と並んでいますが、実際に問題のある箇所はわずかです。
- 本当に問題があるのか、自信ありげな推測に過ぎないのかを判断できません。
- エージェントに大きな MR をレビューさせると、指摘が表面的になります。

**試してみる**

1. **根拠を検証します。** ある行に不具合があるとエージェントが報告したら、そのコミットのファイルを開き、その行を確認します。
2. **別の意見を求めます。** 別のモデルや、より高い推論レベルを使います。トークン消費は増えますが、新たな問題を見つけたり、最初のエージェントが指摘した問題を確かめたりできます。
3. **エージェント同士に検討させます。** 懸念点ごとに個別のコンテキストを用意します。その後、それまでの推論を見ていない別のエージェントに反論役を任せ、各指摘を残すか、修正するか、取り下げるかを判断してもらいます。
4. **自分のレビューと比較します。** まずエージェントのレビューを読まずに自分で MR をレビューし、その後で指摘を比較します。これを続けるうちに、エージェントへの信頼を築き、あるいはどの部分を任せられないかを把握できます。

<details>
<summary>プロンプトの例</summary>

- 根拠を確認：「指摘ごとに、MR の先頭コミットのファイルを開き、該当する行を引用してください。根拠を示せない指摘は取り下げ、どれを取り下げたか教えてください。」
- 多数決：「この MR に対して、それぞれ異なるモデルで 3 つのレビューエージェントを実行してください。2 つ以上のエージェントが見つけた問題だけを報告し、残りは別に列挙してください。」

</details>

**実践例**

- **複数の専門エージェントと独立した反論役を組み合わせます。** [`/review-swarm`](https://gitlab.com/kerrizor/review-swarm) はセキュリティ、パフォーマンス、テスト、規約、アーキテクチャの各専門レビュアーを、それぞれのコンテキストで並行して実行します。その後、それまでの推論を見ていない反論役が、集約した指摘を絞り込みます。反論役が多くの指摘を取り下げた場合はレポートに警告が付き、本物のバグが人知れず消えるのを防ぎます。読み取り専用で、結果はチャットに表示します。*個人用。*
- **人が読む前に、各指摘を再確認します。** 未検証のレビューレポートをそのまま読むことは避けます。`/pr-review-toolkit:review-pr` を実行し、次に [`/review-digest`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/dmeshcharakou/skills/review-digest/SKILL.md) で、対象のコミットに照らして各指摘を再確認し、誤ったものを取り除きます（[Dima の使い方](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#checking-the-code)、[未検証のレポートがうまく機能しない理由](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/dmeshcharakou.md#raw-review-reports)）。*Claude Code、使用前に調整。*
- **次のレビューで自分が立てたスレッドを確認します。** 再レビューの前に毎回 [`/thread-check`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/dmeshcharakou/skills/thread-check/SKILL.md) を実行します。各スレッドの内容を最新コミットに照らして確認し、まだ変更が必要なものについて短い返信を下書きします。*Claude Code、使用前に調整：スクリプトのパスを自分のスキルフォルダーに合わせてください。*
- **MR をレビューできる大きさに保ちます。** 大きな MR では AI エージェントのレビューの質が低下します。大きな MR はおおむね同じサイズの MR を積み重ねた形に分割するよう AI に依頼し、変更を加える前に分割案を確認します。
- **自分の判断基準に基づいてレビューします。** [@dstull](https://gitlab.com/dstull) の [`gitlab-review`](https://gitlab.com/gitlab-org/growth/ai/skills/-/tree/main/skills/gitlab-review) スキルは、過去のレビューコメントから優先順位付きの原則ファイルを作成し、その原則に照らしてレビューします。結果を読む前に、反論役と擁護役が各指摘について議論します。各指摘を残すか、書き直すか、取り下げるかは自分で決めます。レビューを送信するまでコメントは下書きのままです。また、ポーリングツールは自分宛てに予備分析のノートを 1 件投稿し、自分の To-Do に表示されるようにします。このノートには未検証の指摘が含まれ、MR の参加者全員が読めます。`/gitlab-review poll --notes-off` でノートの投稿を停止できます。レビューの後、スキルは自分が取り下げたり書き直したりした内容に基づいて原則の変更を提案し、自分が一つずつ承認します（[Doug の使い方](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/examples/doug-stull.md#review-against-your-own-principles)）。

**拡張機能（ツール、スキル、フックなど）**

- @kerrizor の [`/review-swarm`](https://gitlab.com/kerrizor/review-swarm)：専門レビュアーを並行して実行し、独立した反論役が指摘を絞り込みます。読み取り専用です（*使用前に調整*）。
- [`/pr-review-toolkit:review-pr`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/pr-review-toolkit)：最初の未検証のレビューを実行します（*Claude Code*）。
- @dmeshcharakou の [`/review-digest`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/dmeshcharakou/skills/review-digest/SKILL.md)：対象のコミットで指摘を一つずつ確かめ直し、誤ったものを取り除きます（*Claude Code、使用前に調整*）。
- [`/thread-check`](https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/assets/dmeshcharakou/skills/thread-check/SKILL.md)：自分が立てたスレッドの内容を最新コミットに照らして確認し、まだ変更が必要なものには短い返信を下書きします（*Claude Code、使用前に調整*）。
- @dstull の [`gitlab-review`](https://gitlab.com/gitlab-org/growth/ai/skills/-/tree/main/skills/gitlab-review)：過去のコメントから得た原則に照らしてレビューし、反論役と擁護役で指摘を絞り込み、自分が承認したときにだけレビューコメントを投稿します。`/gitlab-review poll --notes-off` を実行しない限り、ポーリングツールは未検証の指摘を MR のノートとして投稿します（*OpenCode または Claude Code*）。
