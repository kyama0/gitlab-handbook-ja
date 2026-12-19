---
title: GitLab パスワード標準
toc_hide: true
controlled_document: true
tags:
  - security_standard
  - security_standard_acia
upstream_path: /handbook/security/policies_and_standards/password-standard/
upstream_sha: 5934211cb62d0c36181bc3a4be1381e5e07aef42
translated_at: "2026-07-29T06:29:34+09:00"
translator: codex
stale: false
lastmod: "2026-07-28T10:04:46-07:00"
---

{{< label name="Visibility: Audit" color="#E24329" >}}

## 目的 {#purpose}

本書では、GitLab の情報システムや、GitLab の機密データ（Red および Orange）を含むその他のリソースを、技術的に可能な範囲で不正利用から守るために、情報セキュリティ上のパスワード標準を定めます。

## 適用範囲 {#scope}

本標準は、GitLab のコンピューティングリソースを利用し、機密データにアクセスするすべての GitLab チームメンバー、業務委託先、アドバイザー、契約当事者に適用されます。

## 役割と責任 {#roles--responsibilities}

| 役割  | 責任 |
|-----------|-----------|
| GitLab チームメンバー | 本標準に記載された要件を遵守する責任を負います |
| Security | 重要なアプリケーションに適用する標準を定め、その実施状況を監視する責任を負います |
| Security Management（コードオーナー） | 本標準への重大な変更および例外を承認する責任を負います |

## 標準 {#standard}

