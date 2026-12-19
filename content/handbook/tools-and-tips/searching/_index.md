---
title: "GitLab 検索のコツ"
upstream_path: /handbook/tools-and-tips/searching/
upstream_sha: 839c14e40e08e6fd4099a01ee623aaf85faafd12
translated_at: "2026-06-01T21:50:58Z"
translator: claude
stale: false
lastmod: "2026-06-01T17:35:18+01:00"
---

このページでは、GitLab やウェブで知りたい情報をすばやく見つけるコツをいくつか紹介します。

## Glean を使った検索 {#searching-using-glean}

GitLab のチームメンバーは全員、社内の AI ナレッジプラットフォーム [Glean](/handbook/eta/ai/tools/glean/)を利用できます。Glean では、複数の社内ツールから人、ドキュメント、Issue、チケット、会話をまとめて検索できます。

**Glean が役立つ場面**

* 複数のシステムを横断して検索する必要がある場合（公開ハンドブックと社内ハンドブック + Slack + Google Drive + Salesforce + GitLab.com）
* 「経費の精算はどうやって申請するの？」「顧客からのエスカレーションには誰が対応するの？」など、普段の言葉で質問したい場合
* 複数のシステムに散らばっている顧客情報、ミーティングメモ、ドキュメントを探している場合

