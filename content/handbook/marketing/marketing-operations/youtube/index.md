---
title: "YouTube の使い方とアクセス方法"
description: "GitLab では、グループカンバセーションのライブ配信やマーケティング動画、デモなど、動画コンテンツの唯一の信頼できる情報源（SSoT）として YouTube を使っています。"
upstream_path: "/handbook/marketing/marketing-operations/youtube/"
upstream_sha: "e645aac6dc6fbb0b759b92ed32f016aaed5ef4b8"
translated_at: "2026-11-20T21:27:01Z"
translator: claude
stale: false
lastmod: "2026-11-20T13:41:20+11:00"
---

## チャンネル {#channels}

GitLab で使っている YouTube チャンネルは次の 2 つです。

1. [Branded](https://www.youtube.com/channel/UCnMGQ8QHMAnVIsI3xJrihhg)では、広くコミュニティに向けて動画を発信します。マーケティングやイベントの動画、顧客やコミュニティ、ユーザーの体験談、採用に向けて会社の魅力を伝える動画、入念に仕上げた営業用の動画やデモなどが対象です。[GitLab のインフォマーシャル](https://www.youtube.com/watch?v=gzYTZhJlHoI)がその一例です。
1. [Unfiltered](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/)では、チームメンバーやコミュニティメンバーに向けて、チームミーティング、ディスカッション、毎月のリリースのキックオフ、オフィスアワー、CEO 101 ミーティング、気軽なデモなど、さまざまな動画を共有します。[Plan グループの週次ミーティング](https://www.youtube.com/watch?v=xXGAcFyBupA)がその一例です。
1. [Community coders](https://www.youtube.com/channel/UCVxPq_cVcZ5-ga9OTHKmuOg)は、**コミュニティが運営するチャンネル** です。チームメンバーやコミュニティメンバーに向けて、コミュニティでのコーディングやペアプログラミングの様子など、さまざまな動画を共有します。

**Branded** チャンネルへの投稿はすべて、ブランドや制作の基準を満たしているか、事前に Digital Production に確認してもらいましょう。Branded チャンネルに投稿するのが適切か迷ったら、[Slack で Digital Production チーム](https://gitlab.slack.com/archives/C01LRUKFQTB)に相談してください。

## 公開または非公開でのライブ配信 {#public-or-private-streaming}

GitLab では、チームメンバー全員に、ミーティングやイベントを GitLab Unfiltered でライブ配信することをお勧めしています。初めての方も、以下の手順をぜひご覧ください！

### ライブ配信を選ぶ理由 {#why-livestream}

録画を後からアップロードするよりもライブ配信を優先するのは、次の理由からです。

1. より多くの人がリアルタイムで参加できます。
1. 後から動画を YouTube にアップロードする手間が省けます。
1. 動画をアップロードし忘れる心配がありません。
1. 内容が公開されることを参加者全員が把握できます。

ライブ配信をしていないときに、興味深い話題が出ることもあります。
その場合は、録画を [YouTube にアップロード](#uploading-conversations-to-youtube)できます。

### ライブ配信の注意点 {#considerations-for-livestreams}

1. [録画を開始するときのガイドライン](/handbook/eta/corporate-it/end-user-services/supported-apps/zoom/zoom-recording)に忘れずに従ってください。
1. Zoom から直接ライブ配信できるのはホストだけです。現在のホストは、他の参加者にホスト権限を移せます。
1. ミーティングに複数のホストがいる場合、Zoom から直接ライブ配信できるのは **ミーティングに最初に参加したホスト** だけです。別のチームメンバーが配信開始を担当する場合は、ホストが Zoom ミーティング中に次の手順でその人にホスト権限を移せます。
    - 現在のホストが、権限を移す相手の名前にカーソルを合わせます。
    - 「More」を選択します。
    - 「Make Host」をクリックし、「Yes」を選択します。
    - これで新しいホストが Zoom からミーティングをライブ配信できるようになります。
1. 通常、ライブ配信では、[参加者をパネリストに昇格させる操作](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063276)を別の人に担当してもらうと便利です。
1. アクセシビリティを高めるため、[リアルタイムの文字起こしを有効にしてください](/handbook/eta/corporate-it/end-user-services/supported-apps/zoom/zoom-additional-config/#enable-captions-and-live-transcription)。
1. **YouTube 動画の説明欄には機密情報を書かないでください。[非公開動画の説明が公開動画にも反映されることがある](https://gitlab.com/gitlab-com/business-ops/team-member-enablement/issue-tracker/-/issues/809)という不具合があるためです**

### Zoom からライブ配信する {#livestream-with-zoom}

1. [GitLab Unfiltered アカウント](/handbook/marketing/marketing-operations/youtube/#unable-to-view-a-video-on-youtube)でログインできるか試して、YouTube の GitLab Unfiltered チャンネルへのアクセス権があることを確認します。GitLab Unfiltered の非公開動画を視聴できない場合は、[アクセス権の取得手順](/handbook/marketing/marketing-operations/youtube/#access)に従ってください。画面左上のログインユーザー欄に、仕事用や個人用のメールアドレスではなく GitLab Unfiltered と表示されているか、もう一度確認します。

1. Zoom の[ミーティングの詳細設定](https://zoom.us/profile/setting#advanced_meeting_options)で YouTube へのライブ配信を有効にします。

![「More」ボタンをクリック](/images/marketing/marketing-operations/youtube/zoom_livestream_settings.png)

1. \[ More ] ボタンをクリックし、`Live on YouTube` をクリックします。

![「More」ボタンをクリック](/images/marketing/marketing-operations/youtube/zoom_live_on_youtube.png)

1. `GitLab Unfiltered` または `GitLab` を選択します。

![アカウントを選択](/images/marketing/marketing-operations/youtube/choose_your_account.png)

1. `[Allow]` ボタンをクリックして、YouTube アカウントに権限を付与します。

![権限を付与](/images/marketing/marketing-operations/youtube/grant_permissions.png)

1. [録画の開始手順](/handbook/eta/corporate-it/end-user-services/supported-apps/zoom/zoom-recording)に従います。

![ライブ配信の設定](/images/marketing/marketing-operations/youtube/stream_settings.png)

1. 配信が始まったら、画面左上の「Live on YouTube」の横にある下矢印をクリックします。「Copy Streaming Link」をクリックし、ミーティング後にすぐに動画を見られるよう、コピーしたリンクをミーティングのアジェンダに貼り付けます。

![配信へのリンク](/images/marketing/marketing-operations/youtube/youtube-stream-link.jpg)

#### 動画で見る YouTube ライブ配信の手順 {#video-walkthough-of-how-to-livestream-to-youtube}

次の 5 分間の動画で、Zoom ミーティングを YouTube の Unfiltered チャンネルでライブ配信する方法を紹介します。

<figure class="video_container">
  <iframe src="https://www.youtube.com/embed/mWWWdbS2q9U" frameborder="0" allowfullscreen="true"> </iframe>
</figure>

配信の開始時に「Please grant necessary privilege for live streaming」という権限エラーが表示された場合は、上記の手順 4 で先に `user@gitlab.com` アカウントを選ぶ必要があるかもしれません。権限の付与を求められたら許可してください。その後、手順 3 に戻り、今度は手順 4 で GitLab または GitLab Unfiltered を選択します。問題が解決しない場合は、#it-help に連絡してください。

### OBS からライブ配信する {#livestream-with-obs}

1. [OBS Studio](https://obsproject.com/download)をインストールして起動します。

1. OBS の自動設定を許可します。
    ![OBS の自動設定](/images/marketing/marketing-operations/youtube/obs_run_autoconfig.png)

1. 推奨の映像設定を適用します。
    ![OBS の推奨設定](/images/marketing/marketing-operations/youtube/obs_default_video_settings.png)

1. サービスで「Custom」を選択し、[GitLab の Unfiltered チャンネル](https://www.youtube.com/live_dashboard?nv=1#)にライブ配信するように OBS を設定します。
    ![OBS でサービスを設定](/images/marketing/marketing-operations/youtube/obs_configure_stream.png)

1. 「Sources」で Web カメラを「Video Capture Device」として追加します。
    ![OBS に Web カメラを追加](/images/marketing/marketing-operations/youtube/obs_video_source.png)

## すべての動画を投稿する {#post-everything}

GitLab では、機密情報を含まない動画はすべて YouTube に投稿します。
動画の共有には次のような効果があるとわかりました。

1. **採用** - 候補者がミーティングの様子を見て、会社の雰囲気をつかめます。
1. **人材の定着** - 動画を共有することで、私たちがバリューに掲げる透明性が一層高まります。
1. **コミュニティ** - 社内の活動に自分も参加しているという実感が強まります。
1. **営業** - トレーニング資料を見てもらうだけで販売につながります。
1. **イネーブルメント** - 特定のテーマについて詳しく学べるコンテンツを見つけられます。
1. **認知度の向上** - 多くの人が YouTube で長い時間を過ごしており、私たちの動画も合計でかなりの回数再生されています。
1. **トレーニング** - チームメンバーにとっても、YouTube のほうが動画を視聴しやすくなります。詳しくは「[Google Drive を使わない理由](#why-not-google-drive)」をご覧ください。

## 動画の品質に最低基準はありません {#no-quality-bar}

動画の出来が十分かどうかを心配する必要はありません。理由は次のとおりです。

1. [YouTube の GitLab Unfiltered アカウント](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/)は、社外の人とも気軽に交流し、情報を共有する場です。Unfiltered チャンネルでは、チームミーティング、ディスカッション、毎月のリリースのキックオフ、オフィスアワー、CEO 101 ミーティング、気軽なデモなど、さまざまな動画を共有しています。
1. アルゴリズムが動画ごとに適切な配信規模を決めてくれます。
1. ドキュメントなど、動画の内容に関連する箇所に動画を埋め込めます。
1. 必要なら後から動画を改善できます（[すぐに本題に入るように冒頭をカットする](https://support.google.com/youtube/answer/9057455?hl=en)、文字起こしや詳しい説明、関連資料へのリンクを追加するなど）。
1. 必要なら後から撮り直したり、インタビューをしたりすることもできます。
1. トークンの漏えいを防ぐため、GitLab Unfiltered に動画をアップロードする前に「[シークレットを共有しない](#dont-share-secrets)」を最後まで読んでください。

## 余計な手間をかけない {#no-extra-work}

Unfiltered チャンネル向けに動画を作るために、仕事を増やす必要はありません。
いつもどおりに仕事を進めてください。
ただし、参加者以外にも興味を持つ人がいそうなミーティングは、Unfiltered チャンネルでライブ配信しましょう。
また、その場にいない人にも関係がありそうな話をし始めたら、録画ボタンを押してください。

## すぐに非公開に切り替える {#make-private-quickly}

Unfiltered チャンネルの動画について何か懸念の声が上がったら、誰でもその動画を非公開にできます。
許可を待つ必要はありません。該当するチャンネルの YouTube Studio（[Unfiltered はこちら](https://studio.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/videos/upload)）を開き、動画を「非公開」に設定してください。
ライブ配信の動画には専用のタブがあります。
非公開にする必要のない動画を非公開にしてしまっても、「公開」に設定し直すだけで元に戻せます。

### シークレットを共有しない {#dont-share-secrets}

2025 年 7 月から、チームメンバーには [GitLab Video Scanner](https://internal.gitlab.com/handbook/security/product_security/token-leaks/video_scanner/)を使った動画のアップロードを推奨しています。この社内サービスは、GitLab Unfiltered チャンネルで動画を公開する前に、動画にシークレットやトークンが含まれていないかをスキャンします。

シークレット（アクセストークン、秘密鍵、パスワード、GitLab のインフラ上で稼働するシステムの認証情報など）や、GitLab チームメンバーの個人情報（電話番号、自宅の住所）は、決して公開してはいけません。シークレットやチームメンバーの個人情報がわかる動画を、YouTube で一般公開しないでください。

同様に、社内限定の文書や、非公開または機密の Issue を YouTube 動画で一般公開しないでください。

動画にシークレットや機密情報が含まれている場合は、次のように対処してください。

1. YouTube でも他の公開プラットフォームでも、動画を公開しないでください。
2. 動画で漏えいしたシークレットはすべて直ちに失効させてください。
3. 個人情報など、シークレット以外の機密情報は、[YouTube Studio のぼかし機能](https://support.google.com/youtube/answer/9057652?hl=en)を使って隠してください。
4. すべてのシークレットを失効させ、機密情報を隠した場合に限り、動画を公開できます。

ぼかしを入れても、漏えいしたシークレットは失効させる必要があります。ぼかしだけで済ませず、必ずシークレットの失効を優先してください。

シークレットや非公開情報を含む動画を誤って Unfiltered チャンネルにアップロードした場合は、[すぐに非公開に切り替えてください](#make-private-quickly)。次に、Slack で `/security` を使って[オンコール担当のセキュリティエンジニアに連絡](/handbook/security/security-operations/sirt/engaging-security-on-call/#engage-the-security-engineer-on-call)し、情報漏えいへの対応を依頼してください。
シークレットや社内情報が漏えいした動画を再公開できるのは、すべてのシークレットを失効させ、機密情報を隠したことを確認した後に限ります。

## Google Drive を使わない理由 {#why-not-google-drive}

Google Drive は動画配信用に設計されていないため、アップロードや処理に時間がかかることがよくあります。具体的には次のような問題が起こり得ます。

1. アップロードに時間がかかり、途中で失敗するおそれがあります。長い動画では最大 10 時間かかることもあります。
1. アップロードした動画をすぐに再生できるように設計されていないため、処理に時間がかかります。
1. 再生時に画質が低下します。
1. 字幕に対応していないなど、誰もが視聴しやすい環境が整っていません。
1. 動画が検索用のインデックスに登録されません。
1. 他の従業員にとっても社外の人にとっても、透明性が低くなります。
1. 複数の端末で視聴するのが困難です。
1. 再生リスト、チャプター、説明欄、埋め込み、タイムコードなどの重要な機能にも対応していません。

[非公開動画](#visibility)も含め、動画には必ず YouTube を使ってください。Google Drive は決して使わないでください。YouTube の動画には次の利点があります。

1. [より安定した配信](https://peering.google.com/#/infrastructure)が可能です。
1. カーソルを合わせるとサムネイルが表示されます。
1. 再生速度を上げられます。
1. 10 秒単位で早送りや巻き戻しができます。
1. 「後で見る」リストに追加して、都合のよいときに視聴できます。
1. ハンドブックなどに動画を埋め込めます。
1. ページを再読み込みしても、続きから再生できます。
1. YouTube に対応したテレビやストリーミング端末など、他の端末でも簡単に視聴できます。
1. [動画内の特定の再生位置にリンク](https://www.h3xed.com/web-and-internet/link-to-a-specific-time-in-a-youtube-video)できます。
1. 字幕を自動的に追加できます。
1. [一部の携帯電話会社では視聴時のデータ通信量がカウントされません](https://www.t-mobile.com/tv-streaming/binge-on)。
1. YouTube は動画の配信サービスなので、視聴者の関心に合う動画が自動的に届きます。
1. 誰でもコメントを残して貢献できます。
1. 公開動画は Google の検索結果に表示されます。
1. 公開してもよい動画なら、簡単に「公開」に切り替えられます。
1. 再生リストで動画を整理しやすくなります。
1. 再生回数が表示されるので、どのような内容が視聴者の共感を呼ぶかわかります。
1. コメント機能を使って誰でも貢献できます。
1. 評価機能で、どの動画が視聴者の期待に応えられていないかを確認できます。

## 公開範囲 {#visibility}

公開範囲は次の 3 種類です。

1. メイン
2. 公開
3. 非公開

カレンダーの招待タイトルには、公開範囲を明記しましょう。
たとえば、公開チャンネルでライブ配信する場合は、招待タイトルの先頭に「Public stream」と書きます。
配信はすべてライブなので、「livestream」の「live」は省略できます。
「Unfiltered stream」という表現はあいまいなので使わないでください。
「livestream」だけでは誰が視聴できるかわからないので、この表現も避けてください。

動画の投稿には次のルールがあります。

1. 動画を限定公開にしないでください（下記の「[限定公開にしない](#never-unlisted)」を参照）。
2. Branded チャンネルには非公開動画を投稿しないでください。このチャンネルの動画はすべて幅広い視聴者を対象としています。
3. どの動画にも Google Drive を使わないでください。[多くの欠点](#why-not-google-drive)があるためです。

### 限定公開にしない {#never-unlisted}

どのチャンネルでも、動画を[限定公開](https://support.google.com/youtube/answer/157177#zippy=%2Cunlisted-videos)で投稿しないでください。限定公開では機密情報を十分に保護できず、一般に公開したい動画も見つけてもらいにくくなるためです。
それでも、限定公開で投稿される動画がときどきあります。`GitLab Unfiltered` アカウントで[こちらの一覧](https://studio.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A/videos/upload?filter=%5B%7B%22name%22%3A%22VISIBILITY%22%2C%22value%22%3A%5B%22UNLISTED%22%5D%7D%5D&sort=%7B%22columnType%22%3A%22date%22%2C%22sortOrder%22%3A%22DESCENDING%22%7D)を開くと、該当する動画を確認できます。
一覧で動画にカーソルを合わせ、表示される `Details` ボタンをクリックすると、公開範囲を変更できます。

## YouTube で動画を視聴できない場合 {#unable-to-view-a-video-on-youtube}

YouTube で「Video unavailable This video is private.」と表示された場合、GitLab Unfiltered の非公開動画を個人の YouTube アカウントで開こうとしている可能性があります。
次の手順で動画を視聴してください。

1. YouTube の画面右上にある自分の写真またはアイコンをクリックします。

1. 次に > Switch Account をクリックします。

![アカウントを切り替える](/images/marketing/marketing-operations/youtube/Switch_account.png)

1. 続いて > GitLab Unfiltered を選択します。自分の名前が付いたアカウントを選ばないでください。GitLab Unfiltered が選択肢にない場合は、「[アクセス権の取得](/handbook/marketing/marketing-operations/youtube/#access)」を参照してください。

![ユーザーを選択](/images/marketing/marketing-operations/youtube/YouTube_account.png)

1. GitLab Unfiltered に切り替えたら、ページを **再読み込み** します。これで動画を視聴できます。

GitLab Unfiltered の非公開動画を視聴する手順は、[こちらの動画](https://www.youtube.com/watch?v=dZtCuOf5aGk)でも紹介しています。

## アクセス権の取得 {#access}

1. GitLab の Branded チャンネルへのアクセス権を申請するには、[個人用のアクセス申請 Issue](/handbook/eta/corporate-it/end-user-services/access-requests/#individual-or-bulk-access-request)を作成し、[Tech Stack](/handbook/business-technology/tech-stack-applications/)の G 列に記載されている権限付与の担当者に割り当ててください。
1. GitLab Unfiltered については、オンボーディング中に全員が YouTube の Unfiltered チャンネルにアクセスできるようになるはずです。受信トレイに招待が見当たらない場合は、Google Workspace アカウントの「[Pending Invitations](https://myaccount.google.com/brandaccounts)」を確認してください。そこにもなければ、Compass から People Operations チームに新しい招待を依頼してください。

People Operations の担当者は、次の手順で対処してください。

1. チームメンバーから GitLab Unfiltered の招待が届いていないと連絡があった場合は、`Manage Permissions` から招待を再送します。
1. それでもチームメンバーの `Pending Invitations` に招待が表示されない場合は、`Manage Permissions` で `command f` を押し、そのチームメンバーのメールアドレスを検索します。メールアドレスの横の `X` をクリックし、元の招待を取り消します。
1. 招待を取り消したら、YouTube の Unfiltered チャンネルのページを閉じて、もう一度開きます。
1. `Manage Permissions` を選択し、`Add` をクリックしてチームメンバーのメールアドレスを入力し、再度招待します。
1. これで、[こちらのページ](https://myaccount.google.com/brandaccounts)の `Pending Invitations` に招待が表示されるはずです。

## コメント {#commenting}

GitLab のチャンネルの動画に寄せられたユーザーのコメントに返信すると、会社の公式な発言として受け取られることに留意してください。**業務上、コミュニティマネージャーとして対応する必要がある場合を除き、ほとんどの場合は、YouTube で動画に反応したりユーザーとやり取りしたりする前に個人アカウントに切り替えるのが最善です。**

個人アカウントに切り替えたうえで、GitLab の従業員であることを明かし、サポートを申し出る形でコメントに返信することを検討してください。

GitLab 以外の YouTube アカウントが投稿した動画には、会社に関連する YouTube プロフィールを使ってコメントしないでください。GitLab 名義でコメントできるのは、自社チャンネルの自社動画に寄せられたコメントに返信する場合だけです。

## チャンネルへの登録 {#subscribing-to-channels}

YouTube の GitLab Unfiltered アカウントでは、次のチャンネルを除き、どのチャンネルにも **登録しないでください**。

- [`@Gitlab`](https://www.youtube.com/@Gitlab)。

## 誤って投稿したコメントやチャンネル登録の削除 {#house-cleaning}

YouTube の GitLab Unfiltered アカウントはチームメンバーで共有しています。個人アカウントを使っているつもりで、誤って[コメント](#commenting)したり、[チャンネルに登録](#subscribing-to-channels)したりすることがあります。

このハンドブックのルールに反するチャンネル登録やコメントを見つけたら、GitLab Unfiltered アカウントを適切な状態に保つため、気づいた人がすぐに対応してください。誤って登録したチャンネルは登録を解除し、誤って投稿したコメントは削除して、アカウントを元の状態に戻してください。コメントを削除できない場合やチャンネル登録を解除できない場合は、[Compass](https://app.serval.com/new-request)から直ちに People Operations チームに連絡してください。

## 動画の整理 {#organizing}

GitLab の YouTube チャンネルには多数の動画があります。
そのため、公開後に目当ての動画を探すのに苦労することがよくあります。特に Unfiltered チャンネルではその傾向が顕著です。
[タグ](https://support.google.com/youtube/answer/146402)や[再生リスト](https://support.google.com/youtube/answer/57792)を積極的に活用して、公開する動画を整理してください。
定例ミーティングの録画は Unfiltered チャンネルに投稿し、動画の追加先として適切な再生リストを探してください。該当する再生リストがなければ作成してください。タイトル、説明、タグのいずれかに特定の文字列を含む新しい動画を自動で追加する再生リストを作れば、手作業を省けます（[手順](https://support.google.com/youtube/answer/6084053?hl=en)）。

## YouTube の視聴者設定 {#audience-on-youtube}

動画を公開する際に、YouTube から子ども向けのコンテンツかどうかを尋ねられます。GitLab の動画では「No, it's not made for kids」を選択しましょう。

## 「livestream」「recording」とだけ書かない {#never-call-it-a-livestream-or-just-a-recording}

配信や録画が公開か非公開か、常にわかるようにしておくことが重要です。
カレンダーの招待タイトルには、必ず公開範囲を明記してください。

次のように記載してください。

- Public stream（公開配信）
- Private stream（非公開配信）
- Public recording（公開録画）
- Private recording（非公開録画）

「livestream」や「recording」だけでは公開範囲がわからないので、決してそのように書かないでください。「[誤用の多い用語](/handbook/communication/top-misused-terms/#livestream)」もご覧ください。

### 配信を公開するか非公開にするか決まっていない場合は？ {#what-if-your-arent-sure-whether-the-stream-is-public-or-private}

録画を公開するか非公開にするか判断がつかない場合や、YouTube で一般公開する前に Legal チームによるレビューが必要な場合があります。チームに非公開と伝えた録画を後から公開に切り替えるのは不誠実です。このような場合は、`Reviewed Stream` または `Reviewed Recording` と明記しましょう。最初は非公開で配信しますが、Legal チームのレビューを経て公開に切り替わる可能性があります。

## ライブ配信の開始 {#starting-a-livestream}

YouTube でライブ配信を始める手順は次のとおりです。

1. モデレーターはホストに「これから公開配信/非公開配信を始めます。Zoom の画面左上に YouTube のアイコンが表示されたら、すぐに話し始められますか？」と尋ねます。公開か非公開かを必ず伝えてください。
1. ホストが準備できたと答えたら、モデレーターは `Live to YouTube` をクリックしてライブ配信を開始します。
1. ホストはまず、名前と役割を伝え、ミーティングのテーマを紹介しましょう。たとえば、「VP of Widget Production の Jane Doe です。今日のグループカンバセーションでは、ウィジェットの製造工程のうち、成形についてお話しします」といった具合です。
1. 録画開始時に「This meeting is being recorded」という音声が流れても、ホストは音声にかぶせて話しましょう。音声が終わるまで待つと、録画に不自然な間ができ、編集で取り除く必要が生じます。この音声は録画時にだけ流れ、ライブ配信では流れません。

### 役立つリンク {#useful-links}

- [My Live Events で今後のライブイベントを予約・確認する](https://www.youtube.com/my_live_events)
- [YouTube ライブ配信入門](https://support.google.com/youtube/answer/2474026?hl=en) - チャンネルがライブ配信の要件をすべて満たしているか確認できます。
- [YouTube ライブ配信の設定チュートリアル](https://support.google.com/youtube/answer/2853700?hl=en) - YouTube ライブ配信の設定全般について、さらに詳しい情報やサポートが必要な場合にご覧ください。
- [YouTube ライブダッシュボード](https://www.youtube.com/live_dashboard#) - エンコーダーの設定値の確認、配信の管理、チャットの閲覧ができます。

## 会話の録画を YouTube にアップロードする {#uploading-conversations-to-youtube}

<iframe width="560" height="315" src="https://www.youtube.com/embed/xGwX9zjNr2E?rel=0" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

1. 原則として、録画を後からアップロードするよりも[公開または非公開でのライブ配信](#public-or-private-streaming)を優先してください。
1. [録画の開始手順](/handbook/eta/corporate-it/end-user-services/supported-apps/zoom/zoom-recording)に従ってください。
1. 別途指示や取り決めがない限り、ミーティング後の動画の共有はミーティングの主催者が担当します。
1. ミーティングに使った [Zoom](https://zoom.us/)アカウントにログインし、右側のメニューで「My Recordings」を選択します（録画を共有できるようになるまで最大 30 分かかることがあります）。
1. ミーティングを選び、録画を自分のパソコンにダウンロードします（古い録画が見つからない場合は、左上のメニューから「Trash」を開き、「Recover」で録画を復元してください）。
1. 次のいずれかの方法で録画をアップロードします。

   **方法 A GitLab の動画アップロードポータルを使う（推奨）**

   [GitLab の動画アップロードポータル](https://frontend.video-scanner-live.sec.gitlab.net/upload)を開き、gitlab.com の Google アカウントでログインします。画面の手順に従って、[GitLab Unfiltered](https://www.youtube.com/gitlabunfiltered) チャンネルに動画をアップロードします。ポータルの詳細は「[シークレットを共有しない](#dont-share-secrets)」を参照してください。

   **方法 B YouTube に直接アップロードする**

   1. [YouTube のアップロードページ](https://www.youtube.com/upload)を開き、投稿先の[チャンネル](#channels)にログインします。個人の YouTube アカウントでログインしている場合は、そのチャンネルにアクセスするために、先に GitLab の YouTube アカウントでログインする必要があるかもしれません。すでに GitLab の YouTube アカウントでログインしていて、チャンネルへのアクセス権もある場合は、投稿先のチャンネルにアカウントを切り替える必要があります。画面右上のアカウントアイコンをクリックし、「Switch account」をクリックして切り替えます。
   1. 録画をウィンドウにドラッグアンドドロップしてアップロードします。機密情報が含まれていなければ、公開範囲のドロップダウンメニューは初期設定の「Public」（公開）のままにします。機密情報が含まれている場合は、ドロップダウンメニューで「Private」（非公開）を選択します。
   1. アップロード中にタイトルと説明を編集します。GitLab の YouTube チャンネルで動画を非公開のままにする場合は、タイトルの先頭に「Confidential:」と入れます。
   1. アップロードが完了したら、公開ボタンを押します。

1. どちらの方法でも、アップロード後は次の手順を実行します。
   1. 説明欄にはハンドブックのページやプレゼンテーションなどへの関連リンクを必ず記載し、該当する再生リストに動画を追加します。
   1. 「Comments and ratings」で「Hold potentially inappropriate comments for review」を選択します。これで、問題のないコメントはすべて掲載され、誰でも参加できます。一方、スパムや中傷などのコメントは内容を確認するまで保留されます。動画によっては、コメントを受け付けたくない場合や、すべてのコメントを個別に確認する必要がある場合もあります。投稿する動画にそうした対応が必要だと思ったら、Slack の #marketing チャンネルで相談してください。
   1. 動画の埋め込みコードをコピーし、ハンドブックまたはドキュメントの関連部分に挿入します。
   1. Slack の #content-updates チャンネルに新しい動画へのリンクを投稿します。

## 動画の出来を心配しないでください {#dont-worry-about-the-quality}

1. 動画の品質に最低基準はありません。不適切な内容や機密情報が含まれていなければ、[YouTube の GitLab Unfiltered チャンネル](https://www.youtube.com/channel/UCMtZ0sc1HHNtGGWZFDRTh5A?view_as=subscriber)で共有してください。
1. 社内の誰もが、週に少なくとも 1 回は、その場にいない人にも関係のある話をしているのではないでしょうか。そうした話はぜひ共有してください。
1. より多くの人が動画を見つけられるよう、機密情報が含まれていない動画は[限定公開](#never-unlisted)にせず、必ず「公開」に設定します。機密情報が含まれている場合は「非公開」に設定してください。
1. 誰もが興味を持つ内容かどうかを気にする必要はありません。内容が伝わるタイトルを付け、見るかどうかは _視聴者自身_ に任せましょう。
1. 録画中であることを参加者全員が把握しているか、必ず確認してください。
1. 録画を始める時点で、他の人が興味を持つ内容か、共有しても問題ないかを判断する必要はありません。録画後に判断できます。
1. 対面での会話を携帯電話で録画する場合は、端末を横向き（水平）に持ってください。

## 高度な設定 {#advanced-setups}

必要に応じて、ソフトウェアで映像にオーバーレイを追加したり、音声の入出力先を変更したりできます。
GitLab では 99% の人がこうした設定を使っていませんが、使いたい場合は以下の手順を参照してください。

### エンコーダー {#encoder}

- [OBS Studio（Windows、Mac、Linux 対応、オープンソース）](https://obsproject.com/)は、Mac なら 'brew install --cask obs' でもインストールできます。

### 音声の入出力先の変更 {#audio-rerouting}

- [Soundflower（Mac 対応、オープンソース）](https://github.com/mattingalls/Soundflower)は、`brew install --cask soundflower` でもインストールできます。
- [Loopback（Mac 対応、クローズドソース）](https://www.rogueamoeba.com/loopback/) - クローズドソースの優れた代替ソフトウェアです。
- [Windows 向けの代替ソフトウェア](https://www.reddit.com/r/audioengineering/comments/3geqse/soundflower_alternative_on_windows/)
- [Linux 向けの代替ソフトウェア](https://askubuntu.com/questions/602593/whats-a-good-soundflower-replacement-for-ubuntu)

### 設定手順 {#setup}

- OBS Studio（エンコーダー）と、音声の入出力先を変更するソフトウェアの両方をインストールします。
- チャンネルでライブ配信できる状態かどうかを[確認します](https://support.google.com/youtube/answer/2474026?hl=en)。
- [YouTube ライブダッシュボード](https://www.youtube.com/live_dashboard#)でエンコーダーの設定値をコピーし、ライブ配信の環境を整えます。
- OBS Studio を起動し、環境設定を開きます。
- 「Stream」にエンコーダーの設定値を入力します。

![OBS Studio の環境設定](/images/marketing/marketing-operations/youtube/OBS_Studio_Stream.jpeg)

- 録画対象のソフトウェアの音声を、別の音声ソースまたは出力先に切り替えます。
- OBS Studio の環境設定で「Audio」を開き、「Mic/Auxiliary Device 2」で先ほど切り替えた音声ソースまたは出力先を選択します。詳しくは[こちらのページ](https://code-zest.blogspot.com/2016/02/setting-up-obs-with-audio-output-in-mac.html)を参照してください。
- 「Video」で希望の解像度とフレームレート（fps）を選択します。`1920x1080` など、動画の縦横比に合った解像度を選ぶことをお勧めします。
- 必要に応じて「Output」で出力オプションを設定できます。
- OBS Studio のメイン画面に「Mic/Aux 2」を含む 2 つの音量スライダーが表示されるはずです。好みに合わせて調整します。
- 「Start Streaming」を選択します。 _これでライブ配信が始まります_
- [YouTube ライブダッシュボード](https://www.youtube.com/live_dashboard#)を開くと、配信の様子を確認したり、視聴者とやり取りしたりできます。

## 録画して YouTube で公開するタイミング {#when-to-record-and-publish-to-youtube}

<iframe width="560" height="315" src="https://www.youtube.com/embed/RB8OC70RAfo?rel=0" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
