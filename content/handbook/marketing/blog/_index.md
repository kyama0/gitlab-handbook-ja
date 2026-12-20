---
title: "ブログハンドブック"
description: "GitLab Blog への投稿提案と公開について知っておくべきすべての情報。"
upstream_path: "/handbook/marketing/blog/"
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
translated_at: "2026-12-12T07:56:54+09:00"
translator: codex
stale: false
lastmod: "2026-12-09T10:47:21-05:00"
---

GitLab Blog ハンドブックへようこそ！[GitLab Blog](https://about.gitlab.com/blog/) は Content Marketing チームが管理しています。ブログのマネージングエディターは Sandra Gittlen（@sgittlen）です。

## ブログ記事とは？

GitLab のブログ記事は主に、オーディエンス（[DevSecOps プロフェッショナル](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/roles-personas/user-personas/)）に役立つ情報を共有することを目的としています。ブログ記事を提案・執筆する際は、読者にどのような価値を届けられるかを常に意識してください。社内向けの色合いが強い内容や個人的なエッセイに近い内容は、公式ブログには適さない可能性が高いです（ご自身の LinkedIn ページで公開するには良い題材かもしれません）。

ブログ記事は以下のカテゴリーに分類されます。

- 技術チュートリアル／ハウツー
- 視点／ソートリーダーシップ
- 機能・ケイパビリティの紹介
- オープンソースコミュニティ
- 顧客導入事例／インタビュー
- 会社からの発表（Executive Comms チームと連携して作成）
- 機能や変更などのお知らせ
- パートナーシップ／アライアンスを紹介するゲストブログ

## 誰が GitLab Blog にコンテンツを公開できるか？

[GitLab では誰もが貢献できます](/handbook/company/mission/#mission)。ブログにおいても、皆さんからの企画提案、アイデア、ドラフトを大いに歓迎しています。ただし、[メインブログ](https://about.gitlab.com/blog/)は GitLab の公式な発信チャネルの 1 つであるため、企業としての GitLab と製品としての GitLab の双方を正確に表現しているか、公開前に慎重な審査を行う必要があります。Blog Managing Editor および Director of Global Content Marketing が[公式 GitLab ブログの直接責任者（DRI）](/handbook/people-group/directly-responsible-individuals/)として、この責任を担っています。

GitLab Blog についてご質問がある場合は、[sgittlen@gitlab.com](mailto:sgittlen@gitlab.com) までご連絡ください。

## ブログのアイデアを提案する方法 - 新プロセス {#how-to-suggest-a-blog-post}

ブログのアイデアを提案するには、[ブログ投稿テンプレート](https://gitlab.com/gitlab-com/marketing/brand-product-marketing/content-strategy-and-ops/blog/-/issues/new?issuable_template=blog-post-submission)を使って Issue を作成してください。

アイデアを提出する際は以下の点に留意してください:

- テンプレート内のすべての質問に回答してください。いただいた回答をもとにアイデアへのフィードバックを行います。
- 公開希望日の遅くとも 2 週間前までにアイデアを提出してください。
- コーポレート／広報関連の依頼や急ぎのブログ記事については、Issue を起票した上で @sgittlen まで直接ご連絡ください。

**注:** 誤字の報告や修正依頼も、[ブログ投稿テンプレート](https://gitlab.com/gitlab-com/marketing/brand-product-marketing/content-strategy-and-ops/blog/-/issues/new?issuable_template=blog-post-submission)から Blog チームへ連絡できます。

ブログ編集者が企画案（ピッチ）をレビューし、a) 記事化を承認する、b) 改善案を提案する、c) ブログに適さない理由を説明した上で別の発信方法を提案する、のいずれかの対応を行います。

### 社外からの寄稿

**注:** GitLab では、事前の企画相談がないブログ原稿の持ち込みは受け付けていません。GitLab パートナーの方でブログ記事の企画を提案したい場合は、[sgittlen@gitlab.com までメール](mailto:sgittlen@gitlab.com)でお問い合わせください。GitLab コミュニティメンバーの方で企画を提案したい場合は、[contributors@gitlab.com までメール](mailto:contributors@gitlab.com)でお問い合わせください。なお、企画提案の段階では原稿のドラフトを送らないでください。

企画内容は GitLab Blog および読者に関連するものである必要があり、以下の情報を含めてください:

- どのようなテーマのブログ記事ですか？できるだけ具体的に記載してください。
- 以下のうち、記事の内容に最も近いものはどれですか？（少なくとも 1 つにチェックを入れてください）

- [ ] 機能／ケイパビリティの活用方法に関するチュートリアル／ハウツー
- [ ] GitLab プラットフォームの活用に関するベストプラクティス
- [ ] オープンソースコミュニティと GitLab
- [ ] パートナー／アライアンス連携
- [ ] その他 — 具体的に説明してください

**すべての企画案および提出原稿は、GitLab チームメンバーによる審査・レビューを受けます。**

ブログ編集者向けメモ: 外部寄稿の記事の冒頭には、以下の 2 文を追加してください。

***編集者注: GitLab Blog では随時、コミュニティメンバーに寄稿をお願いしています。共に記事をつくり上げてくださった [entity name] に感謝いたします。***

社外からの寄稿には [External Blog Submissions Terms](https://about.gitlab.com/externalblogsubmissionsterms/) が適用されます。GitLab へ原稿や素材を提出する前に、本規約をお読みの上、内容に同意してください。

## アイデア承認後にブログのドラフトを提出する方法

**ブログの企画が承認されたら、**執筆者は以下のいずれかの方法でドラフトを提出します:

- GitLab のマージリクエストで提出する。[Web IDE から提出する手順](/handbook/marketing/digital-experience/decap-cms/#creating-a-blog-post-using-the-web-ide)を注意深く確認し、そのとおりに進めてください。不明点があれば @sgittlen に連絡してください。

- Google Docs 用の[ブログ投稿テンプレート](https://docs.google.com/document/d/1iWk0a5T14dG5fvIxvG4doqqRxx0pyv3ej_aMDqYXjgA/template/preview)（Google ドキュメント）を使って執筆・提出し、その Google ドキュメントのリンクを必ず Issue に記載する。**Blog チームが原稿を受理するには、テンプレートの全項目が記入されている必要があります。**必要な承認と事前レビューをすべて終え、編集に入れる状態になったら、Issue 上で @sgittlen にメンションしてコメントにドキュメントのリンクを記載し、Google ドキュメントを共有します。**注:** 画像はすべて Google ドキュメントの本文内にインラインで挿入してください。

**注:** 現在、すべてのブログ原稿には **CTA（call to action）**の設定が必須となっており、ドラフト用テンプレート内でも記入が求められます。CTA とは、記事を読み終えた読者に次にとってほしいアクションのことです（関連ページで詳細を見る、トライアルに申し込む、ウェビナーに登録する、デモを見るなど）。設定された CTA はブログ全体のメトリクスの一部として計測されます。

いずれの方法で提出する場合も、必ず @sgittlen にメンションしてください。

**Blog チームのレビューおよび承認なしにブログを公開することはできません。**

## MR のフロントマターガイド {#guide-to-the-frontmatter-in-the-mr}

MR には以下のフロントマターを記載します。各フィールドの角括弧内の案内を参照してください。

```text
---
seo:
  config:
    noIndex: false
title: [headline - no more than 60 characters]
description: [meta description/summary - no more than 155 characters]
authors:
  - [first name, last name - no more than two authors]
heroImage: [editor will choose, leave blank]
date: [expected publication date or current date, format 2026-07-11]
category: [choose one from: ai, community, perspectives, platform, product-news, security, threat-research]
tags: [editor will choose, leave blank]
featured: false
slug: [short version of headline such as gitlab-duo-introduced]
template: BlogPost
---
```

## ブログの編集プロセス

Blog チームは、Issue と Google ドキュメントを使って、執筆者に最初の編集/質問を伝えます。その後、Blog チームはブログを CMS に入れ、必要に応じてプレビューリンクを執筆者/DRI と共有します。注: ブログは Contentful から公開されます。

公開後に変更が必要な場合、執筆者は Slack 経由で Blog チームに連絡して変更を説明するか、公開ページの一番下に移動して「edit this page」をクリックして MR を提出します。これにより MR が開始されます。

Blog チームは、公開されるとブログの URL を執筆者と共有します。

ブログ投稿の公開は、編集カレンダーに従って行われます。ただし、緊急のブログに基づいて変更される場合があります。Blog チームは、想定される公開日について執筆者を最新の状態に保ちます。

### 法務レビュープロセス

一部のブログ記事は、[公開資料の法務レビュープロセス／SAFE プログラム](/handbook/legal/materials-legal-review-process/)に基づき、法務チームのレビューを受ける必要があります。執筆者の責任において、Google ドキュメントを Blog チームへ共有する前に SAFE ガイドラインを確認し、Legal の承認を取得してください。この手続きには時間がかかる場合があるため、余裕をもって公開希望日を設定してください。

GitLab には行動重視（bias for action）の文化があり、Blog チームも例外ではありません。しかし、GitLab Blog は社外に公開される公式アセットであり、会社を代表するものです。そのため、記事に含まれる情報に懸念や疑問がある場合、Blog チームには潜在的なリスクを軽減するため、Legal、Corporate Communications、Partner Marketing、CMO などのレビューが完了するまで公開を保留する権限があります。

詳細は[ハンドブックの SAFE ガイドラインのページ](/handbook/legal/safe-framework/)を確認し、[公開資料の法務レビュープロセス](/handbook/legal/materials-legal-review-process/)に従ってください。

## 公開済みブログへの変更を提案する方法

- GitLab 社内から公開済みブログの変更を提案する場合は、変更内容を URL とともに Slack の `#content` チャンネルに投稿して @sgittlen をタグ付けするか、Slack で @sgittlen に直接連絡してください。公開済みページの URL を Glean に貼り付け、ページを更新して提案内容を含む MR を作成するよう依頼することもできます。その際は、レビュー担当として MR に @sgittlen をタグ付けするよう Glean に指示してください。

- GitLab の外部の方は、提案する変更の詳細を添えて Sandra Gittlen（`sgittlen@gitlab.com`）にメールするか、または公開ページの一番下に移動して「Edit this page」をクリックして必要な変更を含む MR を作成してください。これにより MR が開始されます。

## Blog チームとのコミュニケーション

チャットチャンネル:

- 質問には `#content` を使う（@sgittlen もタグ付けする）
- 最近公開された記事に関する更新を見るには `#content-updates` を使う
- Slack で @sgittlen に直接連絡する

## その他の関連ページ

- [編集スタイルガイド](/handbook/marketing/product-and-technical-marketing/content/editorial-team/)
- [ブランドガイドライン](https://design.gitlab.com/)
- [月次リリース投稿](https://docs.gitlab.com/development/documentation/release_notes/)

## ブログを執筆する際の留意事項

### ブログ執筆者向けの Diversity, Inclusion, and Belonging（DIB）チェックリスト {#diversity-inclusion-and-belonging-dib-checklist-for-blog-writers}

ブログのコンテンツが、多様性・インクルージョン・帰属意識（DIB）という GitLab のバリューを体現していることは非常に重要です。すべての項目が個々の記事に当てはまるとは限りませんが、執筆プロセス全体を通じて意識しておきたい大切な価値観とプラクティスです。ブログ編集チームでも確認に努めていますが、最初からこれらを念頭に置いて執筆されるのが理想です。疑問があれば、編集チームや [DIB チーム](/handbook/company/culture/inclusion/)のメンバーにいつでもメンションしてください！

#### インクルーシブなライティング

- 短く簡潔な文を心がけましょう。一文を短く明快にすることで、読者が内容を追いやすくなります。
- 専門用語（ジャーゴン）の多用は避け、どうしても使う必要がある場合は初出時に意味を説明しましょう。
- GitLab はグローバルなコミュニティを持つグローバルチームです。地域固有の比喩表現を控え、米国中心の視点に偏らないよう、世界中の読者を意識して書きましょう。
- [インクルーシブな言葉遣い](/handbook/company/culture/inclusion/#inclusive-language)になっていますか？
- 記事内で引用・言及するすべての人物について、本人が[希望する代名詞（pronouns）](/handbook/people-group/orientation-identity/#how-do-i-know-which-pronouns-to-use)を使用していますか？ヒント: 希望する代名詞がわからない場合は、本人に直接確認してください。[チームページのプロフィール](https://gitlab.com/close-modal)や Slack のプロフィールにも記載されているはずです。

#### その他の DIB ライティングのヒント

- 記事に偏見（バイアス）が含まれていませんか？誰にでも無意識のバイアス（アンコンシャスバイアス）はあります。[DIB ハンドブックページの無意識のバイアス一覧](/handbook/company/culture/inclusion/unconscious-bias)を確認し、自身のバイアスに気づき対処する方法を実践しましょう。
- それでも判断に迷う点がある場合は、ブログ用 Issue 内で編集チームリードの @sgittlen や該当する [Team Member Resource Group（TMRG）](/handbook/company/culture/inclusion/tmrg-tmag/)のリードにメンションするか、<diversityinclusionandbelonging@gitlab.com> までメールでお気軽にご相談ください。

### ブログのカテゴリーとタグ

#### カテゴリー {#categories}

記事ごとに以下のカテゴリーの中から **1 つだけ**を使用してください。
大文字・小文字やスペルなどを**一切変更しないでください**。
変更してしまうと意図せず別のカテゴリーが新規作成されてしまいます。

どのカテゴリーに該当するか判断できない場合は、MR に仮の値を入れ、レビュアー宛てのコメントでその旨を伝えてください。

- ai
- community
- perspectives
- platform
- product-news
- security
- threat-research

#### タグ

これらは、読者が特定の主題に関心がある場合に、類似の投稿を見つけるのに役立つように含まれています。タグは各ブログ投稿の下部に表示され、タグをクリックすると、指定されたタグを持つすべての投稿を表示できる特定の `/blog/tags/specific-tag` に移動します。

タグは最大 3 個まで含められ、カンマで区切ります。以下のリストのタグのみを含め、大文字小文字が区別されることに注意してください。

- agile
- ai
- automotive
- AWS
- bug bounty
- CI/CD
- cloud native
- code review
- collaboration
- contributors
- customers
- design
- developer survey
- DevSecOps
- DevSecOps platform
- embedded development
- education (articles about the education sector)
- events
- features
- financial services
- frontend
- git
- GitOps
- GKE
- google
- growth
- inside GitLab
- integrations
- kubernetes
- news
- open source
- partners
- patch releases
- performance
- product
- production
- public sector
- releases
- remote work
- research
- security
- security releases
- security research
- solutions architecture
- startups
- testing
- tutorial
- UI
- user stories
- UX
- webcast
- workflow
- zero trust

### メディアの埋め込み

[ビデオを含める手順](/handbook/marketing/digital-experience/decap-cms/#creating-a-blog-post-using-the-web-ide)。

### コードブロックの追加 {#adding-code-blocks}

[コードブロックを追加する手順](/handbook/marketing/digital-experience/decap-cms/#creating-a-blog-post-using-the-web-ide)。

#### Mermaid チャート

[mermaid チャートを MR に埋め込む方法](https://gitlab.com/gitlab-com/marketing/digital-experience/gitlab-blog/-/merge_requests/211#usage-notes)。チャートが正しくレンダリングされない原因となるニュアンスがあるので、ぜひ読んでください。

#### 画像の準備 {#preparing-images}

- オリジナルのカバー画像を作成する場合、あらゆるディスプレイで最適な画質になるよう、サイズは 1800px x 945px にしてください。
- すべての画像は 1MB 未満を目安にしてください。PNG よりも JPEG のほうがファイルサイズを抑えやすいため、可能な限り JPEG を使用してください。
- Mac のプレビュー（Preview）でリサイズするには、`Tools` > `Adjust size` を開き、`Resolution` 欄の数値を調整します。`OK` をクリックして確定する前に、変更後の推定ファイルサイズを確認できます。
- 記事内の画像の横幅はすべて揃えてください。

#### スクリーンショット

技術解説やチュートリアル記事では、[コードブロック](#adding-code-blocks)やスクリーンショットを使って具体例を示してください。例示には一貫性を持たせましょう。たとえば手順の説明に汎用 URL として `domain.com` を使った場合は、記事全体を通して `domain.com` に統一してください。

- 静止画像は、概念の図解、ダイアグラムや UI 要素の提示、読者の視覚的な案内のために使用します。
- コマンドや設定内容を画像で貼り付けるのは避けてください（読者がコピー＆ペーストできなくなるため）。
- 時間経過や複数ステップにわたる操作を示す必要がある場合はアニメーション GIF を控えめに使用しても構いませんが、テキストによる説明や手順の代わりにしないでください。
- スクリーンショットでは、画面の該当箇所だけを切り出してわかりやすく示してください。Nimbus Screenshot（ブラウザ拡張機能）、Mac のスクリーンショット機能、Windows の Snipping Tool、Ubuntu の Screenshot Tool などの便利なツールが活用できます。

**セキュリティ上の重要事項:** 実際のトークンや認証情報を使用して個人情報や機密情報を公開してしまわないよう十分注意してください。代わりに `[project's CI token]` のようなダミーのプレースホルダーを使用するか、スクリーンショットに写り込む場合はぼかし処理を入れてください。

#### ツイートや Instagram 投稿の埋め込み

[ソーシャルメディアからの投稿を埋め込む手順については Markdown ガイドを参照してください](https://about.gitlab.com/community/markdown-guide-middleman/#embed-tweets)。

#### GIF の作成

アニメーション GIF は、この種のリソースがあれば理解しやすくなるような、短い動的プロセスを図示するのに非常に役立ちます。
アニメーション GIF を作成する方法はいくつかありますが、その 1 つが Mac 向けの軽量アプリ [Giphy Capture] を使うことです。

ファイルサイズの大きい GIF は避けてください。インターネット接続が悪いユーザーにとって読み込みが困難になります。そのような場合は、GIF を小さな断片に切り分けるか、ビデオを録画するか、連続した画像を使ってください。

### CMS での `Author` エントリーの作成

CMS で `Author` エントリーを **作成する際** の一連の推奨事項を以下に示します。

- `Name` フィールド
    これは必須フィールドです。また、一意のフィールドでもあります。

    1. 執筆者の名前は、合成名を含め、姓名のみの組み合わせにすべきです。このフィールドに職務の説明（これには `Role` フィールドを使ってください）や英数字の組み合わせを追加しないでください。
    1. 共著者なし（例: `/authors/<author1>-<author2>`）。複数の単独の執筆者をブログ投稿に追加できます。個々の執筆者を作成し、それから一対多の関係として他のコンテンツタイプにそれら全員を追加すべきです。
    1. 上記と同様、単一のブログ投稿に複数の執筆者なし（例: `/authors/<author1>-<author2>-<author3>-and-<author4>`）。

- `Role` フィールド

    現在の役職または職務の説明。

- `Bio` フィールド

    執筆者の経歴。

- `GitLab handle` フィールド

    執筆者の GitLab ユーザー名（小文字形式）に対応します。このフィールドは一意である必要があります。

- `Social media handles` フィールド

    ソーシャルメディアのハンドル用の任意フィールド。

### 著者ページに役割や肩書きを追加する

GitLab ブログには、過去の寄稿者も現在の寄稿者も、それぞれ自分の著者ページがあり、執筆した記事からリンクされています。例として [John Coghlan の著者ページ](https://about.gitlab.com/blog/authors/john-coghlan/)を参照してください。自分の役割や肩書きを著者ページに表示したい場合は、`about-gitlab-com` プロジェクトにマージリクエストを作成して追加できます。

最も手早い方法は、AI アシスタントに変更を依頼することです。

1. 以下のプロンプトを Glean または GitLab にアクセスできる別の AI アシスタントにコピーします。このプロンプトは [Glean ライブラリ](https://app.glean.com/library/b21bbfd5007b481393cc88c1c87d937e)にも保存されています。
1. プレースホルダーを自分のフルネームと、表示したい役割または肩書きの正確な表記に置き換えます。著者ページの URL が分かれば、それも追加します。
1. アシスタントが `content/en-us/blog/authors/` から自分の著者ファイルを見つけ、役割を追加して MR を作成します。
1. Blog Managing Editor（@sgittlen）が MR のレビュアーに割り当てられます。承認後、同編集者がマージすると変更が公開されます。

著者ファイルを確実に特定できない場合や、役割の記載がない、あるいは不明確な場合、アシスタントは作業を止め、編集前に依頼者に確認します。質問は @sgittlen に連絡してください。

<details>
<summary>ブログの著者ページに役割を追加するためのプロンプト</summary>

```text
Update a GitLab blog author page and open a merge request for review.

Author: [author’s full name]
Role to display: [exact approved role/title]
(Optional: author page URL, if known: [URL])

Work in `gitlab-com/marketing/digital-experience/about-gitlab-com`.

Find the author’s YAML file under `content/en-us/blog/authors/`, confirm it is the correct profile, and inspect its structure/schema. Add or update the role as `content.role`, preserving all existing content and formatting. Do not edit a team-member profile or unrelated files.

Starting from the latest `main`, create a focused branch, make only this change, validate the YAML and diff, and run a relevant project check if available. Commit and push the branch, then open an MR targeting `main` with a clear title, the author page route, and validation results in the description.

Mention `@sgittlen` in the MR description and set Sandra Gittlen as the actual Reviewer. Verify the selected account is Sandra’s (`sgittlen@gitlab.com`; the username may display as `Sgittlen`). A mention alone is not reviewer assignment. Leave the MR open; do not merge it.

If you cannot confidently identify the correct author file or the requested role is missing/ambiguous, stop and ask me before editing. Check for an existing MR for the same change to avoid creating a duplicate. When finished, report the changed file, commit, checks run, MR link, and confirm whether Sandra is assigned as reviewer.
```

</details>

## CMS でのブログ投稿のローカライズ

英語以外の言語でブログ投稿を公開できます。現在、以下の言語をサポートしています。

| 言語 | URL 構造|
|---------|----------|
| French |`/fr-fr/blog/YEAR/MONTH/DAY/Title/` |
| German |`/de-de/blog/YEAR/MONTH/DAY/Title/` |
| Japanese |`/ja-jp/blog/YEAR/MONTH/DAY/Title/` |

詳細については、GitLab localization チームに連絡してください。

### 翻訳の開始方法

ブログ記事の翻訳依頼は簡単です。以下の手順で進めてください:

1. Localization プロジェクトで翻訳リクエスト Issue を作成します。ヒント: ブログ記事の公開 URL と Contentful エントリーへの直リンクを記載しておくと、進捗追跡がとてもスムーズになります。
2. Argo が英語のブログ記事を JSON としてエクスポートし、翻訳済みの JSON を Contentful に再インポートします。レビュー可能な状態になると Issue 上でメンションが届きます。
3. Contentful で該当ブログ記事のエントリーを開き、翻訳されたコンテンツをレビューします。
4. 翻訳版記事の公開について @sgittlen と調整します。
5. 公開後、about.gitlab.com/blog/ 上で意図どおり表示・動作していることを必ず確認します。
6. 翻訳されたブログ記事を Slack で共有してお祝いしましょう。

翻訳リクエストの作成から本番公開までの一連の流れを解説する動画ウォークスルーは以下のとおりです。

- 以下を実演する動画は近日公開予定
- Issue の作成
- Argo でのラウンドトリップ（エクスポート・インポート）
- Contentful への翻訳反映
- 翻訳のレビュー
- ライブプレビュー／言語切り替え
- 公開

### 英語ブログ記事をローカライズする際の注意点

英語ブログ記事をローカライズする際に気をつけるべき点:

- slug（スラッグ）は変更しないでください！

### 管理・整理用のタグ

- 翻訳作業中の記事には「translation-in-progress」ラベルを付与してください。これにより、翻訳・レビュー進行中のブログ記事を Contentful 上で簡単に見つけられます。
- 翻訳対象言語のロケールラベルを適切に付け外ししてください。
| タグ | 定義 | 使い方 |
|----|----|----|
| translation-in-progress | ブログ記事が現在翻訳・レビュー中であることを示す | 翻訳リクエスト起票時に付与し、記事公開時に削除する |
| language_de-DE | ドイツ語のエントリーを示す | ドイツ語に翻訳されたブログ記事に付与する |
| language_fr-FR | フランス語のエントリーを示す | フランス語に翻訳されたブログ記事に付与する |
| language_ja-JP | 日本語のエントリーを示す | 日本語に翻訳されたブログ記事に付与する |
