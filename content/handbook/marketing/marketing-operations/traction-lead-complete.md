---
title: Traction Lead Complete
description: Traction Lead Complete の概要
twitter_image: /images/tweets/handbook-marketing.png
twitter_site: '@gitlab'
twitter_creator: '@gitlab'
upstream_path: /handbook/marketing/marketing-operations/traction-lead-complete/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T10:07:00+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T09:49:57Z"
---

- 概要
- リードルーティングワークフロー
- パートナーリード管理
- コンタクトルーティングワークフロー
- アカウントルーティングワークフロー
- リードルーティングのリクエストや質問は？
- リードを再割り当てする方法
- Traction Lead Flow 更新プロセス

## 概要

Traction Lead Complete は、リードレコードの処理と割り当て、L2A マッチング、コンタクトルーティングを行う Salesforce 内のアプリケーションです。

Traction は、各 MQL（Marketing Qualified Lead）を、ワークフローに応じてその個人のエンゲージメントと認定を担当する Sales Development 組織のメンバーに割り当てます。

## リードルーティングワークフロー

リードルーティングロジックの設定方法の詳細については、[Traction](https://internal.gitlab.com/handbook/marketing/marketing-ops-and-analytics/marketing-operations/traction/) の内部ハンドブックページをご覧ください。

## パートナーリード割り当て

メインリード割り当てフローの最初のステージで、Traction は割り当てルールを実行して Channel Partner および Distributor リードをフィルタリングします。これらは、キャンペーンメンバーベースのルーティングと、主にキャンペーンメンバーオブジェクトのフィールドを使用して割り当てられます。ほとんどの Channel 関連レコードは `Partner Queue` に割り当てられ、[Impartner](/handbook/marketing/marketing-operations/impartner/) を介して Channel Partners に渡され、リードを受け入れ、割り当て、認定できます。

注: アライアンスパートナーリードは、認定のために Sales Development チームのメンバーに割り当てられます。

GitLab は、Channel Partners と協力して、Partner sponsored、MDF funded、無料トライアル、ジョイントパートナーキャンペーンなど、共同マーケティングキャンペーンを開発します。

### Partner Sponsored Event

GitLab は、Channel Partners が当社所有のイベントを後援することを許可しています。Traction は、新しいキャンペーンメンバーが [partner sponsored event](/handbook/marketing/growth-marketing/partner-and-industry-marketing/#partner-sponsored-events) に関連付けられていることを認識すると、次のステップを実行します:

1. リードの `Lead Acquisition Source` が `Partner Sponsored Event` で、かつ `Impartner Partner Account` が空でないことを確認します。
1. リードフィールド `Partner Recalled Date` が空で `Partner Recalled` が `False` に等しいかを確認します
1. `Partner Share Status` = `Pending` および `Partner Lead Status` = `Qualifying` を更新し、リードが Impartner Prospects（Lead Sharing）に同期できるようにします。
1. リードを `Partner Queue` に割り当てます。

### MDF と Free Trial キャンペーン

Traction は、新しいキャンペーンメンバーが [MDF キャンペーン](/handbook/marketing/growth-marketing/partner-and-industry-marketing/#mdf-campaigns) およびトライアルキャンペーンに関連付けられていることを認識すると、次のステップを実行します:

1. キャンペーンの `Will there be MDF funding` の値が `Yes` かどうか、キャンペーン名が `Partner - Trial` で始まるかどうか、リードの `Impartner Partner Account` が空でないかどうかを確認します。
1. リードフィールド `Partner Recalled Date` が空で `Partner Recalled` が `False` に等しいかを確認します
1. `Prospect Share Status` = `Sending to Partner` および `Partner Prospect Status` = `Qualifying` を更新し、リードが Impartner に同期できるようにします。
1. リードを `Partner Queue` に割り当てます。

### パートナーとの共同キャンペーン {#joint-partner-campaign}

新しいキャンペーンメンバーが[パートナーとの共同キャンペーン](/handbook/marketing/growth-marketing/partner-and-industry-marketing/#joint-gitlab-and-partner-campaigns)に関連付けられている場合、Traction は次の処理を行います。

1. キャンペーンの `Is a Channel Partner Involved?` が `Yes` であることを確認し、`Campaign Member Status` でパートナーの関与状況を確認します。また、リードの `Impartner Partner Account` が空でないことを確認します。
1. GitLab がそのキャンペーンメンバーに現在対応していないことを確認します。条件は、`Person Status` が `Accepted`、`Qualifying`、`Qualified` のいずれでもないか、または `Actively Being Sequenced` が `False` であることです。<br>
上記の条件をすべて満たすかどうかで処理が分かれます。
   1. True の場合、Traction は `Partner Prospect Status` を `Qualifying` に、`Prospect Share Status` を `Sending to Partner` に更新し、リードを `Partner Queue` に割り当てます。
   1. False の場合、Traction は適切な SDR に割り当てます。

### このルールの例外

リード/コンタクトが GitLab とインバウンドマーケティングリクエストなどの何らかの形で関与する場合、リード/コンタクトオーナーは、パートナーリードライフサイクルでのステージに関係なく、パートナーリードへのフォローアップを担当します。

## 取引先責任者のルーティング {#contact-routing}

コンタクトルーティングロジックの設定方法の詳細については、[Traction](https://internal.gitlab.com/handbook/marketing/marketing-ops-and-analytics/marketing-operations/traction/) の内部ハンドブックページをご覧ください

Traction は、各地域の SMB Sales が所有する取引先とその取引先責任者を、それぞれ AMER、EMEA、APJ の SMB Sales が所有するようにします。リードを変換すると、対応する地域の SMB Sales 担当者が取引先責任者の所有者になります。取引先責任者の再割り当てを修正するため、2025 年 10 月に処理を変更しました。未完了の商談がある場合、Traction はプライマリオーナーだけでなく、その取引先に紐付くすべての取引先責任者の所有者を、商談の所有者ではなく SMB 取引先の所有者に変更します。

他のすべての [SFDC コンタクトオーナーシップルール](/handbook/sales/field-operations/gtm-resources/#changing-contact-ownership-in-salesforce) は [Traction](/handbook/marketing/marketing-operations/traction-lead-complete/#contact-routing) を介して維持されます。パートナーレコード管理プロセス以外でコンタクトルーティングについて質問や懸念がある場合は、[Sales Systems](/handbook/sales/field-operations/sales-systems/) にお問い合わせください。

## アカウントルーティング

すべてのアカウントルーティングは Enterprise Territory Management (ETM) によって処理されます。これについて詳しく知りたい場合は、Sales Operations のハンドブックをご覧ください。

## アカウントオブジェクトの Traction Complete ビュー

アカウントオブジェクトの Traction Complete ビューのリードセクションをカスタマイズしました。Salesforce Lightning でこのセクションに移動するには、アカウントページの上部（`Details` がある同じ行）で `Traction Complete` をクリックします。これにより、Full Name、Title、Email、Last Activity、Last Flow Name、Active Flows Count などの便利な情報とともに、アカウントに一致するすべてのリードを表示できるビューが開きます。この情報は、Sales Development と Sales がアカウントに関連付けられた価値の高いリードへのリーチアウトで連携するのに価値があります。

### リードを再割り当てするステップバイステップ

1. `[Admin] Company Address Country` を更新します。country フィールドが保存される前に、`[Admin] Company Address Source` フィールドを更新する必要があります。
2. Re-run Traction Complete のチェックボックスをオンにします。リードを保存します。
3. リフレッシュ - リードが再割り当てされているはずです。

注:

- リードはその地域のラウンドロビンに基づいて割り当てられます。
- これは MQL の再割り当てに対してのみ動作します - HP リードでは動作しません。
- BDR が割り当てられている（APJ）アカウントに一致し、Actively Working（EMEA & AMER）としてマークされている場合、これは動作しません。
- `[Admin] Company Address Country` はアカウントと商談のルーティングにも影響することを覚えておいてください。場所がどこであるか確信がない限り、country を更新しないでください。

## ルーティングジョブのスケジュール

Traction Complete は、リードと取引先責任者のレコードを対象に複数のジョブを定期実行します。各レコードを適切な所有者に割り当て、取引先とのマッチングを最新に保ち、誰も対応していないリードを適切なキューに移します。

### ジョブの仕組み

- **BDR が対応中のリードはその BDR が引き続き所有します。** BDR／SDR が所有するリードは、BDR が **Recycle** に設定した場合に限りキューに移せます。ステータスが **Accepted、Qualifying、Qualified** のいずれかであるリード、有効なシーケンスに入っているリード、High Priority のリードは、クリーンアップジョブで担当者から外れることはありません。
- **各ジョブが同じリードを処理するのは 1 回です。** すでに移動先のキューに入っているリードや、適切な所有者に割り当て済みのリードなどは、そのジョブの抽出条件から外れます。同じリードを毎晩処理することはありません。
- **全地域で同じジョブを使います。** APJ とそれ以外の地域に別々のジョブは設けず、地域別の振り分けはフロー内で行います。
- **各ジョブは Lean Data Matched Account を使います。** これは L2A マッチングフローがリードに対して選んだ取引先であり、各ジョブはこの取引先を基に判断します。
- **各ジョブは順番に実行します。** 夜間にデータを更新し、早朝にキューを整理し、夕方以降に MQL のルーティングを再試行することで、各ジョブが最新のデータを使えます。

### スケジュール一覧

| 時刻 | ジョブ | 頻度 |
|---|---|---|
| 0:00 | GEO/Sales Segment Tagging | 毎日 |
| 1:15 | Recycle – No Action | 毎日 |
| 1:30 | BDR Status Change Reassignment | 毎日 |
| 2:00 | Continuous Matching – Rematch（リードの変更） | 毎日 |
| 2:30 | Continuous Matching – Rematch（取引先の変更） | 毎日 |
| 土曜 3:00 ごろ | Inactive User Lead Reassignment | 毎週 |
| 6:00 | Global Queue Clean Up | 毎日 |
| 6:15 | Global Queue Clean Up – 6sense RAW to BDR | 毎日 |
| 16:15 | Rejected Startup Program Leads | 毎日 |
| 19:00 | L2A Matching – MQL Retry | 毎日 |
| — | Account Owner/BDR Assigned Change Contacts Assignment | 取引先に変更があったとき |

---

### 1. GEO/Sales Segment Tagging

- **実行時刻**は毎日 0:00 です。
- **処理内容**は、前日に作成されたすべてのリードに、会社と本人の住所に基づいて **Geo、Region、Area、Sales Segment** のタグを付けることです。
- **目的**は、後続のルーティングジョブやクリーンアップジョブがこれらの値からリードの割り当て先を判断できるようにすることです。

### 2. Recycle – No Action

- **実行時刻**は毎日 1:15 です。
- **処理内容**は、**MQL** ステータスのまま **30 日を超え**、かつ有効なシーケンスに入っていないリードを、理由を **No Action** として **Recycle** に移すことです。
- **目的**は、誰もフォローアップしていない MQL をナーチャリングに戻すことです。

### 3. BDR Status Change Reassignment

*（旧称「BDR Actively Working Reassignment」）*

- **実行時刻**は毎日 1:30 です。
- **対象**は、**前日に BDR Prospecting Status が変わった**取引先のリードです。ステータスが **Raw、Inquiry、Recycle** のいずれかで、未変換かつ有効なシーケンスに入っていないものに限ります。
- **処理内容**

  | 変更後の取引先ステータス | リードの扱い |
  |---|---|
  | Actively Working | 取引先に BDR が設定されていれば、その BDR に割り当てます。 |
  | Actively Working – ABM | 取引先に BDR が設定されていれば、その BDR に割り当てます。 |
  | Worked in FY / Restricted | Global Queue Clean Up のルールに従います。BDR が所有するリードは、Recycle にならない限りその BDR が引き続き所有します。 |
  | その他の値 | 変更しません。 |

- **目的**は、BDR がある取引先への対応を開始したときに、その取引先のリードを同じ BDR に割り当てることです。
- **解消した問題**
  - **ジョブがまったく実行されていませんでした。** 条件の 1 行に誤りがあり、ジョブが無効になっていました。
  - **ABM の取引先のリードが一度も振り分けられませんでした。** ABM 用の分岐が誤ったステータスを参照していました。
  - **誤った取引先を確認する場合がありました。** 現在は Lean Data Matched Account を使います。
  - **BDR がいない取引先にリードが振り分けられていました。** 現在は取引先に BDR が設定されている場合にのみ割り当てます。
- **レポート上の識別方法**は、このジョブが移動したリードの Assignment Type が **「BDR Status Change」**になることです。

### 4. Continuous Matching – Rematch

- **実行時刻**は以下のとおりで、毎日 2 回実行します。
  - **2:00** は、前日に**リード自身**の Company、Domain、Country、State のいずれかが変わったリードが対象です。
  - **2:30** は、前日に**リードの取引先**の Name、Domain、Billing Address のいずれかが変わったリードが対象です。
- **処理内容**は、現在の L2A マッチングロジックをリードに再適用し、同じ企業グループ内で最も適切な取引先に関連付けることです。APJ やインドの国別の取引先も対象です。その後、リードの取引先情報（Geo、Region、Territory、UPA address、Segment）を更新します。
- **対象外の処理**として、**リードの所有者は一切変更しません**。更新するのはマッチングと取引先情報だけです。
- **目的**は、リードや取引先の情報が後から変わったときに、リアルタイムで照合した当初の結果を更新することです。
- **解消した問題**
  - **夜間ジョブが古いマッチングロジックを使い**、正しい照合結果を夜のうちに上書きする場合がありました。
  - **その日に発生した変更の大半を取りこぼしていました。** 実行時刻が日付の変わった直後なのに「今日」の変更しか確認していなかったためです。現在は前日 1 日分を確認します。
  - **インド以外のリードがインドの取引先に紐付いたままになる場合がありました。** 現在は最初に、リードと同じ国の取引先を探します。
- **置き換え対象**は「FY27 Continuous Matching: Supplemental L2A Matching」の 2 回の実行です。

### 5. Inactive User Lead Reassignment

- **実行時刻**は毎週土曜日の 3:00 ごろです。
- **対象**は、**無効化されたユーザー**が所有する未変換のリードです。
- **処理内容**
  - **パートナーのリード**は Partner Queue に移します。
  - **取引先が Actively Working で、有効な現役の BDR がいる場合**、リードをその取引先の BDR に割り当てます。
  - **その他のリード**はステータスに対応したキューに移します。Qualifying または Qualified のリードは Inactive User Queue に移します。
  - **MQL** は、取引先が対応中であればその取引先の BDR に割り当て、それ以外は地域別（AMER US & CAN、LATAM、APAC、EMEA）のラウンドロビンで割り当てます。
  - **どの条件にも該当しなかったリード**は Inactive User Queue に移します。これにより、無効なユーザーのもとにリードが残りません。
- **目的**は、退職した人や役割が変わった人のもとにリードを残さないことです。
- **解消した問題**
  - 取引先に登録された BDR がリードを所有できない役割に異動していると、その BDR にリードを割り当てる際に**検証エラーでジョブが失敗していました**。現在は、BDR が有効で適切なプロファイルを持っていることを確認してから割り当てます。
  - どの分岐にも該当しない**リードが無効な所有者のもとに残り、毎週処理対象に戻っていました**。現在は Inactive User Queue に移します。

### 6. Global Queue Clean Up

- **実行時刻**は毎日 6:00 です。
- **処理内容**

  | リードの条件 | 処理 |
  |---|---|
  | **Inquiry、Ineligible、Disqualified のいずれか**で、Marketo 連携が引き続き所有し、2026 年 1 月 1 日以降に活動（Last Interesting Moment）があり、取引先が Actively Working ではない | ステータスに対応するキューに移します。 |
  | **Raw** で、Marketo 連携が引き続き所有し、7〜90 日前に作成され、取引先が Actively Working ではない | Raw Queue に移します。 |
  | **Recycle** で、BDR が所有し、30 日以上活動がなく、取引先が Actively Working ではない | Recycle Queue に移します。 |
  | **Recycle** で、**Actively Working** の取引先に BDR が設定されており、その BDR がリードの所有者ではない | 取引先の BDR に割り当てます。 |

  どの行でも、**未変換**、**High Priority ではない**、**有効なシーケンスに入っていない**、**AI メールの処理中ではない**というすべての条件を満たす必要があります。

- **目的**は、誰も対応していないリードを適切なキューに移し、取引先で対応中の BDR がいる場合には Recycle のリードをその BDR に戻すことです。
- **解消した問題**
  - **BDR が引き取ったばかりのリードを失っていました。** Outreach のシーケンスが同期する前にリードがキューに戻されていたためです。現地の業務時間中にジョブが動いていた APJ で特に多く発生していました。
  - **同じリードが何百回も処理されていました。** すでにキューに入っているリードが毎回条件に一致していたためです。
  - **5 つのジョブの処理が重複していました。** APJ とそれ以外の地域それぞれの日次・週次クリーンアップ、および週次の Recycle クリーンアップを 1 つのジョブに統合しました。
  - **旧 Recycle クリーンアップは大半の BDR を取りこぼしていました。** 所有者の役割名に「SDR」が含まれるかどうかを確認していたためです。現在は Sales Development Rep プロファイルを使用します。
- **レポート上の識別方法**は、このジョブが移動したリードの Assignment Type が **「Queue Cleanup – Daily」**になることです。
- **置き換え対象**は、Scheduled Queue Clean Up (Non-APJ) の日次・週次ジョブ、Scheduled Queue Clean Up APJ の日次・週次ジョブ、Recycle Lead Queue Cleanup です。

### 7. Global Queue Clean Up – 6sense RAW to BDR

- **実行時刻**は毎日 6:15 です。
- **対象**は直近 30 日間のリードのうち、**6sense が作成**し、現在も **RAW キュー**に残っていて、かつ取引先が **Actively Working** で BDR が設定されているものです。
- **処理内容**は、リードを取引先の BDR に割り当てることです。
- **目的**は、BDR が対応中の取引先の 6sense リードを RAW キューで待たせず、その BDR に渡すことです。
- **解消した問題**は、旧ジョブ「6QA Scheduled Queue Cleanup」の設定ミスで**どのリードも条件に一致せず**、RAW キューに対応されないまま残っていたことです。
- **件数**は月に約 20 件です。

### 8. Rejected Startup Program Leads

- **実行時刻**は毎日 16:15 です。
- **対象**は、Startups Program Status が **「Rejected Startup Lead Re-engage」**で、未変換かつ指定の Startups 担当者がまだ所有していないリードです。
- **処理内容**は、**SMB** のリードを地域別（AMER/EMEA または APJ）に指定の Startups 担当者へ割り当て、その担当者に **1 回だけ**メールすることです。
- **解消した問題**
  - **同じリードが毎晩再割り当てされ、そのたびに通知メールが送られていました。**
  - **SMB 以外のリードは、再割り当てされないまま現在の所有者にメールが送られていました。** 現在はルーティングルールが決まるまで、SMB 以外のリードはメールを送らずに処理を終了します。

### 9. L2A Matching – MQL Retry

- **実行時刻**は毎日 19:00 です。
- **対象**は、**過去 30 日間の MQL** のうち、まだ担当者が割り当てられず、保留キューに入っているか Marketo 連携が所有しているものです。
- **処理内容**は、L2A のマッチングとルーティングのフロー全体に再度リードを通すことです。
- **目的**は、たとえば一致する取引先がまだ見つからない、取引先に BDR がいないといった理由ですぐに振り分けられなかった MQL の割り当てを、毎晩再試行することです。
- **解消した問題**
  - **同じリードを 2 つのマッチングジョブが処理しており**、現在のロジックを実行する前に古いジョブが所有者を決定していました。現在は 1 つのジョブに統合されています。
  - **再確認の対象となるリードが増え続けていました。** 開始日が固定され、振り分け先が決まらないリードを何か月も繰り返し処理していたためです。対象期間を常に直近の 30 日間とすることで、各 MQL の再試行回数に上限ができます。
- **置き換え対象**は「FY27 L2A Matching – MFM Removal / Lookup Fields Change – LIVE」です。

### 10. Account Owner/BDR Assigned Change Contacts Assignment

- **実行時期**は、取引先の Owner または BDR Assigned が変わったときです。
- **処理内容**は、取引先責任者の割り当てルールに従って、その取引先に属する取引先責任者を再割り当てすることです。

---

### 廃止したジョブ

| 廃止したジョブ | 後継ジョブ |
|---|---|
| Scheduled Queue Clean Up (Non-APJ) – Daily and Weekly | Global Queue Clean Up |
| Scheduled Queue Clean Up APJ – Daily and Weekly | Global Queue Clean Up |
| Recycle Lead Queue Cleanup | Global Queue Clean Up |
| 6QA Scheduled Queue Cleanup | Global Queue Clean Up – 6sense RAW to BDR |
| FY27 Continuous Matching: Supplemental L2A Matching（2 回実行） | Continuous Matching – Rematch |
| FY27 Supplemental L2A Matching 2.0 – Previous | 不要。6sense のリードをリアルタイムで振り分けるため |
| FY27 L2A Matching – MFM Removal / Lookup Fields Change – LIVE | L2A Matching – MQL Retry |

### 一括更新を実行する前に

リードの所有者やステータスが変わると、その変更が Marketo に同期され、トリガー型キャンペーンが起動する場合があります。データの一括読み込みや、新しいジョブまたは変更したジョブの初回実行の前に、所有者の変更で起動するキャンペーンを一時停止するかフィルターをかけられるよう、Marketing Operations と調整してください。特に大規模な更新は小分けにして実行してください。

## リードルーティングのリクエストや質問は？

### ルーティングへの更新をリクエスト

リードルーティングワークフローへの予防的な更新をリクエストする場合は、[Routing change request issue template](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/blob/mktgops-template-updates-nov2025/.gitlab/issue_templates/Routing_Change_Request.md) を使用して Issue を開いてください。

### リードルーティングの問題が発生していますか？

リードボリュームが少ない？担当ではないアカウントやテリトリーからリードを受け取っている？既存のリードルーティングロジックにバグ :bug: を見つけたと思う場合は、[bug request issue template](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/issues/new?issuable_template=bug_request) を使用して Issue を開いてください。

### 一般的な質問

Issue テンプレートのフォーマットに従って [Marketing Operations issue](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/issues/new) を開いてください。

## Traction の更新に関するガバナンス手順

### プロセスワークフロー

#### 1. リクエスト提出

担当者: 変更をリクエストするステークホルダー

- [アクション: 次のテンプレートで GitLab Issue を開く](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/blob/master/.gitlab/issue_templates/lead_routing_approvals.md)

必要な Issue テンプレートフィールド:

- 変更タイトル: 簡潔で説明的なタイトル
- リクエスター: 名前とチーム
- 変更タイプ:
  - 永続的なルーティング変更
  - 一回限りのキャンペーンルーティング
- ビジネス上の正当化: なぜこの変更が必要なのか？
- 詳細な説明: 具体的に何が変更される必要があるか？
- キャンペーン期間（一回限りの場合）: 一時的なルーティングの開始日と終了日
- 影響を受けるチーム/ユーザー: 誰がこの変更に影響を受けるか？
- 優先度レベル: クリティカル / 高 / 中 / 低
- ターゲットタイムライン: いつまでに必要か？
- 成功基準: この変更が成功したことをどのように知るか？
- Issue ラベル: Traction、MktgOps::00: Triage、適切な優先度ラベル

#### 2. チームへの通知

担当者: Issue 作成者

- アクション: 次の詳細とともに、GitLab Issue のコメントですべての関連チームをタグ付けする
  - 変更の簡単な要約と通知される理由を提供する
  - 特定の日付（3 〜 5 営業日を推奨）までにフィードバックや懸念をリクエストする
  - Issue ラベル: Traction::Stakeholder-Review を追加

#### 3. 開発 & テスト

担当者: Bryce Weatherford & Gill Murphy

開発フェーズ:

- MKTGOPs は Issue をチームメンバーに割り当てます
- Traction Sandbox 環境で変更を開発します
- 行われた技術的変更を文書化します
- 実装ノートを GitLab Issue に追加します

テストフェーズ:

- サンドボックスで徹底的なテストを実施:
- 機能テスト
- 依存システムとの統合テスト
- ユーザー受け入れテスト（該当する場合）
- テスト結果を Issue に文書化
  - 役立つ場合は変更のスクリーンショット/ビデオをキャプチャ
- すべての成功基準が満たされていることを確認

Issue ラベル: MktgOps::04: In Progress に更新し、次に Traction::Testing

#### 4. 承認プロセス

担当者: Gill Murphy または Gill が休暇中の場合は Amy Waller

- アクション: 承認のために GitLab Issue をレビュー

承認チェックリスト:

- すべての必須フィールドが完了している
- 変更タイプが明確に識別されている（永続 vs. 一回限り）
- 一回限りのキャンペーンの場合: 期間と元に戻す計画が文書化されている
- 関連チームに通知済み
- サンドボックスでの開発が完了している
- 文書化された結果でテストが完了している
- ステークホルダーから主要な懸念が提起されていない
- ビジネス上の正当化が健全である
- 変更が Traction ロードマップ/戦略と一致している

承認方法:

- 「Approved」とコメント
- ビルダーをタグ付けして進めるよう指示

Issue ラベル: MktgOps::05: Business Owner Review に更新

#### 5. 本番実装

担当者: Bryce Weatherford または Gill Murphy

- アクション: リクエストされたロジックを構築

デプロイ前要件:

- デプロイメントウィンドウ: 週の前半から中盤にスケジュール。金曜日のデプロイなし
- 監視レポートを構築: 変更の影響を追跡するレポートを作成
- 監視する主要メトリクスを定義（例: ルーティング精度、ボリュームの変化、エラー率）
- これらのメトリクスを追跡するためのダッシュボードまたはクエリを設定
- デプロイ前のベースラインメトリクスを文書化
- レポート仕様を GitLab Issue に添付

ハンドブックドキュメントを更新:

- Traction ハンドブック/ドキュメントで変更を文書化
- 何が変更されたか、なぜ変更されたか、現在どのように動作するかを含める
- 関連するワークフロー図またはプロセスマップを更新
- 該当する場合、ユーザーガイドまたはトレーニング資料を更新
- 役立つ場合はスクリーンショットや例を追加
- ハンドブックの更新を GitLab Issue にリンク

デプロイプロセス:

1. サンドボックスからダウンロード:

   - Traction サンドボックス環境から構成ファイルをエクスポート/ダウンロード
   - ファイルの整合性と完全性を確認
   - ファイルバージョン/タイムスタンプを文書化

2. デプロイ前チェックリスト:

   - 火曜日または水曜日にデプロイがスケジュールされている
   - 監視レポートが構築されテスト済み
   - 構成ファイルがサンドボックスからダウンロード済み
   - 影響を受けるチームにデプロイメント時間が通知済み
   - ロールバック計画が文書化済み
   - 現在の本番構成のバックアップが取得済み

3. 本番にアップロード:

   - 構成ファイルを Traction 本番環境にアップロード
   - アップロードが成功したことを確認
   - スモークテストを実施（基本的な機能チェック）

4. デプロイ後監視:

   - デプロイ直後に監視レポートを実行
   - 作成されたレポートを使用して 24 〜 48 時間監視
   - 予期しない動作やエラーをチェック
   - 任意の問題を GitLab Issue に文書化

5. GitLab Issue を更新:

   - デプロイのタイムスタンプ
   - 初期監視レポートの結果
   - ハンドブックドキュメントの更新へのリンク
   - 即時の観察または懸念

Issue ラベル: MktgOps::06: Ready to Deploy に更新し、デプロイ後に Traction::Monitoring

#### 6. クロージャー

担当者: Mktgops チーム

アクション:

1. 24 〜 48 時間後に監視レポートの結果をレビュー
2. 変更が本番で期待どおりに動作していることを確認
3. デプロイ後のメトリクスをベースラインと比較
4. ハンドブックドキュメントが完全で正確であることを確認
5. 一回限りのキャンペーンルーティングの場合: 元に戻す計画をスケジュールおよび文書化
6. 影響を受けるチームからフィードバックを収集
7. 学んだ教訓と行われた調整を文書化
8. サンドボックス構成ファイルと監視レポートをアーカイブ
9. 次の概要を含めて GitLab Issue を閉じる:
   - デプロイ成功確認
   - 監視レポート要約
   - ハンドブックドキュメント確認
   - 元に戻すスケジュール（一回限りのキャンペーンの場合）
   - 予期しない発見
   - 将来の変更への推奨事項

Issue ラベル: MktgOps::08: Completed に更新して Issue を閉じる。

#### 7. 一回限りのキャンペーンの元に戻す（該当する場合）

担当者: Bryce Weatherford または Gill Murphy

時期: 元のリクエストで指定されたキャンペーン終了日後

アクション:

1. 元に戻すスケジュール:

   - キャンペーン終了日のカレンダーリマインダーを設定
   - 元に戻しを実行するチームメンバーを割り当て
   - 影響を受けるチームに今後の元に戻しを通知

2. 元に戻しを実行:

   - バックアップから元の（キャンペーン前の）構成をダウンロード
   - 週の中盤のみ本番にアップロード
   - 初期変更と同じデプロイプロセスに従う

3. 元に戻しを確認:

   - ルーティングが正常に戻ったことを確認
   - 期待される動作を確認するために監視レポートを実行
   - 元に戻しの詳細で元の GitLab Issue を更新

4. 文書化:

   - 一時的なルーティングが文書化されていた場合はハンドブックを更新
   - GitLab Issue で元に戻しの完了を記載
   - キャンペーンルーティング構成をアーカイブ

注: 一回限りのキャンペーンルーティングの変更は、文書化された終了日を持つ一時的な変更として、監視レポートとハンドブックの更新で明確にマークされる必要があります。

## Traction 変更の推奨ラベルワークフロー

| ステージ | 使用するラベル |
|-------|---------------|
| 1. リクエスト提出 | Traction + MktgOps::00: Triage + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 2. ステークホルダー通知 | Traction + Traction::Stakeholder-Review + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 3. 開発 | Traction + MktgOps::04: In Progress + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 4. サンドボックスでテスト | Traction + Traction::Testing + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 5. ビジネスオーナーレビュー | Traction + MktgOps::05: Business Owner Review + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 6. 承認済み、デプロイ準備完了 | Traction + MktgOps::06: Ready to Deploy + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 7. 本番にデプロイ済み | Traction + Traction::Monitoring + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 8. 完了 | Traction + MktgOps::08: Completed + 優先度ラベル + Traction::One-Off-Campaign（該当する場合） |
| 9. 一回限りの元に戻し完了 | Traction + MktgOps::08: Completed + 優先度ラベル + Traction::One-Off-Campaign + Issue を閉じる |

**任意のステージでブロックされた場合:** `~MktgOps::07: Blocked` を追加

**追加情報が必要な場合:** `~MktgOps::01: Needs More Information` を使用

**注意:** 変更が一時的な場合、ライフサイクル全体を通して Traction::One-Off-Campaign ラベルを保持してください。これにより、元に戻す必要があるすべてのキャンペーンルーティングを簡単にフィルタリングおよび追跡できます。

## SLA ガイドライン

| ステージ | ターゲットタイムライン |
|-------|-----------------|
| ステークホルダー通知 | 提出から 1 営業日以内 |
| ステークホルダーフィードバック期間 | 3 〜 5 営業日 |
| 開発（複雑さによって異なる） | リクエストごとに見積もり |
| テスト（複雑さによって異なる） | 2 〜 5 営業日 |
| 承認レビュー | 2 営業日 |
| 監視レポート作成 | デプロイ前 1 〜 2 営業日 |
| 本番デプロイ | 週の前半から中盤 - 金曜日のデプロイなし |
| デプロイ後監視 | 24 〜 48 時間 |
