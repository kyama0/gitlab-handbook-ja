---
title: "HackerOne プロセス"
upstream_path: /handbook/security/product-security/psirt/runbooks/hackerone-process/
upstream_sha: 6eef8dbb6a0d15167aa5378f476b04cd38b78675
translated_at: "2026-07-10T06:15:47+09:00"
translator: claude
stale: false
lastmod: "2026-06-29T11:36:24-06:00"
---

## GitLab のバグバウンティプログラムの目的と概要 {#purpose-and-overview-of-gitlabs-bug-bounty-program}

### プロセスの全体像 {#high-level-description-of-the-process}

GitLab では、HackerOne を通じて寄せられる脆弱性の報告を決まった手順で管理します。セキュリティ研究者が HackerOne で調査結果を報告すると、HackerOne チームがトリアージし、GitLab の Security チームに引き継ぎます。当番の PSIRT エンジニアは、報告の割り当てと検証を行い、有効な報告を GitLab の Issue にインポートします。さらに CVSS スコアを算出して重大度と報奨金額を決定します。脆弱性の種類（シークレットの漏洩、複数の脆弱性の組み合わせ、DNS の乗っ取り）に応じた手順に従い、報告者と定期的に連絡を取り、修正の進捗を追跡します。修正のデプロイ後に報告をクローズし、90 日間の待機期間を経て公開する場合があります。成果を上げた報告者は、報奨金と Ultimate ライセンスの両方を受け取れる場合があります。

## 主要なステークホルダーと責任 {#key-stakeholders-and-responsibilities}

- HackerOne Triage Team
- GitLab PSIRT Security Engineering
- PSIRT Security Program Manager
- 発見された問題の影響を受ける機能の GitLab Product Manager
- 発見された問題の影響を受ける機能の GitLab Engineering (Development) Manager
- SIRT (Security Operations)
- Infrastructure Team

## HackerOne ワークフロー {#hackerone-workflow}

- GitLab はバグバウンティプログラムに HackerOne を使用しており、セキュリティ研究者が脆弱性を報告します。
  - 報告のステータスが変わると、Slack の #hackerone-feed チャンネルに通知が届きます。
- プロセス内の主要なキュー
  - New：ステータスが New のすべての報告
  - GitLab Team：検証済みでチームメンバーへの割り当てを待つ報告
  - H1 Triage：HackerOne Triage Team がレビュー中の報告
  - Pending Disclosure：レビューと公開の準備が整った報告
- 報告の取り扱いに関する基本原則
  - H1 Triage キューに重大度が Critical または High の報告がないか確認する
  - 重大度が Medium または Low の報告は自動処理される
  - 当番の PSIRT エンジニアは、報告が適切に割り当てられ、トリアージされるようにする
  - 必要に応じて次の当番に報告を割り当て直すことができる
- キューの処理手順
  - 再現テストには Ultimate ライセンス付きの専用の名前空間を使う
  - HackerOne Triage Team の検証結果を信頼しつつ、自分でも確認する
  - 作業を始める際は報告を自分に割り当てる
  - 重大度に応じて優先順位を決め、重複をクローズし、古い報告から順にトリアージする
- 報告の検証手順
  - HackerOne による検証内容を確認する
  - 報告者と連絡を取り、必要に応じて調査する
  - 対象外の報告、セキュリティ機能の追加・改善の提案、Informative に該当する報告、重複のいずれかに当てはまるか判断する
- 有効で対象範囲内の報告への対応
  - CVSS スコアを算出し、適切な重大度を設定する
  - 報告を GitLab の Issue にインポートする
  - 適切なラベルと期限を設定し、関係するチームメンバーに通知する
  - HackerOne で報告のステータスを「Triaged」に変更する
- 特別な対応手順があるケース
  - 複数の脆弱性の組み合わせ（1 件の報告に複数の脆弱性）
  - シークレットの漏洩（トークン、認証情報）
  - 個人データの漏洩
  - フィーチャーフラグで制御する機能
  - DNS レコードの乗っ取り
- 報奨金の決定と支払い
  - トリアージ時に報奨金の一部を支給する場合がある
  - 報奨金の支給には重大度に応じた承認が必要となる
  - 30 日が経過すると、修正の確認前でも承認済みの報奨金を支払う場合がある
- Issue の管理と公開
  - 報告者と定期的に（少なくとも月に 1 回）連絡を取る
  - 必要に応じて SLA 例外プロセスに従う
  - パッチのリリース後に Issue をクローズし、90 日間の待機期間を経て公開する
- 追加の特典
  - 有効な報告が 3 件以上ある研究者は、1 年間の Ultimate ライセンスの付与対象となる
  - HackerOne Triage Team のメンバーには Ultimate ライセンスが付与される

## HackerOne での報告から対応完了までの流れ {#hackerone-report-lifecycle-timeline}

 未定

## トリアージと修正の具体的な手順 {#step-by-step-triage-and-remediation-procedure}

### キュー {#queues}

- `New` には、ステータスが New のすべての報告が入ります。
- `GitLab Team` には、HackerOne Triage Team が検証済みで、まだ個々の GitLab チームメンバーに割り当てていない報告が入ります。
- `H1 Triage` には、HackerOne Triage Team がトリアージ中の報告が入ります。
- `Pending Disclosure` には、レビューして公開する予定の報告が入ります。

### 基本原則 {#guiding-principles}

- `GitLab Team` キューが空のときは、`H1 Triage` キューに `Critical` または `High` と評価された報告がないか定期的に確認します。該当する報告があれば、その評価が妥当かどうかを判断します。実際に `Critical` または `High` であれば、`H1 Triage` の対応を待たずに直接処理します。
  - 普段から `H1 Triage` と `New` の両キューを確認し、`Criticals` や `Highs` に該当する報告がないか注意しておくことをお勧めします。
  - `New` キューの `Critical` の報告について、PSIRT エンジニアが実際の重大度はもっと低いと判断した場合は、`Critical` に該当しないと考える理由を報告の `Team only` コメントに詳しく記載します。他のチームメンバーにも初回の簡単な確認が済んでいることが伝わり、作業の重複を防げます。報告は必ず `New` キューに残し、HackerOne Triage Team にトリアージの継続を依頼するメモを残してください。
- 当番の PSIRT エンジニアは、担当週に `GitLab Team` に割り当てられた _すべての_ 報告を自分に割り当て、適切にトリアージできるよう最善を尽くしてください。
  - 当番に割り当て直されていない報告があれば、次の当番の判断でその担当者に割り当てても構いません。

### GitLab チームのオンボーディング {#gitlab-team-on-boarding}