[app.glean.com](https://app.glean.com)を開くか、Okta 経由で Glean にアクセスして検索します。Glean には既存のアクセス権限が適用されるため、閲覧を許可された情報だけが表示されます。ハンドブックのみ、Slack のみなど、情報源ごとに結果を絞り込むことも、すべての情報源を一度に検索することもできます。

GitLab での Glean の使い方の詳細は、ハンドブックの [Glean ガイド](/handbook/eta/ai/tools/glean/)を参照してください。

## Anthropic の Claude を使ったハンドブック検索 {#searching-the-handbook-using-claude-by-anthropic}

Anthropic とのエンタープライズ契約の一環として、すべての GitLab チームメンバーは [Claude.ai](/handbook/tools-and-tips/ai/claude/)を利用できます。

Claude のウェブ検索機能を使うと、GitLab ハンドブックから情報を探したり、さまざまな話題についてハンドブックの指針に沿った助言を得たりできます。必要な情報を見つけ、その内容を読み解くのに役立ちます。

「GitLab ハンドブックに基づいて、〇〇について教えてください」のように簡潔に尋ねると、知りたい情報を見つけやすくなります。

## 「site:」を使った検索 {#searching-using-site}

多くの検索エンジンでは、特定のウェブサイトのみを検索できます。
`site:` に続けて検索対象のサイトのドメインを入力し、その後に検索語を入力します。
`site:` は [Google](https://www.google.com/)、[Bing](https://www.bing.com/)、[DuckDuckGo](https://duckduckgo.com/)など、多くの検索エンジンで使えます。

たとえば、GitLab ハンドブックで `iteration` を検索するには次のように入力します。

> `site:handbook.gitlab.com iteration`

または、GitLab ドキュメントで `permissions` を検索するには次のとおりです。

> `site:docs.gitlab.com permissions`

## キーワード検索を使う {#searching-using-keyword-searches}

`site:` は便利ですが、頻繁に検索する場合は毎回 URL を入力する手間がかかります。

キーワード検索を使うと、短いキーワードで検索対象のサイトを指定できます。ウェブ検索全般を大幅に効率化できます。

たとえば、GitLab ハンドブックで `iteration` を検索するには、ブラウザで次のように入力できます（`hb` は `handbook` の意味）。

> `hb iteration`

または、GitLab ドキュメントで `permissions` を検索するには、ブラウザで次のように入力できます（`gd` は `GitLab docs` の意味）。

> `gd permissions`

以下では、Chrome と Firefox でキーワード検索を設定する手順を紹介します。

### Chrome でのキーワード検索の設定 {#setting-up-keyword-searches-on-chrome}

Chrome では、[検索エンジン](chrome://settings/searchEngines)の設定画面で `Site searches` にキーワード検索を追加します。既定の設定では、[Chrome のオムニボックス](https://developer.chrome.com/docs/extensions/reference/api/omnibox)（アドレスバー）にキーワードを入力し、<kbd>space</kbd> または <kbd>tab</kbd> を押します。続けて検索語を入力し、<kbd>return</kbd> を押すとキーワード検索が実行されます。

GitLab ドキュメントをキーワードで検索できるようにするには、次の手順で設定します。

| 手順 | 画像 |
|---|---|
| 1. Chrome のアドレスバーを右クリックして `Manage Search Engines...` を選択 | ![検索エンジン管理](/images/tools-and-tips/1_manage_search_engine.png) |
| 2. `Site search` セクションで `Add` ボタンをクリック | ![検索エンジン追加](/images/tools-and-tips/2_add_search_engine.png) |
| 3. 新しい `Add search engine` ダイアログで次の値を入力して `Add` をクリック <br> a. *Search Engine* に `GitLab documentation` <br> b. *Shortcut* に `gd` <br> c. *URL* に `https://docs.gitlab.com/search/?q=%s` |  |

動作を確認するには、新しいタブを開き、アドレスバーに `gd` <kbd>Tab</kbd> `merge requests` と入力して Enter キーを押します。
GitLab ドキュメントページが開き、`merge requests` の検索結果が表示されるはずです。

### Firefox でのキーワード検索の設定 {#setting-up-keyword-searches-in-firefox}

Firefox では、キーワード検索を新しいブックマークとして登録します。
GitLab ドキュメントをキーワードで検索できるようにするには、次の手順で設定します。

| 手順 | 画像 |
|---|---|
| 1. メニューバーの `Bookmarks` をクリックし、`Show All Bookmarks` をクリック | ![Firefox 検索](/images/tools-and-tips/ff_1_library_menu.png) |
| 2. 左側の `Bookmarks Menu` を選択 | ![Firefox 検索](/images/tools-and-tips/ff_2_select_bookmarks_menu.png) |
| 3. 歯車アイコンをクリックして `New Bookmark...` を選択 | ![Firefox 検索](/images/tools-and-tips/ff_3_new_bookmark.png) |
| 4. 新しいポップアップダイアログで次の値を入力して `Add` をクリック <br> a. *Name* に `Search GitLab documentation` <br> b. *Location* に `https://docs.gitlab.com/search/?q=%s` <br> c. *Keyword* に `hb` |  |

動作を確認するには、新しいタブを開き、アドレスバーに `gd merge requests` と入力して Enter キーを押します。
GitLab ドキュメントのページが開き、`merge requests` の検索結果が表示されるはずです。

#### Firefox でのキーワード検索のインポート {#import-keyword-searches-in-firefox}

Firefox ではキーワード検索をブックマークとして保存するので、ファイルからインポートできます。
後述の「[§ キーワード検索 URL の例](#examples-of-keyword-search-urls)」にあるキーワード検索は、次の手順でインポートできます。

| 手順 | 画像 |
|---|---|
| 1. [キーワード検索用の Firefox ブックマークファイル](/handbook/tools-and-tips/searching/gitlab-keyword-search-firefox-bookmarks/)をダウンロード | |
| 2. Bookmarks ウィンドウに移動し、インポート・エクスポートアイコンをクリックして `Import Bookmarks from HTML...` をクリック | ![Firefox ブックマークインポート](/images/tools-and-tips/ff_import_bookmarks.png) |
| 3. 新しいポップアップダイアログで、手順 1 でダウンロードしたファイルを選択して、キーワード検索を Firefox のブックマークにインポート | |

動作を確認するには、新しいタブを開き、アドレスバーに `gd merge requests` と入力して Enter キーを押します。
GitLab ドキュメントのページが開き、`merge requests` の検索結果が表示されるはずです。

### キーワード検索 URL の例 {#examples-of-keyword-search-urls}

次の表は、ブラウザで設定できるキーワード検索 URL の例です。
Chrome と Firefox にキーワード検索を追加する手順は、上の説明を参照してください。

| アクション | キーワード例 | キーワード検索 URL |
| --- | --- | --- |
| GitLab ハンドブックを検索 | gh | ***Google 検索:*** `https://www.google.com/search?q=(site:handbook.gitlab.com) %s` |
| GitLab ウェブサイトを検索 | gw | ***Google 検索:*** `https://www.google.com/search?q=(site:about.gitlab.com) %s` <br><br> ***GitLab 検索 (about.gitlab.com):*** `https://about.gitlab.com/#stq=%s` |
| GitLab の社内ハンドブックを検索 | gi | `https://internal.gitlab.com/handbook/?search=%s` |
| GitLab ドキュメントを検索 | gd | `https://docs.gitlab.com/search/?q=%s` |
| GitLab ドキュメント、ハンドブック、フォーラムを検索 | gl | `https://google.com/search?q=site:*.gitlab.com %s` |
| GitLab Issue を検索 | gi | ***GitLab.org プロジェクト***: `https://gitlab.com/search?search=%s&group_id=9970&project_id=278964&scope=issues` <br><br> ***GitLab.com プロジェクト***: `https://gitlab.com/search?search=%s&group_id=6543&project_id=7764&scope=issues` |
| gitlab-org グループを検索 | go | `https://gitlab.com/search?search=%s&group_id=9970` |
| gitlab-com グループを検索 | gc | `https://gitlab.com/search?search=%s&group_id=6543` |
| 特定のエピックへ移動 | epic | ***GitLab.org グループ:*** `https://gitlab.com/groups/gitlab-org/-/epics/%s`<br><br> ***GitLab.com グループ:*** `https://gitlab.com/groups/gitlab-com/-/epics/%s` |
| 特定の Issue へ移動 | issue | ***GitLab.org プロジェクト***: `https://gitlab.com/gitlab-org/gitlab/issues/%s` <br><br> ***GitLab.com プロジェクト***: `https://gitlab.com/gitlab-com/www-gitlab-com/issues/%s` |
| 特定の MR へ移動 | mr | ***GitLab.org プロジェクト***: `https://gitlab.com/gitlab-org/gitlab/merge_requests/%s` <br><br> ***GitLab.com プロジェクト***: `https://gitlab.com/gitlab-com/www-gitlab-com/merge_requests/%s` |
| 作成者を指定してオープン状態の Issue を検索 | iauthor | ***GitLab.org プロジェクト***: `https://gitlab.com/gitlab-org/gitlab/-/issues?scope=all&utf8=%E2%9C%93&state=opened&author_username=%s` <br><br> ***GitLab.com プロジェクト***: `https://gitlab.com/gitlab-com/www-gitlab-com/-/issues?scope=all&utf8=%E2%9C%93&state=opened&author_username=%s` |
| 作成者を指定してオープン状態の MR を検索 | mrauthor | ***GitLab.org プロジェクト***: `https://gitlab.com/gitlab-org/gitlab/-/merge_requests?scope=all&utf8=%E2%9C%93&state=opened&author_username=%s` <br><br> ***GitLab.com プロジェクト***: `https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests?scope=all&utf8=%E2%9C%93&state=opened&author_username=%s` |
| Google Drive ファイルを検索 | dv | `https://drive.google.com/drive/search?q=%s` |
| Wikipedia を検索 | w | `https://en.wikipedia.org/w/index.php?search=%s` |

キーワード検索 URL の `%s` は、検索語が入る位置を示します。

多くのサイトでは、次の手順でキーワード検索用の URL を取得できます。

1. ウェブサイトで `asdf` を検索する
1. 検索結果が表示されたら、アドレスバーの URL で `asdf` を探す
1. URL に `asdf` が含まれていれば、その部分を `%s` に置き換えた URL をキーワード検索に使う

## Firefox に検索エンジンを追加して検索する {#searching-using-additional-search-engines-in-firefox}

キーワードを使う代わりにアドレスバーで検索エンジンを選択して検索したい場合は、以下の手順で Firefox にカスタム検索エンジンを追加して GitLab を検索できます。

| 手順 | 画像 |
|---|---|
| 1. [Add custom search engine 拡張機能](https://addons.mozilla.org/en-US/firefox/addon/add-custom-search-engine/)をインストール | |
| 2. インストール後、ツールバーのアドオンアイコンをクリックするか、アドオンマネージャーから「Preferences」をクリック | ![Add custom search engine 拡張機能](/images/tools-and-tips/1_add_search_engine_firefox.png) |
| 3. 次の値を入力して `Add custom search engine` をクリック <br> a. *Name* に `GitLab handbook` <br> b. *Search URL* に `https://handbook.gitlab.com/?search=%s` <br> c. *Icon* に `https://about.gitlab.com/ico/favicon.ico` | ![検索エンジンフォーム](/images/tools-and-tips/2_add_search_engine_firefox.png) |

動作を確認するには、新しいタブを開き、アドレスバーに文字を入力します。検索候補の一覧の一番下に新しい検索エンジンのアイコンが表示されるはずです。

## Alfred（macOS）を使った検索 {#searching-using-alfred-on-macos}

[Alfred](https://www.alfredapp.com/)でキーワード検索を作成できます。
以下の各 URL をクリックすると Alfred に追加できます。

Alfred にキーワード検索を追加するリンク

* [gl](alfred://customsearch/gitlab%20handbook/gl/utf8/nospace/https%3A%2F%2Fhandbook.gitlab.com%2Fhandbook%2F%3Fsearch%3D%7Bquery%7D)
* [gd](alfred://customsearch/gitlab%20docs/gd/utf8/nospace/https%3A%2F%2Fdocs.gitlab.com%2Fsearch%2F%3Fq%3D%7Bquery%7D)
* [gg](alfred://customsearch/GitLab%20issues%20search/gg/utf8/nospace/https%3A%2F%2Fgitlab.com%2Fsearch%3Fsearch%3D%7Bquery%7D%26project_id%3D%26group_id%3D6543%26scope%3Dissues)
* [mr](alfred://customsearch/MR%20Author%20GitLab/mr/utf8/nospace/https%3A%2F%2Fgitlab.com%2Fdashboard%2Fmerge_requests%3Fscope%3Dall%26utf8%3D%25E2%259C%2593%26state%3Dopened%26author_username%3D%7Bquery%7D)
* [author](alfred://customsearch/GitLab%20Issues%20Author/author/utf8/nospace/https%3A%2F%2Fgitlab.com%2Fdashboard%2Fissues%3Fscope%3Dall%26utf8%3D%25E2%259C%2593%26state%3Dopened%26author_username%3D%7Bquery%7D)
* [issue](alfred://customsearch/GitLab%20issue/issue/utf8/nospace/https%3A%2F%2Fgitlab.com%2Fgitlab-org%2Fgitlab%2Fissues%2F%7Bquery%7D)

GitLab のファビコン ![ファビコン](/images/ico/favicon-32x32.png)を Alfred のカスタム検索にドラッグ＆ドロップすると、アイコンを追加できます。
![Alfred のファビコン](/images/tools-and-tips/AF_add_icon.png)

GitLab チームメンバーの [Simon M.](https://gitlab.com/simon_mansfield)が、Alfred と Firefox を使って GitLab を効率よく検索する手順を次の動画で紹介しています。

GitLab 関連のワークフローを集めた [GitLab チームメンバーが管理するリポジトリ](https://gitlab.com/gitlab-org/alfred)もあります。

<!-- blank line -->
<figure class="video_container">
  <iframe src="https://www.youtube.com/embed/tu7YHZAKKN8" frameborder="0" allowfullscreen="true"> </iframe>
</figure>
<!-- blank line -->

## Raycast（macOS）を使った検索 {#searching-with-raycast-macos}

[Raycast](https://www.raycast.com/)のクイックリンク機能を使うと、Spotlight と同じように検索できます。

1. Raycast のホットキーを押す（デフォルト: `option` + `space`）
1. ストアを開く（`store` と入力）
1. `GitLab Docs` をインストールする
1. （オプション）ショートカットを設定する
   1. `extensions` を検索する
   1. Enter キーを押す
   1. `GitLab Docs` を探す
   1. `Alias` または `Hotkey` を割り当てる

これで Raycast を使って検索できます。

1. Raycast のホットキーを押す
1. `GitLab Docs`、`GitLab Handbook`、または `Pajamas` と入力する
1. Enter キーを押す
1. 検索語を入力する
1. Enter キーを押す

選択したブラウザで検索結果が開きます。

![Raycast 検索の例](/images/tools-and-tips/raycast_docs_search.png)

## GitLab Unfiltered でイベントの録画を探す {#searching-recorded-events-using-gitlab-unfiltered}

[YouTube チャンネルの GitLab Unfiltered](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/featured)でイベントの録画を検索する手順は次のとおりです。

* [GitLab Unfiltered](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/featured)を開く
* トップバーの「Search」を示す虫眼鏡アイコンをクリックする
* 録画を探したいイベントを入力する（例: AMA、Group Conversation、Product Kickoff Review、Key Reviews など）
* 検索ページをスクロールして録画を見つける
* 「[Videos](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/videos)」タブをクリックすることもできる
* 「Date Added (newest)」または「Date Added (oldest)」で並べ替える
* 必要な録画を見つける
* 部門別、チーム別、トピック別の「[Playlists](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/playlists)」から録画を探すこともできる

## Git history と Git blame を使った変更の検索 {#searching-for-changes-using-git-history-and-git-blame}

{{< youtube "VsgToca4oCw" >}}

*上記の [GitLab Unfiltered](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A)の動画で、Darren M. が Git のファイル履歴と Git blame を使ってハンドブックの変更を追跡する手順を簡単に紹介しています。*

GitLab のリポジトリで [Git のファイル履歴](https://docs.gitlab.com/ee/user/project/repository/files/git_history.html)と [Git blame](https://docs.gitlab.com/ee/user/project/repository/files/git_blame.html)を使って変更を検索できます。

Git のファイル履歴では、そのファイルを変更したコミットの一覧を確認できます。Git blame ではさらに、各行を最後に変更した日時や変更者、コミットハッシュを確認できます。

たとえば「GitLab はいつ BlueJeans から Zoom に切り替えたのか」を調べるときに便利です（`2016-09-22` の[このコミット](https://gitlab.com/gitlab-com/www-gitlab-com/commit/5ecfa0794f09337d9f2509f4583c34d56904e24c)に、両サービスに言及した当時のハンドブックの変更内容があり、答えがわかります）。

GitLab のウェブサイトやハンドブックの変更は [`www-gitlab-com` リポジトリ](https://gitlab.com/gitlab-com/www-gitlab-com)で、GitLab ドキュメントの変更は[こちら](https://gitlab.com/gitlab-org/gitlab-docs)で調べられます。

## GitLab の検索バーから目的のページに移動する {#navigating-gitlab-using-the-gitlab-search-bar}

GitLab には、ページ移動用のショートカットがいくつか組み込まれています。検索バーに入力すると、移動先のページが候補に表示されます。検索バーを使ってプロジェクトやグループ間を移動することもできます。

GitLab チームメンバーの [Dylan](https://gitlab.com/DylanGriffith)が、次の動画で使い方を紹介しています。

{{< youtube "OE9b0Qc6KaI" >}}
