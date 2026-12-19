---
title: ツールとヒント
simple_list: true
upstream_path: /handbook/tools-and-tips/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
translated_at: "2026-12-12T07:53:35+09:00"
translator: codex
stale: false
lastmod: "2026-12-09T14:26:07-05:00"
---

## 概要 {#overview}

このページでは、GitLab での仕事や、私たちが使うさまざまなツールの活用に役立つヒントを紹介します。

## GitLab のヒント {#gitlab-tips}

### GitLab プロフィール {#gitlab-profile}

オンボーディング中に GitLab.com のプロフィールを記入し、役職が変わったら最新の状態に更新してください。これは[チームメンバーのプロフィールを記入する](/handbook/communication/#complete-your-team-member-profiles)作業の一環です。

[GitLab.com のプロフィール設定](https://gitlab.com/-/user_settings/profile)を開き、次のフィールドを記入します。

- **フルネーム。** 他のチームメンバーが誰のプロフィールかを確認できるよう、フルネームを入力します。
- **プロフィール写真。** チームメンバーが見てすぐにわかるように、顔がはっきり写った写真を追加します。
- **組織。** `GitLab` と入力します。
- **役職。** GitLab での現在の役職を入力します。
- **非公開プロフィール。** このチェックボックスはオフのままにします。
- **代名詞（任意）。** 共有したい場合は、自分の代名詞を追加します。
- **発音（任意）。** 名前の発音ガイドを追加します。たとえば、Michael Friedrich の英語での発音は `MY-kul FREED-rick` です。

**プロフィール設定を更新** を選択して変更を保存します。その他のプロフィール設定については、[GitLab のプロフィールのドキュメント](https://docs.gitlab.com/user/profile/)を参照してください。

### GitLab.com でのユーザー名の変更 {#change-your-username-at-gitlabcom}

GitLab は、数値の **ユーザー ID** で各アカウントを識別します。ユーザー名を変更してもユーザー ID は変わらないため、すべての権限、Issue、マージリクエスト、その他のアクティビティは引き続きアカウントに関連付けられます。

GitLab では、プロフィール設定からユーザー名を直接変更できるようになりました。別のアカウントを作成したり、ユーザー名を入れ替えたりする必要はありません。希望するユーザー名をすでに他の人が取得している場合は、そのアカウントが使われていなくても、[ユーザー名の占有に関する申請は受け付けていない](https://gitlab.com/gitlab-com/support/support-team-meta/-/issues/5170)ため、別のユーザー名を選ぶ必要があります。

**GitLab チームメンバーではありませんか？** すべての前提条件と手順について[ユーザー名の変更に関する GitLab ドキュメント](https://docs.gitlab.com/user/profile/#change-your-username)を参照してください。

#### ユーザー名を変更する手順 {#steps-to-change-your-username}

ユーザー名を変更する前に、自分の名前空間に [Container Registry](https://docs.gitlab.com/user/packages/container_registry/) タグを含むプロジェクトや、[GitLab Pages](https://docs.gitlab.com/user/project/pages/)をホストするプロジェクトがないことを確認してください。いずれかに該当する場合は、先に解決してください。

ユーザー名を変更するには、次の手順に従います。

1. GitLab.com の右上隅でアバターを選択します。
1. **プロフィールを編集** を選択します。
1. 左サイドバーで **アカウント** を選択します。
1. **ユーザー名を変更** セクションに新しいユーザー名を入力します。
1. **ユーザー名を更新** を選択します。

GitLab は、古い名前空間から新しい名前空間へのリダイレクトを自動的に設定します。既存のリンクやクローンがどうなるかを把握するため、[パス変更後のリダイレクトの動作](https://docs.gitlab.com/user/project/repository/#repository-path-changes)を確認してください。

#### 他の場所でユーザー名を更新する {#update-your-username-in-other-places}

ユーザー名を変更した後、次の場所でも更新してください。

1. Workday - プロフィールのアクションの **追加データ** > **有効日付きカスタムオブジェクトを編集** にある GitLab ユーザー名
1. ユーザー名を手動で記載しているチームのハンドブックページ。ハンドブックプロジェクト内で自分のユーザー名を検索します
1. 古い名前空間 URL を参照しているブックマークやローカル Git リモート

#### 通知を設定する {#set-up-your-notifications}

チームメンバーは、それぞれ異なる方法で GitLab のアクティビティを管理しています。自分に最適な方法で通知を設定してください。

1. **To-do リスト：** すべてのチームメンバーの GitLab アカウントに [To-do リスト](https://docs.gitlab.com/ee/user/todos.html)が表示されます。対応が必要な項目を管理し、作業が終わったら完了の印を付けられます。
1. **メール：** [フィルタ](#filters)を使って、Gmail にどの通知を表示するか、あるいは何も表示しないかを選べます。
1. **Slack 通知：** [Slack 通知](https://docs.gitlab.com/ee/user/project/integrations/gitlab_slack_application.html)を有効にすることもできます。GitLab の Slack ではメッセージの保存期間が 90 日間のため、長期にわたる作業の管理には向きません。

### GitLab チームメンバーのリソース {#gitlab-team-members-resources}

[GitLab チームメンバー向けリソースプロジェクト](https://gitlab.com/gitlab-com/gitlab-team-member-resources)には、[GitLab チームメンバー](/handbook/company/structure/)同士で情報を共有するための Wiki があります。

子育てなど、知識を共有したくてもハンドブックにはあまりなじまない話題に使えます。

### GitLab チームメンバーのセットアップ {#gitlab-team-members-setups}

[@tipyn](https://gitlab.com/tipyn)の [ホームオフィス機器と macOS セットアップ](https://gitlab.com/tipyn/tipyn/blob/master/mac-os-setup.md)

### Gravatar 写真のリンク {#linking-gravatar-photo}

GitLab、Slack、[Gravatar](https://gravatar.com/)で、ひと目で自分だとわかる写真を GitLab のメールアドレスに関連付けてください。
GitLab のどのアカウントにも、アバターや素材写真、サングラスをかけた写真を使わず、自分の顔写真を使うのが会社の方針です。GitLab には大勢のチームメンバーがいます。人の顔を見分けるのが得意な私たちの脳の働きを活かしましょう。

***注**：gitlab.com のメールアドレスに関連付けた Gravatar に写真をアップロードしておくと、GitLab と Slack のプロフィールで画像を設定しない限り、Gravatar の写真が自動的に使われます。GitLab と Slack のプロフィールに個別の写真を設定済みの場合も、それぞれの写真を削除すれば、デフォルトで Gravatar の写真が使われます。*

### Mermaid の使用 {#using-mermaid}

Mermaid は、GitLab 内でフローチャート、グラフ、図、ガントチャートなどを作成できるツールです！Mermaid の使用方法については [GitLab ドキュメントの例](https://docs.gitlab.com/ee/user/markdown.html#mermaid)をご覧ください。

Mermaid を使う際は、次の資料も参考になります。

- 作業を確認するための [ライブ Mermaid エディタ](https://mermaid-js.github.io/mermaid-live-editor)！
- [GitHub の Mermaid 概要](https://mermaid.js.org/#/)
- チャートに色を追加するための [CSS カラーバンク](https://www.rapidtables.com/web/css/css-color.html)。
- Mermaid チャートに画像を追加する方法の例は [こちら](https://mermaid-js.github.io/mermaid-live-editor/#/edit/eyJjb2RlIjoiZ3JhcGggVERcbiAgQVtDaHJpc3RtYXNdIC0tPnxHZXQgbW9uZXl8IEIoR28gc2hvcHBpbmcpXG4gIEIgLS0-IEN7TGV0IG1lIHRoaW5rfVxuICBDIC0tPnxPbmV8IERbTGFwdG9wXVxuICBDIC0tPnxUd298IEVbaVBob25lXVxuICBDIC0tPnxUaHJlZXwgRltmYTpmYS1jYXIgQ2FyXVxuICBDIC0tPiBHXG4gIEcoXCI8aW1nIHNyYz0naHR0cHM6Ly9pY29uc2NvdXQuY29tL21zLWljb24tMzEweDMxMC5wbmcnOyB3aWR0aD0nMzAnIC8-XCIpIiwibWVybWFpZCI6eyJ0aGVtZSI6ImRlZmF1bHQiLCJzZWN1cml0eUxldmVsIjoibG9vc2UifX0)で確認できます。
- GitLab チームメンバーが作成した Mermaid チャートの例：
  - [人材開発プログラムのチャート](/handbook/people-group/talent-development-program/#talent-development-program-chart)、作成者は People Compliance Partner の [Cassiana Gudgenov](https://gitlab.com/cgudgenov)
  - [CEO の年間概要](/handbook/company/cadence/#year)
  - [データインフラストラクチャのシステム図](/handbook/enterprise-data/platform/)
- Mermaid 図の [高度なレイアウトデモ](mermaid)

*注：GitLab ハンドブックで Mermaid チャートを作成するときは、チャートの前にバッククォートを 3 つ（`three back tick symbols`）、続けて `mermaid` と入力し、末尾にもバッククォートを 3 つ（`three back tick symbols`）入力する必要があります。これで Markdown が .md と Mermaid を区別できます。実際の表示は上記の Mermaid チャートの例で確認してください。*

### GitLab サーバーを見た目で区別する {#visual-help-to-differentiate-between-gitlab-servers}

複数の GitLab インスタンスで作業しており、視覚的に区別したい場合は、デフォルトの [ナビゲーションテーマ](https://docs.gitlab.com/ee/user/profile/preferences.html#navigation-theme)を別の色に変更できます。

### GitLab ハンドブックのページ数の計算 {#calculating-the-gitlab-handbook-page-count}

ページ数は次の 2 つの手順で求めます。

1. ハンドブックの単語数をカウントします。
リポジトリのルートディレクトリで `find source/handbook -type f | xargs wc -w` を実行すると、単語数を確認できます。
1. 単語数を [WordCounter](https://wordcounter.net/words-per-page)に入力してページ数に変換します。

### メンテナ研修の Issue の管理 {#trainee-maintainer-issue-upkeep}

[メンテナ研修](/handbook/engineering/workflow/code-review/)の一環として、レビューしたマージリクエストを記録し、そのレビューに対する評価を研修用の Issue に書き込みます。
研修用の Issue を手作業で管理するには時間がかかることがあります。この作業に役立つツールを他の人が作成しています。

- <https://gitlab.com/nolith/review-tanuki>
- <https://gitlab.com/splattael/traintainer>
- <https://gitlab.com/arturoherrero/trainee>
- <https://gitlab.com/alberts-gitlab/review-tanuki>
- <https://gitlab.com/gitlab-org/gitlab-dev-cli#maintainer-trainee-helper>

**注意：** これらのツールを使うときは、既存のコメントを編集してメンテナへのメンションを追加するのは避けてください。コメントの編集時にメンションを追加しても、相手にメール通知が届かないという[既知の問題](https://gitlab.com/gitlab-org/gitlab/-/issues/118779)があります。作成されるのは TODO だけで、メンテナが TODO を使っているとは限りません。

## ハンドブックのヒント {#handbook-tips}

ハンドブックのアーキテクチャ、構造、およびデスクトップでローカルに編集する方法については、[ハンドブック開発セクション](https://handbook.gitlab.com/docs/development/)を参照してください。ブラウザでハンドブックを編集する方法については、[ハンドブック編集ページ](/handbook/about/editing-handbook/)を参照してください。

## www-gitlab-com のヒント {#www-gitlab-com-tips}

[https://about.gitlab.com](https://about.gitlab.com)の一部は、[www-gitlab.com](https://gitlab.com/gitlab-com/www-gitlab-com/) リポジトリにあります。マーケティングサイトは [digital experience team](/handbook/marketing/digital-experience/)が [GitLab グループ](https://gitlab.com/gitlab-com/marketing/digital-experience)で管理しています。

`data/*.yml` ファイルは `www-gitlab-com` リポジトリにあり、マーケティングウェブサイトとハンドブックを含む多数のサイトで使用されています。

サイト自体のドキュメントは、[リポジトリの `doc` フォルダ](https://gitlab.com/gitlab-com/www-gitlab-com/-/tree/master/doc)に Markdown 形式で保存されています。ローカルでサイトを開発する場合は、まず [doc/development.md](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/doc/development.md)を読むとよいでしょう。

## 画像と GIF のヒント {#image-and-gif-tips}

このセクションのヒントの多くでは、画像処理ツールの ImageMagick を使います。インストール方法は [ImageMagick のセクション](#imagemagick)を参照してください。

### ImageMagick {#imagemagick}

[ImageMagick](https://imagemagick.org/)は、画像のリサイズ、ドロップシャドウの追加、GIF の編集などに使用できる `convert` CLI コマンドを提供します。

macOS では、Homebrew で ImageMagick をインストールします。

``` shell
brew install imagemagick
```

Linux では、パッケージマネージャを使用します。

``` shell
sudo dnf install ImageMagick
sudo apt install imagemagick
```

### GIF の作成 {#creating-gifs}

これについてはハンドブックに [専用セクション](/handbook/product/product-processes/making-gifs/)があります。

### 画像のリサイズ {#resizing-images}

[ImageMagick](#imagemagick)の CLI コマンド `convert` で画像のサイズを変更できます。ブログの画像には 1920x1080 を超える解像度は不要です。解像度を抑えると、通信量が減り、サイトの読み込みも速くなります。

この例は、既存の画像を `1920x1080` 解像度に変換し、元のファイルに上書きします。

``` shell
convert blogimage.jpg -resize 1920x1080 blogimage.jpg
```

`-resize` パラメータには割合をパーセントで指定することもできます。CLI コマンド `convert` のその他の機能については、[ドキュメント](https://imagemagick.org/script/convert.php)を参照してください。

複数の画像を変換する必要がある場合は、`convert` コマンドを `find` と組み合わせます。これにより元の画像が上書きされることに注意してください。

```shell
find . -type f -name '*.jpg' -exec sh -c 'convert {} -resize 1920x1080 {}' \;
```

### HEIC を JPG に変換 {#convert-heic-to-jpg}

> ヒント：最近の macOS では、Finder で画像を右クリックし、`Quick Actions > Convert Image` を選択すると、自動的に JPG に変換されます。画面上ですばやく変換したいときには、この方法を使ってください。

[ImageMagick](#imagemagick)の CLI コマンド `mogrify` を使うと、`HEIC` 形式の画像を、どのウェブサイトでも使える `JPG` などの形式に変換できます。

```shell
mogrify -format jpg icloudphoto.HEIC
```

複数の画像を変換するには、`mogrify` コマンドと `find` を組み合わせます。新しいファイルが作成されるため、元の `.heic|HEIC` ファイルは手動で削除する必要があります。`-iname` は大文字と小文字を区別せずに検索します。

```shell
find . -type f -iname '*.heic' -exec sh -c 'mogrify -format jpg \"{}\"' \;
```

シェルエイリアスの例は [@dnsmichi の dotfiles プロジェクト](https://gitlab.com/dnsmichi/dotfiles/-/blob/701851b5cb36dc3fc2796e2e0f7fa3038fbd611a/.oh-my-zsh/custom/aliases.zsh)にあります。

### 画像にドロップシャドウを追加 {#add-drop-shadow-to-images}

[ImageMagick をインストール](#imagemagick)し、`convert` CLI コマンドを使用してドロップシャドウを追加します。`-shadow` パラメータの寸法を調整する必要があるかもしれません。

```shell
convert input.png \( +clone -background black -shadow 80x20+0+15 \) +swap -background transparent -layers merge +repage output.png
```

## トラブルシューティング {#troubleshooting}

### 2FA デバッグ {#2fa-debugging}

携帯電話やコンピュータを買い替えていないのに突然 2FA が使えなくなった場合は、たいていどちらかのデバイスで日付と時刻の設定が誤っています。
両方のデバイスで「自動日付と時刻」が **有効** になっていることを確認してください。
すでに有効な場合は、一度無効にしてから再び有効にし、強制的に更新してみてください。
これでうまくいかない場合は、IT Ops に 2FA 設定をリセットしてもらうようリクエストしてください。

設定の確認方法は次のリンクを参照してください。

- iOS: [iPhone、iPad、iPod touch の日付と時刻でヘルプを得る - Apple Support](https://support.apple.com/en-us/101619)
- macOS: [Mac で日付や時刻が間違っている場合 - Apple Support](https://support.apple.com/en-ca/guide/mac-help/mchlp2996/mac)
- Linux (systemd を使用): [systemd-timesyncd - ArchWiki](https://wiki.archlinux.org/title/Systemd-timesyncd)

Android ではメーカーごとに設定画面が異なるため、共通の手順を案内できるリンクはありません。
ただし、設定アプリで「日付と時刻」を探すと、「自動日付と時刻」のトグルがあるはずです。

### 特定のポートを占有しているプロセスを確認する {#check-which-process-occupies-a-given-port}

#### Netstat を使用する {#using-netstat}

Netstat はネットワーク接続、ルーティングテーブル、インターフェース統計などを表示するのに便利なコマンドラインツールです。トラブルシューティングでは、接続を待ち受けているポートの一覧を表示するために netstat をよく使います。

`sudo netstat -tulpn | grep -i listen`

```sh
[user@gitlab ~]$ sudo netstat -tulpn| grep -i listen
 tcp   0      0 127.0.0.1:5000     0.0.0.0:*     LISTEN     18948/registry
 tcp   0      0 127.0.0.1:9100     0.0.0.0:*     LISTEN     18841/node_exporter
 tcp   0      0 127.0.0.1:9229     0.0.0.0:*     LISTEN     18764/gitlab-workho
 tcp   0      0 127.0.0.1:8080     0.0.0.0:*     LISTEN     18980/unicorn maste
 tcp   0      0 127.0.0.1:9168     0.0.0.0:*     LISTEN     18808/puma 4.3.3.gi
 tcp   0      0 0.0.0.0:80         0.0.0.0:*     LISTEN     18831/nginx: master
```

ポートがすでに使用中の場合、同じポートを使うサービスやプログラムは正常に起動できません。次のいずれかの方法で対処できます。

- 必要なポートで現在実行されているサービスを停止し、ポートが使用されていないことを確認する
- ドキュメントを確認して、どちらかのプロセス（既存のものまたは新しいサービス）に代替ポートを指定できるかどうかを判断する

#### 既知のポートの競合 {#known-port-conflicts}

`./run` コマンドで GitLab Development Kit を起動しようとしても、ポート 3000 が使用中で Unicorn が終了してしまう場合は、どのプロセスがそのポートを使っているか確認する必要があります。
`sudo lsof -iTCP:3000 -sTCP:LISTEN -n -P` を実行すると該当するプロセスが表示されるので、このプロセスを終了できます。
`.bash_profile` や、お使いのシェルでそれに相当する設定ファイルに、このコマンドのエイリアスを登録しておくと便利です。

シェル用の `.bash_profile`（または同等のファイル）に次のような関数を追加することもできます。

``` zsh
function killport() {
  lsof -i tcp:$1 | awk '(NR!=1) && ($1!="Google") && ($1!="firefox") {print $2}' | xargs kill
}
```

次のように使用できます。

``` shell
> killport 3000
```

これにより、ポート 3000 を現在使用しているプロセスが終了します。

## ターミナル {#terminal}

### コンソールに現在の Git ブランチを表示する {#display-current-git-branch-in-the-console}

次の設定を追加すると、現在の Git ブランチを確認できます。
Git リポジトリの外では、ユーザー名と現在のディレクトリだけが表示されます。

**Bash 用:**

`.bash_profile` に次の行を追加します

``` sh
git_branch() {
    git branch 2> /dev/null | sed -e '/^[^*]/d' -e 's/* \(.*\)/(\1)/'
}
export PS1="\u@\[\033[32m\]\w\[\033[33m\]\$(git_branch)\[\033[00m\]\$ "
```

以下を行うと、現在のターミナルで変更が反映されます。

``` sh
source ~/.bashrc
```

**Zsh 用:**

macOS Catalina では、ZSH が [デフォルトシェル](https://support.apple.com/en-us/102360)です。
[Oh My ZSH!](https://ohmyz.sh/)をインストールすると、git プラグインが自動的に読み込まれ、現在の Git ブランチが表示されます。

次の方法もあります。

`~/.zshrc` に次の行を追加します

``` sh
parse_git_branch() {
     git branch 2> /dev/null | sed -e '/^[^*]/d' -e 's/* \(.*\)/ (\1)/'
}
PROMPT="%n@%d~%f%\$(parse_git_branch) %# "
```

変更は次に開くターミナルに反映されます。また、次のコマンドを実行するとすぐに反映されます。

``` sh
. ~/.zshrc
```

### シェルエイリアス {#shell-aliases}

シェルでコマンドのエイリアスを使うと、作業を効率化できます。
[これらのエイリアス](https://gitlab.com/sytses/dotfiles/blob/master/zsh/aliases.zsh)や、[Sid の dotfiles プロジェクト](https://gitlab.com/sytses/dotfiles/tree/master)にある他の例を参考にしてください。
たとえば、`.bash_profile` や、お使いのシェルでそれに相当する設定ファイルに次の行を追加します。すると、<kbd>s</kbd> と入力するだけで、このウェブサイトの `master` ブランチをチェックアウトし、最新の変更をプルして、Sublime Text でリポジトリを開けます。

``` sh
alias gco='git checkout'
alias gl='git pull --prune'
alias gca='git commit -a'
alias gp='git push origin HEAD'
alias www='cd ~/Dropbox/Repos/www-gitlab-com/source'
alias s='www;subl .;gco master;gl'
```

編集後は、<kbd>gca</kbd> を入力してすべての変更をコミットし、続いて <kbd>gp</kbd> を入力してリモートブランチにプッシュできます。

[Oh My ZSH!](https://ohmyz.sh/)を使っている場合は、次のように独自のエイリアスを追加できます。拡張子が `.zsh` であれば、ファイル名は自由に決められます。

``` sh
vim ~/.oh-my-zsh/custom/aliases.zsh
```

例は [Michael Friedrich の dotfiles プロジェクト](https://gitlab.com/dnsmichi/dotfiles/-/tree/701851b5cb36dc3fc2796e2e0f7fa3038fbd611a/.oh-my-zsh/custom)にあります。

#### リモートで削除された Git ブランチをローカルでも削除する {#delete-local-git-branches-where-remote-branch-was-deleted}

リモートで削除されたブランチをローカルでも削除するには、`--prune` を付けたプルまたはフェッチのコマンドに、他のコマンドを組み合わせます。まず `git branch -vv` でローカルブランチの詳細を一覧表示します。次に `grep` でデフォルトのリモート `origin` で gone と表示されるブランチを抽出し、`awk` で結果を出力します。該当するブランチ名が `git branch -d` に引数として渡され、それぞれのブランチが削除されます。`-d` はマージされていないブランチを削除しません。`-D` では削除の対象が広がり、誤ってブランチを削除するおそれがあります。

```sh
# Delete all remote tracking Git branches where the upstream branch has been deleted
alias git_prune="git fetch --prune && git branch -vv | grep 'origin/.*: gone]' | awk '{print \$1}' | xargs git branch -d"
```

削除対象のブランチを事前に確認するには、末尾の削除コマンドを除いて実行してください。エイリアスではシェル用に `\$1` とエスケープしていますが、直接実行する場合は `$1` と記述する必要があります。

```sh
git fetch --prune && git branch -vv | grep 'origin/.*: gone]' | awk '{print $1}'
```

### Dotfiles {#dotfiles}

dotfiles を使うと、システムをカスタマイズし、すべての設定を 1 か所にまとめて管理できます。`dot file` という名前は、Linux/Unix で設定ファイルの名前をすべてドットで始め、通常の `ls` の一覧には表示されないようにしていたことに由来します。

チームメンバーの dotfiles プロジェクト:

- [Sid Sijbrandij の dotfiles](https://gitlab.com/sytses/dotfiles)
- [Michael Friedrich の dotfiles](https://gitlab.com/dnsmichi/dotfiles)、詳細は [このブログ記事](https://about.gitlab.com/blog/2020/04/17/dotfiles-document-and-automate-your-macbook-setup/)
- [Brendan O'Leary の dotfiles](https://gitlab.com/brendan/dotfiles)

## 旅行 {#traveling}

### 長距離フライト {#long-haul-flights}

注意：以下の品物の購入費用は自己負担です。

- [Quiet comfort Bose オーバーイヤーノイズキャンセリングヘッドフォン](https://www.bose.com/p/noise-cancelling-headphones/quietcomfort-acoustic-noise-cancelling-headphones/QC-HEADPHONEARN.html)（乾いた目に触れないように）
- カスタム成形耳栓（補聴器店で最大 200 ドルかかる場合がありますが、多くの状況で使用可能。[DIY キット](https://www.amazon.com/Radians-CEP001-Custom-Molded-Earplugs/dp/B003A28P4I)もありますが、Sid は試したことがありません）
- メラトニン（妊娠中および授乳中は安全でない可能性があります）
- 睡眠薬（市販薬で問題ありません）

### WorkFrom {#workfrom}

[WorkFrom](https://workfrom.com/)は、リモートワークに適したカフェなどの情報を利用者の投稿から集めたサイトです。

### Wi-Fi の使用 {#wi-fi-usage}

GitLab の業務で出張する方や、知らないネットワークをよく使う方は、保護されていない Wi-Fi を利用する際に[個人用 VPN](/handbook/tools-and-tips/personal-vpn/)の利用を検討してください。

データの取り扱いやアクセス元の国に制限がある顧客をサポートする場合など、業務上、接続元の地域に制限がある場合は、個人用 VPN が適さないこともあります。VPN 事業者が他国を経由して通信を中継することが多いためです。
この制限が当てはまる場合は、テザリングを検討してください。
[テザリング](https://en.wikipedia.org/wiki/Tethering)では、携帯電話をホットスポットに設定し、ノートパソコンを Wi-Fi で接続します。こうすれば、保護されていない Wi-Fi ネットワークを使わずに済みます。
詳しくは[こちら](https://www.computerworld.com/article/1536443/how-to-use-a-smartphone-as-a-mobile-hotspot.html)をご覧ください。契約中のデータプランがテザリングに対応していれば、問題なく使えるはずです。
海外に行く前には、契約内容を再確認してください。テザリングに対応していても、思わぬ費用がかかる場合があります。

[キャプティブポータル](https://en.wikipedia.org/wiki/Captive_portal)のあるネットワークに接続すると、ほとんどのウェブサイトが読み込めません。現在のサイトの多くが使っている HTTPS の通信をキャプティブポータルが中断するためです。
デバイス側で自動的に対処しようとしますが、手動で対処するのは難しい場合があります。
うまくいかない場合は、まず [https://captive.apple.com/](https://captive.apple.com/)に接続してみてください。意図的に HTTP のみを使うようにしてあるため、キャプティブポータルが読み込まれます。

### FIDO2 / WebAuthn {#fido2--webauthn}

FIDO2 は、強力な暗号技術を使ったハードウェアベースの 2FA（2 要素認証）方式です。通常は USB や NFC を使うか、MacBook の Touch ID や iPhone の Face ID のように端末に組み込まれた機能を使います。[FIDO Alliance](https://fidoalliance.org/)が管理するオープンな規格です。[WebAuthn](https://www.okta.com/sites/default/files/pdf/How_WebAuthn_Works_0.pdf)は FIDO2 の構成要素の 1 つで、ウェブアプリケーションが公開鍵暗号を使って本人確認を行えるようにします。FIDO2/WebAuthn は 2FA の第一選択肢であり、GitLab の Security Department も強く推奨しています。2FA で大切な点の 1 つは、第 1 要素のユーザー名とパスワードで認証した後、第 2 要素の認証には別の通信経路（帯域外通信、OOB）を使うことです。FIDO2/WebAuthn デバイスは、他のどの方式よりも確実にこの条件を満たしています。その他の 2FA 方式については[後述します](#other-2fa-methods)。

#### 仕組み {#how-it-works}

まずユーザー名とパスワードを入力します。2FA を有効にして FIDO2/WebAuthn を使っているシステムは、ハードウェアトークンに問い合わせます。FIDO2 デバイスのボタンを押すかセンサーに触れると、デバイスが強力な暗号技術を使って認証を完了します。一般に、最も安全な 2FA 方式とされています。[TOTP](https://en.wikipedia.org/wiki/Time-based_One-time_Password_algorithm) アプリが生成したコードを手入力するよりも手軽です。

FIDO2/WebAuthn デバイスを登録すると、公開鍵と秘密鍵のペアが生成されます。公開鍵は認証先のサービスに登録され、秘密鍵はデバイス内の安全なチップに保存されます。認証時にユーザー名とパスワードを入力すると、その秘密鍵でしか認証できない暗号化されたメッセージがデバイスに届きます。デバイスのボタンを押すかセンサーに触れると、問い合わせへの応答が完了し、システムへのアクセスが許可されます。

#### FIDO2/WebAuthn デバイス {#fido2webauthn-devices}

YubiKey: 最も人気のある FIDO2/WebAuthn デバイスは Yubico の YubiKey です。YubiKey にはさまざまなサイズとスタイルがあります。Yubico は Google とともに、FIDO Alliance に移管される前の FIDO2 標準の前身（U2F）の開発を支援しました。WebAuthn デバイスを持つほとんどの GitLab チームメンバーは YubiKey を持っています。Yubico のファームウェアは長年オープンソースでしたが、新しいバージョンの一部はソースコードが非公開です。セキュリティコミュニティでは、特にできる限りオープンソースを使いたいと考える人たちから懸念の声が上がっています。

#### 安全ですか？ {#are-they-secure}

YubiKey はセキュリティ業界で広く検証され、第三者による監査や Security Team による検証も受けています。GitLab 内で使うのに十分な安全性を備えており、FIDO2/WebAuthn 対応システムでも問題なく動作します。

YubiKey にはいくつかの [セキュリティ上の問題](https://www.yubico.com/support/security-advisories/)があり、通常は迅速に解決されます。Yubico はセキュリティ勧告のための専用ページを持っています。
まれに、ハードウェアトークンにセキュリティ上の問題が見つかり、ファームウェアを更新してもリスクを軽減できず、トークン自体の交換が必要になることがあります。[2017 年に Yubico で起きた問題](https://support.yubico.com/hc/en-us/articles/360021803580-Infineon-RSA-Key-Generation-Issue-Customer-Portal)がその一例です。

FIDO2/WebAuthn トークンを狙う攻撃の大半は、攻撃者がトークン自体に物理的にアクセスできることが前提です。つまり、セキュリティ勧告で取り上げられるコード上の問題を悪用するには、トークンか、それを挿したコンピュータにアクセスする必要があります。この制約だけでも、デバイスの安全性が高まります。

### 推奨事項 {#recommendations}

GitLab で使える優れたハードウェアトークンは他にもありますが、中には制約があるものもあります。チームメンバーには Yubico の YubiKey をお勧めします。

- YubiKey を注文する前にこの [フォーム](https://forms.gle/VZ7Q4RWXfmfB58FJ9)に記入してください。グループ購入サブスクリプションを通じて YubiKey を提供できる可能性があります。
- 推奨される YubiKey モデルには、YubiKey 5Ci（iPhone ユーザー向け）と YubiKey 5 NFC（Android ユーザー向け）が含まれます。

GitLab チームメンバーの皆さんは、会社のノートパソコンを持って出かけるとき、トークンをクレジットカードと同じように大切に扱ってください。出張のときも、家族や友人を訪ねて滞在先で仕事をするときも、近所のカフェに行くだけのときも同じです。盗まれるおそれのある場所に放置しないでください。

ハードウェアトークンの紛失が心配な場合は、認証用トークンとして必ず [Touch ID](/handbook/eta/corporate-it/end-user-services/onboarding101/#set-up-okta-verify-on-mac)を登録し、可能であれば[モバイルデバイス](/handbook/eta/corporate-it/end-user-services/onboarding101/onboarding-mobile-devices)も追加してください。FIDO2/WebAuthn 規格に準拠したサイトでは、複数のトークンを登録できるはずです。こうすれば、1 つを紛失したり盗まれたりしても別の方法でログインできます。現在、YubiKey は 1 人 1 個までです。紛失や破損の際には Slack の #it_security_help チャンネルでご連絡ください。交換をお手伝いします。

GitLab チームメンバーには 2FA の使用が必須です。

## その他の 2FA 方式 {#other-2fa-methods}

2FA には [FIDO2/WebAuthn](#fido2--webauthn)のほかに、暗号技術を使ったプッシュ認証、[TOTP](https://en.wikipedia.org/wiki/Time-based_One-Time_Password)、SMS（テキストメッセージ）による認証があります。以下でそれぞれの長所と短所を説明します。

### 暗号技術を使ったプッシュ認証 {#cryptographic-push}

通常は略して「プッシュ技術」と呼びます。ユーザー名とパスワードを入力すると、認証先のサービスが別の通信経路を使って、手元のデバイスに 2 段階目の認証要求を自動的に送信（プッシュ）するためです。通常はスマートフォンの専用アプリを使います。登録時に暗号学的に安全な鍵ペアが生成され、アプリはその鍵ペアを使ってプッシュ通知の送信元が認証先のサービスであることを確認します。通常はアプリから直接通知が届くか、アプリを開くと、実際に自分が認証を試みたかどうかを尋ねるメッセージが表示されます。「はい」と答えると認証が完了します。GitLab チームメンバーには [Okta Verify](https://help.okta.com/eu/en-us/Content/Topics/end-user/ov-overview.htm)でおなじみの方式かもしれません。

#### プッシュの注意事項 {#push-caveats}

この方式は、通常デバイス内の安全なチップにデータを保存するハードウェアトークンほど安全ではありません。プッシュ認証用のアプリもスマートフォン内の安全なチップに機密データを保存している可能性がありますが、認証処理全体がサービスのサーバーの稼働に依存します。その点、WebAuthn はデバイス側で完結する部分が多くなっています。それでもプッシュ認証は非常に安全とされ、一度設定すれば手軽に使えます。

### TOTP {#totp}

時間ベースのワンタイムパスワード（TOTP）は、かなり安全な方式です。サービスと認証を行うユーザーとの通信を一意に識別するための暗号シードをもとに、定期的に変わるコードを生成します。通常、コードは 30 秒ごとに変わる 6 桁の数字です。ユーザー名とパスワードを正しく入力すると、続いてこのコードの入力を求められます。GitLab チームメンバーには、TOTP コードの管理に [1Password](/handbook/security/corporate/systems/1password/)を使うことをお勧めします。

#### TOTP の注意事項 {#totp-caveats}

TOTP の主な問題は、通常、ユーザーが 2FA に必要な情報をすべて 1 つの通信経路（多くの場合はウェブブラウザ）で入力することです。そのため、攻撃者が偽のウェブページに誘導し、TOTP コードを含む認証情報を入力させる可能性があります。攻撃者は入力された情報をすぐに読み取って認証情報をすべて送信し、30 秒以内に一連の処理を終える必要があります。時間の制約でリスクは大幅に下がりますが、ゼロにはなりません。TOTP よりも WebAuthn やプッシュ認証の方が推奨されていますが、メール内のリンクをクリックせずに自分から接続を開始すれば、問題はないはずです。

### SMS {#sms}

SMS（テキストメッセージ）による認証は、広く使われている 2FA 方式の 1 つです。TOTP に似ていますが、6 桁の数字を端末のアプリで計算する代わりに、認証先のサービスから SMS で受け取ります。アカウントを設定するときに、コードの送信先として携帯電話番号をサービスに登録します。

#### SMS の注意事項 {#sms-caveats}

SMS には注意点が多いため、他の 2FA 方式を利用できない場合に限り推奨されます。主な問題は次のとおりです。

- SMS も TOTP と同じフィッシング攻撃を受けるおそれがあります。主な違いは、一部の SMS 認証方式ではコードの有効期間が TOTP の 30 秒より長い 60 秒で、フィッシング攻撃がやや容易になることです。
- 携帯電話番号の情報は端末の SIM カードに保存されています。携帯電話から SIM カードを盗まれると、攻撃者は自分の端末であなたになりすますことができます。ハードウェアトークンも同様に盗まれるおそれがありますが、使うにはユーザー名とパスワードも必要です。残念ながら、サービスに電話してパスワードのリセットを依頼すると、SMS で本人確認を行うことが多く、SIM カードを手に入れた攻撃者が本人になりすませます。ここでも、携帯電話をクレジットカードや現金と同じように大切に扱うことで、この種の攻撃のリスクを最小限に抑えられます。
- 攻撃者は携帯電話会社に連絡し、あなたになりすまして、電話を紛失したと主張し、新しい SIM カードを設定する可能性があります。残念ながら、多くの場合、アカウントは「母親の旧姓」、「お気に入りのレストラン」、またはその他の単純な質問といったセキュリティ質問で保護されています。これらの情報はすべて、家系図のウェブサイトや、夕食の写真を投稿しているソーシャルメディアから割り出せる可能性があります。
- 以前からある「[SIMJacker](https://www.enea.com/info/simjacker/)」という攻撃では、不正なデータを含む SMS を携帯電話に送り、SIM カード自体を直接操作できました。新しい SIM カードにはこの脆弱性はありませんが、古い SIM カードは今も影響を受けます。既知の SIMJacker 攻撃の大半は、ラテンアメリカと南アメリカ、中東、北アフリカ、東ヨーロッパの一部、東南アジアの一部で発生しました。

#### SMS を使用する必要がある場合 {#if-you-must-use-sms}

サービスによっては、2FA の手段が SMS しかない場合があります。その場合は、2FA を使わないよりも SMS を使うほうが安全です。少しでも安全性を高めるために、できることがいくつかあります。

- 5 年以上前の携帯電話を使っている場合は、SIMJacker の影響を受けない新しい SIM カードへの交換を検討してください。
- 携帯電話会社に連絡し、セキュリティ質問のほかに、PIN などアカウントを保護する追加の対策があるか確認してください。そうした対策がなければ、母親の旧姓や家族のペットについての質問に、少し変わった回答（たとえば `Hdyla86kajDF64asdlui`）を設定してみてもよいでしょう。
- SIM PIN を設定してください。iOS の場合は [Apple の手順](https://support.apple.com/en-us/118228)に従ってください。Android の場合はまず[こちらの手順](https://www.digitalcitizen.life/how-change-or-remove-sim-pin-android-2-steps/)を試し、機種に合わない場合は端末メーカーのウェブサイトで問い合わせてください。
- SMS 以外の 2FA 方式にも対応してほしいと、サービス提供元に声を上げてください！不満の声が多いほど、より安全な選択肢が提供される可能性も高まります。

### その他の 2FA に関する懸念 {#additional-2fa-concerns}

2FA の目的を思い出してください。2FA では、最初の認証に成功した後に 2 段階目の認証が行われます。2FA の認証要求を承認するのは、自分自身が最初の認証を正常に終えた直後だけにしましょう。身に覚えのない認証要求が届くのは、誰かがあなたのパスワードを入手し、あなたになりすましてログインしようとしているということです。こうしたパスワードを悪用する攻撃からアカウントを守るために、2FA があります。

このような異常に気づいた場合は、Security Team に知らせてください。詳細については、[セキュリティ意識向上](/handbook/security/security-assurance/governance/sec-awareness-training/)に関するハンドブックを確認してください

## Slack {#slack}

Slack は GitLab のコミュニケーションに欠かせないため、関連情報を豊富に用意しています。ハンドブックの [Slack のページ](slack.md)をご覧ください。

## Zoom {#zoom}

Zoom は GitLab のコミュニケーションに欠かせないため、関連情報を豊富に用意しています。
ハンドブックの [Zoom のページ](/handbook/eta/corporate-it/end-user-services/supported-apps/zoom/)をご覧ください。

[Google Calendar](/handbook/tools-and-tips/#google-calendar)の招待は、Zoom リンクの唯一の正式な参照先です。Google Docs のアジェンダに Zoom リンクを記載するとすぐに古くなる可能性があるため、記載は避けてください。会議の開始前後に Zoom リンクが変更された場合は、一時的にアジェンダに記載しても構いません。

## Google {#google}

新しいドキュメントやスライド資料をすぐに作成したいですか？<https://doc.new> や <https://slide.new> などのショートカットを使用してください。完全なリスト（Google 製品に限定されない）は <https://whats.new/shortcuts/> にあります。

### Google Docs {#google-docs}

#### Google Docs 活用のヒント {#google-docs-pro-tips}

1. Chrome のアドレスバーに「docs.new」と入力すると、Google Docs ですぐに新しいドキュメントを作成できます。
同様に、Google Sheets の場合は「sheets.new」などを入力します…
1. 複数人で文書を編集しているときは、文書上部にあるユーザーの画像やアイコンをクリックすると、その人のカーソル位置に移動し、入力中の内容を確認できます。
ビデオ通話で相手が入力しながら説明しているときに、文書のどこを編集しているかわからない場合に便利です。
1. [`followup:actionitems` の検索](https://drive.google.com/drive/search?q=followup:actionitems)であなたに割り当てられたすべてのアクションアイテムを素早く見つけます。
1. Google Docs で番号付きリストに行を追加するには、`Return` を押して既存のリストの下に空行を作ります。空行を選択し、書式設定バーの番号付きリストのアイコンをクリックするか、Mac では `Command ⌘ + Shift + 7` を押すと、空行に番号が付きます。短い解説動画「[番号付きリストに行を追加する方法](https://www.youtube.com/watch?v=dgyttEJi-ZQ)」もご覧ください。
1. `@` と入力するとメニューが開き、何もクリックせずに今日の日付、他の文書のタイトル、人物への参照などをすばやく挿入できます。詳しくは [Smart Canvas](https://cloud.google.com/blog/products/workspace/delivering-new-innovations-in-google-workspace-with-smart-canvas)のブログ記事と、サポート文書「[@ メニューでの項目の追加](https://support.google.com/docs/answer/11276813?hl=en)」を参照してください。
    - `@:` または `:` と入力すると、[絵文字のライブ検索](https://support.google.com/docs/answer/3371015)が開きます。検索語を入力して絵文字を探し、Enter キーで挿入します。
1. ページ分けなしのドキュメントは、印刷する予定のない文書に最適で、[GitLab で推奨される形式](/handbook/communication/#pageless-is-the-gitlab-preferred-format)です。[ファイル > ページ設定で切り替えられます](https://support.google.com/docs/answer/11528737)。

その他の Google Doc のヒントについては、[Live Doc Meetings](/handbook/company/culture/all-remote/live-doc-meetings/)もご覧ください。

### Google Analytics {#google-analytics}

[Google Analytics (GA)](https://analytics.google.com/)は、データに基づいて意思決定をするために欠かせないツールです。
about.gitlab.com と docs.gitlab.com の両方のウェブサイトからデータを受信します。
GA に関する詳細情報は、[Google Analytics ハンドブック](/handbook/enterprise-data/marketing-analytics/google-analytics-4/)を読んでください。

たとえば、GA のデータを使って、指定した期間に特定のページにどれだけのアクセスがあったかを分析できます。
また、GA の参照元データを見ると、ユーザーがどこからそのページに来て、ページを離れた後にどこへ移動したかがわかります。

### Google プロフィール {#google-profile}

オンボーディング中に GitLab の Google アカウントでプロフィールを記入してください。これは[チームメンバーのプロフィールを記入する](/handbook/communication/#complete-your-team-member-profiles)作業の一環です。

フルネームと役職を含む [Gmail の署名](/handbook/tools-and-tips/#email-signature)も設定または更新してください。

#### Google でプロフィール写真を設定する {#set-your-picture-in-google}

Google Docs やその他の Google サービスでチームメンバーがあなたを認識できるように、顔がはっきり見える写真を使ってください。

1. [Google の個人情報](https://myaccount.google.com/personal-info)を開きます。
1. GitLab の Google アカウントでログインしていることを確認します。
1. プロフィール写真を選択し、手順に従って写真をアップロードして保存します。

詳細は、Google の[プロフィール写真の変更手順](https://support.google.com/accounts/answer/27442)を参照してください。

#### Google で名前の発音を追加する {#add-name-pronunciation-in-google}

Google プロフィールに、名前の読み方を文字や録音で追加することを検討してください。

- 任意の Google アカウントページ（例： Google Docs、Google Sheets）の右上のプロフィールアイコンをクリックします
- 「Google アカウントを管理」を選択します
- 左側のサイドパネルで「個人情報」を選択 >> ページの中央で「名前と発音」に進みます
- 名前の発音を録音するか、読み方を文字で追加します。例：Rochana (Rosh-ah-na)

### Google Calendar {#google-calendar}

#### 空き時間を探す {#finding-a-time}

特に世界各地のチームメンバーと予定を調整する際は、Google Calendar の「時間を探す」タブを活用してください。

![Google Calendar - 時間を探す](/images/tools-and-tips/google-calendar-find-a-time.png)

「時間を探す」タブでは、新規または既存の予定の時刻を、参加者全員のタイムゾーンに合わせて確認できます。
「時間を探す」タブは次の手順で使います。

1. 新しいイベントを作成するか、既存のイベントを変更します。
1. 「時間を探す」タブをクリックします。空き時間の表に、招待したゲストが 1 人 1 列で表示されます。
    - 各参加者の勤務時間（デフォルトでは午前 9 時から午後 5 時）に含まれない時間帯は薄いグレーで表示されます。
    - 参加任意のゲストは、デフォルトでは空き時間の表に表示されません。
    右側の「ゲスト」エリアで名前をチェックすることで追加できます。

複数のタイムゾーンにまたがり、社外の人も参加する会議では、[Time & Date Calculator](https://www.timeanddate.com/worldclock/meeting.html)を使うと適切な時間帯を見つけやすくなります。

#### GitLab の空き時間カレンダー {#gitlab-availability-calendar}

GitLab の規模拡大に対応するため、GitLab Availability Calendar は廃止されました。
私たちは [休暇を管理するためのツールとヒント](/handbook/people-group/time-off-and-absence/time-off-types/)を作成しました。

#### 勤務時間と場所の設定 {#setting-working-hours--location}

[Google Calendar に普段の勤務時間と勤務場所](https://support.google.com/calendar/answer/7638168)を設定しておくと、他のチームメンバーがあなたとの会議を設定する際に希望の時間帯が表示され、日程を調整しやすくなります。

勤務時間を設定するには、`Settings` -> `General` -> `Working Hours & Location` に進みます。`Working location` はここで、または `All day` 行の丸みのあるボタンをクリックして直接カレンダーで設定できます。Settings には便利な `Copy to all` オプションもあります。

GitLab では全員がリモートで働き、移動することもあるので、`Home` だけではどのタイムゾーンにいるのかわかりません。よければ、Settings の `Somewhere else` を選ぶか、丸みのあるボタンから `Edit pencil` -> `+` -> `Another location` と進み、`City, State, Country (GMT-#)` のように設定してください。旅行中や時差が変わったときにも更新しておくと、ほかの人がタイムゾーンを把握して予定を立てやすくなります。

#### GitLab Team Meetings カレンダー {#gitlab-team-meetings-calendar}

GitLab Team Meetings カレンダーは、すべてのチームメンバーが利用できます。次の手順で追加すると、自分のカレンダー一覧に表示されます。

1. [カレンダー](https://calendar.google.com/)を開きます
1. 左サイドバーを `Other calendars` まで下にスクロールします
1. `+` を押します
1. `Subscribe to calendar` を選択します
1. 検索フィールドに `gitlab.com_6ekbk8ffqnkus3qpj9o26rqejg@group.calendar.google.com` を入力し、キーボードで Enter を押します

ご質問は People Operations Team のメンバーにお問い合わせください。注意：このカレンダーを含め、共有カレンダーから会議を削除しないでください。全員のカレンダーからその予定が消えてしまいます。

このカレンダーでは、Company Calls、Group Conversations、101s や他のチームのミーティングの詳細を確認できます。他のチームのミーティングに参加して質問したり、どんな仕事に取り組んでいるかを学んだりして、GitLab の他の部門やチームについて知ることができます。

これらのミーティングには GitLab の誰もが参加できます。

新しいチームミーティングを作成する場合は、GitLab Team Meetings カレンダーに [追加](#adding-an-event-to-the-gitlab-team-meetings-calendar)してください

GitLab Team Meetings カレンダーに関する質問、リクエスト、変更については、[Compass](https://app.serval.com/new-request)経由で People Operations Team にお問い合わせください。

##### GitLab Team Meetings カレンダーへのイベントの追加 {#adding-an-event-to-the-gitlab-team-meetings-calendar}

1. カレンダー招待を作成する
1. Zoom リンクを追加する
1. アジェンダまたは関連コンテンツを追加する
1. ゲストの追加で、招待したい他の人に加えて `GitLab Team Meetings` を追加する（会社全体を招待したい場合は everyone@ を使用）

   {{% note %}}
   会議室を追加するときと同じように表示されますが、想定どおりの動作です
   {{% /note %}}

   ![GitLab Team Meetings の追加](/images/tools-and-tips/adding-gitlab-team-meetings.png)

#### 招待返信の管理 {#managing-invite-responses}

Gmail の検索に慣れている場合は、次の検索式でフィルタを追加し、招待への返信が受信トレイに表示されないようにできます。

`*.ics subject:("invitation" OR "accepted" OR "rejected" OR "updated" OR "canceled event" OR "declined") when where calendar who organizer`

次の検索条件を使うと、招待への返信をすべて受信トレイから除外するフィルタも作成できます。

- 件名: "invitation" OR "accepted" OR "rejected" OR "updated" OR "canceled event" OR "declined"
- 含む単語: *.ics

次に「フィルタを作成」をクリックします。

- 受信トレイをスキップ
- 選択したラベルを付ける

#### カレンダーへの招待の追加 {#add-invitations-to-my-calendar}

デフォルトでは、Google Calendar は既知の送信者からの招待のみをカレンダーに追加します。
ベンダーや顧客との通話など、外部アドレスからの招待はメールでしか届かないため、見落としがちです。

カレンダーに自動的に追加するには、[イベントの設定](https://calendar.google.com/calendar/r/settings)で **カレンダーに招待状を追加（Add invitations to my calendar）** を **すべてのユーザーから（From everyone）** に設定してください。

![Google Calendar - カレンダーへの招待の追加設定](/images/tools-and-tips/google-calendar-add-invitations.png)

#### イベントの変更 {#modifying-events}

「ゲストによる予定の変更」をクリックしてください。参加者は別の手段で連絡を取らずに、カレンダー上で直接時刻を変更できるようになります。
[予定の設定](https://calendar.google.com/calendar/r/settings)で、最初からこの項目にチェックが入るように設定できます。

![Google Calendar - ゲストがイベントを変更できる設定](/images/tools-and-tips/google-calendar-guestsmodifyevent.png)

#### 通知 {#notifications}

カレンダーごとにデフォルトの通知設定を変更できます（終日イベントの通知を追加または削除し、すべてのイベントに 2 番目のデフォルトの通知を追加するなど）。これは Settings -> `Settings for my calendars` -> カレンダーを選択 -> `Event notifications` および `All-day event notifications` でアクセスできます。

デフォルトの通知を変更すると、通知を個別に設定した予定を除き、既存の予定にも変更が適用されます。

#### 削除されたカレンダーアイテムの復元 {#restore-deleted-calendar-items}

（[新しい Google Calendar](https://support.google.com/calendar/answer/7541906)の利用を前提としています）。

Team Meetings カレンダーから予定を誤って削除した場合は、次の手順で復元できます。

- [Google Calendar](https://calendar.google.com/calendar/r)に進み、画面の左上の歯車アイコンをクリックします。
- [ゴミ箱](https://calendar.google.com/calendar/r/trash)を選択します。
- 左サイドバーで対象のカレンダー名をクリックし、正しいカレンダーを選択していることを確認します。
- 復元したいアイテムにマウスオーバーし、矢印をクリックして「復元」します。

#### 辞退したイベントの表示 {#show-declined-events}

ミーティングには参加できなくても、アジェンダや出席者リストに非同期で書き込む場合は、「辞退した予定を表示」を有効にすることをお勧めします。他にも、辞退したミーティングをカレンダーで確認できると便利な場合には、この設定を使ってください。

- [予定の設定](https://calendar.google.com/calendar/u/0/r/settings)に移動
- 「表示オプション」の下の「辞退した予定を表示」のボックスをチェック

![Google Calendar - 辞退したイベントの表示](/images/tools-and-tips/showdeclinedevents.png)

#### 共有 {#sharing}

Google Calendar のアクセス権限は「GitLab で利用可能にする - すべての予定の詳細を表示」に設定することをお勧めします。機密データの漏えいや[Zoom 会議への迷惑行為](https://en.wikipedia.org/wiki/Zoombombing)のリスクがあるため、チームメンバーのカレンダーでは「一般公開して誰でも利用できるようにする」の設定を **避ける** ことをお勧めします。

以下の予定を「非公開」としてマークすることを検討してください。

- 個人的な予定
- GitLab 外部の第三者との機密性の高いミーティング
- 1 対 1 のパフォーマンスまたは評価ミーティング
- 組織変更に関するミーティング

GitLab の全員とカレンダーを共有すると、次のような利点があります。

1. 透明性は私たちの価値観の 1 つで、何に取り組んでいるかを共有することは「できるだけ多くのことについてオープンである」というメッセージに沿っています。
1. タイムゾーンの違いにより、互いに都合がつく時間帯は限られています。
他のメンバーが新たにミーティングを設定するとき、1 対 1 などの定例ミーティングの詳細がわかれば、本人の確認を待たずに柔軟に日程を調整できます。
これは、より効率的であるという私たちの価値観に沿っています。

![Google Calendar - カレンダーを利用可能にする設定](/images/tools-and-tips/google-calendar-share.png)

Google Calendar をセットアップする際は、必ず[勤務時間を設定](https://support.google.com/calendar/answer/7638168?hl=en)してください。

例えばパートナーとカレンダーを共有したい場合は、「特定のユーザーと共有」機能を使用し、権限を「時間枠のみを表示（詳細を非表示）」に設定できます。

![特定の人と共有](/images/tools-and-tips/share-with-specific-people.png)

#### スピーディなミーティング {#speedy-meetings}

「スピーディなミーティング」を有効にすると、予定の終了時刻が自動的に繰り上がり、次の予定までに余裕ができます。
予定が続く参加者も、次の予定に遅れることなく、トイレに行ったりコーヒーを入れたりできます。

![Google Calendar - スピーディなミーティングを有効化](/images/tools-and-tips/google-calendar-speedy-meetings.png)

#### 世界時計 {#world-clock}

Google Calendar の `Settings -> World Clock` で、必要な数だけタイムゾーンを世界時計に追加し、チームメンバーの現地時刻を確認できます。

![Google Calendar - 世界時計](/images/tools-and-tips/world-clock.png)

[TimeAndDate](https://www.timeanddate.com/worldclock/converter.html)のようなサイトを使用して、たとえば UTC との時間変換も可能です。

#### タイムゾーン {#time-zone}

`Display secondary time zone` をチェックし、`(GMT+00:00) Coordinated Universal Time` (UTC) を選択します。これにより、チームメンバーがミーティングの開催日時を伝える際に、共通のタイムゾーンを使用できます。

![Google Calendar - タイムゾーン](/images/tools-and-tips/google-calendar-timezone.png)

### Google Cloud Platform {#google-cloud-platform}

クラウドリソースのリストとそれらにアクセスする方法については、[Sandbox Cloud ページ](/handbook/company/infrastructure-standards/realms/sandbox)を参照してください。

### Google Drive {#google-drive}

#### 最初に重要なメッセージ - Google Drive/Apps を使用しないでください（必要な場合を除く） {#first-an-important-message---dont-use-google-driveapps-unless-you-have-to}

最初に、経営陣からの重要なメッセージをお伝えします。**情報を長く残して社内の他の人も使えるようにする場合は、原則として Google Drive や Google Apps のファイルに保存せず、ウェブサイトや会社のハンドブックに掲載しましょう！！**
このように運用するのは、Google Docs/Apps のファイルを検索して編集に参加できるのがチームメンバーに限られるからです。ユーザー、顧客、支援者、将来の従業員、開発者は検索も編集もできず、Google でハンドブックを検索しても見つかりません。

#### Google Drive/Apps に直接リンクしないでください {#do-not-link-directly-to-google-driveapps}

とはいえ、大量のデータをまとめた表や計算用のスプレッドシートなど、ウェブサイトに直接掲載するのに向かないものや、Google Drive に保存する方が適しているものもあります。

Google Drive 上のファイルを案内する際は、チームメンバーが Google Drive で検索できるよう、ハンドブックにファイル名を記載してください。ファイルに直接リンクすると、社外の人もアクセスを申請できるため、対応の手間が増え、ミスが起こるおそれがあります。

#### 整理整頓を保つ {#keeping-it-organized}

共有 Google Drive では、ファイルを場当たり的に保存したり、用途を限定しない場所にまとめて置いたりしないことが大切です。
保存場所が適切でないと、他の人がファイルを見つけて作業するのが難しくなります。
Google Drive のファイルは次のように整理しましょう。

- 最初に部門別（例: Strategic Marketing）
- 次にテーマ別（例: アナリストリレーションズ）
- 次にサブテーマ別に、必要なだけ深く（例: Gartner -> 2018 ARO MQ）

#### Google Drive の使用 {#using-google-drive}

GitLab の業務用 Google アカウントが作成されると、Google Drive に容量無制限の個人用ホームディレクトリ（マイドライブ）が自動的に用意されます。
次の手順でアクセスできます。

1. （任意）Chrome を使っている場合は、ブラウザで GitLab アカウントにログインします。
1. ブラウザで <https://drive.google.com> を開きます。
1. GitLab アカウントで Google にログインしていなければ、ログインします（Chrome を使っている場合は、すでにログインしているはずです）。
1. ホームディレクトリにあたる Google Drive の「マイドライブ」が開きます。
Google Apps を使用して Google ファイルを作成し、保存場所を指定しない場合、それらはこのホームディレクトリに置かれます。

自分の作業ファイルを保存するには最適です。
前述のとおり、社内の他の人や社外の人も使う共有ファイルの **最終的な保管場所にマイドライブを使ってはいけません**。

#### 既存の GitLab Google Drive リポジトリ {#existing-gitlab-google-drive-repositories}

GitLab の共有ファイルを保管する Google Drive のリポジトリをいくつか紹介します（ここに載っていないものがあれば追加してください）。

- [UX Research Drive](https://drive.google.com/drive/folders/0AH_zdtW5aioNUk9PVA) - [Customer Discovery Meetings](/handbook/product/product-processes/#customer-discovery-meetings)で得た知見をすべて保管しています。顧客から Design、UX Research、Product、Customer Success に共有された機密の原資料もここにあります。[ユーザーリサーチ](/handbook/upstream-studios/experience-research/)で得た知見をまとめたものは [UXR_Insights リポジトリ](https://gitlab.com/gitlab-org/uxr_insights/)に保管しています。
- [GitLab Marketing Drive](https://drive.google.com/drive/u/0/folders/0Bz6KrzE1R_3helZZQlV3ajFNTzg) - Marketing 全体の共有ファイルをすべて保管しています。
この中に各組織専用のディレクトリを作ることをお勧めします（例：[Strategic Marketing](https://drive.google.com/drive/u/0/folders/0Bz6KrzE1R_3hNjJMNUt2LUJGREU)）。
- [Sales Drive](https://drive.google.com/drive/u/0/folders/0BzQII5CcGHkKSFFJWkx3R1lUdGM) - Sales の共有ファイルをすべて保管しています。
この中に一部の組織専用のディレクトリを作ることをお勧めします（例：[Customer Success](https://drive.google.com/drive/u/0/folders/0B3MA-pZf8fAYdUl6Nk5ObzlQbjQ)）。
- [GitLab Alliance Drive](https://drive.google.com/drive/folders/1ElkWOoepL1eAGi2WfxPNM3W9uEMx62US) - Alliance 全体の共有ファイルをすべて保管しています。
この中に各組織専用のディレクトリを作ることをお勧めします（例：[Partner Discussions](https://drive.google.com/drive/folders/1tAmu6pnw0cwR7dXj1Yeylrpt-ijerXyQ)）。

これらのリポジトリを使うにはどうすればよいでしょうか。URL を覚える必要はありません。
Google Drive の「マイドライブ」にリンクを追加するには、次の手順に従います。

![Drive への追加手順のアニメーション](/images/tools-and-tips/add2drive.gif)

1. ブラウザで GitLab アカウントを使って Google Drive にログインしていることを確認します
1. 上の一覧で目的のリンクを開き、そのディレクトリに移動します
1. 画面上部の「ドライブを検索」欄の下にあるディレクトリのパスを確認します
1. そのパスの中から、自分のドライブに追加したいディレクトリ名（例：Sales）を探します
1. ディレクトリ名の横にある下矢印をクリックします
1. 表示されるメニューから「マイドライブに追加」を選択します
1. 以後は、自分のドライブ（<https://drive.google.com>）でそのリンクを開くと、目的のディレクトリに移動できます

#### Mac に Google Drive を追加する {#adding-google-drive-to-your-mac}

Mac の Finder に Google Drive を通常のドライブとして表示しておくと、アクセスが簡単になります。
動画やアナリストのレポート（PDF）などのファイルも、保存や閲覧がしやすくなります。

次の手順で設定します。

![Drive for Desktop をダウンロード](/images/tools-and-tips/drive-for-desktop.png)

1. ブラウザで GitLab アカウントを使って Google Drive にログインしていることを確認します
1. Google Drive（<https://drive.google.com>）を開きます
1. 検索フィールドの右側の「設定」アイコン（歯車）をクリックします
1. 表示されるメニューで「パソコン版ドライブをダウンロード」を選択します
1. 新しいページやタブが個人アカウントで開く場合があります。
その場合、ページに「パソコン版ドライブをダウンロードしてインストール」が表示されません。
GitLab アカウントに切り替えてください。
1. ダウンロードしてインストールします

### Google Forms {#google-forms}

社内向けや社外向けのアンケートやフォームを作成するときは、[GitLab ブランドのフォームテンプレート](https://drive.google.com/open?id=0BxrZ6azkqZ1bVDl1TTZuelFOb1k)を使ってください。
フォームのコピーを作成し、コピーのみを編集してください。テンプレート自体を編集しないでください。

[GitLab のデータプライバシーに対する考え方](/handbook/legal/privacy/#what-data-privacy-means)を確認してください。参加者が必要な情報を得たうえで判断できるよう、次のガイドラインに従ってください。

- *社外向けフォームの場合*：収集した個人データはすべて [GitLab プライバシーステートメント](https://about.gitlab.com/privacy/)に従って処理することを明記してください。
- *社内向けフォームの場合*：データの収集目的が[チームメンバープライバシーポリシー](/handbook/legal/privacy/employee-privacy-policy/)に記載されていることを確認し、チームメンバーにその目的を明確に伝えてください。
- 個人データの入力を必須にしてよいのは、そのデータが処理に不可欠な場合だけです。不可欠ではない個人データも収集する場合は、入力を任意にするのが望ましいです。
- 個人データは収集時の目的に限って処理してください。たとえば、Google Forms で旅行者の情報を収集した場合、その個人データを使ってマーケティング用のリストを作成しないでください。

### Google Mail (Gmail) {#google-mail-gmail}

#### 自動表示 {#auto-advance}

アーカイブ機能を使用すると、通常は一覧に戻ります。
自動表示を使用すると、次のメッセージまたは前のメッセージに進むかを選択できます。
「自動表示」は「設定」の「詳細」セクションから有効にできます。
これにより、「設定」の「全般」セクションに自動表示の設定が表示されます。
通常、前の（古い）メッセージを表示するデフォルト設定が好まれます。

#### メール署名 {#email-signature}

社内ツールの [email.gtlb.com](https://email.gtlb.com/)を使用して、フルネームと役職を含む[メール署名](https://support.google.com/mail/answer/8395)を生成してください。これにより、あなたが誰で、どのような仕事をしているかをすぐに伝えられます。

メール署名に[自分の代名詞](/handbook/people-group/pronouns/)を追加することもできます。

##### 例 {#example}

*注: 以下のテンプレートをコピーして自分の署名に使用できます。*

<span style="font-family: serif;font-size: small;display: block;">Alex Doe (they/them)</span>
<span style="color: #999999;font-family: sans-serif;font-size: small;display: block;">Frontend Engineer | GitLab</span>

<img src="/images/press/logo/png/gitlab-logo-gray-rgb.png" alt="GitLab ロゴ" width="98" height="37">

#### ドイツ法人で雇用されている場合のメール署名 {#email-signature-if-employed-by-our-german-entity}

オンボーディング中に、[次の例](/handbook/tools-and-tips/#email-signature)を参考に、GitLab の Gmail とメール署名を設定するよう依頼されたかもしれません。ドイツ法人に雇用されている場合は、メール署名の末尾に[こちら](https://internal.gitlab.com/handbook/legal-and-corporate-affairs/legal-and-compliance/germany/germany-works-council/#email-signature-if-employed-by-our-german-entity)に記載されている会社情報を追加する必要があります（*GitLab 社内のみアクセス可能*）。

#### ドイツ法人に雇用されている場合に会社情報の記載が必要な社外向けの連絡 {#add-company-details-to-certain-company-communications-if-employed-by-our-german-entity}

ドイツ法人 GitLab GmbH に雇用されているチームメンバーが、GitLab の事業活動について次のいずれかの方法で社外に連絡する場合は、所定の会社情報を署名として追加する必要があります。

- 注文書
- 郵便
- ファックス
- ポストカード
- メール
- SMS
- Twitter
- Zendesk
- その他の電子コミュニケーション

このような連絡を社外に送る際は、使用するアプリケーションの設定を確認し、末尾に以下の会社情報を追加してください。記載が必要かどうか迷った場合も追加してください。何らかの理由で追加できない場合は legal-employment@gitlab.com にお知らせください。

ドイツ法人に雇用されている場合は、オンボーディング中に、署名が必要な箇所すべてに所定の会社情報を含む署名を設定するよう依頼されたかもしれません。依頼を受けていない場合は、[こちら](https://internal.gitlab.com/handbook/legal-and-corporate-affairs/legal-and-compliance/germany/germany-works-council/#add-company-details-to-certain-company-communications-if-employed-by-our-german-entity)の説明に従って今すぐ設定してください（*GitLab 社内のみアクセス可能*）。

#### フィルタ {#filters}

##### メンション時にラベルを適用 {#apply-label-on-mention}

GitLab からの通知のうち、自分が直接メンションされたメールにラベルを付ける Gmail フィルタを作成すると便利です。Issue やマージリクエストを購読しているだけで届く通知と区別できます。

1. `from:(gitlab@mg.gitlab.com) "you+have+been+mentioned+on"` を検索します。
1. 検索フィールドの右側の下矢印をクリックします。
1. **この検索条件でフィルタを作成** をクリックします。
1. **ラベルを付ける：** をチェックし、追加するラベルを選択するか、「Mentioned」のような新しいラベルを作成します。
1. **一致するスレッドにもフィルタを適用する** をチェックします。
1. **フィルタを作成** をクリックします。

##### レビュアーに割り当てられた時にラベルを適用 {#apply-label-when-assigned-as-reviewer}

自分がレビュアーに指定されたことを知らせる GitLab の通知メールに、ラベルを付ける Gmail フィルタを作成できます。

1. `from:(gitlab@mg.gitlab.com) "(Reviewer) (Firstname Lastname)"` を検索します。
1. 検索フィールドの右側の下矢印をクリックします。
1. **この検索条件でフィルタを作成** をクリックします。
1. **ラベルを付ける：** をチェックし、追加するラベルを選択するか、「Assigned」のような新しいラベルを作成します。
1. **一致するスレッドにもフィルタを適用する** をチェックします。
1. **フィルタを作成** をクリックします。

##### MR がマージされた時にラベルを適用 {#apply-label-when-mr-is-merged}

MR がマージされたことを知らせる GitLab の通知メールに、ラベルを付ける Gmail フィルタを作成できます。

1. `from:(gitlab@mg.gitlab.com) "Merge Request"+"was merged"` を検索します。
1. 検索フィールドの右側の下矢印をクリックします。
1. **この検索条件でフィルタを作成** をクリックします。
1. **ラベルを付ける：** をチェックし、追加するラベルを選択するか、「Merged」のような新しいラベルを作成します。
1. **一致するスレッドにもフィルタを適用する** をチェックします。
1. **フィルタを作成** をクリックします。

##### GitLab が生成したすべてのメールにラベルを付ける {#apply-label-to-all-gitlab-generated-emails}

通知設定や、自分が対応を求められる頻度によっては、GitLab の Issue やマージリクエストから大量の通知メールが届くことがあります。
こうしたメールにラベルを付け、受信トレイに表示されないようにすると便利です。

1. `from:gitlab@mg.gitlab.com` を検索します。
1. 検索フィールドの右側の下矢印をクリックします。
1. **この検索条件でフィルタを作成** をクリックします。
1. **受信トレイをスキップ（アーカイブする）** をチェックします。
1. **ラベルを付ける：** をチェックし、追加するラベルを選択するか、「GitLab.com」のような新しいラベルを作成します。
1. **一致するスレッドにもフィルタを適用する** をチェックします。
1. **フィルタを作成** をクリックします。

[生産性向上のヒントの動画](https://www.youtube.com/watch?v=YOgm-vZVqng)で、Gmail フィルタを使用して受信トレイを整理する方法について詳しく学べます。
ダウンロードした [フィルタエクスポート](https://drive.google.com/file/d/1vm_psZOXjYZ9ulKYmdMqrTk435KcR1DL/view)をインポートするには、Gmail => 設定 => フィルタとブロック中のアドレス => フィルタをインポート に進みます。

#### キーボードショートカット {#keyboard-shortcuts}

キーボードショートカットは Gmail の設定でオンにしている場合のみ機能します。

手順は次のとおりです。

- 「設定」で「キーボードショートカット」セクションまでスクロールダウン
- キーボードショートカットを「オン」に切り替え
- 下にスクロールして変更を保存

[使用できるショートカット](https://support.google.com/mail/answer/6594?hl=en&ref_topic=3394150)

#### スプリットスクリーン {#split-screen}

次のように設定すると、受信トレイの一覧とメールのプレビューを同じ画面で確認できます。

- 受信トレイの右上にある設定アイコン（歯車）をクリックします。
- 設定を選択します。
- 「受信トレイ」タブを開きます。
- 閲覧ウィンドウを有効にします。
- 閲覧ウィンドウの位置を、受信トレイの右側または下に設定します。
- 変更を保存します。
- 受信トレイを再読み込みします。

#### Inbox Zero {#inbox-zero}

Gmail を最大限に活用するために、[Inbox Zero](https://www.youtube.com/watch?v=oLdHnWLbn4A)の導入を検討してみてください。Google の従業員もこの方法で Gmail を使っています。

社内研修の録画もあります。上級者向けに、キーボードショートカットなどを詳しく解説しています。

- [ビデオ](https://youtu.be/IwngC9NmcRs)（プライベートに設定されているので、GitLab Unfiltered でログインして視聴してください: 右上隅 > プロフィール画像をクリック > アカウントを切り替え > GitLab Unfiltered）
- [ミーティングノート](https://docs.google.com/document/d/1EXEIENJrUkP75MmG6Nn9Ld4-T0P9SfpcQA4xmpx9Bck/edit?usp=sharing)

### Google Mail で Google Meet と Chat を無効化 {#disable-google-meet-and-chat-in-google-mail}

Google Meet と Google Chat の連携はデフォルトで有効ですが、メールフォルダが並ぶ左側のメニューで場所を取りすぎることがあります。Google Mail で連携を無効にするには、右上の `Settings` から `See all settings`、`Mail and Chat` の順に進み、次のように設定します。

- Chat: `Off`
- Meet: `Hide the Meet section in the main menu`

変更を保存し、Google Mail がリロードするのを待ちます。

### Google Slides {#google-slides}

社内外向けのスライド資料を作成する際は、汎用の [GitLab Slide Template](https://docs.google.com/presentation/u/0/?tgif=d&ftv=1)を使用してください。
スライド資料はコピーを作成し、コピーだけを編集してください。テンプレート自体は編集しないでください。テンプレートギャラリーで `[Fiscal Year] GitLab Slide Template` を選択すれば、元の資料を誤って編集することなく、すぐにコピーを作って新しい資料の作成に取りかかれます。タイトルページを必ず 1 ページ目として、すべてのページに番号を付けてください。

#### 営業用スライド資料 {#sales-slide-decks}

スライド資料は [Highspot](/handbook/sales/field-communications/gitlab-highspot/)の [GitLab の公式営業スライドライブラリ](https://gitlab.highspot.com/items/650461a504701b188c124951?lfrm=shp.6)で利用できます。

### Google Jamboard {#google-jamboard}

Jamboard は <https://jamboard.google.com/> から利用できる共同作業用のホワイトボードです。作業内容は Drive に保存され、他のファイルと同じように共有できます。

### Google Chrome {#google-chrome}

- ドキュメントや Issue などを探すには、ページのタイトルに含まれる語をアドレスバーに入力します。タイトルのどの部分でも検索できます。必ず見つかるとは限りませんが、最近開いたドキュメントや Issue を探すには驚くほど便利です。
- 「検索エンジン」を使うとさらに便利です！たとえば「drive」と入力して Tab を押すと、Google Drive 内を検索できます。利用できる検索エンジンの確認やカスタマイズは `Settings > Search engine` で行います。
- [Chrome キーボードショートカット](https://support.google.com/chrome/answer/157179?hl=en)を練習しましょう。よく使う便利なショートカットをいくつか紹介します。
  - アドレスバーにジャンプ: `cmd l`
  - 新しいタブを作成 `cmd t`、タブを閉じる `cmd w`、閉じたタブを元に戻す `cmd shift t`
  - 新しいシークレットウィンドウを開く: `cmd shift n`（例: UI バグやログイン問題を再現する）
  - すべての開いているタブを検索: `cmd shift a`
  - ブックマークバーを非表示にする: `cmd shift b`（例: スクリーンショットや共有画面プレゼンテーション用）
  - 開発者ツールを開く: `cmd option i`（例: ウェブサイトエラーのデバッグ用）
- [タブをグループに整理](https://www.google.com/chrome/tips/#organize)すると、グループごとに名前や色を設定したり、折りたたんだり、並べ替えたりできます。別のブラウザウィンドウにあるグループにもタブを移動できます。
- GitLab Workspace アカウントでブラウザにログインすると、[別の環境にインストールした Chrome でも同じプロフィールを使えます](https://www.google.com/chrome/tips/#customize)。[ノートパソコンを交換するとき](/handbook/eta/corporate-it/end-user-services/laptop-management/laptop-ordering/#laptop-refreshes)に、ブックマーク、拡張機能、設定を移行するのに便利です。

#### Chrome のパフォーマンス設定 {#chrome-performance-settings}

1. [メモリセーバー](https://support.google.com/chrome/answer/12929150?hl=en)を有効にします。これにより、非アクティブなタブが一時停止され、メモリ消費が削減されます。
1. [エネルギーセーバー](https://support.google.com/chrome/answer/12929150?hl=en)を有効にします。Chrome がバックグラウンドでの処理を減らすため、バッテリーの持ちがよくなる場合があります。