- GitLab の Security チームの新メンバーには、適切な[ロール別の権限テンプレート](https://internal.gitlab.com/handbook/it/end-user-services/access-request/baseline-entitlements/)を使ったアクセスリクエスト Issue を通じて、GitLab の HackerOne チームへのアクセス権が付与されます。オンボーディング中にマネージャーがこの Issue を提出することをお勧めします。
- GitLab の Security チームの新メンバーは、担当するロールで必要な場合、オンボーディング中に HackerOne プログラムに招待されます。

### キューの処理 {#working-the-queue}

#### トリアージ用の Ultimate ライセンス付き名前空間 {#namespace-with-ultimate-license-for-triaging}

脆弱性のテストに必要なプロジェクトやグループは、必ず[この名前空間](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/bug-reproduction)に作成してください。この名前空間は HackerOne で報告された問題の再現専用です。

#### HackerOne Triage Team

GitLab のバグバウンティプログラムは HackerOne が管理しています。初動対応を担う HackerOne Triage Team は、研究者と協力して報告を検証してから `GitLab Team` に割り当てます。

私たちは通常、HackerOne Triage Team の検証結果を信頼し、必ずしも再検証はしません。ただし、次のような場合は、当番の GitLab チームメンバーが再検証を検討してもよいでしょう。

- さらに調査が必要な影響が他にも考えられる場合
- さらなる調査なしには重大度を適切に評価できない場合

#### GitLab Team

- Security チームメンバーは、報告への対応に着手したら、
すぐにその報告を自分に割り当てることをお勧めします。
- 重大度が Medium または Low の報告は自動でトリアージされます。PSIRT エンジニアは、特別な対応について[重大度が Medium または Low の問題に対する PSIRT Security Engineer の手順](#psirt-security-engineer-procedures-for-mediumlow-severity-issues)を参照してください。
- すぐには着手しない報告を引き受けても構いません。特に、重複している報告や、
よく知っている別の報告に関連するものが該当します。ただし、トリアージの予定時間に間に合わない場合は、必ず担当を変更してもらってください。
- トリアージを始める際は、次の順序で対応することをお勧めします。
  1. キューを問わず、新規の severity::1/priority::1 Issue を最初に[特定・トリアージ・エスカレーション](/handbook/security/product-security/psirt/runbooks/handling-s1p1/)します。
  1. 重複と無効な報告をクローズします。
  1. 「Oldest」で並べ替えて、古い報告からトリアージを続けます。
  1. `GitLab Team` キューをトリアージします。

  報告者から回答の順序について質問された場合は、定型文 `06 - Duplicates/Invalid Reports Triaged First` を使えます。
- HackerOne Triage Team の検証内容を確認します。
- 報告者とコミュニケーションを取り、必要に応じて以下のガイドラインに従って調査します。
  - 報告者かトリアージチームに[詳しい説明を求めます](#if-a-report-is-unclear)
  - 自分で報告を検証します。
- 再現に使う静的コンテンツ（CSRF を引き起こす HTML ファイルや `postMessage` の問題を悪用する脆弱性など）が外部でホストされている場合は、[このプロジェクト](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/vuln-repro-static-pages)の手順に従って社内でホストし直します。
  - HackerOne 報告者の PoC は使用しないでください。悪意のあるペイロードのリスクを排除しつつ脆弱性をテストする攻撃ペイロードを開発してください。
- 報奨金の対象にならないケース
  - 報告が対象範囲外の場合。対応可能であれば、Issue を作成することもあります。
  - 報告が前述の `~"type::feature"` に該当し、非公開にする必要も修正日程を組む必要もない場合。必要に応じて自分で Issue を作成するか、報告者に作成を依頼できます。報告自体は「Informative」としてクローズできます。
  - その他の理由で報告が [Informative、Not Applicable、Spam のいずれか](#closing-reports-as-informative-not-applicable-or-spam)に該当する場合。
    たとえば、[Markdown 内のインライン HTML](https://docs.gitlab.com/ee/user/markdown.html#inline-html)に関して、Markdown 自体でできる範囲を超えない動作の報告が多数寄せられています。
  - 報告が重複している場合。HackerOne に同じ問題の報告がないか、GitLab に既存の Issue がないかを確認します。重複していれば、次の手順に従います。
    - 報告の状態を「Duplicate」に変更します。
    - H1 で報告済みの問題なら、報告者の評価に影響することがあるため、元の報告 ID を記載します。
    - 定型文 `01 - Duplicate` に必要事項を記入し、GitLab の Issue へのリンクを含めます。
    - 報告者が元の H1 報告にコントリビューターとして追加されることを依頼してきた場合、チームメンバーは裁量で判断できます。
        ただし、パッチのリリースから 90 日後に対応する GitLab の Issue が公開されるため、原則として追加しません。重複した報告の提出者を追加する場合は、アクセスを許可する前に、元の報告に報告者の機密情報が含まれていないことを確認してください。
        コントリビューターとしての追加を断る場合は、定型文 `05 - Duplicate Follow Up, No Adding Contributors/Future Public Release` を使えます。
    - 新しい報告をきっかけに以前の報告への対応の誤りに気づいた場合（有効なバグを Informative としてクローズした場合など）は、元の報告を再度開きます。見落としていた問題を改めて知らせてくれたことに感謝し、新しい報告に報奨金を支給します。
      - 謝礼の目安は、重大度が Low の報告なら $100、それより高い場合はトリアージ時に支払う初回の報奨金と同額です。
      - 後になって誤りに気づき、新しい報告に対してすでに報奨金を支給していた場合は、上記の金額まで引き上げるか、すでに上回っていればそのままとするのが望ましいです。
      - CVE のクレジットとブログ記事でも、重複した報告の提出者に謝意を示すことをお勧めします。
      - 新しい報告で、これまでに知られていなかった、より大きな影響が実証された場合は、CVSS スコアを算出し、新しい重大度に応じた報奨金額と元の報告への支給額との差額を新しい報告者に支払います。
- 情報漏洩に関する報告の場合は、[漏洩したシークレットのトリアージ](#triaging-exposed-secrets)の手順に従います。
- 有効かつ対象範囲内で重複のない報告で、対応やセキュリティ関連のドキュメント変更が必要な場合、または担当の Engineering チームによる追加調査が必要な場合は、次の手順に従います。
  - [CVSS スコアを算出](https://gitlab-com.gitlab.io/gl-security/product-security/appsec/cvss-calculator/)し、得られたベクター文字列（例：`AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:N/A:L`）を報告に内部コメントとして投稿します。この文字列は後で CVE ID を申請するときに使います。
  - 算出した CVSS スコアに基づき、H1 の重大度を確認し、必要に応じて設定します。
    - 重大度や支払額をめぐる誤解で時間を取られないように、必要に応じて研究者に CVSS を説明し、別の担当者がスコアを検証することを伝え、報奨金の支給手順へのリンクを共有します。
  - H1 の「Weakness」を確認し、必要に応じて適切な値を設定します。
  - [権限に関する](https://docs.gitlab.com/ee/development/secure_coding_guidelines.html#permissions)報告の場合は、必要に応じて API、GraphQL、Elasticsearch でも同様の問題がないかを確認します。Deploy Token、Deploy Key、Trigger Token など、他の認証方式でも確認してください。
  - H1 に初回の[報奨金の提案額](https://docs.hackerone.com/en/articles/8524543-bounties#h_13d3d2c2b7)を入力します。
  - Slack で `/h1 import <report> [project] [options]` を使用して報告を GitLab Issue にインポートします。
    - 通常は、仮の [CVE Issue](https://gitlab.com/gitlab-org/cves/-/issues)が作成され、最新の [Bug Bounty Council の Issue](https://gitlab.com/gitlab-com/gl-security/security-department-meta/issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=Bug%20Bounty%20Council)に短いメモが追加されます。Issue の作成を省くには `/h1 import` コマンドに `~no-cve` を、メモの追加を省くには `~no-bounty` を指定します。
  - インポート先の GitLab の Issue で次の作業を行います。
    - `h1import` が設定した重大度と優先度を確認します（[重大度と優先度](/handbook/security/engaging-with-security#severity-and-priority-labels-on-security-issues)および[修正 SLA](/handbook/security/product-security/vulnerability-management/sla/#vulnerability-management-slas-and-labels)を参照）。
    - 適切な[期限](/handbook/security/engaging-with-security/#due-date-on-security-issues)を割り当てます。
    - HackerOne のトリアージ担当者がまとめた最終的な再現手順を Issue にコピーするなどして、[`How to reproduce`](/handbook/security/engaging-with-security/#reproducibility-on-security-issues) セクションに適切な手順を記載します。
    - 報告がセキュリティ関連のドキュメント変更である場合、`~documentation` ラベルを追加します。
    - [製品カテゴリページ](/handbook/product/categories/)に基づいて Product Manager と Engineering Manager に @ メンションします。トリアージを完了するために Engineering からのフィードバックが必要な場合は依頼します。
    - `/label ~` コマンドで、[DevOps のステージ](/handbook/product/categories/#devops-stages)とソースグループに対応するラベルを追加します（階層を構成するカテゴリの概要は[階層構造](/handbook/product/categories/#hierarchy)を参照）。
    - 該当する場合は、選択したセキュリティレベルに応じて、Issue、チャット、メールを通じて他の関連チームメンバーに通知します。
  - HackerOne で報告の状態を「Triaged」に変更します。
    - トリアージ時に支給する報奨金の割合については、[GitLab の H1 ポリシー](https://hackerone.com/gitlab)の `Rewards` を参照してください。
    - 次の定型文から選びます。
      - 重大度や有効性が不確実で Engineering チームと議論中の報告の場合は `00 - Triaged pending further investigation`
      - トリアージ時に初回の報奨金を支給しない、重大度が Low の報告には `00 - Triaged`
      - トリアージ時に初回の報奨金を支給する、重大度が Medium、High、Critical の報告には `00 - Triaged with Bounty`
    - コメントに非公開 Issue へのリンクを含めます。
  - 記憶が新しいうちに、CVE Issue と Bug Bounty Council のメモに関連情報を記入します。
    - GitLab.com の CVSS スコアが Self-Managed より高い場合は、両方のスコアを算出して Bug Bounty Council の Issue で共有します。GitLab.com の方が Self-Managed よりもセキュリティへの影響が大きいと Bug Bounty Council が認めた場合は、GitLab.com の CVSS スコアをもとに報奨金額を決めます。CVE とセキュリティリリースのブログ記事には、常に Self-Managed の CVSS スコアを使います。
    - Bug Bounty Council のメモで「Public description」欄の使用を検討してください。Duo が自動生成した説明文が適切で、詳細を明かしすぎていなければ、そのまま使えます。この欄に記入があると、[CVE の説明を更新する自動処理](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/tooling/security-release-tools/-/blob/master/scripts/cve_description_update.rb)が読み取り、CVE の説明として使用します。
    - 「Suggested Bounty」の行に入力するのは報奨金額 _のみ_ です。金額に関する補足はすべて「Notes」に記載することをお勧めします。
  - HackerOne Triage Team による検証結果を使った場合は、後で修正を確認する際に役立つので、自分でも問題を検証する時間をカレンダーに確保しておくことを検討してください。
  - GitLab のインフラへの影響を全面的に評価する必要がある場合は、<https://gitlab.com> でのテストを避け、<https://staging.gitlab.com/help> から GitLab のメールアカウントでサインインしてください。
    - 複数のユーザーが必要な場合、ステージング環境にアクセスするために 1Password Team Vault に保存されている `gitlab-qa-user*` ユーザーの認証情報を使用します。
  - GitLab または私たちがホストする他のサービスで、認証なしで検出できるバグが報告された場合は、スキャンに組み込める Nuclei テンプレートの作成について、Red Team または Vulnerability Management に協力を依頼することを検討します。
- 必ず `Pending Disclosure` タブをレビューし、[公開プロセス](#closing-out--disclosing-issues)に従ってください。

##### 複数の脆弱性を組み合わせた場合の CVSS の算出 {#calculating-cvss-for-vulnerability-chaining}

通常、HackerOne の報告 1 件で取り上げる脆弱性は 1 つです。ただし、新たに見つかった 2 つ以上の脆弱性を組み合わせて影響が大きくなることを、1 件の報告で示す場合もあります。

1 件の報告で、新たな脆弱性を 2 つ以上組み合わせると影響が大きくなることが示された場合は、個々の脆弱性の CVSS スコアを算出し、_さらに_、組み合わせた場合の影響を評価する CVSS スコアも算出します。対応する Bug Bounty Council の Issue で、個別のスコアと組み合わせた場合のスコアの両方を共有します。

個別の CVSS スコアは、各脆弱性に対して発行する CVE に使用します。組み合わせた場合の CVSS スコアは、その報告に対する報奨金の決定に使用します。

以前に開示された脆弱性と組み合わせた報告が今後寄せられた場合は、新たに開示された脆弱性についてのみ CVSS スコアを算出します。この場合、組み合わせたときの CVSS スコアに基づく報奨金の対象となるのは、新たな脆弱性だけです。

### 漏洩したシークレットのトリアージ {#triaging-exposed-secrets}

<details>
<summary>クリックすると、漏洩したシークレットのトリアージに使える、コピー可能な Markdown 形式の Appsec トリアージチェックリストが表示されます</summary>

```markdown
### Appsec Triage checklist
- [ ] Mitigate the incident if possible
  - [ ] If the exposed secret is a Agent Token:
    - [ ] Validate if the token is a valid one by following the steps [here](https://gitlab.com/gitlab-com/gl-security/security-research/verify-kas-token#testing-kas-token-for-validity) and gather the output for the SIRT incident.
    - [ ] [Reset the token](https://docs.gitlab.com/ee/user/clusters/agent/work_with_agent.html#reset-the-agent-token) and reach out to the owner of the token through Slack DM.
  - [ ] If the exposed secret is a Personal Access Token:
    - [ ] Using the API, gather the output of [`/api/v4/user`](https://docs.gitlab.com/ee/api/users.html#for-normal-users-1) and [`/api/v4/personal_access_tokens/self`](https://docs.gitlab.com/ee/api/personal_access_tokens.html#using-a-request-header) for the SIRT incident.
    - [ ] [Revoke the token](https://docs.gitlab.com/ee/api/personal_access_tokens.html#using-a-request-header-1) and reach out to the owner of the token through Slack DM.



  - [ ] Post a comment in `#security-revocation-self-service` using [this message template](https://internal.gitlab.com/handbook/security/security_operations/sirt/runbooks/exposed_secrets/#general-revocation-template-for-secrets)
  - [ ] If the information was leaked in an issue, make the Issue confidential and leave an internal note explaining why it's been made confidential.
- [ ] Use the `/security` slack command to [initiate](/handbook/security/security-operations/sirt/engaging-security-on-call/#engage-the-security-engineer-on-call) an incident. This will open a Tines case.
  - [ ] In the description section, include a link to the HackerOne report and any other useful information
    - [ ] Share the reporter's IP address(es) and time(s) the reporter accessed the sensitive data to assist with incident response.
  - [ ] In the remediation section, document what time and from what IP used to revoke the token or validate the leak.
  - [ ] If in doubt, choose "Urgent".
  - [ ] If you've been able to mitigate the incident, choosing "Not Urgent" is fine. The SEOC typically responds quickly anyway.
- [ ] Add information to the SIRT Tines case/incident.
  - [ ] Login to Tines and locate the case that was opened as a result of you triggering an incident using `/security`.
  - [ ] (If not already shared) Add a note on the Tines case to include the date the secret was leaked, when HackerOne report came in, and when you took any actions.
  - [ ] Add any comments to the SIRT Tines Case with context or information that might be helpful.
- [ ] Leave an internal note with a link to the associated Tines case to connect the report to the Tines case for future reference.
- [ ] Identify the most appropriate [non-CVSS bounty amount](https://gitlab-com.gitlab.io/gl-security/product-security/appsec/cvss-calculator/) and add your initial [suggested bounty](https://docs.hackerone.com/en/articles/8524543-bounties#h_13d3d2c2b7) in H1
- [ ] Use `/h1 bounty REPORT_ID` to create a comment on the Bug Bounty Council issue (this step should not be necessary if `/h1 import` was previously run without the `~no-bounty` option.)
- [ ] Support SIRT as required and, if applicable, follow the process for [handling severity::1/priority::1 issues](handling-s1p1.html)
- [ ] Investigate the location of the exposure, and locations like it, for further exposure.
  - [ ] Check the history on issue / MR descriptions
  - [ ] Check git commit history
  - [ ] Check build artifacts
  - [ ] Use Advanced Search to look for similar patterns in other projects used by GitLab team members
- [ ] If it was leaked through GitLab Unfiltered, add the report to the [tracking issue](https://gitlab.com/gitlab-com/gl-security/security-research/video-scanner/youtube-video-scanner/-/issues/17)
```

</details>

情報やシークレットの漏洩には、パッチを適用する対象がないため、GitLab プロジェクトでの Issue の作成も、CVSS や CVE も不要です。このため脆弱性とは対応が少し異なります。漏洩が発生した場合は、次の手順に従います。

- 可能であればインシデントの影響を軽減します。
  - 漏洩したシークレットが Agent Token の場合
    - [こちらの手順](https://gitlab.com/gitlab-com/gl-security/security-research/verify-kas-token#testing-kas-token-for-validity)でトークンが有効かを確認し、SIRT のインシデント対応に必要な出力を収集します。
    - [トークンをリセット](https://docs.gitlab.com/ee/user/clusters/agent/work_with_agent.html#reset-the-agent-token)し、Slack DM でトークン所有者に連絡します。
  - 漏洩したシークレットが Personal Access Token の場合
    - API を使用して、SIRT インシデント用に [`/api/v4/user`](https://docs.gitlab.com/ee/api/users.html#for-normal-users-1)と [`/api/v4/personal_access_tokens/self`](https://docs.gitlab.com/ee/api/personal_access_tokens.html#using-a-request-header)の出力を収集します。

      ```bash
      curl -H "Authorization: Bearer LEAKED_TOKEN" https://gitlab.com/api/v4/user
      curl -H "Authorization: Bearer LEAKED_TOKEN" https://gitlab.com/api/v4/personal_access_tokens/self
      ```

    - [トークンを失効](https://docs.gitlab.com/ee/api/personal_access_tokens.html#using-a-request-header-1)させ、Slack DM でトークン所有者に連絡します。

        ```bash
        curl --request DELETE -H "Authorization: Bearer LEAKED_TOKEN" https://gitlab.com/api/v4/personal_access_tokens/self
        ```

  - [このメッセージテンプレート](https://gitlab.com/gitlab-com/gl-security/security-operations/sirt/runbooks/-/blob/main/misc/exposed_secrets.md#general-revocation-template-for-secrets)を使用して `#security-revocation-self-service` にコメントを投稿します。
  - Issue で情報が漏洩した場合は、その Issue を非公開にし、理由を内部メモに残します。
- Slack で `/security` コマンドを使ってインシデント対応を開始します。
  - SEOC への連絡方法の詳細は次のページを参照してください。 <https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/#engage-the-security-engineer-on-call>
  - 説明セクションに HackerOne の報告へのリンクとその他の有用な情報を含めます。
    - インシデント対応を支援するため、報告者の IP アドレスと、報告者が機密データにアクセスした時刻を共有します。
  - 修正内容の欄に、トークンの失効処理や漏洩の確認を行った時刻と、その際に使った IP アドレスを記録します。
  - 迷ったら「Urgent」を選択します。
  - インシデントの影響を軽減できた場合、「Not Urgent」を選択しても問題ありません。どちらを選んでも、通常は SEOC がすぐに応答します。
- Tines で SIRT のケースやインシデントに情報を追加します。
  - Tines にログインし、`/security` でインシデント対応を開始したときに作成されたケースを探します。
  - まだ共有していない場合は、シークレットの漏洩日、HackerOne で報告を受けた日時、各対応を行った日時を Tines のケースにメモとして追加します。
  - 対応に役立ちそうな背景や情報があれば、Tines の SIRT のケースにコメントします。
- 後から報告と Tines のケースを照合できるように、関連するケースへのリンクを内部メモに残します。
- [CVSS に基づかない報奨金額](https://gitlab-com.gitlab.io/gl-security/product-security/appsec/cvss-calculator/)のうち最も適切な金額を選び、H1 に初回の[報奨金の提案額](https://docs.hackerone.com/en/articles/8524543-bounties#h_13d3d2c2b7)を入力します。
- `/h1 bounty REPORT_ID` を使って Bug Bounty Council の Issue にコメントを投稿します（すでに `~no-bounty` オプションなしで `/h1 import` を実行した場合、この手順は不要です。
- 必要に応じて SIRT を支援し、該当する場合は [severity::1/priority::1 Issue の取り扱い](/handbook/security/product-security/psirt/runbooks/handling-s1p1/)プロセスに従います。
- 漏洩が起きた場所とよく似た場所も含め、他にも漏洩がないか調査します。
  - Issue や MR の説明の変更履歴を確認します。
  - git コミット履歴を確認します。
  - ビルドアーティファクトを確認します。
  - Advanced Search を使用して、GitLab チームメンバーが使用する他のプロジェクトで類似のパターンを探します。
- GitLab Unfiltered を通じて漏洩した場合、報告を[追跡 Issue](https://gitlab.com/gitlab-com/gl-security/security-research/video-scanner/youtube-video-scanner/-/issues/17)に追加します。

### 漏洩した個人データのトリアージ {#triaging-exposed-personal-data}

個人データの漏洩にも、シークレットの漏洩と同様に、GitLab プロジェクトでの Issue の作成や CVSS、CVE が不要なケースがあります。

- 可能であればインシデントの影響を軽減します。
  - Issue で情報が漏洩した場合は、その Issue を非公開にし、理由を内部メモに残します。
  - :warning: Issue を非公開にしても添付ファイルは非公開にならない点に注意してください。
- Slack で `/security` コマンドを使ってインシデント対応を開始します。
  - SEOC への連絡方法の詳細は次のページを参照してください。 <https://handbook.gitlab.com/handbook/security/security-operations/sirt/engaging-security-on-call/#engage-the-security-engineer-on-call]>
  - インシデントの性質として「Information Disclosure」を選択します。
  - 説明セクションに HackerOne の報告へのリンクとその他の有用な情報を含めます。
    - 可能であれば、インシデント対応を支援するため、報告者の IP アドレスと、報告者が機密データにアクセスした時刻を共有します。
  - こうした漏洩には通常「Not Urgent」で十分です。どちらを選んでも、通常は SEOC がすぐに応答します。
- Tines で SIRT のケースやインシデントに情報を追加します。
  - Tines にログインし、`/security` でインシデント対応を開始したときに作成されたケースを探します。
  - まだ共有していない場合は、シークレットの漏洩日、HackerOne で報告を受けた日時、各対応を行った日時を Tines のケースにメモとして追加します。
  - 対応に役立ちそうな背景や情報があれば、Tines の SIRT のケースにコメントします。
- 後から報告と Tines のケースを照合できるように、関連するケースへのリンクを内部メモに残します。
- [CVSS に基づかない報奨金額](https://gitlab-com.gitlab.io/gl-security/product-security/appsec/cvss-calculator/)のうち最も適切な金額を選び、H1 に初回の[報奨金の提案額](https://docs.hackerone.com/en/articles/8524543-bounties#h_13d3d2c2b7)を入力します。
- `/h1 bounty REPORT_ID` を使用して Bug Bounty Council Issue にコメントを作成します。
  - ここでは `bounty` のみを使用してインポートしている点に注意してください。
- 必要に応じて SIRT を支援し、該当する場合は severity::1/priority::1 Issue の取り扱いプロセスに従います。
- 漏洩が起きた場所とよく似た場所も含め、他にも漏洩がないか調査します。
  - Issue や MR の説明の変更履歴を確認します。
  - Advanced Search を使用して、GitLab チームメンバーが使用する他のプロジェクトで類似のパターンを探します。

### フィーチャーフラグで制御する機能のトリアージ {#triaging-features-behind-a-feature-flag}

研究者から、[フィーチャーフラグ](https://docs.gitlab.com/ee/operations/feature_flags.html)で制御する機能の脆弱性が報告されることがあります。デフォルト設定を使う多くのユーザーに影響が及ぶ前に修正できるため、こうした報告は非常に貴重です。算出した報奨金の全額が支給対象になります。

**注：** フィーチャーフラグで制御する機能の多くは Experimental または Beta の段階にあります。こうした機能への CVE の割り当てやブログ記事への掲載については、[Experimental および Beta 機能における脆弱性のトリアージ](#triaging-vulnerabilities-in-experimental-and-beta-features)を参照してください。

報告全体をよく読んで `Attack Complexity` を判断します。以下の箇条書きでいう「複雑」（`complex`）は、[CVSS 3.1 仕様書](https://www.first.org/cvss/v3.1/specification-document)の **2.1.2 Attack Complexity** の定義に従います。**2.1.2 Attack Complexity** には次の記載があることに注意してください。 _**「攻撃の成功に特定の妥当な設定が必要な場合、基本評価基準では、脆弱なコンポーネントがその設定になっていると仮定して採点するのが望ましい」**_。

- 脆弱なインスタンスでフィーチャーフラグが有効だと仮定して、その機能の脆弱性を悪用する攻撃が複雑でなければ、報奨金は `AC:L` として支払います。ただし、トリアージと SLO では `AC:H` として扱います。
- 脆弱なインスタンスでフィーチャーフラグが有効だと仮定しても、その機能の脆弱性を悪用する攻撃がかなり複雑であれば、引き続き `AC:H` とします。

デフォルトで無効なフィーチャーフラグで制御する機能の脆弱性には、セキュリティリリースではなく[通常リリースでパッチを適用する](https://docs.gitlab.com/ee/administration/feature_flags.html#risks-when-enabling-features-still-in-development)ため、CVE は不要です（インポート時に `~no-cve` を使用してください）。

### Experimental および Beta 機能における脆弱性のトリアージ {#triaging-vulnerabilities-in-experimental-and-beta-features}

GitLab は、開発の Experimental または Beta ステージにある機能で発見された脆弱性に対して CVE 識別子を発行しません。これらの機能は、本番利用の準備ができていないと明示されており、オプトインでの有効化が必要であり、標準的な脆弱性修復 SLO に従いません。

**機能の成熟度の確認：** [GitLab ドキュメント](https://docs.gitlab.com/)で機能を検索します。Experimental または Beta の段階にある機能では、ドキュメントのページ上部にステータスを示すバナーが表示されます（例：[GitLab Observability](https://docs.gitlab.com/operations/observability/)）。バナーがない場合、その機能は一般提供（Generally Available）とみなします。

Experimental または Beta の機能に影響する報告のトリアージでは、次の点に注意してください。

- `~no-cve` フラグを指定して `/h1 import <report> [project] ~no-cve` で報告をインポートします。
- 重大度の評価と修正は通常のトリアージ手順に従います。
- この脆弱性はセキュリティリリースのブログ記事には掲載されません。
- これらの機能には標準の修正 SLO は適用されません。
- Experimental または Beta の機能では、セキュリティ修正を正規のリポジトリで公開のままリリースする場合があります。

**理由：** Experimental および Beta の機能では、CVE レコードに必要な正式なバージョン管理、サポートの保証、本番環境で利用できるだけの準備が整っていません。[機能の成熟度に関するポリシー](https://docs.gitlab.com/policy/development_stages_support/)に記載のとおり、これらの機能を自ら有効にするユーザーは、付随するリスクを受け入れます。

セキュリティを含む成熟度別の要件の詳細は、[開発段階別のサポートポリシー](https://docs.gitlab.com/policy/development_stages_support/)を参照してください。

### 古いバージョンの Ruby で発生する問題のトリアージ {#triaging-issues-in-lower-ruby-versions}

特定のバージョンの Ruby でしか再現しない脆弱性もあります。GDK を使ってローカルで再現するには、次の手順で Ruby のバージョンを変更します。

1. 次のファイルで、Ruby のバージョンを必要なバージョンに書き換えます。
   - `gitlab-development-kit/.tool-versions`
   - `gitlab-development-kit/gitlab/.tool-versions`
1. GDK ディレクトリ内で `asdf install ruby <required-version>` を実行します。
1. GDK ディレクトリ内で `gem install gitlab-development-kit` を実行します。
1. GDK ディレクトリ内の `./gitlab` ディレクトリに移動し、`bundle install` を実行します。
1. `gdk restart` を実行して `https://127.0.0.1:3000/admin` にアクセスし、Ruby バージョンを確認します。

### 非推奨機能のトリアージ {#triaging-deprecated-features}

非推奨機能の脆弱性は通常通りトリアージされます。詳細は[ディスカッション](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/appsec-team/-/issues/336)を参照してください。

### DNS レコードの乗っ取りのトリアージ {#triaging-dns-record-takeovers}

DNS レコードの乗っ取りのトリアージには通常、複数のチームが関わるため、手順が少し異なります。

- 対象ページ（MX または TXT レコードの場合はサービス）の担当チームには連絡せず、SIRT と SRE Oncall に協力を依頼します。
- HackerOne 報告を `/h1 import $REPORT infrastructure` でインフラリポジトリにインポートします。
- Slack で `/security` を使って SIRT に対応を依頼します。これで SIRT がこの種の攻撃に関する調査を行えます。
- Slack で `@sre-oncall` に連絡します。対応が必要な状況であることが当番の SRE に通知されます（PagerDuty の通知は送信されません）。
この脆弱性を修正するには、通常、参照先が存在しない CNAME レコードを削除します。MX レコードの乗っ取りの場合は、通常、MX の SaaS ベンダーである Mailgun と協力してレコードの管理権を取得します。詳細は[こちら](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/appsec-team/-/issues/334)をご覧ください。

### 報奨金の支給 {#awards}

- トリアージ時に支給する報奨金の割合については、[GitLab の H1 ポリシー](https://hackerone.com/gitlab)の `Rewards` を参照してください。
  - 報告された動作が仕様どおりか、ドキュメントの変更で対応することになるかがわからない場合などは、トリアージ時の支給を保留しても構いません。後で一部を支給するのが適切と判断したら、忘れずに支給してください。
  - トリアージ時に報奨金の一部を支給した後で、有効性や重大度の見直しにより支払いが過剰だったと判明しても問題ありません。
- 報告に対応する Bug Bounty Council の Issue がまだない場合は、Slack ボットで `/h1 bounty <report>` を使い、現在の [~"bug bounty council"](https://gitlab.com/gitlab-com/gl-security/security-department-meta/issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=Bug%20Bounty%20Council)の Issue にメモを投稿します。
  - 必要に応じて説明、類似 Issue、その他のコメントを追加します。
- 報奨金の承認
  - ドキュメントの更新には、すぐに報奨金を支払えます。
  - CVSS の重大度が Low または Medium の場合、少なくとも 1 名のチームメンバーが thumbsup の絵文字で反応した後に報奨金を支払えます。
  - CVSS の重大度が High または Critical の場合、2 名のチームメンバーがメモに thumbsup の絵文字で反応する必要があります。
  - 必要に応じて、メモに十分な票が集まっていない場合は `#sec-appsec-team-only` でリクエストします。
- Bug Bounty Council の承認後
  - 正式な Issue に CVSS スコアと Bug Bounty Council での論点を記載することを検討してください。修正を担当するチームが重大度を把握しやすくなります。Issue が公開されると、研究者や顧客にもスコアの算出根拠がわかります。
  - Issue のトリアージから 30 日が経過していれば、定型文 `04 - Bounty Award / Reviewed and Awarded Prior to Fix` を使い、修正を確認する前に承認済みの報奨金を支払っても構いません。
  - 修正がリリースされたら、定型文 `02 - Bounty Award` を使い、残額（トリアージ時に支給しなかった場合は全額）を支払います。
  - 報奨金の支払い後、Bug Bounty Council のスレッドに 💰 の絵文字を追加します。

質の高い報告であれば、バグバウンティプログラムで金銭報酬の対象にならなくても、報告者に [Contributor Success ストア](https://rewards.gitlab.com/)のクレジットを付与できます。
クレジットを授与するには、Slack で Contributor Success チームに連絡してください。

報酬のクレジットに金銭的な価値はなく、GitLab Forest への植樹にも使えます。事情があってグッズや金銭報酬を受け取れない報告者にとって便利です。クレジット数は重大度によって異なるので、Contributor Success に連絡する際は重大度を伝えてください。

### Issue の管理 {#managing-issues}

脆弱性の検討や修正に予想以上の時間がかかることがあります。進捗が遅くても、報告者が状況を把握できるように、こまめに連絡する方がはるかに望ましいので、次のように対応してください。

- 対応する GitLab の Issue にマイルストーンが設定されると、H1 の報告に修正予定日がコメントとして自動で追加されます。Issue で Product Manager に @ メンションしてから **1 週間** 以内にマイルストーンが設定されなければ、Product Management チームに確認してください。
- 修正方法がはっきりしない場合や、パッチを作成するかどうかをまだ議論している場合でも、少なくとも **月に 1 回** は報告者に進捗を伝えることをお勧めします。
- どの報告についても、進捗を伝えないまま 1 ヶ月が過ぎないようにしましょう。

### SLA 例外 {#sla-exceptions}

HackerOne ボットは、インポートした Issue の重大度に応じて適切な期限を自動で設定します。何らかの理由で期限内にパッチを適用できない場合は、開発チームが [SLA の例外](/handbook/security/product-security/vulnerability-management/sla/)を申請し、Vulnerability Management チームの承認を受けるのが望ましいです。例外申請については Application Security チームに相談できますが、理由と例外の種類を明記して申請を提出するのは開発チームの役割です。

### Issue のクローズと公開 {#closing-out--disclosing-issues}

パッチがリリースされ、報奨金の支給手続きが完了したら、HackerOne の報告をクローズします。

パッチのリリースから 90 日後に、[セキュリティ Issue の公開手順](/handbook/security/engaging-with-security/#process-for-disclosing-security-issues)に従います。
その後、同じ手順で機密情報を削除したうえで、個別の判断で HackerOne の報告も公開できます。
GitLab の Issue が非公開の間は、HackerOne の報告を公開したり、公開を依頼したりするのは避けましょう。

PSIRT チームメンバーは、Slack の `/h1 redact <comment_url>` コマンドで GitLab Security Bot（`@gitlab-securitybot`）のコメントを編集し、機密情報を伏せることができます。

他の研究者が質の高い報告の書き方を学べるように、HackerOne の Hacktivity ページでは、解決済みの報告のうち独自性があって興味深いものの公開を歓迎しています。

研究者から、未解決のままクローズした報告（Informative や Not Applicable など）の公開を求められた場合は、`08 - Canceled Disclosure Message` テンプレートを使って公開リクエストをキャンセルします。脆弱性以外の問題を提起して解決する最善の方法は、[GitLab で公開 Issue を作成する](https://about.gitlab.com/submit-feedback/)ことです。報告者には、この方法を検討するようお勧めします。

研究者が HackerOne での公開を _強く求める_ 場合は、公開しない正当な理由がない限り、報告の質にかかわらず公開に同意するのが望ましいです。

### severity::1/priority::1 の Issue に対する PSIRT Security Engineer の手順 {#psirt-security-engineer-procedures-for-severity1priority1-issues}

[severity::1/priority::1 Issue の取り扱い](/handbook/security/product-security/psirt/runbooks/handling-s1p1/)を参照してください。

### 重大度が Medium または Low の問題に対する PSIRT Security Engineer の手順 {#psirt-security-engineer-procedures-for-mediumlow-severity-issues}

HackerOne がトリアージし、重大度を Medium または Low と評価して `GitLab Team` に割り当てた報告は、自動的に Issue としてインポートされます。報告に記載された脆弱性のある製品機能を担当する EM と PM には、コメントで通知が届きます。

自動処理により、Bug Bounty Council の Issue に PSIRT エンジニアが「imported by [engineer name]」として割り当てられ、担当者とその説明責任が明確になります。担当エンジニアには、CVSS スコアを検証し、必要に応じて適切な措置を取る責任があります。PSIRT エンジニアは定期的に To-Do リストを見て、新しい割り当てがないか確認しましょう。

自動作成された Issue に誤りがあれば、次のラベルを付けて追跡します。

- インポートされた GitLab Issue が誤った製品チーム/DRI に割り当てられた場合、ラベル `H1-Assignment::Incorrect` を適用します。
- インポートされた GitLab Issue が偽陽性であると判定された場合、ラベル `H1-Status::FalsePositive` を適用します。
- インポートされた GitLab Issue が Bug Bounty プログラムの対象範囲外であると判定された場合、ラベル `H1-Policy::OOS` を適用します。
- インポート後に PSIRT の介入が必要な場合、ラベル `H1-Escalation::PSIRT` を適用します。

### Informative、Not Applicable、または Spam として報告をクローズ {#closing-reports-as-informative-not-applicable-or-spam}

報告された内容が GitLab にも GitLab ユーザーにもセキュリティ上のリスクをもたらさない場合は、GitLab.com で Issue を作成せずに報告をクローズできます。

この場合、脆弱性に該当しない理由を研究者に伝えます。「Informative」「Not Applicable」「Spam」のどのステータスでクローズするかは Security Engineer が判断します。HackerOne では、各ステータスの目安を次のように定めています。

- Informative：有用な情報を含んでいるものの、直ちに対応する必要はない報告。
- Not Applicable：無効、条件を満たさない、または無関係な報告。
- Spam：セキュリティ上の問題を真摯に伝える意図がない報告。

通常、GitLab のセキュリティへの影響がほとんど、あるいはまったくない報告には「Informative」を使い、セキュリティの概念について理解が不十分な報告や明らかに対象範囲外の報告には「Not Applicable」を使います。「Spam」は研究者の評価に最も重いペナルティが科されるので、使用は明らかな不正行為の場合に限るのが望ましいです。

脆弱性には該当しなくても、[再現可能なバグについては GitLab で公開 Issue を作成する](https://about.gitlab.com/submit-feedback/#reproducible-bugs)よう提案するのが適切な場合があります。

### 報告が不明確な場合 {#if-a-report-is-unclear}

報告が不明確な場合や、指摘の妥当性や悪用方法についてレビュアーに疑問がある場合は、この段階で質問します。指摘の妥当性と影響を判断するために必要な情報を研究者がすべて提供するまで、報告のステータスを「Needs More Info」にしておきます。回答を待つ間に非公開 Issue を作成するかどうかは、状況に応じて判断してください。作成する場合は、報告者に追加情報を求めていることを記載します。迷ったら Issue を作成してください。

報告が明確化されたら、上記の「通常のフロー」に従います。

### 報告者とのやり取りがうまくいかない場合 {#breakdown-of-effective-communication}

さまざまな理由で、報告者との意思疎通が難しくなることがあります。その後のやり取りでも、[効果的で責任あるコミュニケーションのための GitLab のガイドライン](/handbook/communication/#effective--responsible-communication-guidelines)に従うことが重要です。そのため、次の手順で対応することをお勧めします。

- 状況から一歩引きます。即座に応答しないでください。
- 今後の進め方について H1 のトリアージ担当エンジニアに相談します。マネージャーの方が相談しやすければ、そちらに相談します。
- 返信を何度か書き直すことを検討し、相談相手に内容を確認してもらいます。
- 状況が落ち着いたら、同様の状況への対応方法がまだ文書化されていない場合は、今後の対応方法をハンドブックに記載する MR を作成します。

状況が行動規範違反につながる場合、行動規範違反の対処プロセスに従います。

### Rules of Engagement または行動規範違反への対処 {#addressing-rules-of-engagement-or-code-of-conduct-violations}

GitLab の [Rules of Engagement](https://hackerone.com/gitlab?type=team#user-content-rules-of-engagement-testing-and-proof-of-concepts) または HackerOne の[行動規範](https://www.hackerone.com/policies/code-of-conduct)に違反する行為があった場合は、Bug Bounty Council で対応を話し合い、合意した内容を記録します。現在の Bug Bounty Council の Issue に、説明欄のテンプレートを使ってコメントを追加してください。

透明性という私たちのバリューに沿って、取った措置とその理由を研究者に説明するよう努めましょう。ただし、プログラムへの参加を禁止する場合などには、嫌がらせや報復からチームメンバーを守るため、すべてのやり取りを HackerOne に任せるのが適切な場合もあります。

### 第三者に影響する可能性のある報告 {#reports-potentially-affecting-third-parties}

GitLab が HackerOne などを通じて第三者に影響する可能性のある報告を受けた場合は、報告者に上流の開発元へ脆弱性を報告するよう勧めます。緊急性や重大度が高い場合などは、個別の判断で GitLab から先に開発元へ報告することもあります。その際は、報告者に対応状況を明らかにし、元の報告者の功績が明記されるようにします。ただし、GitLab チームメンバーが、バグバウンティへの報告で知った独自の手法を、同じ影響を受ける可能性のある無関係な第三者に試すことはありません。

第三者製ソフトウェアの脆弱性については、[HackerOne ポリシー](https://hackerone.com/gitlab?type=team)に従い、次の条件で報告を受け付けます。
パッチがまだ提供されていない新たな脆弱性を含む報告、または次の条件を満たす報告が対象です。

- パッチの提供開始から 30 日を超えている。
- GitLab への影響を明確に示す、実際に動作する PoC がある。
- GitLab への影響が Critical または High に該当する。

対象は依存関係とパッケージソフトウェアに限ります。第三者製ソフトウェアやサービスのウェブサイトは含まれません。

### HackerOne プロセスの FAQ とトラブルシューティング {#hackerone-process-faq-and-troubleshooting}

#### H1 報告を誤ってインポートしたらどうすればよいですか？ {#what-should-i-do-if-i-accidentally-import-a-h1-report}

無関係な報告や対応できない報告（対象外、Informative、重複など）を H1 から誤ってインポートした場合は、次の手順に従います。

1. インポートで作成された Issue をクローズし、誤ってインポートしたことをコメントに残します。
1. 関連する CVE 申請用の Issue をクローズし、誤って作成されたことも記載します。
1. 該当する HackerOne の Bug Bounty Council のスレッドに誤ってインポートしたことを記載し、自動作成されたコメントに ❌ を付けて、スレッドを解決済みにします。

#### CVE の Issue が自動作成されたものの CVE が発行されない場合はどうしますか？ {#how-do-we-handle-situations-where-a-cve-issue-was-automatically-created-but-no-cve-will-be-issued}

CVE 申請用の Issue が自動作成されても CVE が発行されない場合は、次の手順に従います。

- なぜ CVE が発行されないのかを説明するコメントを CVE 申請用の Issue に追加します。
- CVE 申請用の Issue をクローズします。

#### 重複する H1 の報告をインポートしたらどうなりますか？ {#what-happens-if-i-import-a-duplicate-h1-report}

- Issue に加え、関連する CVE 申請や Bug Bounty Council のスレッドもすべてクローズします。
- 報告が重複しているために Issue と Bug Bounty Council のスレッドをクローズすることをコメントに残します。

#### HackerOne 報告を再現できない場合はどうしますか？ {#what-if-i-cannot-reproduce-a-hackerone-report}

製品チームに協力を求めるのは、報告された脆弱性を検証して再現できてからが理想です。
PSIRT が再現できない問題は、製品チームでも再現できない可能性が高いからです。脆弱性を確実に再現する手順がないと、根本原因の特定や効果的な修正案の提示、修正によって問題が完全に解消されるかどうかの検証が難しくなります。

- 再現手順が不明確だったり不足していたりする場合は、報告者または報告を検証した H1 のトリアージ担当者に連絡します。
- 状況に応じて適切に判断します。
- 特に深刻な脆弱性や影響の大きな脆弱性が疑われるものの、再現が難しい場合は、同僚に協力を求めます。

#### どの H1 報告が公開されませんか？ {#which-h1-reports-are-not-publicly-disclosed}

GitLab 製品に影響し、CVE が発行されている脆弱性を公開します。

GitLab 製品のソースコードを変更しても解決できず、CVSS スコア付きの CVE も発行されない問題の報告は、通常は公開しません。

#### 報告者が別のスレッドで他の報告について尋ねた場合はどうしますか？ {#what-should-i-do-if-a-reporter-asks-about-another-report-in-a-different-thread}

GitLab の HackerOne ポリシーには次の記載があります。

> HackerOne の報告の状況については、必ずその報告の中でお問い合わせください。無関係な別の HackerOne の報告など、他の経路で報告を提出したり状況を問い合わせたりすることはお控えください。Security チームに不要な負担がかかります。

そのため、ある報告の中で別の報告の状況を尋ねられた場合は、「Common Responses」の `51 - Reminder for asking about other reports` テンプレートを使って返信します。

### Ultimate ライセンスの授与 {#awarding-ultimate-licenses}

GitLab に有効な報告を 3 件以上提出した報告者は、最大 5 ユーザーが 1 年間使える Ultimate ライセンスの付与対象となります。[H1 ポリシー](https://gitlab.com/gitlab-com/gl-security/hackerone/configuration/-/blob/master/program-policy.md#gitlab-ultimate-license)に従い、報告者は、自分が HackerOne に提出した報告のいずれかにコメントしてライセンスを申請します。申請があれば、次の手順で対応してください。

1. 3 件の報告がいずれも有効であること、つまりステータスが `Triaged` または `Resolved` であることを確認します。
1. 3 件の報告が以前のライセンスを取得するために使用されていないことを検証します。
1. 報告が有効でない場合、ライセンスが発行されない理由を説明して H1 で報告者に応答します。
1. 報告が有効であれば、Zendesk Global アカウント（お持ちでない場合は[こちら](../../../../support/internal-support/_index.md#requesting-a-zendesk-light-agent-account)から申請できます）でログインし、[Submit a request](https://gitlab-internal.zendesk.com/hc/en-us/requests/new?ticket_form_id=22783840298780) フォームを開きます。
    - `Choose the reason why you are reaching out to us today` は、デフォルトの **L&R Internal Request** のままにします。
    - `What category of request?` ではまず **Other** を選択し、次に **Hacker One Reporter license** を選択します。
    - `What expiration date should be used?` には、リクエスト日からちょうど 1 暦年後の日付を選択します。
    - `What is the contact's name?` には、報告者の氏名がわかればフルネームを、わからなければ H1 のハンドル名を入力します。
    - `What is the contact's email?` には、報告者の `[username]@wearehackerone.com` メールアドレスを使用します。
1. 関連するライセンス情報を [H1 License Award シート](https://docs.google.com/spreadsheets/d/1qJZ9jfIvQuSU5u4odj4Db_CRKJ_GHegtSZQvJx36FUE/edit)に入力します。
1. `20 - Ultimate License Creation` テンプレートを使用して H1 で報告に返信します。

ライセンスは CustomersDot から報告者に送信されます。報告者から届いていないと連絡があった場合は、アプリからライセンスを再送できます。
その場合は、新しいライセンスの作成を避けましょう。

### 質問の受付 {#questions}

GitLab の HackerOne バグバウンティプログラムについては、どなたでも [https://gitlab.com/gitlab-com/gl-security/product-security/appsec/hackerone-questions/](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/hackerone-questions/)で質問できます。このリポジトリは報告や脆弱性について議論したり、公開したりする場では **ありません**。

### HackerOne Triage Team 向け GitLab ライセンス {#hackerone-triage-team-gitlab-licenses}

HackerOne Triage Team のメンバー全員が GitLab Ultimate ライセンスを利用できます。毎年、ライセンスの更新時期になると HackerOne から連絡が届きます。

- [Zendesk ポータル](https://gitlab-internal.zendesk.com/hc/en-us/requests/new?ticket_form_id=22783840298780)にアクセスします。
  - `Choose the reason why you are reaching out to us today` は、デフォルトの **L&R Internal Request** のままにします。
  - `What category of request?` ではまず **Other** を選択し、次に **Hacker One Reporter license** を選択します。
  - `What expiration date should be used?` には、リクエスト日からちょうど 1 暦年後の日付を選択します。
  - `What is the contact's name?` には "HackerOne analysts" を使用します。
  - `What is the contact's email?` には `analysts@h1triage.com` を使用します。

- 説明欄に次の内容を貼り付けます。

```text
A new license is needed for our HackerOne Triage+ team. This team helps us triage HackerOne reports and will need a license with 50 users each. They need an ultimate license to validate reports affecting any feature of the product.

The license should be sent to: analysts@h1triage.com

Company: HackerOne Inc.

License type: Ultimate

Number of users for each license: 50

License duration: 1 year
```
