---
title: Growth マイルストーン計画・リファインメント・見積もり
description: "Growth チームの継続的リファインメントプロセスと見積もりガイドライン"
upstream_path: "/handbook/engineering/development/growth/initiative_refinement_estimation/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:22:54+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T22:44:30Z"
---

## マイルストーン計画フェーズ {#milestone-planning-phase}

Growth はマイルストーン計画を軸にした継続的フローモデルで運営しています。マイルストーン計画 Issue は、優先事項、オーナーシップ、タイムラインを調整するための中央調整ハブとして機能します。

- マイルストーン計画はマイルストーンの実際の開始日から少なくとも 2 週間前に開始します
- マイルストーン計画 Issue は[マイルストーン計画テンプレート](https://gitlab.com/gitlab-org/growth/team-tasks/-/blob/master/.gitlab/issue_templates/milestone-planning-issue.md)に従って作成されます
- 計画 Issue には、戦略的テーマ、デザイン・機能業務・技術的負債・バグの焦点を絞ったワークトラック、エンジニアの利用可能なキャパシティが含まれます
- PM、EM、UXM、デザイナー、エンジニアが機能・実験・バグにわたるエピックと Issue を特定し、ターゲットマイルストーンで注釈を付けます
- PM は EM と協力して優先プロジェクトを（必要に応じて）マイルストーン開始日前に通常は実装 Issue に分解します
- 理想的には、ターゲットマイルストーンに割り当てられた Issue はマイルストーン開始前にデザインステージをクリアしているべきです。これにより、エンジニアリングが確信を持って成果物のスコープを計画できます。市場のコミットメントによってデザインが完了する前にターゲットマイルストーンをロックする必要がある場合は、例外として扱います。
- EM はターゲットマイルストーンの開始日にマイルストーンキックオフミーティングを開催します。エンジニアは事前にマイルストーン Issue をレビューし、関心、キャパシティ、複雑さに基づいて [DRI](./engineering_dri.md)として自己割り当てすることが期待されます。キックオフはアサインメントセッションではなく、業務開始前のブロッカー、依存関係、未解決の質問を表面化するためのディスカッションフォーラムです。

## 実行フェーズ {#execution-phase}

- DRI は Issue 全体の業務を調整し、依存関係を管理し、ブロッカーを即座にフラグ付けします
- 完全な開発プロセスは[業務進行ガイドライン](#work-progression-guidelines)に従います
<!-- markdownlint-disable-next-line MD051 : the anchor is valid; lint miscomputes it because of the {.h5} heading attribute -->
- マイルストーン計画に記載された優先プロジェクトと業務が優先されます。それらが完了してキャパシティに余裕がある場合、エンジニアは[業務キューボード](#work-queue-boards)から追加の Issue を引き取ることができます。
- ボットはマイルストーン計画 Issue に業務完了、進行中、ブロック、リスク、ベロシティを示す週次進捗更新を投稿します
- レトロスペクティブのフィードバックは、個別のレトロスペクティブ Issue ではなく、マイルストーン計画 Issue のスレッドで収集されます

### 2 つの業務取り込みモード {#two-modes-of-work-intake .h5}

マイルストーンの開始時までに、計画された業務のすべてが `Ready for Development` に到達するとは限りません。Issue はデザインとリファインメントを完了するたびに引き続き追加されます。そのため、マイルストーン中は 2 つのモードで運営します。

1. **キックオフ時に割り当て** — マイルストーン開始時に `Ready for Development` になっている Issue。エンジニアはキックオフに先立ってこれらをレビューし、関心、キャパシティ、複雑さに基づいて DRI として自己割り当てします。
   <!-- markdownlint-disable-next-line MD051 : the anchor is valid; lint miscomputes it because of the {.h5} heading attribute -->
1. **マイルストーン中のかんばん方式での引き取り** — マイルストーン開始後に `Ready for Development` に到達した優先 Issue。[業務キューボード](#work-queue-boards)（マイルストーン計画 Issue からもリンクされています）は、この業務のキューとして機能します。エンジニアはこれらのボードを確認し、キャパシティが許す範囲で、新たに準備できた Issue を一般バックログより先に優先順位（上から下）に従って引き取ることが期待されます。

### 業務キューボード {#work-queue-boards .h5}

マイルストーンの実行は、[部門横断の優先順位付け](/handbook/product/product-processes/cross-functional-prioritization/)の構成要素に従ってマイルストーン計画 Issue のトラックをまとめた、2 つのボードを中心に進めます。これらのボード上の Issue は、上から下へ優先順位順に並んでいます。順番に引き取ってください。

1. [Growth - 機能開発](https://gitlab.com/groups/gitlab-org/-/boards/11511990) - Driving First Orders の機能開発（`type::feature`）。PM がこのボードの優先順位を付けます。
1. [Growth - Product Foundations](https://gitlab.com/groups/gitlab-org/-/boards/11512114?or%5Blabel_name%5D%5B%5D=type%3A%3Amaintenance&or%5Blabel_name%5D%5B%5D=type%3A%3Abug&or%5Blabel_name%5D%5B%5D=Category%3AEngineering%20Excellence&or%5Blabel_name%5D%5B%5D=Engineering%20Time&label_name[]=section%3A%3Agrowth&milestone_title=Started) - バグ（`type::bug`）、技術的負債（`type::maintenance`）、[Engineering Time](/handbook/engineering/#engineering-initiatives)／Engineering Excellence の作業。EM と Staff+ エンジニアがこのボードの優先順位を付け、バグには[バグの優先順位付け](/handbook/engineering/infrastructure-platforms/developer-experience/bug-prioritization/)と[重大度 SLO](/handbook/product-development/how-we-work/issue-triage/#severity-slos)を使用します。

## マイルストーンクローズフェーズ {#milestone-closure-phase}

- ボットは成果を集約し、ベロシティメトリクス（サイクルタイム、完了率など）を生成し、効率性分析とともに未完了の業務を次のマイルストーンに自動転送します
- ボットはスピルオーバーを管理し、まだオープンな Issue にマイルストーン不達ラベルを追加して次のマイルストーンに移動させます
- ボットはマイルストーンをクローズします

## イニシアチブのカウンターパート {#initiative-counterparts}

Growth はチーム全体から各業務の担当者を選ぶため、エンジニアは特定の Product Manager や Product Designer と小グループを組んで常に一緒に働くわけではありません。同じ相手と継続して協力できるよう、すべてのイニシアチブで問題の検証に入った時点で Product、UX、Engineering のカウンターパートを 1 人ずつ指名します。ここでいうイニシアチブとは、独自のエピックを設ける規模のロードマップ上の取り組みです。配下の子エピックと Issue も同じカウンターパートが担当します。3 人ともリリースまでそのイニシアチブに関わります。カウンターパートをエピックの担当者に設定するので、イニシアチブに関わる誰もが、誰をタグ付けすればよいかわかります。Issue からエピックに昇格したものや進行中の取り組みなど、問題の検証より後の段階から始めるイニシアチブでも、作成時または引き受けた時点で同じようにカウンターパートを決めます。

- Engineering のカウンターパートは、[プロダクト開発における役割と責任](/handbook/product-development/how-we-work/roles-and-responsibilities/)に記載されている Technical Lead の責務を担います。最初から Product Manager や Product Designer とともに問題を明確にし、解決策やイニシアチブの分割方法を検討します。
- [Engineering DRI](/handbook/engineering/development/growth/engineering_dri/) が必要なのは、複数のマイルストーンにまたがる見込みがある場合、複数のエンジニアが必要な場合、他のチームに依存する場合、または確約した期日がある場合です。通常は Engineering のカウンターパートがこの役割を担います。それ以外のイニシアチブにはカウンターパートだけを置きます。カウンターパートは問題の検証段階で DRI が必要かを判断してエピックに記録します。同時に、Staff+ エンジニアの参加が必要か、必要ならどの役割を依頼するかも確認します。
- イニシアチブが問題の検証に入ったら、Product Manager はエピックのコメントで `@gitlab-org/growth/engineers` にメンションし、Engineering のカウンターパートを募集します。`#sd_growth_engineering` でも募集を周知できます。希望するエンジニアはエピックに返信します。どのタイムゾーンのエンジニアでも、また休暇から戻った人でも応募できるよう、募集期間は 2 営業日とします。先着順ではありません。
- 複数のエンジニアが手を挙げた場合、応募者同士で、仕事の余力、イニシアチブへの理解度、成長の機会を考慮して担当者を決めます。最近カウンターパートを務めていない人を優先します。ほかの応募者もレビュアーとして引き続き参加できます。
- 応募者がいない場合や、募集期間が終わっても応募者同士で担当が決まっていない場合は、Engineering Manager が調整に入ります。ロードマップ全体での人員の余力や、各エンジニアの成長目標なども考慮します。
- Engineering Manager は、必要に応じて決定後に担当者を変更することもできます。変更はエピックに記録します。個々のエンジニアに関わる理由は、Engineering Manager と本人の間にとどめます。
- 3 人のカウンターパートは一緒に問題を明確にし、解決策を検討します。Product Manager は問題とその優先順位、Product Designer はユーザー体験、Engineering のカウンターパートは実現可能性と技術的なアプローチの検討を主導します。GitLab の主なユーザーは開発者なので、Engineering のカウンターパートは[ドッグフーディング](/handbook/engineering/development/principles/#dogfooding)の考え方に沿って、開発者自身の視点も取り入れます。全体の[優先順位付け](/handbook/product/product-processes/#working-with-your-group)の DRI は引き続き Product Manager です。
- イニシアチブに関する Slack スレッド、ドキュメント、ミーティングには、3 人のカウンターパート全員を含めてください。ダイレクトメッセージよりも[公開チャンネル](/handbook/communication/#use-public-channels)を優先します。[Slack は決定を記録する場所ではない](/handbook/communication/#slack)ため、GitLab の外での決定は、そのイニシアチブの[唯一の信頼できる情報源](/handbook/company/culture/all-remote/handbook-first/)であるエピックの説明に記録した時点で確定します。
- 1 人のエンジニアが Engineering のカウンターパートとして同時に担当するイニシアチブは、進行中のものを 2 件までにすることを目指します。この目安を超えないと新しいイニシアチブに担当者を割り当てられない場合は、さらに負荷をかけるのではなく、Product Manager と Engineering Manager で優先順位を検討してください。数日を超える休暇に入る前に、カウンターパートはエピックで代理の担当者を指名します。カウンターパートが担当を離れる場合は、同じ方法で後任を決め、引き継ぎをエピックに記録します。
- イニシアチブを滞りなく進めるため、カウンターパートはデザイン中のフィードバックと同様に、営業日には 24 時間以内にエピックの質問に返信します。

## 業務進行ガイドライン {#work-progression-guidelines}

### 問題の検証 {#problem-validation .h5}

- Product Manager は問題が明確に定義され、解決する価値があり、ブロッカーがないことを検証します
- Engineering のカウンターパートは問題を確認し、技術的な実現可能性とおおよその工数について初期の見立てを追記します。これは [ICE](/handbook/product/groups/growth/#growth-ideation-and-prioritization) の Ease スコアを付ける際の判断材料にもなります
- カウンターパートの合意が得られたら、Product Manager はエピック/Issue のステータスを `Ready for Design` に変更します

### デザイン中 {#in-design .h5}

- Product Designer は必要なデザインを作成するためにエピック配下に Issue を作成します
- デザイナーはデザインをイテレーションして早期フィードバックを収集します：
  - デザイナーは Engineering のカウンターパートをタグ付けし、より幅広い視点を得るために、ほかにもエンジニアを 1 〜 2 人ランダムに選んでタグ付けします。ランダムに選ぶ人を毎回入れ替え、フィードバックの依頼がチーム全体に均等に行き渡るようにします。
  - エンジニアは、営業日であれば 24 時間以内にフィードバックを返すのが理想です。
- デザイナーはディスカッションに基づいてデザインを改善します
- スコープが明確になり、議論に上がった点に対応し、Engineering のカウンターパートが技術的な実現可能性を確認したら、デザイナー/PM は Issue を `Planning Breakdown` ステータスに変更します
- デザイン Issue がない場合、Product Manager は[実験実装](https://gitlab.com/gitlab-org/gitlab/-/Issues/new?description_template=Experiment%20Implementation)または[実装](https://gitlab.com/gitlab-org/gitlab/-/Issues/new?description_template=Implementation)テンプレートを使用してシンプルな実装 Issue を作成し、`Planning Breakdown` ステータスに進みます

### エンジニアが下書きする小規模な UI 変更 {#small-ui-changes-drafted-by-engineers .h5}

既存のパターンからデザインが明らかな小さな変更では、エンジニアはデザイン Issue を待たずに MR で UI の下書きを作成できます。デザイン作業自体は引き続き必要であり、この方法はその作業を補完します。

- **適用できる場合：** 既存の [Pajamas](https://design.gitlab.com/) コンポーネントや、共通のアップグレード案内などの導入済みのパターンを再利用し、そのパターンから配置、文言、動作が決まる場合。
- **適用できない場合：** 探索的な取り組み、まったく新しい作業やパターン、ユーザーフローやジャーニーへの変更。これらは In-Design を経由します。
- **先に合意する：** エンジニアが着手する前に、Product Designer がこの進め方に該当することを Issue で確認し、Product Manager にもそこで共有します。
- **MR で下書きとレビューを行う：** エンジニアが MR にスクリーンショットと文言を追加し、Product Designer にレビューを依頼します。マージ前にデザイナーの承認を得ます。
- **必要に応じてエスカレーションする：** デザイナーがさらにデザイン作業が必要と判断したら、Issue を In-Design に戻します。

### リファインメント {#refinement .h5}

リファインメントという名前ですが、これは計画を細分化し、エンジニアリングの実現可能性を検討するステップであり、単に重みに投票することではありません。チームが、技術的なアプローチ、依存関係、リスク、スコープが適切かどうかといった、Issue を実際に*どのように*実装するかを検討する場です。実際の進め方については、[リファインメントへのチームの参加](#team-participation-in-refinement)を参照してください。重みの見積もりは、この分析の*結果*であり、目的ではありません。

- Issue は優先度順（上から下）にトリアージボットによって `Planning Breakdown` ステータスから `Refinement` ステータスへ自動的に移動されます。Issue は、`Next Up` ラベルが付いているか、現在または将来のマイルストーン（期限が今日以降のアクティブなマイルストーン）に割り当てられている場合に、自動リファインメントの対象になります。両方のプールが同じ限られたリファインメント枠を取り合います。`Next Up` の Issue が先に枠を埋め、残りの枠をマイルストーンに割り当てられた Issue が優先度順に補完します。ボットはこの列の最大制限よりも Issue 数が少ない場合にのみリファインメントに移動します。これは PM が `planning breakdown` 列で上位に移動させることで Issue を優先する最初の機会です。Issue がリファインメントに移動されると、専用の `refinement thread` が作成され、ディスカッションと重み見積もりの場所として機能します。
  - リファインメントスレッドが作成されると、ボットは Growth エンジニア全員ではなく、ローテーションする対応可能な 3 人のエンジニアにタグを付けます（休暇中のエンジニアは除外されます）。タグ付けは、その Issue のリファインメント担当グループに入ったことを意味します。タグ付けされたエンジニアは、遅くとも 48 時間以内、理想的には 24 時間以内に重みの見積もりとフィードバックを提供することが期待されます。
  - 💡 ヒント: 稀な場合で Issue を急ぎで処理する必要がある場合、Issue のステータスを `Refinement` に設定することで、手動でリファインメントに移動できます。これによりトリアージボットが反応し、その Issue に即座に `refinement thread` を追加するため、自動パスと同じようにリファインメントを進められます。
- リファインメント中、チームは Issue が適切に説明され、要件が明確であることを確認します。`refinement thread` で議論できますが、そこで行われた変更や決定は Issue の説明にも反映してください。リファインメントを行うエンジニアが Issue の説明に納得したら、[ガイドライン](#estimation-guidelines)に基づいて Issue に直接重みを設定し、見積もりの根拠を説明する短いコメントを追加してください。根拠のコメントには、見積もりを左右する主な要因（複雑さ、不明点、変更するコードの範囲、依存関係）を明記します。数値だけではチームに判断の手がかりを提供できません。実現可能性やスコープに懸念がある場合は、スレッドで議論を始めてください。数値そのものよりも、共通の理解に至ることが重要です。
  - 💡 ヒント: リファインメントを支援するために、[Growth Refinement Review](https://gitlab.com/gitlab-org/growth/ai/growth-refinement-review) AI スキルを試すこともできます。
  <!-- markdownlint-disable-next-line MD051 : the anchor is valid; lint miscomputes it because of the {.h5} heading attribute -->
- Issue に `5` を超える重み（つまり `5+`）が必要な場合、重みを付けるのではなく、より小さな Issue に分割する必要がある可能性が高いです。`refinement thread` に 🚀 のリアクションを付けてその必要性を示し、行動を優先して、誰かが分割するのを待たずに、必要に応じて Issue の作成者やその他のステークホルダーを巻き込みながら、小さな Issue に分割してリファインメントに進めてください。進行を妨げる懸念が残る間は Issue を `Ready for Development` に進めるべきでないことを示すため、`refinement thread` に ❌ のリアクションを追加します（下の[開発フェーズ](#development-phase)セクションのヒントを参照）。

> ⚠️ デザインとリファインメントが完了したら、計画されたデザイン、機能、UX アプローチは安定していると見なされるべきです。開発またはレビュー中に提案される変更は高コストで混乱を引き起こします。開発フェーズが始まる前に実装計画に最大限の確信を持てるよう、デザインとリファインメントフェーズを活用してください。

### 開発フェーズ {#development-phase .h5}

私たちはエージェントの活用を基本として開発を進めます。エージェントとの作業の進め方や各担当者の役割の変化については、[Growth Engineering](/handbook/engineering/development/growth/) を参照してください。

- 重みが設定され、リファインメントが完了し（かつ Issue を分割する必要がない場合）、エンジニアが Issue を `Ready for Development` ステータスに移動します。
  - 💡 ヒント: Issue に問題があり、先に進めるべきでない場合は、`refinement thread` に ❌ のリアクションを追加して、問題が解決するまで `Ready for Development` に進めてはならないことを視覚的に示してください。追加した人は、問題が解消されたらリアクションを削除する責任もあります。
- 準備済み業務の優先順位付けはマイルストーンの割り当てを通じて行われます。PM は Issue のマイルストーンを設定して、スケジュール済みであることを示します。個別のスケジューリングステータスはなく、マイルストーンがスケジューリングのシグナルとして機能します。
- エンジニアが `Ready for Development` から Issue を引き取り、ステータスを `In Dev` に変更します。Issue がまだマイルストーンに割り当てられていない場合、トリアージボットが現在のマイルストーンを割り当てます。
- Issue に関連する MR がレビューステージに達したら、Issue のステータスが `In Review` に変更されます
- MR がマージされ MR の変更が本番にデプロイされたら、Issue のステータスが `Verification` に変更されます
- Issue の重みが未設定のままリファインメント後のステータス（`Ready for development`、`In dev`、`In review`、`Verification`、`Blocked`、または `Complete`）に移動された場合、トリアージボットは Issue を移動した人に、[見積もりガイドライン](#estimation-guidelines)に従って重みを割り当てるよう通知します。

### 検証 {#verification .h5}

- Engineering DRI が適切な検証レベルを決定します。シンプルな完了の場合は PM にメンションしてクローズするか、複雑な変更については正式な PM 検証をリクエストします。
- AI エージェントはコード検証の中心的な役割を担います。最初のコードレビュー、テストの生成と実行を行い、デプロイ後の変更の検証も支援します。設計、品質、セキュリティ、信頼性には引き続きエンジニアが責任を持ちます。

## 見積もりガイドライン {#estimation-guidelines}

[開発の見積もりは、Issue が `In dev` ステータスで過ごし、`Complete` に移動するまでの時間です。パイプラインの失敗やレビュアーの可用性によって不確実なレビューサイクルが主要な要因です]

| 重み | 通常のタイムライン | 説明 |
| ------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1      | < 1 週間           | 最もシンプルな変更。副作用がないことが確認されています。 |
| 2      | 1-2 週間            | すべての要件を理解したシンプルな変更（コードの変更が最小限）。 |
| 3      | 2-3 週間            | シンプルな変更だが、コードのフットプリントが大きい（例: 多くの異なるファイルやテストへの影響）。要件は明確です。 |
| 5      | 3-4 週間            | コードベースの複数の領域に影響を与えるより複雑な変更。リファクタリングも含まれる場合があります。要件は理解されていますが、途中でいくつかのギャップが生じる可能性があります。 |
| 5+     | 4 週間+            | 依存関係（他のチームまたはサードパーティ）がある可能性があり、すべての要件をまだ理解していない大きな変更。マイルストーンでこれをコミットするのは難しく、要件をさらに明確にするか、より小さな Issue に分割することが望ましいです。 |

計画と見積もりにおいて、私たちは[予測可能性よりもベロシティ](/handbook/engineering/development/principles/#velocity)を重視します。計画と見積もりの主な目標は、MVC に焦点を当て、盲点を発見し、過度に最適化することなく基本的な予測可能性を達成することです。90% ではなく 70% の予測可能性を目指します。ベロシティ（マージリクエスト率）の最適化が Growth チームの[週次実験カデンス](/handbook/product/groups/growth/#weekly-growth-meeting)達成を可能にすると考えています。

- Issue に多くの未知事項があり、1 か 5 かが不明な場合は、慎重に高め（5）で見積もります。
- Issue に多くの未知事項がある場合は、2 つの Issue に分割できます。最初の Issue は未知事項のリスクを軽減し潜在的なソリューションを探る調査（[スパイク](<https://en.wikipedia.org/wiki/Spike_(software_development)>)とも呼ばれる）のためです。2 番目の Issue は実装のためです。
- 初期見積もりが誤りで修正が必要な場合は、すぐに見積もりを修正して Product Manager に通知します。Product Manager とチームは、マイルストーンのコミットメントを調整する必要があるかどうかを決定します。

## リファインメントへのチーム参加 {#team-participation-in-refinement}

<!-- markdownlint-disable-next-line MD051 : the anchor is valid; lint miscomputes it because of the {.h5} heading attribute -->
非同期で働くチームは、全員が同じ時刻に集まる定例ミーティングだけにリファインメントを頼ることはできません。エンジニアが定期的に [Growth エピックボード](https://gitlab.com/groups/gitlab-org/-/epic_boards/2079888)と[業務キューボード](#work-queue-boards)を確認し、リファインメント中の項目に継続して取り組みます。エピックが `Refinement` ステータスに入ったら、内容をレビューし、不明点を質問し、技術的な実現可能性を評価して、提案された方針にフィードバックを返します。これを主導するのは、そのエピックの [Engineering のカウンターパート](#initiative-counterparts)で、通常は Engineering DRI も務めます。ほかのエンジニアも、リファインメントを通じて関心や理解が深まったら、レビュアーとして参加するか、実装 Issue を引き取ることが推奨されます。各自が積極的に懸念を挙げ、代替案を提案し、エピックの内容を十分に理解できるようにして、作業の分割と実装に協力することが目標です。

<!-- markdownlint-disable-next-line MD051 : the anchor is valid; lint miscomputes it because of the {.h5} heading attribute -->
同様に、[業務キューボード](#work-queue-boards)は `Refinement` と `Ready for Development` ステータスにある Issue についてモニタリングされるべきです。リファインメント中の Issue には重みの見積もりと技術的フィードバックが必要です。開発準備完了の Issue は即座に引き取り可能です。これらの列を定期的にスキャンすることで、エンジニアは今後の業務の認識を維持し、専門知識や関心に合致する Issue を特定し、パイプラインを動かし続けることができます。

現在、チームは ~"Growth::Driving First Orders" ラベルの付いた業務を優先すべきです。これらは即時対応が必要な高優先度の項目です。

## Issue のシーケンス {#issue-sequencing}

Issue の実装順序とブロッキングの概念を伝えるために、[ブロッキング Issue リンク機能](https://docs.gitlab.com/ee/user/project/Issues/related_Issues.html#blocking-Issues)を活用します。

ディスカッションの詳細は https://gitlab.com/gitlab-org/growth/team-tasks/-/Issues/752 を参照してください。

## Issue とエピックのラベリング {#labelling-issues--epics}

私たちはマイルストーン全体の Issue の進捗を追跡するためにワークフローボードを使用します。ワークフローボードは、グループ内のネストされたすべてのプロジェクトへの可視性のために最上位グループレベルで表示されるべきです。

Growth ステージは、マージリクエスト率と、Issue およびマージリクエストのオーナーシップを追跡するため、`~"devops::growth"` ラベルと以下のグループを使用しています。Growth は 1 つのチームとして運営されているため、グループラベルは追跡と報告のために維持されており、別々のチームを表すものではありません。

| 名前          | ラベル                  | gitlab-org                                                                                                                          | すべてのグループ                                                                                                                                         |
| ------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Growth        | `~"devops::growth"`     | [Growth ワークフロー](https://gitlab.com/groups/gitlab-org/-/boards/11511990)                                                            | [-](https://gitlab.com/dashboard/Issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=devops%3A%3Agrowth)                                     |
| Acquisition   | `~"group::acquisition"` | [Acquisition ワークフロー](https://gitlab.com/groups/gitlab-org/-/boards/11511990)                                                       | [-](https://gitlab.com/dashboard/Issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=devops%3A%3Agrowth&label_name[]=group%3A%3Aacquisition) |
| Activation    | `~"group::activation"`  | [Activation ワークフロー](https://gitlab.com/groups/gitlab-org/-/boards/11511990)                                                        | [-](https://gitlab.com/dashboard/Issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=devops%3A%3Agrowth&label_name[]=group%3A%3Aactivation)  |
| Engagement    | `~"group::engagement"`  | [Engagement ワークフロー](https://gitlab.com/groups/gitlab-org/-/boards/11511990)                                                        | [-](https://gitlab.com/dashboard/Issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=devops%3A%3Agrowth&label_name[]=group%3A%3Aengagement)  |
| Experiments   | `~"experiment-rollout"` | [実験トラッキング](https://gitlab.com/groups/gitlab-org/-/boards/1352542)                                                        | [-](https://gitlab.com/dashboard/Issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=experiment-rollout)                                     |
| Feature Flags | `~"feature flag"`       | [フィーチャーフラグ](https://gitlab.com/groups/gitlab-org/-/boards/1725470?&label_name[]=devops%3A%3Agrowth&label_name[]=feature%20flag) |                                                                                                                                                    |

Growth チームは GitLab コードベース全体の複数のグループとプロジェクトで業務を行います:

- [gitlab.com/gitlab-org](https://gitlab.com/gitlab-org/) グループ
- [gitlab](https://gitlab.com/gitlab-org/gitlab)
- [GLEX](https://gitlab.com/gitlab-org/ruby/gems/gitlab-experiment)
- [customers-gitlab-com](https://gitlab.com/gitlab-org/customers-gitlab-com)
- [gitlab.com/gitlab-com](https://gitlab.com/gitlab-com/) グループ
- [about.gitlab.com](https://gitlab.com/gitlab-com/marketing/digital-experience/about-gitlab-com)
