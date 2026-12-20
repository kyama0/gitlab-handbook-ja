---
description: "ソーシャルメディアで技術コンテンツを共有し、開発者コミュニティと交流するための実践的なガイダンス。"
linkTitle: "Social media"
title: "ソーシャルメディアにおける Developer Advocacy"
upstream_path: "/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/"
upstream_sha: "dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace"
lastmod: "2026-12-18T14:10:43+01:00"
translated_at: "2026-12-20T09:57:15+09:00"
translator: codex
stale: false
---

## はじめに {#introduction}

Developer Advocacy は、ソーシャルメディアとコミュニティエンゲージメントを通じてソートリーダーシップを構築します。ここで共有するヒントと戦略は、チームメンバーやより広いコミュニティが、GitLab のエバンジェリスト・アドボケイトとして自分自身のプロフィールを構築するために使用できます。

トピック:

- 教育と学習: 自身の経験からのヒント。ワークショップ、スライド、ブログ記事、動画など。
- イベントのライブ投稿。スクリーンショット、写真、メッセージで講演を増幅します。
- [リリースエバンジェリズム](#release-evangelism): 個人的な見解とともに機能の知見を共有します。
- コミュニティと顧客のベストプラクティス、GitLab の知見。
- GitLab へのコントリビューション、顧客が GitLab と共創することを促進します。

### UTM トラッキング {#utm-tracking}

GitLab の Developer Advocate には、共有したコンテンツの成果に関する分析と知見を得るため、[URL のタグ付けと追跡用の UTM](/handbook/marketing/product-and-technical-marketing/developer-advocacy/content/#utms-for-url-tagging-and-tracking)を追加することが推奨されます。

## ターゲットプラットフォーム {#target-platforms}

Developer Advocate が使うプラットフォームを、優先度の高い順に紹介します。

1. LinkedIn：コンテンツの配信、新しいリリースの紹介、顧客との交流に使う主要なプラットフォームです。
1. X：コンテンツの配信や交流に加え、AI 業界の動向、競合他社の最新情報、開発ツール、開発者の反応を把握するためにも使います。[X の活用方針](#x-strategy)を参照してください。
1. Bluesky：コンテンツの配信に使います。

### 一般的なソーシャルメディアのヒント {#general-social-media-tips}

以下のセクションでは、エンゲージメント、リーチを高め、コンテンツを増幅するためのソーシャルメディアのベストプラクティスを提供します。

#### メッセージのヒント {#message-tips}

- メッセージは短く魅力的に保ちます。複数の文がある場合は、リストに分割します。
  - 💡 リストマーカーとして絵文字を使います。これは何かを学ぶことを表します。
  - 🏗 これは、共有して一緒に構築したいもの（例: CI/CD）をユーザーが学ぶことを表します。
  - 🔥 適切な絵文字を選びます。これは例えば素早い成功を表します。
  - 🛡️ この絵文字はセキュリティ関連にできます。
  - 🌱 新しいことを始める、または最初の MR がコントリビューションとしてマージされたことは、この絵文字で表現できます。
- ハッシュタグは最大 3〜4 個まで、メッセージの末尾に使います。LinkedIn はハッシュタグを検索できますが、Instagram や Threads のように多くのハッシュタグを付けたコンテンツを増幅することはありません。
  - `#development` や `#DevSecOps` はよい例です。ただし毎回含める必要はありません。
  - Bluesky では、カスタムフィードがハッシュタグやキーワードを使って投稿を拾うため、これらが特に重要です。投稿のテーマに合ったフィードが収集対象にしているタグを使ってください。
- 絵文字が多すぎると、重要なメッセージが隠れてしまいます。
- 魅力的なスクリーンショット画像やアニメーション GIF を使って、スクロール中の人を立ち止まらせます。
  - 投稿に画像を添付する際は、コンテンツを説明する ALT テキストを必ず含めてください。
- X と Bluesky では、投稿を `@` で始めないでください。返信として扱われ、人目に触れにくくなります。先頭に `.` または絵文字を置くと回避できます。例：`.@gitlab 13.9 adds ...`。

文字数制限:

- LinkedIn: 3000 文字（URL を含む）。
- X：280 文字。[X Premium](https://help.x.com/en/using-x/x-premium)では最大 25,000 文字。
- Bluesky: 300 文字

##### メッセージのメディアファイル {#media-files-for-messages}

[画像のリサイズ](/handbook/tools-and-tips/#resizing-images)と [GIF の作成](/handbook/product/product-processes/making-gifs/)のヒントに従って、ソーシャルメディア向けの画像・動画変換、[GIF のリサイズ](/handbook/product/product-processes/making-gifs/#resizing-gifs)などについて学んでください。常に利用可能な最良のソースを使うか、一般的なファイル形式に変換してください。例えば、macOS は独自の `HEIC` 画像形式をエクスポートしますが、これは [デスクトップ版 LinkedIn](https://www.linkedin.com/help/linkedin/answer/a564109)ではサポートされていません。代わりに、互換性を高めるために `JPG` または `PNG` を使用してください。ImageMagick と macOS Finder を使って [HEIC を JPG に変換](/handbook/tools-and-tips/#convert-heic-to-jpg)できます。

メディアの制限:

- LinkedIn は 1 つの投稿に最大 20 枚の画像をアップロードできます。
  - [ファイルサイズ制限: 5 MB](https://www.linkedin.com/help/lms/answer/a527229)
  - 画像と動画を混在させることはできません。
  - 投稿エディタでは、ドラッグ＆ドロップまたはカーソルキーで画像を並べ替えられます。
- X では、画像 4 枚、または長さ 140 秒、サイズ 512 MB までの動画 1 本を投稿できます。
  - X Premium では[より長い動画](https://help.x.com/en/using-x/premium-longer-videos)を投稿できます。上限はウェブ版と iOS で 4 時間、Android で 10 分です。
- Bluesky は最大 4 枚の画像、または 60 秒の動画 1 本をアップロードできます（[2024-09 以降](https://bsky.social/about/blog/09-11-2024-video)）。

##### ユーザーのタグ付け {#tagging-users}

- LinkedIn では、`@` を入力して企業、ブランドアカウント、ユーザーを検索してタグ付けを開始します。
- X と Bluesky では、`@` を使ってユーザーをメンションできます。

##### アクセシビリティ {#accessibility}

- 添付するメディアファイル（画像、GIF、動画）には常に ALT タグを追加します。
- 太字/斜体に見えるよう書式設定されたテキストを使わないでください。ジェネレーターツールは特殊な Unicode 文字を使用し、これがスクリーンリーダーとアクセシビリティを壊します。代わりに絵文字や書式設定のテクニックを使用してください。

#### 投稿への反応と表示順位について {#engagement-insights}

_2026 年 12 月時点の調査です。_ 各プラットフォームは、表示順位を決める際の各要素の重みを公表していません。以下は、各社の発表と第三者の分析をまとめたものです。おおよその傾向として参考にしてください。

- LinkedIn：
  - 投稿を読むのに費やした時間（滞在時間）は、表示順位を決める重要な要素です。短い行で書いた文章、ドキュメントやカルーセル、直接アップロードした動画があると、読者は投稿に長くとどまります。
  - 内容のあるコメントやコメントへの返信は、リアクションよりも重視されます。
  - 本文に外部リンクを含む投稿は、今も届く範囲が狭くなる傾向があります。[コメント内のリンク](#linkedin-link-in-comments)を参照してください。
- X：
  - 「For You」フィードでは、Grok をベースにしたモデルが、いいね、返信、リポスト、読み飛ばしを予測して投稿の表示順位を決めます。最も重視されるのは返信で、特に投稿者自身が返信を返すと効果があります。
  - 2026 年 7 月、X の製品責任者らは、リンクを返信に載せる必要はなくなったと述べています。リンクは投稿本文に入れてください。
- Bluesky：
  - リンクを含んでいても、Bluesky は投稿の表示順位を下げません。
  - 「Following」フィードには投稿が時系列で並びます。「Discover」フィードやコミュニティが作成したカスタムフィードを通じて、新しい投稿を見つけられます。
  - 返信やリポストは、いいねよりも広く投稿を届けるのに役立ちます。

こうした傾向を踏まえ、投稿時には次のことを心がけてください。

1. 最も伝えたいことを最初の行に書きます。読者がスクロールを止めるかどうかは、その一行で決まります。
1. スクリーンショット、GIF、短い動画、LinkedIn のドキュメントなどを投稿に直接添付し、ALT テキストを付けます。
1. リンクの載せ方はプラットフォームに合わせます。LinkedIn では、読者がリンクを目当てに投稿を保存する場合を除き、最初のコメントに載せます。X では投稿本文に、Bluesky ではソーシャルカードの画像とともに投稿本文に載せます。
1. 投稿後も反応を確認し、最初の 1 時間はコメントに返信します。
1. 自分のコンテンツを共有する前後には、他の人の投稿でも交流します。

#### ソーシャルカードバリデーター {#social-card-validators}

共有する前に、ソーシャルカードバリデーターを使って、含まれる URL のソーシャルプレビューを検証します。

- [OpenGraph バリデーター](https://www.opengraph.xyz/)でタグ（ソーシャルプレビューを含む）をデバッグします。
- [LinkedIn 投稿インスペクター](https://www.linkedin.com/post-inspector/)

#### 素早い絵文字ワークフロー {#fast-emoji-workflows}

> オプションの効率化のヒント。

[Raycast](/handbook/tools-and-tips/other-apps/#raycast)は生産性向上アプリで、macOS の Spotlight を置き換えられます。お好みのショートカット（デフォルトでは `option + space`）で Raycast を開き、`emoji` と入力し始め、`enter` を押して絵文字名を入力します。拡張機能の設定を開いて絵文字ビューにショートカットを割り当てることもできます。Raycast を開いて `extensions` と入力し、プロンプトで `Extensions Raycast Settings` を選択します。`emoji` を検索し、例えば `cmd 2` のようなキーボードショートカットを割り当てます。

![Raycast 拡張機能: 絵文字のキーボードショートカット](/images/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/raycast_extensions_settings_emojis_keyboard_shortcut.png)

### LinkedIn のヒント {#linkedin-tips}

#### LinkedIn: コメント内のリンク {#linkedin-link-in-comments}

LinkedIn は 2025 年にフィードアルゴリズムを変更し、ユーザーをプラットフォームに留まらせるため外部 URL のない投稿を促進するようになりました。コンテンツクリエイターは回避策を見つけました:

1. テキスト付きの投稿を作成し、画像や動画を LinkedIn にアップロードします。
1. 外部 URL を含む新しいコメントを返信として追加します。
1. オプション: 投稿の末尾を「URL はコメントにあります。」で締めます。

リンクに価値があり、ユーザーがその LinkedIn 投稿を保存することが期待される場合は、説明文にリンクを残します。LinkedIn アルゴリズムは、まず小さなオーディエンスセグメントで投稿をテストし、ブックマークやエンゲージメントなどの指標を、より多くのフィードで共有するかどうかの判断メトリクスとして使用します。

#### LinkedIn: グループ投稿 {#linkedin-group-posts}

LinkedIn は、ユーザーが参加してコミュニティがキュレーションしたコンテンツのストリームをフォローできる [グループ](https://www.linkedin.com/help/linkedin/answer/a540824/linkedin-groups-membership-overview?lang=en)を提供しています。ソートリーダーシップ戦略やより広いコミュニティとの関わりに関連するグループを特定してください。

- [DevOps and SRE discussions](https://www.linkedin.com/groups/6585254/)
- [Artificial Intelligence (AI), Digital Transformation, Data Science, Automation, Machine Learning, and Analytics Group](https://www.linkedin.com/groups/4376214/)

グループで共有すると、より多くの人にコンテンツを届けられます（例：[GitLab ブログ](https://about.gitlab.com/blog/)/）。[プロフィールの主なアクションをフォローに設定する](#linkedin-make-follow-your-primary-action)と、新しいフォロワーも獲得できます。

一部のグループでは、投稿の承認にモデレーターが必要です。以下のガイドラインに従ってください:

- 投稿が役立つものであり、リンクされた記事の短い要約を提供していることを確認します
- [ソーシャルカードプレビュー](/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/#social-card-validators)を確認し、人々のスクロールを止めさせるスクリーンショットや [GIF](/handbook/product/product-processes/making-gifs/)に置き換えます。
- 毎日メッセージでグループをスパムしないでください。共有について慎重に考え、グループオーナーが役立つ無料の学習コンテンツのストリームを作成するのを支援してください。

例: CLI インターフェースを CI/CD パイプライン、ジョブトレース、CLI API 呼び出しとともに添付したスクリーンショットで示した [Michael による GitLab CLI 発表投稿](https://www.linkedin.com/posts/dnsmichi_everyonecancontribute-activity-7006375881359130624-1812)は、24 時間で 92 いいねと 5,200 インプレッションを獲得しました。同じ投稿を [LinkedIn の DevOps グループ](https://www.linkedin.com/groups/2825397/)に投稿したところ、承認後 9 時間で 40 いいねと 9000 インプレッションを獲得しました。

#### LinkedIn：プロフィールの主なアクションをフォローにする {#linkedin-make-follow-your-primary-action}

LinkedIn ではユーザー同士がつながるのが標準ですが、直接会った人とだけつながるなど、使い方は人によって異なります。直接つながらずに、あなたの投稿をフォローしてコメントなどで交流したい人もいます。フォローは、LinkedIn で専門家としての見解を発信するときにも効果的です。

LinkedIn は 2024 年にクリエイターモードを廃止し、その機能をすべてのプロフィールで利用できるようにしました。Developer Advocate には、プロフィールの主なアクションをフォローに設定することをお勧めします。**Me > Settings & privacy > Visibility** を開き、フォロワーの設定で主なアクションを **Connect** から **Follow** に変更します。

この設定には次のメリットがあります。

- ユーザーはデフォルトのアクションとしてあなたをフォローできます。
  - 「Connect」は `More` メニューに移動します。確認が必要なつながりリクエストを減らすのにも役立ちます。
  - フォロワーはフィードであなたのコンテンツを見て、関わることができます。
  - つながりリクエストを送ったユーザーは、あなたがリクエストを断っても、自動的にあなたをフォローします。
- フォロワー数がプロフィールに表示されます。あなたのプロフィールが、フォローの候補として他のユーザーに表示される場合があります。
- そこへのトラフィックを促進するため、[プロフィール紹介に URL を追加](https://www.linkedin.com/help/linkedin/answer/a727760)できる可能性があります。
- [投稿とプロフィールの分析](https://www.linkedin.com/help/linkedin/answer/a701208)
  - インプレッション、エンゲージメント、プロフィールビューのメトリクスが LinkedIn プロフィールに表示されます。
  - Developer Advocacy のソートリーダーシップ戦略メトリクスに必要です。

#### LinkedIn: モバイルでの QR コード接続 {#linkedin-qr-code-connect-on-mobile}

イベントに参加すると、ネットワーキングや新しい人とのつながりがよくあります。LinkedIn モバイルアプリは [プロフィール用の QR コード](https://www.linkedin.com/help/linkedin/answer/a525286/using-a-linkedin-qr-code-to-connect-with-members?lang=en)と、他の QR コードをスキャンするアプリ内機能を提供しています。これにより、対面でのつながりがより効率的になります。

1. iOS または Android で LinkedIn モバイルアプリを開きます。
2. 検索バーをタップします。

   ![LinkedIn iOS アプリ: 検索バー](/images/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/linkedin_mobile_app_qr_code_connect_01_search_bar.png)

3. このアクションにより、検索バーの右側に QR コードアイコンが表示されます。

   ![LinkedIn iOS アプリ: 検索バー、QR アイコン](/images/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/linkedin_mobile_app_qr_code_connect_02_search_bar_qr_icon.png)

4. QR コードアイコンをタップして、共有用の QR コードを表示します。

   ![LinkedIn iOS アプリ: QR コードビュー](/images/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/linkedin_mobile_app_qr_code_connect_03_qr_code_view.png)

5. QR コードビューには、他の QR コードをスキャンするタブもあります。LinkedIn アプリにカメラへのアクセスを許可したくない場合は、モバイルカメラを使って QR コードをスキャンし、スキャンしたプロフィール URL から LinkedIn アプリを開くこともできます。

### X のヒント {#x-tips}

AI の研究機関や研究者、開発ツールのベンダー、エンジニアリング部門のリーダーは、新しい情報や意見をまず X で発信することがよくあります。たとえば、ニュースレター [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/)の著者 Gergely Orosz は、X で [@GergelyOrosz](https://x.com/GergelyOrosz)として活動しています。

#### X の活用方針 {#x-strategy}

1. 情報を集めます。AI 業界の動向、競合他社の最新情報、開発ツールのリリース、開発者の反応を追います。
1. チームに役立つ情報を見つけたら、社内の [#competition](https://gitlab.slack.com/archives/C1BBL1V3K)などの Slack チャンネルで共有します。X の投稿を読むにはログインが必要なので、スクリーンショットか投稿本文のコピーを添えてください。
1. GitLab のコンテンツを発信します。GitLab の専門知識を活かせる議論を見つけたら、投稿に返信したり、投稿を広めたりします。
1. GitLab について話題になっている議論を追い、対応が必要な場合は[コミュニティへの対応手順](/handbook/marketing/product-and-technical-marketing/developer-advocacy/community-response/)に従います。

#### X のリスト {#x-lists}

リストを使えば、アカウントを一つずつフォローしなくても、選ばれたアカウントの投稿をタイムラインで読めます。リストを登録して、X アプリのタブに固定してください。

まずは [@dnsmichi のリスト一覧](https://x.com/dnsmichi/lists)を見てみましょう。次のリストがおすすめです。

| リスト | 主な内容 |
|------|-------|
| [GitLab Dev Advocates](https://x.com/i/lists/1252291272456486912) | GitLab の Developer Advocacy チームメンバー。[@dnsmichi](https://x.com/dnsmichi)が管理しています |
| [AI/ML](https://x.com/i/lists/1611383448035364866) | AI 業界の動向、AI の研究機関、AI 開発ツール |
| [DevRel](https://x.com/i/lists/1288789359865606145) | Developer Relations の実務者と、コミュニティから得られる知見 |

### Bluesky のヒント {#bluesky-tips}

Bluesky は新しいプラットフォームであり、ユーザーベースが成長しています。フォロワーを増やすことと、他のユーザーと関わって自分自身のネットワークを成長させることの両方が重要です。

#### Bluesky のアカウントと設定 {#bluesky-account-and-settings}

Bluesky はフェデレーテッドプロトコルを使用し、`bsky.social` 上の単一インスタンスから始まりました。コミュニティはその後、複数のインスタンスを作成しました。`bsky.social` インスタンスにアカウントを作成することが推奨されます。

1. [bsky.app](https://bsky.app)でアカウントを登録します。
1. オプション: アプリをダウンロードします
    - [iOS](https://apps.apple.com/us/app/bluesky-social/id6444370199)
    - アプリストアから [Android](https://play.google.com/store/apps/details?id=xyz.blueskyweb.app&hl=en&pli=1)。
1. Bluesky にログインします。
1. アカウントをセットアップします。
    - プロフィール画像とバナー画像をアップロードします
    - 自己紹介を追加します: 役割、興味のあるトピック、提供するコンテンツに焦点を当てます。複数行と URL を追加できます。例: [@dnsmichi プロフィール](https://bsky.app/profile/dnsmichi.dev)。ヒント: `@gitlab.com` を使って GitLab ハンドルをメンションすると、直接のハンドル URL がレンダリングされます。

   ![@dnsmichi の Bluesky プロフィール、@gitlab.com ブランドハンドル付き](/images/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/bluesky_profile_bio_gitlab.png)

推奨される [設定](https://bsky.app/settings):

1. 二要素認証: アカウントにログインするためにメールコードを必須にします。
1. アクセシビリティ設定:
    - ALT テキスト: メディア投稿前に ALT テキストを必須にします。
    - メディア: 動画と GIF の自動再生を無効にします。
1. チャット設定: `Allow messages from` 設定を確認し、全員、フォローしているユーザー（デフォルト）、誰からも受け付けないのいずれにするかを決定します。
1. ドメインをカスタム Bluesky ハンドルとして使用できます。例: `@gitlab.com`、`@sugaroverflow.com`、`@dnsmichi.dev`。これにより、ハンドルが覚えやすく共有しやすくなります。
    - DNS TXT レコード検証をセットアップするには、[Bluesky ブログの手順](https://bsky.social/about/blog/4-28-2023-domain-handle-tutorial)または [@dnsmichi のチュートリアル](https://dnsmichi.com/2024/11/19/moving-to-bluesky-with-custom-domain-handle/)に従ってください。
    - ハンドルは早めに変更することを検討してください。過去のすべてのタグと引用はリダイレクトされますが、スターターパックなどへの受信 URL は壊れ、外部での更新が必要になります。
    - 古いハンドルをセカンダリメールアドレスで登録し、自己紹介に `moved to @newhandle` という注記を追加してください。これにより、ネームスクワッティングを回避できます。

#### Bluesky のオプションの提案 {#optional-suggestions-for-bluesky}

1. [Bluesky を GitLab プロフィールに追加](https://docs.gitlab.com/ee/user/profile/#add-external-accounts-to-your-user-profile-page)します。
1. [Dean Lofts による Bluesky 入門ガイド](https://blog.deanlofts.xyz/guides/getting-started-bluesky/)を確認します。
1. 代替 UI を探索します
    - [deck.blue](https://deck.blue/)は Bluesky 向けの Tweetdeck の代替です。
1. 利用可能なモデレーションブロックリストを確認します（Bluesky で `block list` を検索）。`Subscribe` をクリックして、リスト内のすべてのアカウントをミュートするかブロックするかを選択できます。

Twitter/X からデータをインポートするためのオプションを確認します:

- [Sky follower bridge Chrome 拡張機能](https://chromewebstore.google.com/detail/sky-follower-bridge/behhbpbpmailcnfbjagknjngnfdojpko?hl=en)は、Twitter/X のフォロワーリストを検索し、Bluesky でユーザーを見つけるのに役立ちます。
- 自動データインポート:
  - オープンソースのデータインポート: [twitter-to-bluesky](https://github.com/marcomaroni-github/twitter-to-bluesky)は、ダウンロードした Twitter/X アーカイブの zip ファイルをインポートします。まずテストアカウントで試してください。
  - 有料のデータインポート: [BlueArk](https://blueark.app/en-us/)
- なりすましを避けるため、Twitter/X アカウントを維持することが推奨されます。アカウントを保護し、自己紹介を新しいソーシャルメディアの場所で更新できます。
- Bluesky で新たに始めて、何もインポートしないこともできます。

_不足している機能、2024-11-11:_

1. 投稿を保存するブックマークアクション（[Issue](https://github.com/bluesky-social/social-app/issues/1091)）。
    - 回避策: [このフィード](https://bsky.app/profile/did:plc:q6gjnaw2blty4crticxkmujt/feed/my-pins)をホームタイムラインにピン留めします。投稿に 📌 絵文字を使うと、個人の 📌 フィードに表示されます。

   ![Bluesky のフィード、ピン付き](/images/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/bluesky_bookmarks_workaround_pins_feed.png)

1. フォロワーが 1,000 人を超える場合に正確なフォロワー数を表示します。
    - 回避策: ブラウザで、または CLI で `curl` と `jq` を使って、ハンドル付きの生の API 呼び出し `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=YOURHANDLE` を使用します。`dnsmichi.dev` の例:

    ```shell
    curl -s 'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=dnsmichi.dev' | jq -c '.handle,.did,.followersCount'
    "dnsmichi.dev"
    "did:plc:orvu3nk4bdy7edgw3bvnk4pm"
    2605
    ```

1. プロフィールビューからユーザーを Starter Pack に追加します（[Issue](https://github.com/bluesky-social/social-app/issues/6104)）。

#### チームメンバーとそのフォロワーをフォローする {#follow-team-members-and-their-followers}

| 名前 | Bluesky ハンドル |
|------|----------------|
| Daniel Helfand | [@dhelfand.bsky.social](https://bsky.app/profile/dhelfand.bsky.social) |
| Fatima Sarah Kalid | [@sugaroverflow.com](https://bsky.app/profile/sugaroverflow.com) |
| John Coghlan | [@coghlan.me](https://bsky.app/profile/coghlan.me) |
| Michael Friedrich | [@dnsmichi.dev](https://bsky.app/profile/dnsmichi.dev) |
| William Arias | [@pywarias.bsky.social](https://bsky.app/profile/pywarias.bsky.social) |
| GitLab ブランドのソーシャルアカウント | [@gitlab.com](https://bsky.app/profile/gitlab.com) |

#### Bluesky スターターパック {#bluesky-starter-packs}

スターターパックは、フォローするユーザーのリストを提供し、フィードでフォローして読む可能性のあるユーザーをすばやく始めるのに役立ちます。

ユーザーは、特定のトピック、コミュニティグループ、イベントなどのスターターパックをプロフィールに作成し、より広いコミュニティと共有できます。

GitLab チームメンバーは、以下のスターターパックの作成とメンテナンスを始めました:

| スターターパック | メンテナー |
|--------------|------------|
| [GitLab Community](https://bsky.app/starter-pack/dnsmichi.dev/3l7t2mtkdmu22) | [@dnsmichi](https://bsky.app/profile/dnsmichi.dev) |
| [GitLab DevRel team](https://bsky.app/starter-pack/dnsmichi.dev/3laofnohynf2o) | [@dnsmichi](https://bsky.app/profile/dnsmichi.dev) |
| [AI/ML](https://bsky.app/starter-pack/dnsmichi.dev/3l7szgjersb2e) | [@dnsmichi](https://bsky.app/profile/dnsmichi.dev) |
| [Platform Engineering](https://bsky.app/starter-pack/bryanross.me/3l7pz6aoenx2s) | [Bryan Ross](https://bsky.app/profile/bryanross.me) |

コミュニティがメンテナンスしているその他のスターターパック:

| スターターパック | メンテナー |
|--------------|------------|
| [DevRel](https://bsky.app/starter-pack/matty.wtf/3l6xheltlof2a) | [Matty Stratton](https://bsky.app/profile/matty.wtf) |
| [DevOps](https://bsky.app/starter-pack/matty.wtf/3l6xh3p7du42o) | [Matty Stratton](https://bsky.app/profile/matty.wtf) |
| [CloudNative](https://bsky.app/starter-pack/justingarrison.com/3kvwk4rncwb2k) | [Justin Garrison](https://bsky.app/profile/justingarrison.com) |
| [The world of open source](https://bsky.app/starter-pack/kelset.dev/3l7vrkvoxh225) | [Lorenzo Sciandra](https://bsky.app/profile/kelset.dev) |
| [Diversify Tech's Starter Pack](https://bsky.app/starter-pack/diversifytech.com/3l7bakgvapc2m) | [Diversify Tech](https://bsky.app/profile/diversifytech.com) |
| [Ruby, Rails and Web](https://bsky.app/starter-pack/julianpinzon.com/3l7zyk5zr6u2m) | [Julián Pinzon](https://bsky.app/profile/julianpinzon.com) |
| [Ruby on Rails](https://bsky.app/starter-pack/joshuawood.net/3kw3olx5gf72m) | [Joshua Wood](https://bsky.app/profile/joshuawood.net) |
| [Python](https://bsky.app/starter-pack/savannah.dev/3l7y3twh7xm2l) | [Savannah Ostrowski](https://bsky.app/profile/savannah.dev) |
| [NLP Researchers](https://bsky.app/starter-pack/mariaa.bsky.social/3la4hhvdgsp2s) | [Maria Antoniak](https://bsky.app/profile/mariaa.bsky.social) |
| [Data](https://bsky.app/starter-pack/chrisalbon.com/3l7teencn4f2r) | [Chris Albon](https://bsky.app/profile/chrisalbon.com) |

完全なリストと Bluesky のスレッドも利用可能ですが、急速に変化しています。_最終更新 2024-11-11、外部 URL。_

- Steven Borrelli による [Bluesky の技術系スターターパック一覧](https://github.com/stevendborrelli/bluesky-tech-starter-packs)
- Dana Woodman による [Bluesky のスターターパックスレッド - 開発、クラウドネイティブ、運用、セキュリティ](https://bsky.app/profile/danawoodman.com/post/3l7yeqhnopp2s)
- Mubashar Iqbal による [Bluesky Directory - 検索機能付きの厳選コレクション](https://blueskydirectory.com/)

#### Bluesky のフォロワーとエンゲージメント {#followers-and-engagements-on-bluesky}

1. チームメンバーや友人に、[スターターパック](/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/#bluesky-starter-packs)への追加を依頼します。
    - ユーザーは、スターターパック内の `Follow all` アクションボタンをクリックする傾向があります。例: @dnsmichi のフォロワー数は、2024 年 10 月下旬にテックコミュニティが Bluesky に移行したとき、3 週間で 200 から 1,200 に成長しました。Michael は DevRel、DevOps、CloudNative のスターターパックに含まれています。
1. 投稿に関わってディスカッションを始め、自分の経験からユーザーの質問を助けます。
1. GitLab に焦点を当てたコンテンツと、一般的なテクノロジーの考察、役立つチュートリアル、ヒント、ミーム、写真とのバランスを取ります。

## コンテンツ {#content}

### コンテンツの共有 {#sharing-content}

LinkedIn、X、Bluesky の投稿画面では、リアルタイムで情報を発信できます。**注**：GitLab のブログ記事やマーケティングサイトへのリンクを共有するときは、必ず UTM トラッキング付きの短縮 URL を作成してください。

- [LinkedIn ウェブアプリ](https://www.linkedin.com/)。新しい投稿を開始し、右下隅の時計アイコンを見つけて [投稿をスケジュール](https://www.linkedin.com/help/linkedin/answer/a1347212/schedule-posts?lang=en)します。
- [X ウェブアプリ](https://x.com/home)。投稿画面では予約投稿もできます。
- Bluesky: アプリにログインしてコンテンツを投稿します。

_2023-07-01:_ Twitter/X はプラットフォーム上のすべてのユーザーに対する [レート制限を発表](https://techcrunch.com/2023/07/01/twitter-imposes-limits-on-the-number-of-tweets-users-can-read-amid-extended-outage/)し、認証済みユーザーのみがツイートを見られるようになりました。これはアクセシビリティの問題を引き起こします: ウェブサイトに埋め込まれたツイートとプレビューは表示されますが、追加のエンゲージメントには Twitter/X アカウントとログインが必要です。Twitter/X によると、これらの制限は一時的なものでしたが、ログイン要件は 2024-11-11 時点でもまだあります。_Twitter/X の URL を内部で共有する際は、誰もがコンテンツにアクセスしてコントリビュートできるよう、常にスクリーンショット/テキストコピーを作成してください。_

### コンテンツソース {#content-sources}

#### ニュースレター {#newsletters}

- [GitLab Community newsletter](https://about.gitlab.com/community/newsletter/)（GitLab、DevOps、クラウド）
- [CloudSecList](https://cloudseclist.com/)（クラウド、セキュリティ）
- [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/)（大手テックと高成長スタートアップ - 有料購読が必要、@dnsmichi に問い合わせ）
  - Gergely Orosz は X でも知見を共有しています。[@GergelyOrosz](https://x.com/GergelyOrosz)を参照してください。他の情報源は [X のリスト](#x-lists)で紹介しています。
- [Last week in AWS](https://www.lastweekinaws.com/)（クラウド）
- [The New Stack](https://thenewstack.io/newsletter/)（クラウドネイティブ、DevOps）
- [allesnurgegloud.com](https://allesnurgecloud.com/)（クラウド、ドイツ語）

#### コミュニティプラットフォーム {#community-platforms}

- [GitLab Forum](https://forum.gitlab.com/) - [ハンドブック](/handbook/marketing/product-and-technical-marketing/developer-advocacy/tools-and-platforms/forum/)
- [Hacker News](https://news.ycombinator.com/)
  - 検索の例: [Rust](https://hn.algolia.com/?dateRange=all&page=0&prefix=false&query=rust&sort=byDate&type=story)
  - Slack: [#hn-mention](https://gitlab.slack.com/archives/CBL93C22D)（内部向け）
- ブログ＆ニュース
  - [InfoQ](https://www.infoq.com/)
  - [The New Stack](https://thenewstack.io/)
  - [GitLab ブログ](https://about.gitlab.com/blog/)

#### その他のコンテンツソース {#other-content-sources}

- GitLab Slack（内部向け）: [#external-comms](https://gitlab.slack.com/archives/CB274TZRR)、[#newswire](https://gitlab.slack.com/archives/CERAPFN7R)、[#competition](https://gitlab.slack.com/archives/C1BBL1V3K)、[#ceo](https://gitlab.slack.com/archives/C3MAZRM8W)

## ソートリーダーシップ戦略 {#thought-leadership-strategy}

この戦略は、インプレッションを増幅し、ソートリーダーシップを構築するのに役立ちます。

- よりアクティブなフォロワーを引きつけ、それによってインプレッション数とエンゲージメントを改善します。
  - ユーザーは LinkedIn であなたをフォローでき、すべての招待を受け入れる必要はありません。ビジネスネットワークを拡大する予定がある場合は、プライベートなメール/電話などのプロフィール詳細が誰とも共有されないようにしてください。
- ユーザーを助け、教育します
- プロフィール統計を分析します
  - 最も多いインプレッション、トップのメディアツイート、最もエンゲージメントの高いツイートの理由
- 興味深いストーリーを共有するユーザーをフォローします
  - そのユーザーがフォローバックする可能性があり、フォロワー数が増えます。
- コメント付きでリツイートし、自分の考えや面白い絵文字を追加します。
  - これを「通常の」リツイートと混ぜます。
- ツイートに関わり、頻繁にいいねし、返信を追加してディスカッションに参加します。
  - 必要に応じて `Thanks for sharing :emoji:` と言います
  - ポジティブな雰囲気を共有します
  - [チームメンバーソーシャルメディアポリシー](/handbook/marketing/team-member-social-media-policy/)に従います
- 批判に耳を傾け、ヘイトスピーチは無視します。
- GitLab の競合他社を批判しないでください。
  - 代わりに、競合他社のコミュニティに関わり、改善方法を学びます。
- フィードバックを製品・エンジニアリングチームに還元します。
- ライブストリーミングやコミュニティコーヒーチャットで新しいアイデアを採用します。
  - コミュニティメンバーをディスカッションに巻き込みます。

例: Chromium のビルド時間に関するディスカッションが、月曜日に [自動スケーリングする Runner を備えた GitLab Self-Managed](https://twitter.com/dnsmichi/status/1351241954349223944)へとつながりました。水曜日には、[YouTube のライブ配信](https://twitter.com/dnsmichi/status/1351944765697363974)で、[#everyonecancontribute cafe](https://www.youtube.com/watch?v=isKaBJ4VT24)の中で試すことにしました。その後、Max が [ブログ記事](https://web.archive.org/web/20240211154203/https://fotoallerlei.com/blog/2020/autoscaling-gitlab-runners-on-hetzner-cloud/)を書きました。

### ソーシャルプロフィールを構築する {#build-your-social-profile}

- 個人的な注記を追加し、ユーザーがあなたの生活の一端を覗けるようにします。食べ物、レジャー活動、または風変わりな習慣など。
- `#allremote` と `#remotework` で感想や考えを共有します。
- 日々の仕事について定期的にツイートします。ハッシュタグ `#LifeAtGitLab` を使って、知見や面白い瞬間を共有します。
- 別のステージ/グループから優れた GitLab 機能を選び、それについて投稿します（ブログ記事、スクリーンショットなど）。
  - Tweet/LinkedIn の URL をリンクして、Slack で賞賛を共有します。
- 面白いものを投稿し、テック関連のストーリーに関連するアニメーション GIF を使います。見たときに笑えるものです。

ブランドアカウントと共有すべき興味深いものを見つけたら、Slack の [#social_media_action](https://gitlab.slack.com/archives/C01AZ9C8Z4G)で共有し、自分でもリツイートしてください。

## ソーシャルキャンペーン {#social-campaigns}

### リリースエバンジェリズム {#release-evangelism}

[GitLab のリリース](https://about.gitlab.com/releases/)は、毎月多くの価値を追加します。開発者として、あなたはそれらが具体的に解決するユースケースやワークフローの強化を知っています。この知識を使って、この新機能があなたに役立つ **理由** を説明してください。

[製品キックオフ](https://about.gitlab.com/direction/kickoff/)は、計画された機能の知見を提供します。私たちは野心的に計画しているため、すべてが計画通りにリリースされる保証はありません。したがって、リリースエバンジェリズムキャンペーンは [リリース日](/handbook/engineering/releases/)前後の直前に行う必要があります。

> **ヒント**: GitLab チームメンバーは [#release-post](https://gitlab.slack.com/archives/C3TRESYPJ) Slack チャンネルにアクセスして、月次リリースブログ記事のアップデートを確認できます。
> より広いコミュニティメンバーは、`gitlab-com/www-gitlab-com repository` で [リリース記事 MR](https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests?label_name%5B%5D=release+post)を確認するか、[DE-Release-Evangelism](https://gitlab.com/gitlab-com/marketing/corporate_marketing/corporate-marketing/-/issues?sort=updated_desc&state=opened&label_name[]=DE-Type::Evangelist)ラベルの付いた Developer Advocate の Issue をフォローできます。

ワークフロー:

- [ワークフローハンドブック](/handbook/marketing/product-and-technical-marketing/developer-advocacy/workflow/)からリンクされている、リリースエバンジェリズムの会計年度エピックを開きます。
- Developer Advocate はリリースブログ記事のドラフトをレビューします。
  - レビューアプリを使用します。
  - リリース日前にマージリクエストにフィードバックと提案を追加します。
  - ソーシャルテキストの例とともに興味深い項目をリリースエバンジェリズムエピックに追加します。
- Developer Advocate は、リリース日にお気に入りの機能を共有および/またはスケジュールします。
  - キャンペーンマネージャーの短縮 URL を使って、リリースエバンジェリズムのインプレッションを追跡します。
  - リリースブログ記事の既存のメディア（画像、動画）を使うか、新しいスクリーンショット/動画を作成します。
  - ドキュメント、またはすでにリリースされている場合はリリース記事のアンカーにリンクします。**レビューアプリには絶対にリンクしないでください。**

ヒント:

- リリース前後の 1 週間にわたって 1〜2 回共有します
  - PTO 中の場合は、後で関わってください。自分の余暇時間に共有をスケジュールしないでください。
- メッセージ形式: `Problem? -> Solution`
- 絵文字と CTA URL を追加します。
- アニメーション GIF や動画は、人々が「ドゥームスクロール」を止めるのに役立ちます。
- PT と CEST の時間帯（午前 9〜11 時 PT）をターゲットにします。

KPI:

- インプレッションとエンゲージメント

#### リリース記事の共有 {#release-post-share}

[ソーシャルカードバリデーター](/handbook/marketing/product-and-technical-marketing/developer-advocacy/social-media/#social-card-validators)を使って、リリースブログ記事のソーシャルプレビューを検証します。プレビューが正しくレンダリングされない、またはその他の理由で読者の注意をより引く必要がある状況があるかもしれません。地味な解決策として、ブラウザのサイズを変更し、機能を一覧表示するサブタイトルを含むヘッダーから [スクリーンショットを撮影](/handbook/tools-and-tips/mac/#taking-screenshots-and-videos)し、その画像をソーシャル共有に添付します。15.1 の例: [Twitter](https://twitter.com/dnsmichi/status/1539646159500853248)、[LinkedIn](https://www.linkedin.com/posts/dnsmichi_it-is-the-22nd-of-the-month-gitlab-activity-6945411563717574656-ZZdr?utm_source=linkedin_share&utm_medium=member_desktop_web)

#### リリースエバンジェリズム Notable Contributor {#release-evangelism-notable-contributor}

月次リリース記事は、コミュニティコントリビューターに [Notable Contributor](https://contributors.gitlab.com/notable-contributors)を授与します。Developer Advocate からの個人的な称賛は、コミュニティエンゲージメントに役立ち、可視性を高めて誰もがコントリビュートしたくなるようにするのに役立ちます。

ワークフロー:

- リリースブログ記事を開きます
- Notable Contributor セクションから [スクリーンショットを作成](/handbook/tools-and-tips/mac/#taking-screenshots-and-videos)します
- 280 文字でソーシャル共有を準備します
  - 機能へのコントリビューションに基づいてパーソナライズされたメッセージを使います
  - GitLab プロフィールに記載されているソーシャルタグ（Twitter、LinkedIn）を使って Notable Contributor をタグ付けします
  - `#EveryoneCanContribute` ハッシュタグを追加します
  - URL に `/#notable-contributor` アンカーを付けてリリースブログ記事を追加します
  - [14.9、LinkedIn](https://www.linkedin.com/posts/dnsmichi_terraform-everyonecancontribute-activity-6912476005810999296-ig8Q)の例: `Shoutout to Timo Furrer for becoming the GitLab 14.9 MVP 🎉 Your work on the #Terraform provider, automating all things GitLab, is invaluable. Thanks for all your contributions! 💜 🦊 #EveryoneCanContribute https://about.gitlab.com/releases/2022/03/22/gitlab-14-9-released/#mvp`
- Notable Contributor の共有を Twitter と LinkedIn に投稿します
  - リリースエバンジェリズム Issue に URL を追加します
- [#ceo Slack チャンネル](https://gitlab.slack.com/archives/C3MAZRM8W)で CEO に Notable Contributor の共有に関わるよう依頼します
  - 提案されるアクション: 再共有/いいね、コントリビューションへの感謝のコメントを追加。
  - 提案テキストの効率的なコピー/ペーストのため、コメントテキストのみを含むコメントを Slack スレッドに追加します。
  - 共有のコメントとエンゲージメントメトリクスを確認します

#### リリースエバンジェリズムの例 {#release-evangelism-examples}

GitLab 14 のハイパフォーマンスな共有例:

- 14.9: Notable Contributor の紹介：[LinkedIn](https://www.linkedin.com/posts/dnsmichi_terraform-everyonecancontribute-activity-6912476005810999296-ig8Q)（3,000+ ビュー、60+ リアクション）
- 14.8: Notable Contributor の紹介：[Twitter](https://twitter.com/dnsmichi/status/1496140144067465227)（8,000 インプレッション、150 エンゲージメント）[LinkedIn](https://www.linkedin.com/posts/dnsmichi_everyonecancontribute-devops-activity-6901905241671835648-X4Vk)（2,500 ビュー、32 リアクション）
- 14.7: Notable Contributor の紹介：[Twitter](https://twitter.com/dnsmichi/status/1484898545849315333)（18,000 インプレッション、600 エンゲージメント）[LinkedIn](https://www.linkedin.com/posts/dnsmichi_everyonecancontribute-community-devops-activity-6890664006277754880-OCJ5)（7,500 ビュー、150 リアクション）
- 14.6: Issue のタイトルでの Markdown のレンダリング：[LinkedIn](https://www.linkedin.com/posts/dnsmichi_yesssss-gitlab-146-allows-to-render-markdown-activity-6879493371191156736-RHCu)（3,000 ビュー、62 リアクション）
- 14.6: Notable Contributor の紹介：[LinkedIn](https://www.linkedin.com/posts/dnsmichi_everyonecancontribute-activity-6879464875018465280-skt5)（1,500 ビュー、30 リアクション）
- 14.5: IaC のセキュリティスキャン：[LinkedIn](https://www.linkedin.com/posts/dnsmichi_security-infrastructureascode-kics-activity-6870082879037173761-kyaQ)（2,300 ビュー、28 リアクション）
- 14.5: CI/CD における exists を使った条件付きインクルード：[Twitter](https://twitter.com/dnsmichi/status/1464279272214958095)（12,000 インプレッション、600 エンゲージメント）
- 14.3: CI/CD における条件付きインクルード：[Twitter](https://twitter.com/dnsmichi/status/1440690461673340933)（21,000 インプレッション、1,800 エンゲージメント）
- 14.2: ステージのない CI/CD パイプライン：[Twitter](https://twitter.com/dnsmichi/status/1429475480030351364)（55,000 インプレッション、1,900 エンゲージメント）と [LinkedIn](https://www.linkedin.com/posts/dnsmichi_async-cicd-pipelines-with-needs-as-job-activity-6835241415748939776-I6kI)（9,000 ビュー、127 リアクション）
- 14.2: Gitpod で MR を開く機能の Notable Contributor の紹介：[Twitter](https://twitter.com/dnsmichi/status/1429469773058936841)（43,000 インプレッション、300 エンゲージメント）[RT-引用ツイート](https://twitter.com/ludmann/status/1429735681513951235)
- 14.2: Markdown のライブプレビュー：[Twitter](https://twitter.com/dnsmichi/status/1429463680182276100)（7,000 インプレッション、300 エンゲージメント）[LinkedIn](https://www.linkedin.com/posts/dnsmichi_wohooooooo-live-markdown-preview-while-typing-activity-6835229767072014336-sDCg)（5,000 ビュー、62 リアクション）
- 14.2: CI/CD の include 文のパラメーター化：[Twitter](https://twitter.com/dnsmichi/status/1429473222098100233)（8,000 インプレッション、400 エンゲージメント）[LinkedIn](https://www.linkedin.com/posts/dnsmichi_you-can-parametrize-cicd-include-statements-activity-6835239058843688960-Xc6v)（800 ビュー、13 リアクション）
- 14.2 @Jira の Issue から @gitlab で直接ブランチを作成？！ぜひ使いたい機能です：[Twitter](https://twitter.com/olearycrew/status/1429899257700618249)（15,000 インプレッション、900 エンゲージメント）
- 14.2 ご覧ください。GitLab プロフィールに代名詞と名前の発音の両方が追加されました：[Twitter](https://twitter.com/olearycrew/status/1429459101294157829)（5,000 インプレッション、150 エンゲージメント）
- 14.1: MR のステータスチェック用の外部 API：[Twitter](https://twitter.com/dnsmichi/status/1418271636722274307)（8,000 インプレッション、500 エンゲージメント）
- 14.1: Helm Charts リポジトリ：[LinkedIn](https://www.linkedin.com/posts/dnsmichi_cloudnative-helm-activity-6823949221377388544-9spE)（1,100 ビュー、17 リアクション）
- 14.1: Kubernetes クラスターのイメージスキャン：[LinkedIn](https://www.linkedin.com/posts/dnsmichi_kubernetes-activity-6823916460750974976-FJEc)（2,500 ビュー、27 リアクション）
- 14.0: パイプラインエディター：[Twitter](https://twitter.com/dnsmichi/status/1407359717282828298)（38,000 インプレッション、1,400 エンゲージメント）
- 14.0: GitLab のコンテナスキャンで @AquaSecTeam の Trivy を使用：[Twitter](https://twitter.com/olearycrew/status/1407358974601707520)（7,000 インプレッション、100 エンゲージメント）
- 14.0: Terraform モジュールレジストリの導入：[Twitter](https://twitter.com/sarki247/status/1407995667121901568)（4,200 インプレッション、55 エンゲージメント）
- 14.0: Helm 3 を使うクラスター管理プロジェクトテンプレート：[Twitter](https://twitter.com/sarki247/status/1408056830551601159)（2,000 インプレッション、64 エンゲージメント）

過去の例:

- [13.12: 条件に基づく動的な CI/CD 変数（Twitter）](https://twitter.com/dnsmichi/status/1396129739622998022)（23,000 インプレッション、2,300 エンゲージメント）
- [13.11: 13.11 を紹介し、13.12 を予告する連続ツイート](https://twitter.com/dnsmichi/status/1395686623132758017)（32,000 インプレッション）
- [13.10: CI/CD 変数のネスト（Twitter）](https://twitter.com/dnsmichi/status/1383014333500813322)（18,000 インプレッション、1,100 エンゲージメント）[LinkedIn](https://www.linkedin.com/posts/dnsmichi_gitlab-1310-allows-to-nest-cicd-variables-activity-6787693633425424384-WelD)（2,300 ビュー、35 リアクション）
- [13.10: 子パイプラインのトリガーでの CI/CD ジョブの並列実行（Twitter）](https://twitter.com/dnsmichi/status/1382351735960797184)（13,000 インプレッション、700 エンゲージメント）[LinkedIn](https://www.linkedin.com/posts/dnsmichi_parallel-cicd-job-execution-in-gitlab-improves-activity-6788117887266652160-hNIV)（1,100 ビュー、25 リアクション）
- [13.9: 展開された CI/CD 設定（Twitter）](https://twitter.com/dnsmichi/status/1363879804785803268)（5,000 インプレッション、400 エンゲージメント）
- [13.9: .NET 5.0 での SAST](https://www.linkedin.com/posts/dnsmichi_gitlab-dotnet-activity-6772576735876714496-noR_)（1,600 ビュー、43 リアクション）
- [13.8: CI パイプラインエディター（LinkedIn）](https://www.linkedin.com/posts/dnsmichi_best-release-ever-gitlab-inc138-is-here-activity-6758427487870451712-TttR)（5,000 ビュー、10 コメント、316 リアクション、15 再共有）
- [13.8: MR ウィジェットでの CI/CD ジョブアーティファクトのダウンロード（LinkedIn）](https://www.linkedin.com/posts/dnsmichi_gitlab-activity-6758714643964805120-9Yyd)（800 ビュー、14 リアクション）
- [13.7: マージリクエストのレビュアー（LinkedIn）](https://www.linkedin.com/posts/dnsmichi_gitlab-devops-productivity-activity-6756907989321433088-TRW9)（500 ビュー、16 リアクション）
- [13.7: CI/CD ジョブログ内でレンダリングされる URL（LinkedIn）](https://www.linkedin.com/posts/dnsmichi_everyonecancontribute-activity-6723982784492273664-cwg0)（4,800 ビュー、350 リアクション、12 コメント）
- [13.6: VS Code の GitLab ワークフロー（Twitter）](https://twitter.com/dnsmichi/status/1336362663107063808)（16,000 インプレッション、700 エンゲージメント）
- [13.5: グループ Wiki（Twitter）](https://twitter.com/dnsmichi/status/1319656105249820672)（18,000 インプレッション、600 エンゲージメント）
- [13.4: パイプライン効率化のドキュメント（LinkedIn）](https://www.linkedin.com/posts/dnsmichi_on-a-personal-note-my-first-larger-contribution-activity-6714235003447853056-Kkv4)（2,100 ビュー、49 リアクション）
- [13.3: KubeCon の Kubernetes 関連の予告](https://twitter.com/dnsmichi/status/1296051268448915456)（18,000 インプレッション、500 エンゲージメント）
- [13.3: CI/CD ジョブの並列実行によるマトリックスビルド（LinkedIn）](https://www.linkedin.com/posts/dnsmichi_gitlab-development-cicd-activity-6702933595721351168-c-nV)（2,400 ビュー、49 リアクション）
- [13.1: 個別の CI/CD ジョブアーティファクトレポート（LinkedIn）](https://www.linkedin.com/posts/dnsmichi_gitlab-cicd-development-activity-6683033972479451136-VNVL)（700 ビュー、16 リアクション）

#### より広いコミュニティの参加が推奨されます {#wider-community-involvement-is-encouraged}

- [Discord](https://discord.gg/gitlab)の GitLab heroes に、お気に入りの今後の機能をソーシャルで共有するよう依頼します。
- ヒントとベストプラクティスのためにこのハンドブック URL を含め、レビューアプリ付きのリリース MR を共有します。

### リリース記事の機能をレビューする {#review-features-for-release-posts}

Developer Advocate は、毎月 18 日前後のリリース前に、エンドユーザーの視点に立ってリリースブログ記事の項目をレビューする手助けをします。レビューには以下が含まれます:

- 機能の説明と、解決される問題/ユースケースの明確化。
- 機能を主要機能として取り上げることを提案。
- 大きな影響を与える、または欠けている追加項目を Changelog から追加。

最初のパイロット実験は、私たちの [Verify 製品グループ](/handbook/product/categories/#verify-stage)とともに、[2021 年 8 月の GitLab 14.2](https://gitlab.com/gitlab-org/verify-stage/-/issues/97#note_664350725)に向けて開始しました。DRI は @jreporter（Group Manager, Product）と @dnsmichi（DE stable counterpart）でした。

### 製品フィードバック {#product-feedback}

ユーザーリサーチキャンペーンやプロジェクト Issue でのフィードバックに加えて、私たちはソーシャルメディアでフィードバックや興味深いアイデアをよく目にします。ユーザーが私たちのブランドアカウント `@gitlab` をタグ付けする場合もあれば、別のシナリオでは `gitlab` を検索して発見する場合もあります。

これを `If there would be one feature you could add, what would it be?` のような直接的な質問に変えることで、ステークホルダーを特定し、より直接的なフィードバックループを促進するのに役立ちます。

この取り組みには、製品・エンジニアリング、ソーシャル、DE チーム間のクロスチームコラボレーションが必要です。割り当てられた DE DRI は [Michael Friedrich](https://gitlab.com/dnsmichi)です。

ワークフロー:

- 新しい DE リクエスト Issue を作成します
- トピック/スコープを定義します
- ソーシャル向けのメッセージを最大 280 文字で提案します
- ソーシャル共有をスケジュールして文書化します
- 反応がないか、ソーシャル共有を監視します
- 特定の反応を Slack の #product に移動します

第 2 イテレーション: これをリクエストフォーム付きのセルフサービスにし、Slack または同様の場所で自動化された応答収集/更新を行います。

KPI:

- エンゲージメント数
- 更新/作成された Issue

### チームエバンジェリズム {#team-evangelism}

良いフィードバックでも、回答に追加の専門家が必要な場合でも、ソーシャル共有を製品チャンネルに移動します。GitLab チームメンバーをタグ付けし、会話から恩恵を受けられる場合は、ソーシャルメディアで応答/議論するよう促します。白熱した議論については、ソーシャルメディア DRI の小さなグループ内に留めます。

質問が来た場合や、より多くの専門家を巻き込む場合、Developer Advocate は Slack の [#developer-advocacy](https://gitlab.slack.com/archives/CMELFQS4B)で手助けできます。

#### リリース管理 {#release-management}

[GitLab 12.9](https://about.gitlab.com/releases/2020/03/22/gitlab-12-9-released/)のツイート例:

- 良いタイトルを選び、誰もが新しいリリースの作成を試みるよう促します: `Have you created your first release through the in @gitlab yet? Let's do this!`
- デモ環境に移動し、ガイドステップを含む 1〜4 枚のスクリーンショットを作成します（ミニチュートリアルにします）
- リリースブログ記事への URL を含めるべきです
- ユーザー名の前に @ を付けて @gitlab をメンションします
- ハッシュタグ `#gitlab #releasemanagement` を使います

#### パッケージ {#package}

[レジストリのオープンソース化](https://about.gitlab.com/blog/2020/03/30/new-features-to-core/)のツイート例:

- ユーザーが自分のユースケースを解決するよう促す、かっこいいタイトルを選びます: `Unstable npm mirrors no more: @gitlab got you covered - the NPM registry will be open sourced.`
- デモ環境に移動し、ガイドステップを含む 1〜4 枚のスクリーンショットを作成します（ミニチュートリアルにします）
- リリースブログ記事への URL を含めるべきです
- ユーザー名の前に @ を付けて @gitlab をメンションします
- ハッシュタグ `#gitlab #packages #registry` を使います
