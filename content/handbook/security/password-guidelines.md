---
title: GitLab パスワードガイドライン
upstream_path: /handbook/security/password-guidelines/
upstream_sha: 5934211cb62d0c36181bc3a4be1381e5e07aef42
translated_at: "2026-07-29T06:25:33+09:00"
translator: claude
stale: false
lastmod: "2026-07-28T15:04:15+01:00"
---
<!-- markdownlint-disable MD051 -->
## GitLab におけるパスワード {#passwords-at-gitlab}

パスワードは、GitLab の情報システムやその他のリソースを不正利用から守る主な手段の 1 つです。GitLab の[パスワード標準](/handbook/security/policies_and_standards/password-standard)は、[NIST 800-63B](https://pages.nist.gov/800-63-3/sp800-63b.html)の推奨事項を一部参考にしています。
パスワード標準では、安全なパスワードを作成し、適切に管理するための要件を定めています。GitLab ではパスワードの管理に 1Password を使用しています。

## 1Password

パスワードマネージャーの 1Password には、ライセンスを購入して単体のアプリとして使う方法と、サブスクリプションを契約してホスト型サービスとして使う方法があります。GitLab では、ホスト型サービスの 1Password for Business を使用しています。

**重要：** GitLab の保管庫に保存した私用のパスワードは、GitLab を退職すると利用できなくなります。私用のパスワードの保存には、ビジネスアカウントに付属する 1Password Families の無料サブスクリプションを利用してください。このアカウントは退職後も引き続き使えます。
無料サブスクリプションの利用を開始するには、[こちらの記事](https://support.1password.com/link-family/)の手順に従ってください。

1Password という名前のとおり、自分で覚える強力なパスワードは 1 つだけにして、ログイン先のサイトごとに異なる強力なパスワードの生成と管理を 1Password に任せるのが理想です。

GitLab では、すべてのチームメンバーが SaaS やその他の社内アプリケーションへのアクセスに主に [Okta](/handbook/eta/corporate-it/end-user-services/okta/)を使い、パスワード管理には 1Password を使う必要があります。GitLab では多くのアプリケーションで SAML/SSO とパスワードレス認証に Okta を使っているため、パスワードマネージャーにパスワードを保存する機会は次第に減っていきます。

GitLab の業務に関係のない私用のパスワードを 1Password で管理するには、[いくつかの方法があります](/handbook/security/corporate/systems/1password/setup/)。

GitLab の 1Password for Business のライセンス契約には [1Password for Families の機能が含まれており](https://support.1password.com/link-family/)、家族 5 人までと共有できます。

Okta のパスワードと、Okta に保存しないその他のパスワードは [1Password](https://1password.com/)で管理し、**強力で他では使っていない** マスターパスワードを設定してください。

- マスターパスワードは秘密にしてください。管理者を含め、他のチームメンバーには教えないでください。
  他人に知られたり漏洩したりした場合は、
  直ちに変更することをお勧めします。
- マスターパスワードを忘れた場合は、Slack の Compass アプリにメッセージを投稿するか、<it-help@gitlab.com> にメールしてください。
- 自動生成したマスターパスワードの使用を検討してください。人が考えたパスワードの多くは簡単に推測できます。
  1Password で強力なマスターパスワードを生成してください。
  ただし、このマスターパスワードは *必ず* 覚えておく必要があります。
- パスワードマネージャーに **マスターパスワード** を保存しないでください。ユーザー名は
  保存しても問題ありません。
- 詳細は、[1Password の入門ガイド](https://support.1password.com/explore/team-member/)を参照し、
  サインアップの手順を紹介する[こちらの動画](https://youtu.be/2cFWk0sBgyM)をご覧ください。
- アカウント管理者は、[1Password の管理者ガイド](https://support.1password.com/explore/teams-admin/)を確認してください。

### 用語 {#terminology}

このガイドを読み進める前に、よく使う用語を確認しておきましょう。

- **アプリ：** 1Password のネイティブアプリ（macOS、iOS、Windows、Android）。
- **拡張機能：** **アプリ** と通信し、ブラウザから直接、安全にパスワードにアクセスできるようにする
  ウェブブラウザの拡張機能やプラグイン。
- **保管庫：** ログイン情報やセキュアノートなどの機密データをまとめたものを、1Password ではこう呼びます。
  「キーチェーン」と呼ばれることもあります。

### 1Password ガイドライン {#1password-guidelines}

1. macOS 版のアプリをインストールする場合は、次のリンクを使ってください。
[1Password](https://1password.com/downloads/mac)
1. YubiKey をお持ちの場合は、1Password アカウントの 2 要素認証に
追加しておくと便利です。
1. 旅行中は 1Password の「トラベルモード」の利用を検討してください。詳細は[後述の説明](#travel-mode)を参照してください。
1. ログイン用のメールアドレスや API キーなどの認証情報は、メール、Issue のコメント、チャットなどで共有しないでください。
   共有には 1Password の保管庫を使い、パスワードを一度だけ共有する場合は組み込みの「Share」機能を使ってください。
1. 保管庫へのアクセス権がない場合は、
  [アクセスリクエスト Issue](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new)を作成してください。
1. Watchtower を使って変更が必要なパスワードを見つけてください。
1Password Teams に保存したウェブサイトでパスワードの漏洩などのセキュリティ問題が起きると、
利用者が対応できるように Watchtower が通知します。アカウント管理者がチームメンバーに代わって確認することはできないため、
各自で有効にしてください！
1Password アプリの **Preferences > Watchtower** で Watchtower を有効にします。
1. [パスワード標準](/handbook/security/policies_and_standards/password-standard)を満たすために、1Password の「Security Audit」機能を使ってください。
パスワードの使い回しや強度不足、2 要素認証が未設定のアカウントなどが報告されるので、
問題を解消できます。
1. 1Password の保管庫にあるパスワードを個人用の保管庫や他の保存先にコピーしないでください。
チームのパスワードの保管には 1Password だけを使うことをお勧めします。
漏洩のリスクがあるため、チームのパスワードを個人用の保管庫に
複製したり保存したりするのは避けましょう。
1. 秘密の質問（お気に入りのペットは何ですか？など）には、
調べれば簡単にわかる本当の答えを入力しないでください。架空の答えを考え、
質問と答えの両方を 1Password に記録してください。答えを作る際には、1Password のパスワード生成機能の利用を
検討してください。
1. 退職手続きの際に、GitLab チームアカウントの **Employee** 保管庫を含め、
自分の 1Password アカウントが削除されます。私用のパスワードを残したい場合は、**Primary** 保管庫にコピーするか移動してください。
GitLab チームアカウントに参加する前に[個人アカウント](#1password-for-your-private-passwords)に登録していれば、
この保管庫があります。
1. **非推奨** ハンドブックに共有認証情報の保存場所を記載する際は、「VAULT_NAME にある NAME_OF_SITE の認証情報」の形式で項目を示してください。
   たとえば「アクセスするには、Luddite 保管庫にある AOL の認証情報を参照してください」と記載します。
   - 非推奨に関する注意点：この手順は既存のアカウントにのみ適用されます。新規アカウントの作成は、
     Okta への追加を依頼する [Issue を作成](https://gitlab.com/gitlab-com/business-ops/change-management/issues/new?issuable_template=change_management_okta)して
     申請することをお勧めします。

### 1Password for Teams

1Password for Teams ではすべての **保管庫** を 1Password のサーバーに保存し、
同じチームの複数のメンバーで共有できます。共有保管庫へのアクセスが必要な GitLab チームメンバーは、保管庫の詳細を所属部門に確認してください。

チームメンバーにはそれぞれ、*本人だけが閲覧できる* **Employee** という保管庫があります。ここには *GitLab チームのアカウント内で* 自分の認証情報を保存できます。

1Password の利点を最大限に活かすには、Business アカウントをネイティブアプリの 1 つに接続する必要があります。

#### 1Password アプリへの GitLab チームの追加 {#adding-the-gitlab-team-to-a-1password-app}

このガイドでは [macOS 版アプリ](https://1password.com/downloads/mac)の設定方法を説明します。macOS は 1Password の主要プラットフォームで、
最新版をいち早く利用できます。Windows 版では同じ手順で設定できるとは限りません。
1Password.com アカウントなしで 1Password 6 を使用している場合は、
[こちらの注意事項](/handbook/security/corporate/systems/1password/setup/)を確認してください。

1. 1Password の [macOS 版アプリ](https://1password.com/downloads/mac)をダウンロードしてインストールします。
1. アプリを起動します。
1. 「Sign in to your 1Password account」ボタンをクリックします。そのようなボタンがない場合は、
[1Password の更新](/handbook/security/corporate/systems/1password/setup/)の手順に従ってください。

ここで、**Business** アカウントの登録時に 1Password から保存を求められた **Emergency Kit** の PDF が必要になります。Emergency Kit は安全に保管してください。
Emergency Kit のコピーを USB フラッシュドライブに保存するか、印刷したコピーを
自宅の金庫または貸金庫に保管してください。オンラインではなく、自分以外の誰もアクセスできないところに保管してください。

PDF ファイルで保存した場合は、次の手順に従います。

1. PDF ファイルを開きます
1. **Scan QR Code** をクリックします
1. カメラアイコンをクリックしてスキャナーで PDF ファイルを開きます

<div style="text-align:center;">
  <img src="/images/security/1password-setup-open-file-dialog.png" alt="カメラアイコンをクリックしてスキャナーで PDF ファイルを開く" width="700"/>
</div>
<br>

PDF を印刷した場合は、次の手順に従います。

1. **Sign In Manually** をクリックします
1. **Team URL** には **gitlab.1password.com** と入力します
1. **Account Key** には Emergency Kit に記載された Account Key を入力します
1. **Email Address** には `@gitlab.com` のメールアドレスを入力します
1. **Master Password** には **Teams** アカウントのパスワードを入力します（先ほど「I'm a new user」を選択したときに作成したパスワード *ではありません*）

チームを追加すると、1Password に保管庫が追加されたという通知が表示されるはずです。デフォルトで **Private** 保管庫を利用でき、
他の保管庫にもアクセスできる場合があります。

#### 共有保管庫を使う際のマナー {#shared-vault-etiquette}

1. 1Password の各項目は、記載内容だけで用途がわかるようにしましょう。特に、GitLab に加わったときや基本アクセス権の付与用の Issue を通じてチームメンバーが使えるようになるチーム保管庫では、この点が重要です。`title`、`username`、`notes` の各フィールドには、必ず意味のある内容を入力してください。
1. 項目は削除しても構いません。「最近削除した項目」タブに無期限に保存されます。保管庫に項目を残し、対応するシステム上のアカウントだけを削除しても構いません。その場合は、他のチームメンバーが混乱しないように、意図的にアカウントを削除したことがわかるようタイトルを編集し（例：`[Deleted on 2024-02-14]`）、誰がなぜ削除したかをメモ欄に簡潔に記載してください。

#### 保管庫 {#vaults}

ウィンドウの左上隅にある **Vault Selector** をクリックします。

<div style="text-align:center;">
  <img src="/images/security/1password-vault-selector.png" alt="Vault Selector" width="700"/>
</div>
<br>

GitLab チームメンバーは、デフォルトで **Employee** 保管庫にアクセスできます。これは GitLab の 1Password for Teams アカウントに含まれる *ホスト型の個人専用* 保管庫です。
Employee 保管庫は GitLab の Business アカウントの一部なので、@gitlab.com のメールアカウントと同様に会社の所有物と考えてください。
ただし、管理者を含め、チームの他のメンバーは保管庫を *閲覧できません*。
Employee 保管庫に私用の情報を保存すると、退職時にその情報にアクセスできなくなる
可能性があります。私用の情報は、
[個人アカウント](/handbook/security/corporate/systems/1password/)を追加済みであれば、
GitLab Teams アカウントではなく自分自身に紐づく **Primary** 保管庫に保存することをお勧めします。

所属チームや部門が作成した共有保管庫など、他の保管庫へのアクセスも申請できます。

### ブラウザ拡張機能 {#browser-extension}

[ブラウザ拡張機能](https://1password.com/downloads/mac#browsers)のページを開き、
使用しているブラウザの拡張機能をインストールします。ベータ版は *必要ない* はずです。

拡張機能をインストールすると、1Password に認証情報を保存しているサイトを開いてログインできるはずです。

<div style="text-align:center;">
  <img src="/images/security/1password-login.gif" alt="Mailchimp ログイン" width="450"/>
</div>

検索結果のウィンドウにサイトが表示されない場合は、
正しい保管庫を使っているか確認してください。

<div style="text-align:center;">
  <img src="/images/security/1password-vault-change.gif" alt="保管庫の切り替え" width="450"/>
</div>

### ログイン情報の保存 {#saving-logins}

1Password がログインフォームの送信を検出すると、次のようなダイアログで
ログイン情報を保存するかどうかを尋ねることがあります。

<div style="text-align:center;">
  <img src="/images/security/1password-save-login.png" alt="ログイン情報の保存" width="600"/>
</div>

保存する場合は、まず適切な **保管庫** が選択されていることを
確認してください。

### SSH キーの管理 {#managing-ssh-keys}

バージョン 8 以降の 1Password では、SSH キーを一元管理できます。秘密鍵の生成や安全な保存、GitLab.com などのサイトへの公開鍵の入力、git 操作時のキーの自動ロック解除に対応しています。

詳細は [公式ドキュメント](https://developer.1password.com/docs/ssh/)で確認できます。

### CLI との連携 {#cli-integration}

開発中は、テスト用のシークレットを開発マシン上で使う機会がよくあります。
シークレットのアクセス範囲が限られていても、暗号化せずにディスクに書き込むのは避けましょう。
環境変数に手動で設定したり、CLI コマンドに直接入力したりすると、シェルの履歴の一部としてディスクに書き込まれるおそれがあります。
ローカルのシークレットをより安全に管理するには、1Password の CLI ユーティリティを使ってください。

[1Password CLI との連携](https://developer.1password.com/docs/cli/)により、ノート PC で実行するコマンドラインツールやスクリプト、設定ファイルで使うシークレットを
安全に扱えます。
CLI との連携を設定するには、[入門ガイド](https://developer.1password.com/docs/cli/get-started/)に従ってください。

[パーソナルアクセストークン](https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html)などのシークレットは
1Password に保存することをお勧めします。暗号化していないファイルに保存したり、CLI で直接使ったりするのは
避けてください。多くのシェルはコマンド履歴をディスクに書き込みます。コマンドラインにシークレットを直接入力すると、
暗号化されないままコマンド履歴に残ります。

以下は 1Password CLI で [glab](https://gitlab.com/gitlab-org/cli)を設定する例です（1Password バージョン 8 以上が必要です）。

- アクセストークンを 1Password に保存します。GitLab アカウントのエントリで、新しいセクション `pat`
 を作成し、フィールド `api` を追加します。新しく作成されたフィールド `api` に PAT の値を挿入します。

<div style="text-align:center;">
  <img src="/images/security/1pass-pat-setup.png" alt="ログイン情報の保存" width="600"/>
</div>

- アクセストークンへのシークレット参照を `.env` ファイルに保存します。

環境変数名は等号の前に、1Password 内のシークレットへのパスは等号の後に置きます。
複数のシークレットを一緒に使う場合は、変数とシークレットの組を 1 つのファイルに複数保存できます。
パスを取得するには、1Password の GUI で認証情報を表示し、ドロップダウンメニューをクリックして「Copy Secret Reference」を選択します。

```sh
## format is op://vault-name/item-name/[section-name/]field-name
echo "GITLAB_TOKEN=op://Private/GitLab/pat/api" > $HOME/.gitlab-pat.env
```

- シークレットを使用してプロセスを実行します。

シークレットが必要なプロセスは、1Password が変数を正しく渡せるように、1Password 経由で実行します。
実行するコマンドの先頭に `op run --env-file="<path to your env file>" --` を付け、各シークレットを対応する変数に置き換えてください。

たとえば、次のコマンドを

```shell
glab api version
```

以下のように書き換えます。

```shell
op run --env-file=$HOME/.gitlab-pat.env -- glab api version
```

対話型のプロセスや、進捗バーなど出力が動的に変わるプロセスでは、正しく表示するためにマスキングを無効にする必要があるかもしれません。無効にするには `--no-masking` を追加します。

よく行う作業のたびに手動で `op run` を追加するのは手間がかかります。より使いやすい設定については、
[ツールとヒント](../tools-and-tips/onepassword-cli.md)のセクションをご覧ください。

### 複数のアカウントを使う場合のアプリのロック解除 {#several-accounts-and-unlocking-the-app}

GitLab チームアカウントと別の個人アカウントの両方を使用する予定がある場合は、
まずアプリの「Preferences > Accounts」で個人アカウントを追加してください。
これで、個人アカウントのマスターパスワードを使って
1Password アプリのロックを解除できるようになります。

GitLab に加わる前から 1Password を使っていて、**Migrate To Account** というメッセージが表示された場合は、**I'll move later** を選択してください。後回しにしても支障はありません。保管庫間の項目の移動は簡単です。

### 私用のパスワードを 1Password で管理する{#1password-private-use}

GitLab の業務に関係のない私用のパスワードにも、1Password の使用をお勧めします。
セキュリティ侵害のリスクを減らせます。単体のライセンスの購入、個人サブスクリプションの契約のほか、
[無料の 1Password for Families 機能](https://support.1password.com/link-family/)も利用できます。
この機能は家族 5 人までと共有できます。

### 2 要素認証と時間ベースのワンタイムパスワード {#two-factor-authentication-and-time-based-one-time-passwords}

[GitLab パスワード標準](/handbook/security/policies_and_standards/password-standard)に記載のとおり、すべての GitLab チームメンバーに 2FA の使用が義務付けられています。**2FA が無効で、かつ 30 日を超えて利用のないユーザーアカウントは、問題が解消するまでブロックまたは一時停止されます。これにより、ユーザーと GitLab の双方のセキュリティが向上します。** 第 2 の認証要素として SMS を選べるシステムでも、SMS の使用は極力避けてください。攻撃者は電話会社のセキュリティ対策を簡単にかいくぐり、電話の契約アカウントを乗っ取ることができます。

Okta では WebAuthn のみが使えるように設定されています。1Password の TOTP の使用は WebAuthn を使えない場合に限ることをお勧めします。

FIDO2/WebAuthn ハードウェアトークンは、Okta、Google Workspace、GitLab インスタンス、その他多くのサイトで安全かつ便利な 2 要素認証方法として使用できます。お持ちでない場合は、[Yubibot](https://internal.gitlab.com/handbook/it/it-self-service/it-guides/yubikey/)経由でリクエストできます。GitLab の標準は Yubico の YubiKey です。FIDO2/WebAuthn の詳細は [ツールとヒントのページ](/handbook/tools-and-tips/#fido2webauthn-devices)をご覧ください。

ソーシャルメディアのアカウントなど、複数のチームメンバーが 1 つのアカウントを共有する必要がある場合は、Okta の[新規アプリケーション設定用の Issue](https://gitlab.com/gitlab-com/business-technology/change-management/issues/new?issuable_template=change_management_okta&_gl=1*hvl1g4*_ga*ODQwNzAxNjM0LjE2NjYwNDc2Njc.*_ga_ENFH3X7M5Y*MTY4Njk0MTkzOC43MDIuMS4xNjg2OTQyMTc4LjAuMC4w)を作成することをお勧めします。認証情報は Okta 経由で保存、共有されます。

1Password に既存の共有アカウントがある場合は、[Issue を作成](https://gitlab.com/gitlab-com/business-technology/change-management/issues/new?issuable_template=change_management_okta)して Okta への移行を依頼してください。

スマートフォンを使わずに認証する方法として、1Password の時間ベースのワンタイムパスワード（TOTP）があります。
2FA コードはノート PC で実行している 1Password アプリに直接表示されます（注：1Password のブラウザ拡張機能やウェブアプリでは設定できません）。

保存済みのアカウントで TOTP を有効にするには、次の手順に従います。

1. 1Password アプリを開きます
1. TOTP をセットアップしたい項目に移動します
1. 右下隅の **Edit** をクリックします
1. フィールドタイプのドロップダウン（デフォルトは「Text field」）をクリックして新しいフィールドを追加します
1. **One-Time Password** を選択します

<div style="text-align:center;">
  <img src="/images/security/1password-otp.png" alt="ワンタイムパスワードのフィールドタイプ" width="600"/>
</div>

1. 表示された QR コードアイコンをクリックします

<div style="text-align:center;">
  <img src="/images/security/1password-qrcode.png" alt="1Password の QR コード" width="600"/>
</div>

1. 透明なウィンドウで QR コードをスキャンします
1. **Save** をクリックします
1. 2FA コードが表示されるはずです

デモ動画「[1Password での TOTP の設定](https://support.1password.com/one-time-passwords/)」をご覧ください。

TOTP の動作について詳しくは [1Password ブログ](https://blog.1password.com/totp-for-1password-users/)を参照してください。

最近のバージョンの macOS で、1Password の Mac 版アプリの「透明なウィンドウ」で QR コードをスキャンできない場合は、
代わりに iOS 版アプリの使用を検討してください。
同じ方法でスキャンでき、Touch ID でのログインにも対応しています。

どの方式を使うか迷った場合、GitLab では可能な限り 2FA の TOTP として WebAuthn を使うことを義務付けています。

TOTP に Google Authenticator を使用している場合は、新しいモバイルデバイスを入手したら[こちらのガイドライン](https://gizmodo.com/how-to-easily-switch-your-two-factor-security-to-a-new-1821808681)に従ってください。

GitLab 以外のアカウントで TOTP を使用する場合もあります。質問があり、Security チームへの相談が必要な場合は、[Security](_index.md#-contacting-the-team)に連絡できます。

### パスキー {#passkeys}

1Password は、[Okta](/handbook/eta/corporate-it/end-user-services/okta/) などのサイトで FIDO2/WebAuthn に使う認証情報であるパスキーに対応しています。パスキーを使えば、ユーザー名とパスワードが必要なサイトにもパスワードなしでサインインできる場合があります。パスキーは MFA の一種としても使えます。公開鍵はアプリに、秘密鍵は 1Password の保管庫に保存されます。

パスキーの設定は簡単です。ウェブサイトやアプリのログインページを開くか、サインインボタンを選択します。通常は、生体認証や YubiKey で認証するよう求められます。次の画像のようなメッセージが表示されることがあります。

<div style="text-align:center;">
  <img src="/images/security/PasskeyAlert.png" alt="下の画像のようなものが表示されることがあります" width="700"/>
</div>
<br>

この時点で鍵のペアが作成され、以後は 1Password がこの方法でサインインします。現時点ですべてのサイトが対応しているわけではありません。利用中のサイトで設定できるかを調べるには、1Password を開いてそのサイトのログインタブを選択し、「Passkey Available」という通知が表示されるか確認してください。

<div style="text-align:center;">
  <img src="/images/security/PasskeyAvailable.png" alt="通知が表示されています。 width="700"/>
</div>
<br>

パスキーの設定を完了するまでの手順は、サイトによって異なる場合があります。サイトと 1Password の案内に従うと、1Password 経由でパスキーを使ってログインできるようになります。

#### 使用例 {#1password-example-usage}

GitLab の開発者の 1 人、<a href="https://gitlab.com/rspeicher">Robert</a> が
1Password をどのように活用しているかを紹介します。

> セキュリティに関する情報の管理をすべて 1Password に任せると、
> 本当に楽になります。
>
> 私が覚えるのは強力なパスワード 1 つだけで、
> 残りはすべてアプリに生成してもらいます。サイトごとに違うパスワードを使っています。
> 私自身も知らないので、うっかり漏らすこともありません。使い回していないので、
> あるサイトがハッキングされても、他のサイトのパスワードまで漏れることはありません。
>
> 配送先やクレジットカードの情報も 1Password に保存していて、
> 通販サイトではブラウザ拡張機能を使って配送先や請求先をすばやく入力しています。
>
> パスポートや運転免許証の情報とスキャン画像、保険の情報、
> ソフトウェアのライセンスキーも 1Password に保存しています。安全に管理しながら、
> 必要なときにはどこからでもすぐに取り出したい大切な情報は、何でも保存しています。
> 個人用の保管庫を自分の iCloud と同期しているので、
> 携帯電話、タブレット、ノート PC、デスクトップで利用できます。
>
> 1Password for Teams のアカウント情報まで個人用の **Primary** 保管庫に保存し、
> Emergency Kit の PDF も安全に添付しています。
> パスワードが何かはまったく知りません。実際に入力したことは一度もありません。それが狙いなんです。

  <div style="text-align:center;">
    <img src="/images/security/1password-teams-login.png" alt="Teams へのログイン" width="560px"/>
  </div>

### 旅行中に 1Password を使う{#travel-mode}

GitLab の 1Password 保管庫にアクセスできるデバイスを旅行に持っていく場合は、
1Password で必ず[トラベルモードを有効に](https://support.1password.com/travel-mode/)してください。トラベルモードでは、
「safe for travel」のタグが付いていない 1Password 保管庫のコピーがモバイルデバイスから削除されます。
GitLab の共有保管庫には、このタグが付いたものがありません。そのため、
旅行専用の保管庫を作成するか、Private 保管庫に「safe for travel」のタグを付ける必要があります。

トラベルモードを有効にしたら、持参するデバイスすべてで 1Password を開いてください。
1Password.com と同期し、旅行中に使えない保管庫が削除されます。

トラベルモードとその仕組みの詳細については、[AgileBits ブログ](https://blog.1password.com/introducing-travel-mode-protect-your-data-when-crossing-borders/)を参照してください。

### Docker レジストリのユーザー認証情報の保護 {#securing-docker-registry-user-credentials}

Docker では、設定ファイルにユーザー認証情報を保存するよりも安全な方法として、[外部の認証情報ストア](https://docs.docker.com/reference/cli/docker/login/#credential-stores)に保存できます。

#### `osxkeychain` の使用（macOS） {#using-osxkeychain-macos}

Docker が `osxkeychain` を安全な認証情報ストレージとして使用するように設定するには、以下の手順に従ってください。

1. Homebrew 経由で `docker-credential-osxkeychain` ヘルパーをインストールします。

    ```sh
    brew install docker-credential-helper
    ```

1. `~/.docker/config.json` を、[Docker の credstore として `osxkeychain` を使用する](https://docs.docker.com/reference/cli/docker/login/#credential-stores)ように設定します。

    ```json
    {
        "credsStore": "osxkeychain"
    }
    ```

1. `docker login registry.gitlab.com` を使用してログインし、プロンプトが表示されたらメールアドレスとパスワード（PAT）を入力します。
1. 認証情報が `~/.docker/config.json` に base64 エンコードされたテキストとして保存されていないことを検証します。

#### `pass` の使用（Linux） {#using-pass-linux}

**前提条件**

1. [GPG 鍵を作成する](https://docs.gitlab.com/ee/user/project/repository/signed_commits/gpg.html#create-a-gpg-key)
1. [`pass` をインストールする](https://www.passwordstore.org/#download)

Docker が `pass` を安全な認証情報ストレージとして使用するように設定するには、以下の手順に従ってください。

1. [リリースページ](https://github.com/docker/docker-credential-helpers/releases)から最新の `docker-credential-pass` バイナリをダウンロードします。
1. `chmod +x docker-credential-pass` で `docker-credential-pass` バイナリを実行可能にします。
1. `docker-credential-pass` バイナリを `$PATH` に移動します（例：`sudo mv docker-credential-pass-v0.8.0.linux-amd64 /usr/local/bin/docker-credential-pass`）。
1. `gpg --list-secret-keys --keyid-format LONG` で `pass` が暗号化に使用する GPG 鍵 ID を取得してコピーします。
1. `pass init <gpg-key-id>` で `pass` を初期化します。
1. `~/.docker/config.json` を、[Docker の credstore として `pass` を使用する](https://docs.docker.com/reference/cli/docker/login/#credential-stores)ように設定します。

    ```json
    {
        "credsStore": "pass"
    }
    ```

1. `docker login registry.gitlab.com` を使用してログインし、プロンプトが表示されたらメールアドレスとパスワード（有効な[トークン](https://docs.gitlab.com/ee/user/packages/container_registry/authenticate_with_container_registry.html)）を入力します。
1. 認証情報が `~/.docker/config.json` に base64 エンコードされたテキストとして保存されていないことを検証します。
