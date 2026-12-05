---
title: "顧客やユーザーへの連絡と緊急メールの配信"
description: "緊急メールの配信を含め、GitLab が顧客やユーザーにメールで連絡する際の手順です。"
upstream_path: /handbook/marketing/emergency-response/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T10:04:08+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T09:49:57Z"
---

## 顧客やユーザーへの連絡と緊急メールの配信 {#customer-or-user-communications-and-emergency-email-sends}

破壊的変更、インシデント、SIRT 対応、緊急通知など、顧客やユーザーへの連絡にはこの手順を使います。このページで扱うのは社外向けのメールです。通常、こうしたメールの配信を主導するのは Marketing 以外のチームです。

[セキュリティパッチの通知メール](/handbook/marketing/marketing-operations/email-management/operational-email-sends/#security-patch-emails)と[サブプロセッサーに関する更新通知](/handbook/marketing/marketing-operations/email-management/operational-email-sends/#sub-processor-updates)には、引き続き、それぞれの既存の手順と配信リストを使います。

### 緊急の依頼に該当するか

今から 48 時間以内に送信する場合、または事前の計画がなく週末に送信する場合は、緊急通知に該当します。48 時間以内に送信できるよう、すべての原稿とリストをそろえ、必要な承認をすべて得ます。

**緊急でない場合**は、[顧客向けの更新通知・告知の手順](/handbook/marketing/marketing-operations/email-management/operational-email-sends/#customer-or-user-comms-email-including-breaking-changes)を使ってください。計画的な配信では、最終版の素材がそろってから送信まで 5 営業日を見込んでください。内容が複雑な場合は、さらに時間がかかることがあります。

### メール配信を依頼する

**緊急連絡の必要が判明したら、依頼チームは直ちに以下を実施してください。**

1. **[インシデントに関する連絡の依頼](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/issues/new?issuable_template=incident_communications)**を作成します。
   1. 配信に必要な作業を見積もるには、以下の情報が必要です。
      1. メールの文案を記載した原稿ドキュメントへのリンク。文案は最終版でなくてもかまいません。[メール原稿のテンプレート](https://docs.google.com/document/d/1UjH4JNuSV-W96Ho5U-SDT0duGodS10rPM45hu4Ai3L0/edit?tab=t.0#)を使用してください。
      1. ユーザーの種類別（無料・有料）の想定受信者数
      1. 希望する送信日時
   2. 原稿ドキュメントには承認表と、使用したい差し込み項目を記載してください。
   3. 原稿に関する技術的な要件も確認してください。
1. 以下の対応時間表を確認し、タイムゾーンを考慮して、最も早く対応できる担当者に Issue を割り当て、Slack の `#mktgops` チャンネルでその担当者をタグ付けしてください。
     1. Slack ですぐに返答がない場合は、担当者の Slack プロフィールを確認し、電話かテキストメッセージで連絡してください。それでもすぐに返答がなければ、Slack の #mktgops チャンネルで `@mktg-ops` をタグ付けするか、以下のエスカレーション手順に従ってください。
1. Enterprise Data チーム宛てに[配信リストを依頼する Issue](https://gitlab.com/gitlab-data/enterprise-analytics/-/issues/new)を作成します。Marketing Ops が受け付けるのは、このチームが作成または承認したリストのみです。この Issue を手順 1 のメール配信依頼にリンクしてください。
1. セキュリティ関連（SIRT）の場合は、必ず[手順](/handbook/security/security-operations/sirt/security-incident-communication-plan/#purpose)に従ってください。

### 対応時間表 {#coverage-matrix}

連絡先を選ぶ際は、タイムゾーンを考慮して、最も早く対応できる担当者を確認してください。対応日は月曜日から金曜日までです。週末の緊急時には、以下のエスカレーション手順に従ってください。

| MOPs チームの対応時間帯 | 対応時間（PT / ET） | 担当者（月〜金） | 代理担当者（月〜金） | 担当者の現地時間 |
|---------------------------------------------|-------------------------------|---------------------------|----------------------|-------------------|
| UTC（EMEA 業務時間） | 23 時〜翌 3 時 PT / 2 時〜6 時 ET | Rob Rosu | Gillian Murphy | 9 時〜13 時 EET |
| UTC（EMEA 業務時間） | 3 時〜7 時 PT / 6 時〜10 時 ET | Gillian Murphy | Rob Rosu | 11 時〜15 時 英国時間 |
| UTC（AMER 午前） | 7 時〜13 時 PT / 10 時〜16 時 ET | Esmira Khalilova | Bryce Weatherford | 10 時〜16 時 ET |
| UTC（AMER 午後） | 13 時〜16 時 PT / 16 時〜19 時 ET | Bryce Weatherford | Jenny Tiemann | 14 時〜17 時 MT |
| UTC（AMER 夕方） | 16 時〜18 時 PT / 19 時〜21 時 ET | Jenny Tiemann | Bryce Weatherford | 16 時〜18 時 PT |

**チームメンバーの通常のタイムゾーン**

* Esmira は東部標準時（EST、UTC-5:00）
* Jenny は太平洋標準時（PST、UTC-8:00）
* Bryce は山岳部時間（MST、UTC-7:00）
* Gillian はグリニッジ標準時（GMT、UTC+1:00）
* Rob は東ヨーロッパ時間（EET、UTC+2:00）

[タイムゾーン変換ツール](https://dateful.com/time-zone-converter)

**エスカレーション手順**

通常の業務時間外にはオンコール体制を設けていません。上表の誰にも連絡が取れない場合は、次の手順に従ってください。

* `#mktgops` に投稿し、`@mktg-ops` をタグ付けします。
* マネージャーの Gillian Murphy に連絡します。それでも返答がなければ、Gillian の Slack プロフィールにある電話番号に、テキストメッセージか WhatsApp で連絡します。
* Gillian に連絡が取れない場合は、上表からその時間帯に対応できるメンバーを選んで連絡します。

## 役割と責任

### 依頼者の責任

* **配信の可能性が生じたら、できるだけ早くメールチームに知らせます（結果的に配信しない場合も含みます）。**
* 上記の手順にすべて従います。
* 連絡を担当する DRI を決めます。通常は Product または Security のメンバーが務めます。
* DRI はメールの原稿と配信リストの条件に責任を持ちます。これには、対象者、除外対象、配信先のグループ分け、差し込み項目の要件が含まれます。
* 承認者を決め、原稿ドキュメントの承認表に記録します。Marketing Operations などの配信チームが承認者を決めることはありません。
  * 必須の承認者については、[承認](#approvals)を参照してください。
* 最終原稿、送信元と返信先の情報、送信日時を提示します。テストメールと関連素材を承認します。素材が増えると、作業範囲が広がり、送信が遅れる場合があります。
  * メールを追加すると作業範囲が広がり、告知が遅れる可能性があります。
  * 返信先の受信トレイを誰も確認しない場合、その旨をメールに明記していますか。返信を確認するのは誰ですか。
* [影響を受けるフィールドチームに通知](/handbook/security/security-operations/sirt/security-incident-communication-plan/#communicating-internally)します（Customer Success、CSM、SAE/AE、SA、Professional Services）。配信前に `#sales` と `#customer-success` にも知らせます。
* テストメールを承認します。
* テストメールの修正点を伝えます。
* 送信日時を伝えます。
* その他すべての素材とワークフロー（ランディングページ、フォーム、フォーム入力完了時の処理）を承認します。
* メール配信を最終的に許可します。
* 別の担当者が明記されていない限り、返信先の受信トレイを確認します。

### メールチームの責任

* 配信対象者、リストの規模、送信時期、作業の複雑さに応じて、スケジュールを提示し、使用する配信システムを決定します。複数のシステムを使う場合もあります。これらは必要な情報がすべてそろってから提示します。
* Enterprise Data は DRI が示した条件に従って配信先を抽出します。
  * 受信者リストを修正する必要があれば、必ずデータチームに依頼してください。スプレッドシートのカスタムフィルターによって並べ替えを誤ったり、データが入れ替わったりすることを防ぐため、自分でリストを修正しないでください。たとえば、禁輸対象国のメールアドレスや GitLab の従業員が誤ってリストに含まれることがあります。
* Marketo でのメール作成と配信は Marketing Operations が担当します。
* Gainsight でのメール作成や配信は Customer Success が担当します。
* Mailgun からの配信は Infrastructure が担当します。HTML は Marketing Operations が作成し、Infrastructure に渡すこともできます。
* 配信先リストをアップロードします。
* テストメールを依頼者に送り、承認を求めます。
* メールを修正します。
* 配信前に必要な承認がそろっていることを確認します。
* メールを配信します。
* メールの配信実績、メール内のリンクのクリック数、フォームやランディングページに関するレポートを提供します。
* 必要に応じて SFDC キャンペーンを作成します（必要になることはまれです）。

### メール原稿の要件

* [原稿ドキュメントのテンプレート](https://docs.google.com/document/d/1UjH4JNuSV-W96Ho5U-SDT0duGodS10rPM45hu4Ai3L0/edit?tab=t.0#)
* これらのメールに [RED データ](https://internal.gitlab.com/handbook/security/policies_and_standards/standards/data_classification/)を含めるよう依頼することはできません。
* 差し込みの不具合、リストの並べ替えミス、データの漏えいといったリスクを抑えるには、メールの差し込み項目を必要最小限に絞るのが望ましいです。「Hello {{name}}」のような挨拶や、連絡に必須でないデータは含めません。
* すべての差し込み項目について、原稿ドキュメントに既定値を明記してください。項目に値がないときは既定値が表示されます。データの不具合や実際に値が空欄の場合に備えるためです。たとえば {{IDnumber:default=Contact support for more details}} と指定します。

## 標準手順

まず緊急メールの配信を依頼する手順に従ってください。その手順を完了してから、以下に進みます。

### 使用するメール配信プラットフォーム

メールに関する情報が十分にそろったら、Marketing Operations が Customer Success および DRI と調整して、使用するプラットフォームを選びます。1 件の通知について複数のシステムを使い、複数の担当者が配信を受け持つこともあります。こうした連絡では状況が刻々と変わるため、使用するプラットフォームが変わる場合があります。

* [Marketo](/handbook/marketing/marketing-operations/marketo/)
* [Gainsight](/handbook/sales/field-operations/customer-success-operations/gainsight/gainsight-gtm/#gainsight)
* Mailgun

[詳細は執筆中]

### 配信リスト

1. DRI が抽出条件を提示します。
2. Enterprise Data が配信先を抽出し、承認された共有場所に最終リストを置きます。メール配信の Issue に最終リストへのリンクと受信者数を記載します。Marketing Operations は、データチームが抽出または承認したリストのみを受け付けます。
3. 配信先の抽出には Enterprise Data チーム独自の手順があります。この手順を所管するのは同チームです。
4. ユーザーテーブル内の**すべてのレコードが Marketo と Salesforce に含まれているわけではありません**。
5. 制裁対象国の宛先と GitLab のメールアドレスをリストから除外してください。SIRT 対応やインシデントに関する連絡以外では、配信停止の設定を必ず尊重してください。

#### リストに関する注意点

* 2 万件を超えるリストの読み込みには時間がかかります。10 万件以上なら数時間かかる場合があります。CSV のサイズ上限はプラットフォームごとに異なります。
* 10 万件を超えるリストでは、メール送信元としての信頼性を維持するために検証が必要になる場合があります。
* 原稿と差し込み項目を見直し、`mail-merge` の項目に [RED データ](/handbook/support/workflows/sending_notices)が含まれていないか確認します。
* 受信者リストは、Slack では共有せず、承認されたデータ共有場所で共有してください。
* リストはメールアドレスごとに 1 行とし、項目ごとに列を分けます。
* 差し込み項目に複数の値がある場合は、1 人につき 1 つのセルに、値をカンマで区切ってまとめます。たとえば (1234567, 9876543, 4567890) のように記載します。

### 承認 {#approvals}

#### 原稿の承認

SIRT 対応のメールでは、既定の SIRT 承認手順に従ってください。承認は SIRT の原稿ドキュメントに記録します。このページはその要件を変更するものではありません。

SIRT 対応以外のメールでは、DRI が適切な承認者を選び、原稿ドキュメントに承認表を追加します。Legal と Corporate Communications は必ず含めてください。一般的なレビュアーは以下のとおりです。

* （必須）Legal（原稿のレビュー）
* （必須）Corporate Communications / PR
* Customer Support
* Vice President of Customer Success
* 連絡を発案した部門の Vice President
* 配信対象となる顧客の範囲に応じたフィールドチーム（SAE/AE、SA、CSM、Professional Services）
* その他、DRI が指定する承認者

DRI は、必要な役割ごとに承認者の氏名と承認状況を原稿ドキュメントの承認表に記録し、Issue からリンクします。配信前に、指定された承認者全員から原稿の承認を得る必要があります。配信チームの役割は、該当する承認手順の完了を確認することです。承認者は選定しません。

承認は依頼の Issue またはリンク先の承認表に必ず記録してください。Slack 上で合意しただけでは不十分です。

#### メールの最終承認と手順

* メールの最終承認者を 1〜2 名選び、メール配信の Issue に記載します。通常は DRI が担当し、必要に応じて代理担当者を 1 名加えます。この時点で原稿はすでに承認済みのため、原稿の承認者全員を含める必要はありません。
* メール作成担当者は DRI と指定された承認者にサンプルを送ります。
* 差し込み項目がある場合、メール作成担当者は、実データを入れた異なるサンプルをいくつか送ります。
* Marketo を使う場合、メール作成担当者はリストから実際の受信者を数名選び、その人たちが受信した場合の文面で、承認者にテストメールを送ります。承認者は実際に差し込まれたデータを見て、リストの読み込みエラーにより誤った値が入っていないか確認できます。
* DRI／承認者は、差し込み項目の値が元のリストの各ユーザーの値と一致することを必ず確認します。
* DRI／承認者は、メールの最終文面を承認済みの原稿ドキュメントと照合します。
* DRI／承認者はメール内のすべてのリンクを確認します。
* DRI／承認者は送信元と返信先のメールアドレス、件名を確認します。
* DRI／承認者は受信者数を確認します。
* DRI／承認者はインシデントの Issue で最終版の承認を明示します。承認済みの文面や配信対象に変更があれば、この手順に従って改めて承認を得てください。
* メール作成担当者は配信前に、各システムの最終版メールと配信対象の両方について承認が完了していることを確認します。
* 必要に応じて短時間の Zoom ミーティングを開き、一緒に確認して問題や変更に対応できます。

### メールの送信

* メール作成担当者は、配信予約が完了したことと、リストの件数を確認します。
* 依頼者は Slack の `#sales` と `#customer-success`、および必要な他のチャンネルに通知します。
* メール作成担当者は送信後に初期結果を共有し、その後は依頼チームと合意した頻度で報告します。メールの統計が出そろうのは送信から 48 時間後です。
* 別途記載がない限り、DRI が受信トレイを確認します。

## Marketing Operations の設定手順 {#marketing-operations-set-up}

* Marketing Operations が Marketo から配信する際の詳しい手順と追加のガイドラインは、[Marketo の緊急メール配信手順](https://docs.google.com/document/d/126B9YwW_AbonM4ZsX0wVZ9-JddDBZ94qIdqsV9RPqcc/edit?tab=t.0)に記載されています。緊急連絡を配信する際は参照してください。

### よくある問題のトラブルシューティング

1. メールが送信されない場合
   * スマートキャンペーンの上限を確認してください。送信件数が上限を超えていませんか。
   * メールが運用メールとして設定されていない場合は、メールの配信上限を変更するか、運用メールとして設定する必要があります。運用メールに設定する場合は、フィルターを必ず再確認してください。
