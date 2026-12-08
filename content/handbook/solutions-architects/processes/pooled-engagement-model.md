---
title: SA のプール型エンゲージメントモデルと支援依頼の手順
description: "Solutions Architect がチームで支援にあたる仕組み、Salesforce での支援依頼、SA による依頼のトリアージとクローズの手順、SMB、New Business、EMEA、AMER Mid-Market の各チームの設定を説明します。"
upstream_path: /handbook/solutions-architects/processes/pooled-engagement-model/
upstream_sha: "9d2a4fef24afc3798f4389be8c878e90284a3a56"
lastmod: "2026-12-08T20:46:57+01:00"
translated_at: "2026-12-08T21:04:57+00:00"
translator: codex
stale: false
---

## 概要 {#overview}

プール型エンゲージメントモデルでは、個々の Solutions Architect（SA）が特定の Account Executive（AE）を固定で担当せず、SA のチーム全体で複数の AE を支援します。SA の支援が必要な AE は、Salesforce の商談で **SA Request** を作成します。依頼がチームの Slack チャンネルに届くと、プール内の SA が引き受けます。

このページでは、プール型で運用するすべてのチームに共通のモデルと依頼手順を説明します。Slack チャンネル、応答時間の目標、デフォルトの割り当て先など、チームによって異なる設定は[チーム別の設定](#team-specific-settings)を参照してください。

プール型モデルは、SA に対して AE の人数が多いチーム、商談期間が短いチーム、依頼に応じて特定の言語を話せるなどのスキルを持つ SA を選ぶ必要があるチームに適しています。すべての支援ニーズを SA 間で把握でき、チームは各自の業務量、空き状況、スキルに応じて仕事を割り当てられます。依頼件数や応答時間も測定できます。個々の SA が AE を直接担当するチームでは、このモデルは使いません。

SA Request では、個別の顧客ミーティングに限らず、商談に関わる支援を依頼できます。SA はお客様との通話に参加したり、アカウントへのアプローチを一緒に考えたり、非同期で支援したりできます。AE には、通話の日程が決まるのを待たず、早めに依頼することを推奨します。

## SA に支援を依頼する前に {#before-you-request-an-sa}

商談は、MEDDPPICC で適格性を確認済みであることを含め、[エンゲージメントルール](/handbook/solutions-architects/rules-of-engagement/)を満たす必要があります。SA が支援するのは、有効な Command Plan があり、その Why Now と Identify Pain の両方を完全な文で記入している商談です。状況がエンゲージメントルールに当てはまらない場合、AE は支援を受ける前に SA Manager に例外対応を依頼できます。

## SA に支援を依頼できる人 {#who-can-request-an-sa}

AE と Renewal Manager は、商談レコードの **Request Support** ボタンから SA に支援を依頼できます。次の両方の条件を満たす場合に依頼を作成できます。

- Stamped Opportunity Owner User Geo が EMEA、AMER、SMB、FO のいずれかである。
- 商談に Primary Solutions Architect がまだ割り当てられていない。

すべてのセグメント（SMB、Mid-Market、Enterprise）が対象のため、チームは Enterprise の商談にもプール型の支援を適用できます。

## SA に支援を依頼する手順 {#requesting-an-sa}

依頼者は商談で **Request Support** をクリックし、ドロップダウンリストで **SA Request** を選択して Next をクリックします。フォームには Customer、Opportunity、LAM Dev Count、Region、Area、Segment、Role Type があらかじめ入力されています。依頼者は次の項目を入力します。

- **Why Now**、**Identify Pain**、**Help Needed**。これらの入力内容は Command Plan に書き戻されるため、SA は最初から AE と同じ背景情報を把握できます。Help Needed の冒頭に「Need by: [date]」と期限を記載すると、SA が優先順位を付けやすくなります。
- **Perceived Net ARR**。デフォルトは商談の Net ARR です。これは初期の見積もりであり、ディスカバリーで妥当性を確認します。
- **Preferred Spoken Language**。希望言語を話せる SA に依頼を割り当てるために使います。

送信すると、SA Request Queue にケースが作成されます。レコードタイプは SA Request、ステータスは New です。依頼はすぐにチームの Slack チャンネルに投稿されます。同じチャンネルには、未クローズの依頼をまとめた日次ダイジェストも届きます。

## トリアージ {#triage}

トリアージは、各自が依頼を引き受けるプル型の運用で、チーム全体が責任を持ちます。キューを単独で担当する人はいません。プール内のどの SA でも依頼を引き受けられます。

1. SA は、チームの Slack チャンネルまたは Salesforce のケースで依頼を確認し、リンク先の商談と Command Plan にも目を通します。
2. SA は、依頼を進められるかを確認します。[トリアージの 4 つの質問](/handbook/solutions-architects/processes/commercial/#the-4-questions)が判断の目安になります。Command Plan の記入は完了しているか、SA は技術スタック、競合、参加者、ユースケースを把握しているか、準備期間は十分か、SA には関連する経験があるかを確認します。情報が足りない場合は、依頼を却下せず依頼者に確認してください。
3. SA が担当者を決めるか、チャンネルでチームが相談して決めます。通常は業務量、空き状況、スキル、希望言語、必要な経験の水準、そのアカウントをどの程度知っているかを考慮します。可能であれば、割り当てを遅らせず、担当が決まった後に別の SA が Command Plan を確認します。
4. 担当に決まった SA は自分を Case Owner に設定し、支援内容に合ったステータスでケースをクローズします（[依頼のクローズ](#closing-a-request)を参照）。
5. SA は AE に連絡して詳細、日程、次のステップを確認し、[SA アクティビティキャプチャ](/handbook/solutions-architects/processes/activity-capture/)に従って支援内容を記録します。

依頼を確認しているときや、自分が引き受けられないときは、チャンネルの絵文字リアクションやスレッドへの返信で、チームのほかのメンバーにも状況が伝わるようにしてください。

応答時間の目標はチームごとに定めます。[チーム別の設定表](#team-specific-settings)を参照してください。チームが別の目標を定めていない場合は、[「1 営業日以内にトリアージする」](/handbook/solutions-architects/processes/commercial/#1-triage-within-one-business-day)などのトリアージガイドラインを標準とします。

## 依頼のクローズ {#closing-a-request}

クローズ時のステータスに応じて、更新される Salesforce のフィールドが決まります。

| ステータス | 商談の Primary SA | アカウントの SA | 使用する状況 |
| --- | --- | --- | --- |
| Closed | 更新 | 更新 | SA がそのアカウントの窓口を継続して務める場合 |
| Closed: Only Opportunity | 更新 | 変更なし | SA が今回の商談のみを支援する場合 |
| Rejected | 変更なし | 変更なし | 重複した依頼、テスト用の依頼、または誤って作成した依頼の場合 |

正当な依頼に対して、担当者を確保しにくいという理由で Rejected を使わないでください。AE に必ず回答が届くよう、チームのチャンネルまたは SA Manager に相談してください。

### アカウントまたは商談への割り当て {#account-or-opportunity-assignment}

クローズ時に SA は、自分を商談のみに割り当てるか、アカウントと商談の両方に割り当てるかを選びます。デフォルトはチームによって異なります。顧客の成長と利用拡大を支援するチームでは、デフォルトでアカウントと商談の両方に割り当てられ、SA がそのアカウントの窓口を継続して務めます。支援が特定の商談に限られる場合、SA は商談のみの割り当てに切り替えられます。First Order の SA は初回の商談後にそのアカウントを担当し続けることはないため、First Order チームのデフォルトは商談のみです。

## 簡単な質問 {#quick-questions}

簡単な質問には支援依頼は不要です。AE がチームの Slack チャンネルに商談へのリンクを添えて非同期で質問を投稿すると、手が空いた SA が回答します。技術面のディスカバリーや解決策の検討が必要な質問には、SA Request を作成してください。簡単な質問専用のサポートチャンネルを設けているチームは、[チーム別の設定表](#team-specific-settings)に記載しています。

## モニタリング {#monitoring}

依頼ごとに、マネージャーが活用できるデータが蓄積されます。Slack の日次ダイジェストには、未クローズの依頼ごとに、ケース番号、依頼者、商談、希望言語、Net ARR の見積額、依頼の作成日、地域が表示されます。Salesforce のレポートでは、チームごとの依頼件数、作成から割り当てまでの時間、未クローズの依頼の残件数を確認できます。未クローズの依頼や応答時間を毎週確認するなど、フォローアップの方法は各チームのマネージャーが決めます。

## 既知の制約 {#known-limitations}

- **すでに Primary SA が割り当てられていると新規依頼を作成できません**。その SA が休暇中の場合や、すでにそのアカウントの支援を終えている場合も同様です。SA または SA Manager が Primary Solutions Architect フィールドをクリアすると、AE は再び依頼を作成できます。
- **依頼の可否はアカウントの地域ではなく商談所有者の地域で判定します**。そのため、APJ や Channel など、本来は対象外の商談でも依頼を作成できる場合があります。こうした依頼は SA Manager に報告してください。
- **SA が付かないまま Salesforce で直接クローズしたケース**は、担当者に割り当てた仕事として扱われません。Rejected を使うか、仕事を引き受ける SA を Case Owner に設定してください。
- **通知はアラートツールに依存します**。このツールが Slack に通知を投稿します。ツールが変わっても、チャンネルとトリアージの手順は同じです。変わる可能性があるのは、トリアージに使うボタンだけです。

## チーム別の設定 {#team-specific-settings}

上記の手順は、プール型で運用するすべてのチームで共通です。チームによって異なる設定を以下に示します。

| チーム | トリアージ用チャンネル | 簡単な質問 | 応答時間の目標 | デフォルトの割り当て先 |
| --- | --- | --- | --- | --- |
| SMB | `#smb-sa-support` | 同じチャンネル | 24 時間 | アカウントと商談 |
| New Business（First Order） | `#first-order-sa-triage` | `#first-order-sa-support` | 24 時間 | 商談のみ |
| EMEA CEUR | `#ceur-sa-pool-coverage` | 同じチャンネル | 未定 | アカウントと商談 |
| EMEA SEMA | `#sema-sa-pool-coverage` | 同じチャンネル | 未定 | アカウントと商談 |
| AMER Mid-Market | `#sa-comm-amer-requests` | `#cs-commercial-amer-support` | 24 時間 | アカウントと商談 |