安全なパスワードを作成し、適切に管理することが不可欠です。GitLab のパスワード標準は、[NIST 800-63B](https://pages.nist.gov/800-63-3/sp800-63b.html)の推奨事項を一部参考にしています。本当に安全なパスワードの条件については、パスワードの強度に関する[記事](https://medium.com/peerio/how-to-build-a-billion-dollar-password-3d92568d9277)または[カンファレンスでの発表](https://www.youtube.com/watch?v=vudZnjp5Uq0&t=19183)をご覧ください。

**注：技術的な制約で本標準の設定を適用できないシステムでは、本標準にできる限り近い設定を選び、[こちら](https://gitlab.com/gitlab-com/gl-security/security-assurance/governance-and-field-security/governance/security-governance)から例外を申請する必要があります。申請用の Issue にあるマトリクスに従って、リスクの評価および例外の見直し時期が決まります。**

### パスワード要件 {#password-requirements}

- 最小文字数 = 12 文字
- 特殊文字 = 不要
- パスワードの再利用 = 不可
- パスワードの有効期限 = なし
- 多要素認証（MFA） = 可能な限り使用すること

覚えやすく安全なパスワードを作るには、[無作為に選んだ 5 個以上の単語を組み合わせる](https://medium.com/peerio/how-to-build-a-billion-dollar-password-3d92568d9277#67c2)か、[1Password で生成](/handbook/security/corporate/systems/1password/)して保存する方法を検討してください。こうすると、推測されにくく、サイトごとに異なるパスワードを設定しやすくなります。

### パスワード管理 {#password-management}

- パスワードは他人に知られないよう、安全に保管してください。
- 個人アカウントのパスワードを共有してはなりません。
- パスワードを平文で保存したり、書き留めたりしてはなりません。
- パスワードの「ヒント」を使用してはなりません。パスワードを忘れた場合に備え、リセットを依頼した人の本人確認を十分に行ったうえで、パスワードやパスフレーズを再設定できる仕組みが必要です。
- パスワードは、ソルトを加えて適切な一方向鍵導出関数でハッシュ化し、オフライン攻撃に耐えられる方法で保存する必要があります。
- パスワードを保存する必要がある場合は、承認済みのパスワードマネージャーまたはシークレットマネージャーに保存してください。
- アカウントまたはパスワードが侵害されたと疑われる場合は、直ちに Security にインシデントを報告し、速やかに指示に従ってください。

### システムのパスワード設定要件 {#system-password-configuration-requirements}

- パスワードを設定可能なシステムでは、最小パスワード長を 12 文字に設定する必要があります。
- 特殊文字の使用は必須ではなく、推奨もされません。
- パスワード履歴が必要なシステムでは、過去 25 個のパスワードを記録するように設定することをお勧めします。
- パスワードが、よく使われるパターンや予測しやすいパターンに一致しないかを必ず確認し、一致するものは拒否してください。確認対象には、漏洩が判明したパスワードのリストにあるもの、辞書に載っている単語、文字の繰り返しや連続、サービス名やユーザー名、それらをもとにした語など利用状況から推測できる単語が含まれます。
- アプリケーションやデバイスのシステム管理者は、デフォルトのパスワードを変更しなければなりません。
- システム管理者は、該当するサードパーティ製のアプリケーションやツールでパスワードの強度チェックを有効にする必要があります。
- パスワードが唯一の認証手段であるアプリケーションでは、パスワードの有効期間を最長でも 90 暦日に設定する必要があります。
- システムでログインの失敗を監視し、ログに記録することをお勧めします。
- 技術的に可能な場合は、ログイン時の認証失敗に関する情報（名前、日付、失敗回数、ログの一意な識別子など）をアプリケーションログに記録する必要があります。
- ログインに繰り返し失敗した場合は、10 回目の失敗でアカウントを一時的にロックする必要があります。10 回以下の失敗でロックする設定ができないシステムでは、設定可能な最小の回数を指定してください。アプリケーションの特性に応じて、所定の時間が経過するとロックが解除される場合と、手動で解除する必要がある場合があります。
- [多要素認証](https://en.wikipedia.org/wiki/Multi-factor_authentication)（MFA）を強制する必要があります。

### 多要素認証（MFA または 2FA） {#multi-factor-authentication-mfa-or-2fa}

すべての GitLab チームメンバーは[多要素認証](https://www.cisa.gov/resources-tools/resources/multi-factor-authentication-mfa)（MFA）を使用する必要があります。GitLab チームメンバーが本番環境にアクセスするには MFA の使用が **必須** です。

以下の表では、認証器の種類を保証レベルの高い順に示します。
MFA の保護の強さは方式によって異なります。セキュリティ上の重要な違いは **フィッシング耐性** です。認証先（依拠当事者）のオリジンと認証処理を暗号技術で結び付けることで、偽サイトで認証情報を再利用できないようにしているかどうかを指します。

GitLab チームメンバーには、利用できる中で最も強力な方式を使うことをお勧めします。

| 保証レベル | 認証器 | 例 | 要素（所持 / 知識 / 生体） | フィッシング耐性 | ハードウェア保護 | デバイス固定 | ユーザー検証 | 脆弱性 |
|---|---|---|---|:---:|:---:|:---:|:---:|---|
| **高** | FIDO2 ローミング認証器 | YubiKey（FIDO2 モード）、Google Titan | 所持 + 生体または知識 | ✅ | ✅ | ✅ | ✅ | 物理的な盗難または紛失 |
| **高** | FIDO2 プラットフォーム認証器 | Touch ID、Face ID、Windows Hello、Android Fingerprint | 所持 + 生体または知識 | ✅ | ✅ | ✅ | ✅ | デバイスの侵害、物理的アクセス |
| **高** | Okta FastPass（生体認証または PIN） | Okta Verify + FastPass | 所持 + 生体または知識 | ✅ | ✅ ¹ | ✅ | ✅ | デバイスの侵害。デバイスの存在のみを確認するモードは MFA の要件を満たしません |
| **高** | 同期パスキー | 1Password、iCloud Keychain、Chrome/Google Password Manager | 所持 + 生体または知識 ² | ✅ | ❌ | ❌ | ✅ | 同期アカウントまたは保管庫の侵害 |
| **中** | プッシュ通知 | Okta Verify Push | 所持（+ 生体）³ | ❌ | ✅ ¹ | — | ✅ | AiTM フィッシング、MFA 疲労（プッシュ通知の大量送信） |
| **中** | ハードウェア OTP トークン | YubiKey OTP モード、RSA SecurID | 所持 | ❌ | ✅ | ✅ | ❌ | AiTM リアルタイムフィッシング、物理的な紛失 |
| **低** | TOTP / ソフトトークン | Okta Verify OTP、Google Authenticator、1Password TOTP | 所持 | ❌ | ❌ | ❌ | ❌ | AiTM リアルタイムフィッシング、シードの盗難 |
| **制限** | SMS / 音声 | — | 所持 | ❌ | ❌ | ❌ | ❌ | SIM スワップ、SS7 傍受、ソーシャルエンジニアリング |
| **許可しない** | セキュリティ質問 | 秘密の質問、アカウント復旧プロンプト | 知識 | ❌ | ❌ | ❌ | ❌ | 推測、ソーシャルエンジニアリング、データ侵害による漏洩 |
| **許可しない** | パスワードヒント | — | 知識 | ❌ | ❌ | ❌ | ❌ | 推測、ソーシャルエンジニアリング。設計上、パスワードのエントロピーを低下させます |

¹ ハードウェア保護はデバイスに依存します。Device Trust を有効にして Okta Verify に登録する必要があります。  
² パスキーは所持要素です。パスキーを保護する保管庫や同期アカウントには、生体要素または知識要素が必要です。組み合わせたときの保証レベルは、そのアカウントの保護方法によって決まります。\
³ プッシュ通知の承認に生体認証を使えるかどうかは、デバイスと設定によって異なります。

> **生体認証に関する注記：** 生体認証のプロンプト（Touch ID、Face ID）は、暗号認証器のロックを解除して有効にする仕組みです。プロンプト自体は認証器ではありません。

GitLab での MFA の使い方については、[アカウントとパスワード](/handbook/security/password-guidelines/)のセクションを参照してください。パスワードの設定や FIDO2 トークンの取得に関するヒント、関連資料へのリンクがあります。[FIDO2/WebAuthn](/handbook/tools-and-tips/#fido2--webauthn)や[その他の 2FA 方式](/handbook/tools-and-tips/#other-2fa-methods)の詳細は、「ツールとヒント」のページを参照してください。

#### アプリケーションの認証要件 {#application-authentication-requirements}

- FY23 Q3 以降、GitLab の機密データを保管するすべてのサードパーティ製アプリケーションでは、[認証と認可を一元化する GitLab の方針に従い、Okta 経由で認証する](/handbook/eta/corporate-it/end-user-services/okta/#what-is-okta)必要があります。Okta に対応していない場合は、必ず[セキュリティ通知](/handbook/security/security-assurance/security-risk/third-party-risk-management/#tprm-security-notice-process)が必要です。
- アプリケーションの認証には、多要素認証（トークン、OTP 生成ツール、SSO、YubiKey）を取り入れることをお勧めします。
- 技術的に可能な場合は、認証ポータル（Okta など）にログインした後、OIDC、SAML、WS-Federation のいずれかを使用する必要があります。
- アプリケーションでは、グループ単位ではなくユーザーごとに認証できるようにすることをお勧めします。

## 例外 {#exceptions}

本標準の例外は、[情報セキュリティポリシーの例外管理プロセス](/handbook/security/controlled-document-procedure/#exceptions)に従って追跡します。

## 参考資料 {#references}

なし
