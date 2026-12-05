---
title: "UX Research を実施するタイミング"
description: "チームにとって UX Research を実施するのが適切なタイミングを学びます。"
upstream_path: /handbook/upstream-studios/experience-research/when-to-conduct-ux-research/
upstream_sha: 218be56e3af6271bf83b5e3eaf3d42f1f057a320
lastmod: "2026-12-03T12:47:46-06:00"
translated_at: "2026-12-05T10:36:02+09:00"
translator: codex
stale: false
---

UX Research は、ユーザーの真のニーズに応え、期待に合致するプロダクトを開発するうえで重要な役割を果たします。リサーチを行うことが **最も** 効果的になるのはいつなのか、そしてプロダクト開発のどの時点でどのような質問に答える必要があるのかを知ることが重要です。

UX Research を実施する **理想的な** タイミングはいつでしょうか？簡単に答えると、UX Research はプロダクト開発プロセスのなかで可能な限りいつでも適用できますし、適用すべきです。

以下のセクションで取り上げる内容は、20 分の自己ペース型の [LevelUp コース（社内リンク）](https://levelup.csod.com/ui/lms-learning-details/app/course/2297b41c-3b7c-450a-913e-71f11f6da947) でより詳しく扱っています。

## プロダクトライフサイクルにおける UX Research の位置付け {#where-ux-research-fits-into-the-product-life-cycle}

一般的に、UX Research はプロダクト開発ライフサイクルの **どの段階** にも組み込めます。ただし、リサーチの種類はチームがライフサイクルのどこにいるかによって変わってきます。このページを読み進めるなかで、どのようなリサーチが可能であり、**いつそれが（またはそれがないことが）** 適切なのかについてさらに学んでいきます。

### Double Diamond モデルと GitLab のプロダクト開発フロー {#double-diamond-model-and-gitlabs-product-development-flow}

British Design Council は、UX デザインのためのプロセスモデルである [Double Diamond モデル](https://www.designcouncil.org.uk/our-resources/the-double-diamond/) を開発しました。これは 2 つの異なるフェーズを表す 2 つのダイヤモンドで構成されています：

- フェーズ 1: 正しいものをデザインする
- フェーズ 2: ものを正しくデザインする

![Double-Diamond-Model](/images/product/ux/ux-research/when-to-conduct-ux-research/Double-Diamond-Model.png)

出典: [Wikipedia](https://en.wikipedia.org/wiki/Double_Diamond_(design_process_model))

これら 2 つのフェーズは、[GitLab のプロダクト開発フロー、特に Validation トラック](/handbook/product-development/how-we-work/product-development-flow/#workflow-summary) にマッピングされ、「フェーズ 1: 正しいものをデザインする」は「[問題検証](/handbook/upstream-studios/experience-research/problem-validation-and-methods/)」に、「フェーズ 2: ものを正しくデザインする」は「[ソリューション検証](/handbook/upstream-studios/experience-research/solution-validation-and-methods/)」に対応します。

- 理論上は、プロダクト開発ワークフローのどこにいるかに合わせてリサーチを実施すべきです。しかし実際には、すでにソリューションが用意されていてリサーチを行っていない場合でも、ユーザーから学ぶ時間はまだあります。
- リサーチを活用するたびにプロダクトを何度も改善できるため、リサーチは頻繁に実施しましょう。プロダクトが形になっていくにつれて、リサーチの目的も進化していきます。

### 正しいものをデザインする/問題検証 {#design-the-right-thingproblem-validation}

通常、このフェーズは、私たちが解決を目指すユーザーに関する初期の問題提起から始まります。たとえば、お客様との通話で何かを聞いたり、これらの初期の問題提起を形作る顧客フィードバックを見たりすることがあります。また、ユーザーが直接共有していないにもかかわらず、ユーザーが経験している可能性のあることについての推定や仮説があることも一般的です。

いずれにせよ、次に続くのは、ユーザーの体験を深く理解することを目指す発見リサーチのフェーズです。これは、ニュアンスや詳細を徹底的に理解するために、できるだけ多くのデータを収集するタイミングです。広く展開し、発散し、それに伴う複雑さを受け入れることがポイントです。このフェーズは「Discover」と呼ばれます。

十分なデータが集まると、最初のダイヤモンドの後半である収束のフェーズが始まります。これは、学びを集約して初期の問題提起を見直したり、発見リサーチが仮説や推定から始まった場合には新たに問題提起を作成したりするタイミングです。このフェーズは「Define」と呼ばれます。

問題検証リサーチについては、いずれも同じゴールがあります: *「**問題の徹底的な理解**: チームが、問題、それが誰に、いつ、なぜ影響を与えるのか、そしてその問題を解決することがビジネスニーズとプロダクト戦略にどうマッピングされるかを理解している。」*

### ものを正しくデザインする/ソリューション検証 {#design-things-rightsolution-validation}

ソリューション検証フェーズは、解決すべき問題が明確になったところで始まります。最初は再び選択肢を広げる段階で、Product Designer はさまざまなソリューションを動くプロトタイプにして試し、イテレーションを重ねます。この間のソリューション検証で得た知見が、各イテレーションの方向性を決める材料になります。検証を通じて有効なソリューションが 1 つに絞れたら、デザイナーが最終デザインをエンジニアに引き渡して終わるのではなく、エンジニアとデザイナーが合意したプロトタイプをもとに一緒に本番コードを書きます。こうして、デザインの段階を過ぎても、動くソフトウェアで検証を続けます。

すべての主要プロジェクトで、一般提供前に、実際のカスタマーゼロおよび支払いの意思があるデザインパートナーとともに価値を実証します。

ソリューション検証のゴールは次に沿っています: *「**提案されたソリューションに対する高い確信**: 問題提起のなかで概説された jobs to be done が提案されたソリューションによって満たされるという確信。」*

### ここで止まらないでください - まだ実施すべき UX Research があります {#dont-stop-here---theres-more-ux-research-to-do}

機能がユーザーにリリースされたあとも、体験を継続的に改善するためにユーザーから定性的および定量的なフィードバックを引き続き収集することが重要です。これは GitLab の開発ワークフローの「Improve Phase」、特に [Build トラック](/handbook/product-development/how-we-work/product-development-flow/#build-track) に包含されています。

![Product-Development-Workflow](/images/product/ux/ux-research/when-to-conduct-ux-research/Product-Development-Workflow.png)

Improve Phase のゴール：

1. **定性的フィードバックを理解する**: 何かを改善する方法を知るためには、ユーザーやチームメンバーから聞こえてくる定性的フィードバックを理解することが重要です。ユーザーインタビュー、サーベイの自由記述、GitLab の Issue 内に残されたお客様のコメントは、新しい機能がどれだけうまく受け入れられているかをチームに伝えるのに役立ちます。
1. **定量的な影響を測定する**: 定性的データは、[ユーザーの行動の理由、方法、または内容](/handbook/upstream-studios/experience-research/problem-validation-and-methods/#descriptive-and-informative-research-methods) を詳細に理解するのに優れています。さらに一歩進んで、定量的データと組み合わせることで、規模感のなかで何が起きているかの全体像を描くのに役立ちます。実装中には、変更のパフォーマンスとエンゲージメントをレビューできるよう、Tableau でダッシュボードを設定しましょう。

Product Designer は毎週、プラットフォーム全体で[ゴールデンジャーニーと非典型的なユーザージャーニー](/handbook/product/ux/user-journeys/)をテストします。これにより、正式な調査と次の調査との間にもユーザーがつまずく箇所が見つかり、どこを詳しく調べる必要があるかが分かります。

Improve Phase からのインサイトは、新たな問題検証またはソリューション検証のラウンドを開始するきっかけになることがあります。

### リサーチを実施するタイミング {#when-should-research-be-conducted}

リサーチはダブルダイヤモンドの初期に最も有用となる傾向がありますが、各段階でリサーチを実施することは有益です。

#### 追加の検討事項: 確信度とリスクの天秤 {#additional-considerations-weighing-confidence-vs-risk}

ソリューションや基礎リサーチに対する確信度を検討する際には、リスクも考慮に入れる必要があります。それを助けるために、それぞれがどのように定義されるかを確認し、考えるべきいくつかの質問を投げかけてみましょう。

**確信度** - *自分のデザインが UX に悪影響を与えないという確信がどれくらいあるか？*

確信度のレベルを測るために自分に問いかけるべき質問の例：

- 高い確信度を持っている理由を示せますか？（例: ソリューション検証調査の結果、過去の関連リサーチの参照などの結果かもしれません。主に、勘ではなく具体的な根拠を特定したいところです。競合のソリューションを根拠として参照することは魅力的ですが、競合が自社のソリューションを決めるためにどの程度リサーチを行ったかは分からないため、リスクがあります。）
- あなたのデザインはデザイン [ガイドライン](https://design.gitlab.com/) や [基本理念](/handbook/upstream-studios/product-design/workflow/#product-design-process) に従っていますか？[デザインと UI 変更のチェックリスト](https://docs.gitlab.com/development/contributing/design/#checklist) をレビューしましたか？
- [UX Scorecard](/handbook/product/ux/ux-scorecards/) を実施しましたか？もしそうなら、結果は何で、それを踏まえて何を行いましたか？
- なぜあなたのデザインがネガティブなユーザー体験を引き起こさないと考えていますか？

**リスク** - *デザインが UX に悪影響を与えた場合、何が起こるか？*

リスクを天秤にかけるために自分に問いかけるべき質問の例：

- そのデザインまたはリサーチは、ワークフロー/JTBD にとってクリティカルな体験に関連していますか？
- このワークフローは高トラフィックなワークフロー/JTBD とみなされていますか？
- ユーザーがそのワークフロー/JTBD の最中にユーザビリティの問題に遭遇した場合、何が起こりますか？（例: それはユーザーにとってどれほど深刻ですか？）
- もしデザインが世に出てユーザーがネガティブな UX だと感じた場合、UX がタイムリーに対処される可能性はどれくらいですか？（例: チームが計画している他の優先事項を考慮して、戻ってデザイン問題に対処するのはどれほど実現可能ですか？）
- 確信度を高めるためにリサーチを実施するのに追加でどれくらいの時間がかかりますか？（例: それはプロジェクトのタイムラインに対するリスクですか？）

上記の質問に対する回答を得ることは厳密な要件ではありませんが、特定のトピックに関してリサーチが必要かを判断する際に確信度とリスクを天秤にかけるベストプラクティスです。この演習は問題検証とソリューション検証の両方に適用できることに注意してください。

## UX Research をすべきでないとき {#when-you-shouldnt-do-ux-research}

リサーチが適切な場合は多くありますが、リサーチを **しない** 理由を考慮し損ねることもよくあります：

```mermaid
%%{init: {"flowchart": {"htmlLabels": false}} }%%
flowchart TB
   node1["`Consider whether to do UX Research`"] --> node2{"`Do you have enough time and/or resources?`"}
   node2 --> |Yes| node3{"`Are there clear goals and/or action plans?`"}
   node2 --> |No| node2no{{"`Consider a scrappy research approach like getting internal feedback.`"}}
   node3 --> |No| node3no{{"`Rethink the goals of the research and determine what you would do with different answers.`"}}
   node3 --> |Yes| node4{"`Am I open to changing course based on the outcome of this research?`"}
   node4 --> |Yes| node5{"`Do I know who my target user is?`"}
   node4 --> |No| node4no{{"`Skip this research, so time can be spent on other efforts.`"}}
   node5 --> |No| node5no{{"`Leverage internal data or past research to determine what user personas to target. If no internal data exists, collaborate with other team members to make a 'best guess'.`"}}
   node5 --> |Yes| node6{"`Have I looked for past research on this topic?`"}
   node6 --> |Yes| node7{"`Are my research questions specific and focused?`"}
   node6 --> |No| node6no{{"`Look for existing research in Dovetail and the GitLab UX Research project.`"}}
   node7 --> |No| node7no{{"`Work with UX Research to distill questions down to a specific user, user pain point or user benefit.`"}}
   node7 --> |Yes| nodex(("`Proceed with UX Research planning`"))
```

- **時間またはリソースの制約**: 研究の納期が非常に厳しい、リサーチの質問に答えるための十分な資金がない、チームメンバーがキャパシティに達している、といった状況です。とはいえ、こうした制約があるときの簡易的なリサーチ（例: 望ましい数より少ない参加者/データ、ユーザーをリクルートする代わりにチームメンバーからフィードバックを得る）は、リサーチを行わないよりも常に良いものです。
- **リサーチの質問が広すぎる**: 場合によっては、リサーチの質問が引き受けるには複雑すぎることがあります（例: 顧客が DevOps プラットフォームに求めているものは何か）。UX Researcher は、質問が実現可能なかたちに絞り込めるかどうかを判断する必要があります。
- **目標やアクションプランが不明確**: ユーザーフィードバックに応えてプロダクトに有意義な変更を加えたり、プロダクトの方向性に関する決定をしたりする計画がない場合です。リサーチの発見事項には、プロジェクト開始前に何らかの特定された影響への道筋があるべきです。「このリサーチの期待される成果は何か？」という質問に明確に答えられるべきです。
- **形式的にリサーチを使う**: すでに決定が下されたあとに UX Researcher が呼ばれ、決定を裏付けるためにリサーチを実施するよう依頼されるケースです。このような状況では、リサーチに基づいて変更を加える機会はほとんどありません。
- **そのトピックに関する過去のリサーチや内部データがすでに存在するとき**: チームが内部データが利用可能であることに気づいていないか、特定のトピックでリサーチを実施することを依頼する前に探そうとしていない場合です。
- **ターゲットユーザーが誰か、またはどうやって見つけるかが混乱している**: 問題が、どの種類のユーザーが影響を受け得るかを知るのに十分理解されていないか、求められるユーザーのタイプが狭すぎてリクルートできない状況です。
