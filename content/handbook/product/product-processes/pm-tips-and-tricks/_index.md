---
title: プロダクトマネジメントのコツとテクニック
upstream_path: /handbook/product/product-processes/pm-tips-and-tricks/
upstream_sha: "52419353ea755a1ac823553385f8636ff2fcde17"
translated_at: "2026-11-01T06:45:40+00:00"
translator: codex
stale: false
lastmod: "2026-10-30T14:17:26-04:00"
---

## 概要 {#overview}

ハンドブックのこのセクションでは、プロダクトマネジメントの実務で活用できるプロセスをまとめています。Product Manager の日常業務において必須ではないベストプラクティスやヒントもあれば、成果につながることが実証されており強く推奨されるワークフローもあります。これらは Product Management 部門の知見をもとに作成され、Director 以上の Product Management リーダーによって定期的に見直されています。

## コツとテクニック {#tips-and-tricks}

### 社内外への周知と魅力の発信 {#internal-and-external-evangelization}

新機能や機能改善をリリースする前に、社内外に向けてその価値を積極的に発信・推進することは PM の重要な責務です。何かがリリースされる際、以下の各チームはそれぞれ対応すべき業務があるため、事前に内容を把握しておく必要があります。

- Marketing: 機能の重要度に応じて、各種コミュニケーションチャネルで機能の魅力を発信してもらうために Marketing の協力が必要です。
- Sales: 商談の中で新規顧客や既存顧客により説得力のある提案ができるよう、プロダクトの新機能や変更点を把握しておく必要があります。
- Support: ユーザーや顧客と常にやり取りしているため、プロダクトの正確な動作仕様を把握しておく必要があります。

取り組みを周知・アピールするには、いくつかの方法があります。

- まずはリリース内容をドキュメントにまとめ、上記の各チームに共有することから始める
- 重要度が高いと判断した場合は、上記のチームとのミーティングを設定する

