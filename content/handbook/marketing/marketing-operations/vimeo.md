---
title: "Vimeo"
description: "Vimeo は動画ホスティング、共有、サービスのプラットフォームです。"
upstream_path: /handbook/marketing/marketing-operations/vimeo/
upstream_sha: "a6d55368c73e5825dab217629d9ddb5d23a5fb53"
translated_at: "2026-07-30T09:08:29+09:00"
translator: claude
stale: false
lastmod: "2026-07-28T15:04:15+01:00"
---

## Vimeo について {#about-vimeo}

Vimeo は動画ホスティング、共有、サービスのプラットフォームです。

## アクセス {#access}

### 個別アクセス

Vimeo は Okta と接続されています。アクセスをリクエストするには、[アクセスリクエストを作成](/handbook/eta/corporate-it/end-user-services/access-requests/access-requests/)し、プロビジョニングのために GitLab ユーザーグループ `gitlab-com/gl-security/corp/helpdesk` を使用してください。アクセスを希望する理由のビジネスケースを必ず含め、ディジタルプロダクションのチームメンバーをタグ付けしてください。Vimeo にプロビジョニングされたら、必要に応じて Marketing Ops が権限セットを調整できます。

### 一括アクセス

チームが Vimeo へのアクセスを必要としている場合は、[一括アクセスリクエスト](/handbook/eta/corporate-it/end-user-services/access-requests/#individual-or-bulk-access-request)をオープンし、プロビジョニングのために GitLab ユーザーグループ `@gitlab-com/gl-security/corp/helpdesk` を使用してください。Business Ops が Okta にグループを作成し、SSO 経由で Vimeo にプッシュします。アクセスが付与されたら、`@MihaiConteanu` にメンションして、グループ内の各ユーザーの権限を更新するよう依頼してください。Okta で作成されたグループは Vimeo の `Manage Team` セクションには同期されません。グループまたはチームの一部として個々のユーザーが表示され、チーム自体は表示されません。ただし、このグループ／チームはフォルダー権限とアクセスに関しては同期されます。Vimeo の特定のフォルダーへのアクセスをチーム全体に提供するには、Vimeo でフォルダー設定をクリックし、`Share` をクリックします。そこで、選択したフォルダーに対するチーム全体の権限を調整できます。

### ユーザーロール

[アカウントへのチームメンバーの管理](https://help.vimeo.com/hc/en-us/articles/12425434123793-How-to-add-team-members-to-your-account)

1. `Uploaders` - Uploaders はアカウントに動画をアップロードすることのみができます。アップロードページでは、自分のアカウントへのアップロードと、企業アカウントへのアップロードを切り替えできます。Uploaders は、企業アカウントにアップロードされている動画のタイトルと説明のみを編集できます。Uploader が企業アカウントに追加した動画は[プライバシー設定](#privacy-settings-overview) `Only Me` を持ちますが、アカウント所有者として、アップロード後に動画のプライバシー設定を変更できます。**注:** Uploaders はアップロードページから正しいアカウントを選択していることを確認する必要があります。Uploaders はそれ以外、企業アカウントへのアクセスは一切ありません。動画をアップロードした後に閲覧・編集することはできず、企業アカウントの設定にアクセスすることもできません。
1. `Viewers` - Viewers はアカウント内の特定のフォルダーに招待できますが、それらのフォルダーのコンテンツへのアクセスは限定的です。レビューページにアクセスし、メモを残し、それらのフォルダー内の動画を共有できます。アップロード、編集、公開、または作業メンバー向けの他の設定や領域へのアクセスはできません。
1. `Contributors` - Contributors はアカウント内の特定のフォルダーへのアクセスに招待できます。フォルダー内で動画をアップロード、編集、レビュー、共有、公開できますが、他のフォルダーやアカウントの他の領域にはアクセスできません。Contributor は、フォルダーのタイトルを変更したり、フォルダーを削除したり、アカウントから動画を削除したりすることもできません。Contributor はフォルダー内の動画の設定や、過去 30 日間の数値を持つ analytics タブを表示できますが、動画の高度なアナリティクスにはアクセスできません。`Video Manager` 内では、Contributors は招待されたフォルダーのみを表示できます。さらに、Contributors はコントリビュートしているフォルダー内のアーカイブされたライブイベントの設定にアクセスできます。Contributors は、外部エンコーダーを RTMP 経由で使用している場合 (Owner または Admin がイベントを作成し、Contributor に RTMP URL とストリームキーを提供した後)、Vimeo へのライブイベントを開始できます。**注:** Vimeo アカウントが Facebook などの他のソーシャルアカウントに接続されている場合、Contributor がエンコーダーから開始するすべてのライブイベントは、その送信先にもサイマルキャストされます。
1. `Admins` - Admins は、すべての動画、フォルダー、コレクションのアップロードと管理を支援できます。Admins はアカウント設定や支払い情報にアクセスすることはできません。Admins は動画を削除することもできません。これはアカウント所有者のみが実行できます。Admins は次の機能にアクセスできます。
   - コレクションの作成、管理、削除
   - フォルダーの作成、管理、削除
   - 動画のプライバシー設定の変更
   - 動画の高度なアナリティクスの表示
   - ライブイベントの作成
   - ライブイベントのプライバシー設定、埋め込みカスタマイズ、インタラクションツール設定の調整
   - WebRTC または外部エンコーダーからの RTMP を使用したライブイベントへのストリーミング
   - ライブイベントの終了
   - チャットトランスクリプトのエクスポート
1. `Owners` - Owners のみが次のことを行えます。
   - アカウントのプロフィールページの編集と整理
   - サイマルキャスト設定へのアクセス
   - API 統合エンコーダーとアプリケーションの認証 - これは、アカウントに直接ログインして Vimeo に接続できるエンコーダーを意味します (例: Livestream Studio (ログイン経由)、Mevo、Vimeo モバイルアプリ、その他のサードパーティ直接統合)
   - ライブイベントの削除
   - Developer API へのアクセス、およびアカウント用の開発者アプリの作成と管理

## サポート

1. Slack の `#brand_video`
1. [サポートに問い合わせ](https://help.vimeo.com/hc/en-us)
1. [ヘルプセンター](https://help.vimeo.com/hc/en-us)

## トレーニング

1. [オンボーディングコール (GitLab チーム - 内部利用のみ) 202005](https://drive.google.com/file/d/1k61AoPcGBNtXIUltYEHOk6_9vFBUDGYB/view?usp=sharing)
1. [トレーニングコール (GitLab チーム - 内部利用のみ) 202006](https://drive.google.com/file/d/14jHp_nZGVBml7ipz1ZpeCvuAJInrADdk/view?usp=sharing)
1. [Video School](https://vimeo.com/videoschoolvideos)

## Video Manager

[video manager](https://help.vimeo.com/hc/en-us/articles/12426274382609-Manage-videos-in-your-libraries) は、すべての動画アップロードを保存・管理する場所です。

Vimeo.com にアクセスすると、まず video manager にランディングします (ログイン時)。Video manager には、アップロードされたすべての動画 (公開・非公開ともに)、動画ドラフト、ショーケース、ライブイベントが格納されます。

サイドバーメニューの `Videos` オプションから video manager にアクセスすることもできます。

### フォルダーの作成

1. サイドバーメニューの `Videos` オプションの横にある `+` アイコンをクリックします。
1. フォルダーに分かりやすい名前を入力します。
1. このフォルダーを特定のチームメンバーと共有したい場合、メールアドレスで追加するか、アカウント内のチームメンバーリストから選択して追加します。
1. `Notifications` タブで、Slack に接続してフォルダー通知を送信する機能をトグルでき、動画やレビューページなどでのチームのアクティビティを追跡できます。
1. フォルダー情報とオプションの入力が完了したら、`Create` をクリックします。

### 動画削除ポリシー

Vimeo で動画を削除する権限を持つのは `Owner` ロールのみです。そのため、Vimeo に `TO BE DELETED` という名前のフォルダーを用意しています。削除をマークしたい動画がある場合は、このフォルダーに移動してください。`Owner` ロールは、このフォルダー内の 30 日以上経過した動画、または依頼に基づいて動画を削除します。

## Create

[Vimeo Create](https://help.vimeo.com/hc/en-us/articles/12426490688913-Creating-and-editing-videos-with-Vimeo) は Vimeo の新しい動画作成ツールです。ストック動画、写真、個人の動画から、簡単かつ素早く独自の動画を作成できます。完全なチュートリアルは[ナレッジベースの記事を参照](https://help.vimeo.com/hc/en-us/articles/12426490688913-Creating-and-editing-videos-with-Vimeo)してください。

## アップロード {#upload}

Vimeo はほとんどの動画ファイル形式 (MP4、MOV、WMV、AVI、FLV) を受け入れます。Vimeo は音声ファイル、画像ファイル、その他の非動画形式 (MP3、WAV、WMA、JPG、PNG) を受け入れません。アップロード前にソースファイルを圧縮する場合は、[これらのガイドライン](https://help.vimeo.com/hc/en-us/articles/12426043233169-Video-and-audio-compression-guidelines)に従ってください。Vimeo への動画のアップロードに関する詳細情報は、[このヘルプ記事を参照](https://help.vimeo.com/hc/en-us/articles/12426058107409-Prepare-to-upload)してください。

## ライブイベント {#live-events}

バーチャルイベントの実施に関する詳細情報は、[バーチャルイベントハンドブックページ](/handbook/marketing/virtual-events/)を参照してください。

### ベストプラクティス

- [ストリーミングのベストプラクティス](https://help.vimeo.com/hc/en-us/articles/12426924057617-Streaming-Best-Practices)
- [ストリーミングの推奨ネットワーク構成](https://help.vimeo.com/hc/en-us/articles/12426939452817-Recommended-network-configuration-for-live-events)
- [ストリーム視聴のためのネットワークおよびブラウザー要件](https://help.vimeo.com/hc/en-us/articles/12426098107793-Network-and-browser-requirements-for-viewing-streams)

### ライブイベントの作成

#### ステップ 1

1. 左サイドバーメニューで `Live Events` を選択します。
1. テーブル内のイベントリストの下にある `Create live event` をクリックします。左上の `New video` ボタンをクリックして `Create live event` を選択することもできます。
1. ダイアログボックスがポップアップ表示され、イベントに関する詳細を入力するよう求められます。`Event title` フィールドにイベントのタイトルを入力します。
1. これが 1 回限りのイベントか定期的なイベントかを選択します。
1. 開始日を選択します (該当する場合; オプション)。
1. 開始日を選択すると、時刻フィールドがアクティブになり、時刻を入力できます (該当する場合、オプション)。
1. このイベントのプライバシーを選択します。利用可能なオプションは: `Public`、`Only me`、`Password`、`People I follow`、`Private link`、`Hide from Vimeo` です。これらのオプションの詳しい説明は [プライバシー設定の概要](#privacy-settings-overview) を参照してください。
1. `Next` をクリックします。

#### ステップ 2 {#step-2}

1. 次のページで、ライブイベントの設定を選択します。左サイドバーの `Event` タブの下で、`Chat` 機能をオンまたはオフにトグルします (Vimeo で埋め込みを選択した場所にのみ表示)。[チャットの有効化、無効化、モデレーションに関する詳細情報](https://help.vimeo.com/hc/en-us/articles/12426972862737-Enable-disable-and-moderate-chat)。
1. `Viewing privacy` で、ライブイベントに対してさまざまなプライバシーオプションを選択できます。
1. `Description` フィールドの下で、ライブイベントの説明を入力します。
1. 動画プレビューの下で、動画カバーのサムネイルを選択し、イベントの開始時刻を編集できます。
1. `Embed` タブの下で、埋め込みコードを生成する前にオンまたはオフにトグルしたいオプションを選択します。最初に、希望する埋め込みプライバシーを選択します。`Anywhere`、`Nowhere`、または `Specific domains` を選択できます。[ライブイベントのプライバシー設定を参照](#live-event-privacy-settings)。
1. `Video Controls` の下で、ライブイベントに対するオプションをオン/オフにトグルします。[埋め込みプレーヤーのカスタマイズと埋め込みプリセットの追加に関する詳細](https://help.vimeo.com/hc/en-us/articles/12426259745937-How-do-I-customize-the-embedded-player)。
1. 希望するインタラクションツールとそれぞれの設定を選択します (オプション)。詳細は[インタラクションツール](#interaction-tools)を参照してください。
1. `Destinations` タブの下で、ライブイベントをストリーミングする場所を選択します。利用可能なストリーミング先: Vimeo。[今後さらに送信先を追加予定](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/issues/3872)。`Next` をクリックします。
1. Vimeo がデバイスのマイクとカメラの使用許可を求めます。許可後、低解像度のプレビューがオーディオ/ビデオの入出力をテストするために利用可能になります。次の機能を含むストリームを管理するための新しいサイドバーメニューが利用可能であることに注意してください: [Destinations](#destinations)、[Chat](#chat)、[Polls](#polls)、[Q&A](#q--a)、[Graphics](#graphics)、[Stream Health](#stream-health)。ライブイベントのセットアップに基づいて、これらの機能の 1 つ以上が有効になっていない場合があります。
1. すべてのライブストリーム設定が完了し、ドライランが正常に完了したら、右上の `Go Live` ボタンをクリックします。

## ストリームヘルス {#stream-health}

[ストリームのパフォーマンスをリアルタイムで確認できます](https://help.vimeo.com/hc/en-us/articles/12426962093841-Stream-health-monitoring)。このツールに表示される情報は、Ingest サーバーログから直接取得され、ストリームが Vimeo Live バックエンドと最初に接触する場所です。

ストリームヘルスインジケーターは、ライブ設定ページとプレビューページの右上に表示されます。

上部のインジケーターバーは次のいずれかのステータスを表示します。

1. `Ready`: Webcam が接続され、ライブ配信の準備が整っています。
1. `Good connection`: ストリームが接続され (ブラウザー、RTMP、または統合エンコーダーのいずれかを介して)、Vimeo サーバーが安定したフレームレート/ビットレートを受信しています。
1. `Unstable connection`: Vimeo サーバーが、意図された設定からフレームレート/ビットレートが 15% を超えて低下したことを検出しました。これは、ネットワーク接続またはエンコーダーに問題がある可能性があることを意味します。
1. `Offline`: ストリームが Vimeo サーバーから切断されました。

### ストリームメトリクス

ストリームメトリクスは、受信ビットレートとフレームレートのデータを表示します。グラフはリアルタイムで更新され、ストリームの過去 10 分間のビットレート/フレームレートの変化を詳細に示します。

グラフの下には、ストリームのビットレート、平均ビットレート、フレームレート、平均フレームレート、ビデオ解像度が表示されます。これらのメトリクスもリアルタイムで更新されます。

### 高度なアナリティクス

ストリームメトリクスの下にある `Advanced Analytics` をクリックすると、ストリームに関する追加情報、すなわち動画コーデック、音声コーデック、AVC プロファイル、AVC レベルが表示されます。これらは、ストリームの動画と音声の圧縮形式 (AVC は Advanced Video Coding を意味します) を通知し、Session ID は Vimeo にとってあなたのストリームを識別する一意の文字列です。

各ユーザーには個人アカウントもあるため、私たちのアカウント固有の動画アナリティクスを表示するには、`GitLab` アカウントが選択されていることを確認してください。

## ライブ中の画面共有

ブラウザーベースのエンコーダーを使用して、[画面を視聴者と共有できます](https://help.vimeo.com/hc/en-us/articles/12426962678545-Share-your-screen-while-live)。これは、ライブイベントの `Vimeo Live Settings` ページで、Webcam とともに入力として利用できます。

## Graphics

[Graphics](https://help.vimeo.com/hc/en-us/articles/12426973321489-How-to-add-lower-third-graphic-overlays-to-events) を使用すると、Vimeo ライブプレビューページから直接、ローワーサード グラフィック、フルスクリーン グラフィック、ロゴをライブ放送に追加できます。

### Lower Thirds

「lower third」という名称は、画面の下 1/3 を具体的に指します。[これらのグラフィック](https://help.vimeo.com/hc/en-us/articles/12426973321489-How-to-add-lower-third-graphic-overlays-to-events)は、通常、ストリーム上のスピーカーや参加者を紹介したり、イベントの場所を識別したりするなどに使用されます。

**ローワーサードを作成する**

1. `Lower Third` の横にある `+` ボタンをクリックするか、`Lower Third` ドロップダウンメニューの下の `Create` をクリックします。1 つのローワーサードに 1 つの画像と 2 行のテキストを追加できます。**推奨:** 200 x 200 ピクセル以上、5MB 以下の正方形 PNG または JPG。
1. 私たちのブラウザーエンコーダープレビューウィンドウでローワーサードを 5 秒間プレビューします (あなただけが見られます)。
1. `"show" (eye)` アイコンをクリックしてライブプレーヤーにローワーサードを無期限に表示し、メニュー (3 点) にアクセスしてローワーサードの編集、複製、削除を行います。`+` ボタンを使用して追加のローワーサードを作成できます。複製オプションは、同じ画像で複数のローワーサードを作成する素早い方法です。ローワーサードはストリームの左下隅にのみ表示されます。

### Fullscreen Graphics

フルスクリーン グラフィックは、ローワーサードと同じように動作しますが、画面全体を覆います。これは、アクションが行われる前や、イベントの休憩中に情報を表示するのに最適です (例: 「Stay Tuned」、「We'll be right back.」)。

**フルスクリーン グラフィックを追加する**

1. Fullscreen の横にある `+` シンボルをクリックするか、Fullscreen ドロップダウンメニューの下の `Create` をクリックします。
1. 画像を追加します。テキストの 2 行はオプションです。Vimeo ライブ放送の最大解像度が 1920 x 1080 であるため、フルスクリーン グラフィックにもこの解像度の JPG または PNG ファイルを推奨します。サイズは 5MB 以下にしてください。さらに、フルスクリーンを動画の一部 (例: フレーム) を見せながらオーバーレイしたい場合は、アルファチャンネルがサポートされています。透過 PNG ファイルがこのユースケースに最適です。
1. `Preview` をクリックして、ブラウザーエンコーダープレビューウィンドウでグラフィックを 5 秒間表示します。
1. `Replace` で新しい画像を選択するか、`delete (trash) icon` で画像を削除します。次に、`show (eye icon)` でフルスクリーンを無期限に表示し、その後フルスクリーンを非表示にしたり、メニューにアクセスしてフルスクリーンの編集、複製、削除を行ったりするオプションもあります。**注:** フルスクリーンは動画を覆いますが、音声は覆いません。

### ロゴ

ロゴは、画面の右下隅に表示される小さなアイコンで、イベント中ずっとブランドを目立たせる微妙な方法として機能します。

**ロゴを追加する**

1. `Logo` の横にある `+` シンボルをクリックするか、`Logo` ドロップダウンメニューの下の `Create` をクリックします。
1. アップロードする画像は、200 x 200 ピクセルの正方形で、5MB 以下である必要があります。ロゴはストリームの右下隅にのみ追加できますが、フルスクリーン グラフィックの上やローワーサード グラフィックの右にも表示されます。
1. `Preview` をクリックして、ブラウザーエンコーダープレビューウィンドウでロゴを 5 秒間表示します。`Replace` で新しい画像を選択するか、`delete (trash) icon` で画像を削除します。次に、`show (eye icon)` でフルスクリーンを無期限に表示し、その後フルスクリーンを非表示にしたり、メニューにアクセスしてロゴの編集、複製、削除を行ったりするオプションもあります。

## Q & A

[Live Q&A](https://help.vimeo.com/hc/en-us/articles/12426977669777-How-to-set-up-and-manage-Live-Q-A) を使用すると、質問を受け付け、視聴者が人気順に質問を投票し、質問をストリームに公開し、最終的にそれらに回答できます。

### Q&A のセットアップ

1. ライブイベントを設定したら、サイドバーメニューから `Q&A` を選択します。
1. `Start Q&A` をクリックして、イベントを質問に対してオープンにします。これは、ストリーム前またはライブ中に行うことができます。**注:** イベントが放送されるまで、質問に対してアクションを実行できません。チャットユーザーは、[Live Chat](#chat) を介して質問を送信できることが通知されます。彼らが質問すると、送信時に Q&A ウィンドウに即座に投稿されます。彼らはまた、サムズアップアイコンをクリックして気に入った質問に投票できます。`Active` タブの下に、質問が入力され、`Recent` または `Popular` で並べ替えることができます。

### 質問の公開

1. 質問に答えるには、質問にカーソルを合わせて `Answer` をクリックします。グラフィックオーバーレイがローワーサードとして自動的に表示されます。**注:** ストリーム内で質問に対応することが期待されています。Q&A モジュールに回答を入力するオプションはありません。
1. `Active Questions` リストの `Hide (Show)` をクリックして、グラフィックオーバーレイを非表示にしたり (再表示したり) できます。
1. 質問への回答が完了したら、`Archive` をクリックしてリストから質問を削除します。質問に答えたり、ストリームに公開したりせずにアーカイブすることもできます。誤って質問をアーカイブした場合、`Archived` タブに切り替え、質問にカーソルを合わせて `Unarchive` をクリックできます。これにより、質問が `Active` タブに戻ります。

### Q&A の終了

1. Q&A セッションを終了するには、質問リストの下の `End Q&A` をクリックします。**注:** Q&A を終了しても [live chat](#chat) は終了しません。Live chat は放送が終了するとすぐに終了し、その後利用できません。Q&A を終了したら、ページの上部にある `Export` をクリックして、Q&A の CSV ログをエクスポートできます。
1. 定期的なイベントからストリーミングしている場合、このボタンは過去 30 日間のすべてのストリームの日時のリストを含むドロップダウンメニューを開きます。アクティブなイベントの場合は `Current event` を選択してください。

### Q&A エクスポート

CSV には次の情報が含まれます。

- 名前 (質問した人 / 匿名)
- 質問
- 送信時刻
- 賛成投票数
- 回答済み (yes/no)
- アーカイブ済み (yes/no)
- 承認済み (yes/no/N/A)
- Q&A 番号 (1 つのストリーム内で複数の Q&A セッションを実施した場合 (例: Q&A を開始し、終了し、放送終了前に再度開始した場合)、これにより、ストリームの過程でどの Q&A セッション中に質問されたかがわかります)。

## Polls

[Live polls](https://help.vimeo.com/hc/en-us/articles/12426972962193-How-to-create-and-manage-live-polls) を使用すると、ライブストリームに質問を挿入し、視聴者が [live chat](#chat) を介して回答できます。Polls は、視聴者からのフィードバックを収集する (回答はパーセンテージでランク付けされます) ためや、クイズとして (1 つのオプションが正解) 使用できます。1 つのストリームに対していくつでも投票を作成できますが、一度に開けるのは 1 つの投票のみです。

### 投票の作成

1. ライブイベントを設定したら、左サイドバーメニューの `Polls` をクリックします。
1. `Create Poll` ボタンをクリックします。
1. 質問と最大 4 つのオプションを入力します。そのオプションに関連する星アイコンをクリックすることで、1 つのオプションを正解としてマークするオプションがあります。
1. 投票が作成され、ライブになると、`Open poll` を選択して、この投票を表示し、視聴者が参加できるようにします。投票はライブになる前に作成できますが、ストリーミング中まで開くことはできません。開かれた投票は、ライブチャットの先頭にピン留めされ、すべての視聴者に表示されます。投票は必要な限り開いたままにできます。開いている間、`Show graphic` を選択でき、これによりストリーム自体に投票オプションが表示されます。各オプションのパーセンテージは、より多くの視聴者が参加するにつれて変化し続けます。
1. 視聴者が回答を提出するのに十分な時間が経過したら、`Publish results` をクリックして投票を閉じ、これ以上の回答を受け付けないようにします。`Show graphic/Hide graphic` ボタンを引き続き使用して、最終結果を表示または非表示にできます。投票が終了し、結果がもう必要なくなったら、`Archive` をクリックして削除できます。**注:** 投票結果は、イベント終了後 Vimeo アカウント内のどこにも保存されないため、削除する前にメモを取ってください。

## Chat

Chat はデフォルトで無効になっています。[ライブイベント作成のステップ 2](#step-2) で有効にできます。イベント所有者として、コメント削除と禁止機能を含むチャットモデレーション機能があります。

[チャットの有効化、無効化、モデレーションに関する詳細情報](https://help.vimeo.com/hc/en-us/articles/12426972862737-Enable-disable-and-moderate-chat)。

## Destinations

Vimeo は[サイマルキャスト](https://help.vimeo.com/hc/en-us/articles/12426986039825-Simulcast-overview)をサポートしており、Facebook Live、YouTube、LinkedIn、および任意のカスタム RTMP 送信先での同時ストリーミングが可能です。

[まもなく登場](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/issues/3872)。

## インタラクションツール {#interaction-tools}

[インタラクションツール](https://help.vimeo.com/hc/en-us/articles/12426192274961-How-to-add-cards-to-videos) を使用すると、動画内の意味のあるポイントで視聴者と関わり、追加の外部サイトやリソースに接続する機会を提供できます。

### Email capture

[Email capture](https://help.vimeo.com/hc/en-us/articles/12426216056849-How-to-add-registration-to-your-video) は、動画の前、最中、または後に表示でき、メールキャプチャフィールドの背後に動画を「ゲート」するオプション、または視聴者にスキップさせるオプションがあります。

埋め込み動画の前、最中、または後にメールキャプチャ画面を表示するように設定し、それらのメールアドレスをダウンロードできます。Vimeo と Marketo の間に直接統合はありません。動画ごとに 1 つのメールキャプチャ画面のみを設定できます。たとえば、動画の前にメールキャプチャ画面を表示することを既に選択している場合、埋め込み設定で最中または後に表示するオプションは表示されなくなります。**注:** Email capture は Facebook または Twitter ではサポートされていません。

**Email capture のセットアップ**

1. 動画の設定の `Interaction tools` タブに移動します。
1. 動画の前、最中、または後にメールキャプチャを有効にすることを選択します。動画の前または最中にメールキャプチャ画面を表示することを選択した場合、視聴者がメールキャプチャ画面をスキップすることを許可または防止するオプションがあります。また、メールキャプチャフィールドとともに表示される、最大 100 文字のカスタムメッセージを追加するオプションもあります。

**Email capture のインタラクション統計**

動画の統計パネルから、過去 30 日間でメールキャプチャ画面が表示された回数と送信されたメールアドレスの数を確認できます。[動画インタラクションツールの統計についてさらに詳しく](https://help.vimeo.com/hc/en-us/articles/12426973464465-Live-analytics-overview)。

**キャプチャされたすべてのメールを CSV としてダウンロードする**

`Account Settings` の `Marketing` タブで、埋め込み動画を介してキャプチャされたすべてのメールの CSV をダウンロードできます。CSV には、各メールアドレスに関連付けられた名前 (提供された場合)、動画 ID、ドメイン、キャプチャ日が含まれます。CSV をダウンロードするには:

1. `Download email addresses` 見出しの下のボタンをクリックします。CSV を初めてダウンロードするとき、次の規約に同意するよう求められます。
    - 収集したメールアドレスをマーケティング目的にのみ使用します。
    - これらのメールアドレスを他者と共有しません。
    - CAN-SPAM、CASL、その他の適用法に準拠します。
    - オプトアウトメカニズムを提供し、オプトアウトリクエストに迅速に対応します。

承諾すると、CSV がダウンロードされます。

**個別の動画のキャプチャされたメールをダウンロードする**

特定の動画からのメールアドレスのみが必要な場合、video manager に移動して該当の動画の CSV をダウンロードできます。希望する動画を選択し、`Analytics` > `Interaction` に移動して `Download email addresses` をクリックします。

### Cards

[Cards](https://help.vimeo.com/hc/en-us/articles/12426192274961-How-to-add-cards-to-videos) は、再生中に表示されるように設定でき、画面に 6 秒間表示されるカスタマイズ可能な通知スタイルのレイヤーです。

### End screens

[End screens](https://help.vimeo.com/hc/en-us/articles/12426231346449-About-end-screens) を使用すると、動画の再生終了時に何を表示するかを正確に決定できます。

## プライバシー設定の概要 {#privacy-settings-overview}

1. `Anyone` - 誰でもこの動画を見ることを許可する。
1. `Only me` - 自分以外には誰もこの動画を表示しない
1. `Only people I follow` - Vimeo でフォローしている人にのみ動画を表示する (注: この設定では、フォローしている人があなたの動画をフィードに表示するようになります)
1. `Only people I choose` - この動画を共有したい人を選択する (注: この設定は、フォローしている他の Vimeo メンバーとの共有でのみ機能します)
1. `Only people with a password` - パスワードでこの動画を保護する (注: パスワード保護された動画を非 Vimeo メンバーと共有できます)。
1. `Only people with the private link` - リンクを持っている人にのみ動画を表示する。(動画はチャンネルやグループに表示されず、追加したクレジットは削除されます。)
1. `Hide this video from vimeo.com` - この動画は他のサイトに埋め込めますが、vimeo.com では表示できません。(動画はチャンネルやグループに表示できませんが、ショーケースやポートフォリオに追加できます。)

[プライバシー設定に関する詳細情報](https://help.vimeo.com/hc/en-us/articles/12426199699985-Overview-of-video-privacy-settings)。

### ライブイベントのプライバシー設定 {#live-event-privacy-settings}

1. `Anywhere` は完全にオープンなプライバシーです。
1. `Nowhere` は埋め込みを完全に無効にします。
1. `Only on sites I choose` を使用すると、埋め込みプレーヤーをホストすることを許可された特定の URL を入力できます。

[ライブ動画のプライバシー設定の変更に関する詳細情報](https://help.vimeo.com/hc/en-us/articles/12426977279889-Change-the-privacy-settings-of-your-Live-videos)。

## Showcases

[showcase](https://help.vimeo.com/hc/en-us/articles/12426259177105-How-to-create-a-showcase) を使用すると、動画をまとめて整理し、公開または非公開で共有できます。Showcase は、動画のコレクションをあらゆる視聴者に配信するための優れた方法です。パスワード保護を使用すると、誰がそれぞれを見るかを正確に制御できます。

### Showcase の作成

1. 左サイドバーメニューの `Showcases` の横にある `+` アイコンをクリックします。
1. ショーケースのタイトルと説明を入力します。
1. ショーケースの[プライバシーレベル](/handbook/marketing/marketing-operations/vimeo/#privacy-settings-overview)を選択します。選択するプライバシーレベルによって、`SEO: Show in Google results` をオンまたはオフに切り替えるかどうかが決まります。
1. 右ウィンドウペインで、`Add video` ボタンをクリックして、オンデマンド動画をショーケースに追加します。ショーケース用の[ライブイベント](/handbook/marketing/marketing-operations/vimeo/#live-events)を作成することもできます。
1. 左サイドバーメニューで `Assets` をクリックします。ここで、ロゴ、サムネイル、アクセントカラーなどのブランド資産をショーケースに追加できます。
1. 左サイドバーメニューで `SEO` をクリックします。ステップ 3 で `SEO: Show in Google results` をオフにした場合、このステップは無視してください。`SEO: Show in Google results` をオンにした場合、このショーケースのサイトタイトル、説明、メタキーワードを入力します。[ショーケースでの SEO に関する詳細はこちら](https://help.vimeo.com/hc/en-us/articles/12426274485521-Search-Engine-Optimization-SEO-with-showcases)。
1. 左サイドバーメニューで `Web` をクリックします。ショーケースのさまざまなレイアウトオプションをオン/オフにトグルします。右ウィンドウペインには、オプションをトグルすると、ショーケースがどのように見えるかのプレビューが表示されます。
1. `Domain` タブで、`Vimeo URL` を選択します。右ウィンドウペインで、ショーケースの URL をカスタマイズしてリンクをコピーできます。
1. ショーケースをウェブサイトに埋め込む場合、左サイドバーメニューで `Embed` を選択します。埋め込みコードをコピーする前に、ショーケースの埋め込みオプションをオン/オフにトグルします。
1. ショーケースのオプションを最終決定したら、右上のナビゲーションの `Share` ボタンをクリックします。リンクをコピーするか、オプションのメッセージを添えて電子メールで送信できます。

### カスタムドメイン

ショーケース用に[カスタムドメイン](https://help.vimeo.com/hc/en-us/articles/12426259177105-How-to-create-a-showcase#customdomain)を作成できます。ご興味があれば、marketing ops で issue をオープンしてください。

## アナリティクス

アナリティクスを使用すると、動画と Vimeo アカウントに関する詳細なインサイトにアクセスできます。すべてのメンバーは、全体的な動画パフォーマンス、高度なアナリティクスと機能を追跡できます。

動画[アナリティクス](https://help.vimeo.com/hc/en-us/articles/12426192701841-Analytics-feature-access-by-account-type)にアクセスするには、左上のナビゲーションメニューの `Manage Videos` にカーソルを合わせて `Analytics` をクリックします。

完全なチュートリアルは[ナレッジベース記事を表示](https://help.vimeo.com/hc/en-us/articles/12426192701841-Analytics-feature-access-by-account-type)してください。

## 統合

### Okta

Vimeo は[アクセス](#access)のために Okta と統合されています。

### Slack

チームやプロジェクトで [Slack 統合](https://help.vimeo.com/hc/en-us/articles/12426259504145-Slack-integration-with-Vimeo) を追求することに関心がある場合は、marketing ops で issue をオープンしてください。

### ソーシャルメディア

[評価中](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/issues/3872)。

### Google Tag Manager

次のイベントアクションがプレーヤーから送信され、[Google Tag Manager 経由で追跡されています](https://help.vimeo.com/hc/en-us/articles/22098668654481-Google-Tag-Manager-Integration):

1. load
1. play
1. progress - 25%
1. progress - 50%
1. progress - 75%
1. progress - 100%
1. `emailcapture`