テキストでのコミュニケーションで Issue を参照する際、Issue 番号 `#123456` とリンクだけを記載しても、[前提知識に頼らない丁寧なコミュニケーション（ローコンテキスト・コミュニケーション）](/handbook/communication/#low-context)にはなりません。代わりに、Issue のタイトル付きリンクにするか、Issue 番号にその Issue が解決する課題の説明を添えて記載してください。

- 良い例: `We will next be working on [Detect and display code coverage reports on MR](https://gitlab.com/gitlab-org/gitlab/-/issues/21549)`、または `We will next be working on [gitlab#21549](https://gitlab.com/gitlab-org/gitlab/-/issues/21549) which will help developers view code coverage reports directly in GitLab instead of losing context by looking in another tool while reviewing an MR`。
- 避けるべき例: `We will next be working on #21549.`。

特にプロダクトの方向性、カテゴリの変更、投資テーマの転換、エンジニアリングの優先順位などについて方針を変更した際は、情報を見つけやすくし変更の意図を明確に伝えるため、Product Manager は複数のコミュニケーション手段（マルチモーダルなチャネル）を通じて積極的に発信し、ユーザーや顧客に周知する必要があります。

**社内向け**の主なコミュニケーション方法には次のものがあります。

- `#product`、`#s_`、`#g_`、`#f_` といったプロダクト関連の各種 Slack チャンネルで更新情報を共有する
- 方向性やカテゴリの変更を #customer-success にクロスポストし、[ユースケース](/handbook/marketing/use-cases/)に影響する場合は周知のため `@cs-leadership` にメンションする
- 方向性の更新内容を説明する短い動画を録画し、Customer Success に共有する。効率よく意思疎通を図るため、必要に応じて同期ミーティングも活用する
- Field（Sales、Customer Success、Channel & Alliances）チーム向けに、より大がかりな社内コミュニケーション計画やアプローチが必要かどうかを判断するため、[Field Communications チームと連携する](/handbook/sales/field-communications/#field-communications-playbook)
- 月次の方向性ページ更新のハイライトを Section 単位で集約し、組織全体に共有する

方向性ページへのリンクを発信するうえで検討すべき**社外向け**チャネルは次のとおりです。

- Twitter、LinkedIn、その他の SNS アカウント
- アカウントチームを通じた案内メールの共有
- Unfiltered でウォークスルー動画を公開し、SNS アカウントで紹介する
- 変更が大きい場合や影響範囲が広い場合は、変更内容についてのブログ記事を執筆する

### アクションにつながる書き方 {#writing-to-inspire-action}

PM として、「行動重視（Bias towards action）」の姿勢（ならびにスピード感を持つ、まず提案する、退屈な解決策を選ぶ、書き留める、待たない、やり直しがきく「双方向のドア」の意思決定を行うといった行動指針）を常に意識することが重要です。これにより、非同期の議論を具体的なアクションへとつなげることができます。コメントを書いたり Issue を作成したりするたびに、「これで具体的なアクションを起こし、物事を前に進められるだろうか？」と自問してください。

### 機能について書く {#writing-about-features}

PM は、ブログ記事、社内向けの周知、顧客への案内メールなど、リリースする新機能やアップグレードについて文章を書く機会が常にあります。機能について書く際に押さえておくべきガイドラインがいくつかありますが、何より重要なのは「ユーザーのどのような課題を解決するのか」を明確に伝えることです。

機能を紹介する際は、社内外に向けたわかりやすいメッセージを作るうえで役立つ[こちらのメッセージングガイドライン](https://docs.gitlab.com/development/documentation/release_notes/)を必ず踏まえてください。また、「MVC（Minimal Valuable Change）」のように、読み手になじみのない略語の使用は避けてください。詳しい指針については、[ライティングスタイルガイドライン](/handbook/communication/#writing-style-guidelines)を参照してください。

上記のメッセージングガイドラインを、[8.12 でリリースした](https://about.gitlab.com/releases/2016/09/22/gitlab-8-12-released/#preventing-secrets-in-your-repositories-ee)「リポジトリへのシークレット混入防止」という具体例で見てみましょう。

- まず背景（コンテキスト）から始めます。その機能がない現状を説明し、ユーザーの課題（ペインポイント）を示したうえで、[Value Drivers](/handbook/sales/command-of-the-message/#customer-value-drivers)（この例では `Reduce Security and Compliance Risk`）に結びつけます。

> シークレット（鍵や証明書など）をリポジトリにコミットするのは禁物です。
> リポジトリへのアクセス権を持つすべての人のマシンにクローンされてしまうため、
> そのうちたった 1 台でもセキュリティが不十分であれば、情報が漏洩してしまいます。
> にもかかわらず、こうしたミスは驚くほど簡単に起きてしまいます。
> `git commit -am 'quickfix' && git push` と実行した瞬間に、
> 本来ローカルに留めておくべきだったファイルまでうっかりコミットしてしまうのです！

- 次に、この課題を解決するために何をリリースしたのかを説明します。

> GitLab に新しく追加されたプッシュルールにより、シークレットを含むコミットがリポジトリに混入するのを未然に防げるようになりました。

- 続いて、その機能の使い方を平易な言葉で説明します。

> リポジトリ設定の「プッシュルール」にあるチェックボックスをオンにするだけで、
> .pem や .key といった危険性の高い一般的なファイルがコミットされるのを GitLab が自動的にブロックします。

- 最後に、ドキュメントやその他の関連リンク（過去の関連記事など）を案内します。

参考として、わかりやすく書かれたリリースブログ記事の例をいくつか紹介します。

- [Issue ボードの WIP（仕掛かり作業数）上限設定](https://about.gitlab.com/releases/2020/02/22/gitlab-12-8-released/#issue-board-work-in-progress-limits)
- [親子パイプライン](https://about.gitlab.com/releases/2020/01/22/gitlab-12-7-released/#parent-child-pipelines)
- [ドラッグ＆ドロップ対応のデザインバッジ](https://about.gitlab.com/releases/2020/02/22/gitlab-12-8-released/#drag-and-drop-design-badges)
- [Grafana URL を使った GitLab Issue 内でのグラフ描画](https://about.gitlab.com/releases/2019/11/22/gitlab-12-5-released/)

### 機能を紹介する動画の録画 {#recording-videos-to-showcase-features}

テキスト媒体に加え、動画も目的に応じた伝え方や受け手の多様な学習スタイルに応えられる重要なメディアです。
録画する動画の種類に応じて、意識しておきたいガイドラインがいくつかあります。

当社のドキュメントガイドラインでは動画コンテンツへのリンクを[積極的に推奨](https://docs.gitlab.com/development/documentation/styleguide/#videos)しているため、[ドキュメントスタイルガイドの言語表現セクション](https://docs.gitlab.com/development/documentation/styleguide/#language)に沿ったうえで、Technical Writing チームと連携し、プロダクトドキュメント内の関連箇所にスピードラン、ウォークスルー、デモ動画へのリンクを掲載することを検討してください。

#### GIF の活用 {#using-gifs}

アニメーション GIF は、静止画だけでは伝わりにくい機能の動きをマーケティング用途で見せたり、機能の使い方をより詳しく説明したりするのに最適な手段です。ぜひ [GIF の作成方法](/handbook/product/product-processes/making-gifs/)のガイドもチェックしてみてください！

#### スピードラン {#speed-run}

スピードランは、1 つのワークフローとそれを実行する一連の操作体験に焦点を当てたカジュアルな動画です。大がかりな事前準備は不要で、通常は 5 分未満の短い動画にまとめます。購入意思決定者への訴求というよりは、機能や動きを手軽に共有・伝達することを目的としています。

例:

- [GitLab Unfiltered のスピードラン再生リスト](https://www.youtube.com/playlist?list=PL05JrBw4t0KqSF4RAEzwC0qCBrM85OP7r)
- [CI/CD を使った Docker イメージ削除のスピードラン](https://youtu.be/jDlFCrH9H7g)

#### デモ {#demo}

デモは、購入意思決定者への訴求を目的として台本（スクリプト）を用意して収録する動画です。一般にしっかりと作り込まれた品質で制作され、スライド形式のプレゼンテーションやライブ画面共有（またはその両方）を交えて構成されます。動画の長さは扱うテーマによって異なります。

例:

- [エンタープライズ向け GitLab デモ](https://youtu.be/aIYLxMXQiLI)

#### ウォークスルー {#walk-through}

プロダクトウォークスルーは、プロダクトクリティーク（改善点の洗い出し）を映像として記録した、主に社内向けのカジュアルな動画です。通常は Product Manager の[担当プロダクト領域](/handbook/product/categories/)に含まれるカテゴリやワークフロー全体のユーザー体験に焦点を当てます。特に、[プロダクト階層](/handbook/product/categories/#hierarchy)の境界をまたぐ（複数カテゴリ、複数ステージ、複数セクションにわたる）ウォークスルーには大きな価値があり、単一アプリケーション全体の中で体験が分断されている箇所を浮き彫りにするのに役立ちます。

ウォークスルーは幅広い範囲を扱い、その場での「ライブ」のトラブルシューティングを含むことも多いため、事前準備をあえて行わずに実施するのが最も効果的であり、動画時間も長めになります。ウォークスルーを実施する際は、[プロダクトウォークスルー用 Issue テンプレート](https://gitlab.com/gitlab-com/Product/issues/new?issuable_template=Product-Walk-Through)を使用してください。

例:

- [Auto DevOps のセットアップと使い方のウォークスルー](https://youtu.be/V4NX2j2HQAs)
