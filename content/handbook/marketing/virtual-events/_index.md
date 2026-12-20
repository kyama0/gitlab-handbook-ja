---
title: バーチャルイベント
description: ウェブキャスト、バーチャルワークショップ、外部バーチャルイベントなど、GitLab におけるバーチャルイベントの概要。
twitter_image: '/images/tweets/handbook-marketing.png'
twitter_site: "@gitlab"
twitter_creator: "@gitlab"
upstream_path: /handbook/marketing/virtual-events/
upstream_sha: b559d288e5c91c61e45871e6c59356f8cd555a59
translated_at: "2026-09-04T07:56:05+09:00"
translator: claude
stale: false
lastmod: "2026-08-27T23:30:57+02:00"
---

## 概要 {#overview}

GitLab では、誰もが貢献できると信じています。インターネット接続とデバイスさえあれば、ほぼ誰でもスピーカーや参加者としてバーチャルイベントに参加できるため、バーチャルイベントはそのミッションを実現する上で重要な要素です。この領域における私たちの専門性はまだ発展途上ですが、本ページでは GitLab のバーチャルイベントについて研究し確立したベストプラクティスを文書化しています。

## カレンダー {#calendar}

**今後のマーケティング活動をすべて確認するには、[All-Marketing SSoT Calendar](https://docs.google.com/spreadsheets/d/1c2V3Aj1l_UT5hEb54nczzinGUxtxswZBhZV8r9eErqM/edit#gid=571560493)を参照してください**

<figure>
<iframe src="https://calendar.google.com/calendar/embed?height=600&amp;wkst=1&amp;bgcolor=%23B39DDB&amp;ctz=America%2FLos_Angeles&amp;src=Z2l0bGFiLmNvbV9uMnNibXZmMjlqczBzM3BiM2ozaHRwa3FmZ0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t&amp;src=Z2l0bGFiLmNvbV8xcXZlNmc4MWRwOTFyOWhldnRrZmQ5cjA5OEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&amp;src=Z2l0bGFiLmNvbV8xOGVqOHN0NmlxajZpYXB1NTNrajUzNHBsa0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t&amp;color=%23039BE5&amp;color=%239E69AF&amp;color=%23009688&amp;title=All%20GitLab%20Virtual%20Events&amp;showCalendars=1" style="border:solid 1px #777" width="1000" height="600" frameborder="0" scrolling="no"></iframe>
</figure>

GitLab では、種類とプラットフォームの異なるバーチャルイベントを管理するために 3 つの Google カレンダーを用意しています。

* [GitLab-Hosted On24 Webcasts/Workshops](https://calendar.google.com/calendar?cid=Z2l0bGFiLmNvbV8xcXZlNmc4MWRwOTFyOWhldnRrZmQ5cjA5OEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t)
* [GitLab-Hosted Zoom Webcasts/Workshops](https://calendar.google.com/calendar?cid=Z2l0bGFiLmNvbV8xcXZlNmc4MWRwOTFyOWhldnRrZmQ5cjA5OEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t)
* [External/Sponsored Virtual Events](https://calendar.google.com/calendar?cid=Z2l0bGFiLmNvbV8xOGVqOHN0NmlxajZpYXB1NTNrajUzNHBsa0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t)

これら 3 つのカレンダーは、単一の GitLab バーチャルイベントカレンダービュー（上記 — 登壇者用のセキュアログイン情報が含まれるため、カレンダー自体は一般公開されていません）に集約されています。**統合ビューの目的は、同時期に開催される他の GitLab バーチャルイベントとのトピックの重複をイベント主催者が避けられるようにするとともに、GitLab が運営・参加するすべてのバーチャルイベントを経営層が一目で把握できるようにすることです。**

### カレンダーイベント命名規則の用語集 {#calendar-glossary}

* `[Hold WC Hosted] Webcast title` - 計画中の GitLab 主催ウェブキャスト
* `[WC Hosted] Webcast title` - 確定した GitLab 主催ウェブキャスト
* `[DR WC Hosted] Webcast title` - GitLab 主催ウェブキャストのドライラン
* `[Hold WC sponsored] Webcast title` - 計画中のスポンサードウェブキャスト
* `[WC sponsored] Webcast title` - 確定したスポンサードウェブキャスト
* `[Hold VC sponsored] Conference title` - 計画中のスポンサードバーチャルカンファレンス
* `[VC sponsored] Conference title` - 確定したスポンサードバーチャルカンファレンス

## 外部バーチャルイベントのカレンダー追加 {#calendar-external-virtual-events}

[外部バーチャルイベント](https://calendar.google.com/calendar?cid=Z2l0bGFiLmNvbV8xOGVqOHN0NmlxajZpYXB1NTNrajUzNHBsa0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t)のカレンダーは、計画中および開催予定のすべてのスポンサードウェブキャストとバーチャルカンファレンスを記録するために使用します。**このカレンダーの目的は、予定を可視化して同時期に開催される他の GitLab バーチャルイベントとのトピックの重複をスポンサー担当チームが避けられるようにするとともに、GitLab のすべての外部バーチャルイベントを経営層が把握できるようにすることです。**

**外部バーチャルイベントカレンダーへの追加 DRI: スポンサーオーナー**

### 計画中の外部バーチャルイベント {#calendar-planned-external-virtual-event}

スポンサードバーチャルイベントのエピックを作成したらすぐに、スポンサードバーチャルイベントの開催日にカレンダーイベントを作成して、外部バーチャルイベントカレンダーにイベントを追加してください。カレンダーの説明にエピックへのリンクも必ず含めてください。

* スポンサードウェブキャストの場合は、命名規則 `[Hold WC sponsored] Event title` を使用してください（例: `[Hold WC sponsored] Securing your pipeline with GitLab and WhiteSource`）。
* スポンサードバーチャルカンファレンスの場合は、命名規則 `[Hold VC sponsored] Event title` を使用してください（例: `[Hold VC sponsored] Predict 2021`）。
* エグゼクティブラウンドテーブルの場合は、命名規則 `[Hold ER sponsored] Event title` を使用してください（例: `[Hold ER sponsored] DevOps 101`）。
* ベンダーアレンジドミーティングの場合は、命名規則 `[Hold VA sponsored] Vendor Name Region` を使用してください（例: `[Hold VA sponsored] Captive Eight APAC`）。

### 確定した外部バーチャルイベント {#calendar-confirmed-external-virtual-event}

スポンサーシップが確定したら、カレンダーイベントにアクセスしてイベントタイトルから `Hold` を削除してください。**注:** 効率性の観点から、また複数のカレンダー招待を作成しないようにするため、エピックまたは Issue、マーケティング DRI、GitLab スピーカーや参加者（SAE、SA など）、その他カレンダー招待に含めることが有益なチームメンバーを含めてください。この招待はイベントに参加するチームメンバーのための予定確保となります。サードパーティスポンサーが追加のイベント詳細を別途送付します。

* スポンサードウェブキャストの場合は、イベントタイトルを `[WC sponsored] Event title` に変更してください（例: `[WC sponsored] Securing your pipeline with GitLab and WhiteSource`）。
* スポンサードバーチャルカンファレンスの場合は、イベントタイトルを `[VC sponsored] Event title` に変更してください（例: `[VC sponsored] Predict 2021`）。
* エグゼクティブラウンドテーブルの場合は、イベントタイトルを `[ER sponsored] Event title` に変更してください（例: `[ER sponsored] DevOps 101`）。
* スポンサードバーチャルカンファレンスの場合は、イベントタイトルを `[ER sponsored] Vendor Name Region` に変更してください（例: `[ER sponsored] Captive Eight APAC`）。

## 外部バーチャルイベントのリスケジュール

最新のリスケジュール手順については、[こちらのハンドブックページ](/handbook/marketing/growth-marketing/regional-marketing/#rescheduling-or-canceling-events)を参照してください。

## 外部バーチャルイベントのキャンセル

最新のリスケジュール手順については、[こちらのハンドブックページ](/handbook/marketing/growth-marketing/regional-marketing/#rescheduling-or-canceling-events)を参照してください。

## バーチャルイベントの意思決定ツリー {#decision-tree}

どのタイプの GitLab 主催バーチャルイベントが最適かを判断するために、[FigJam 上の意思決定ツリー](https://www.figma.com/file/Imb5xNnRryAPs59A79fseu/Virtual-Events-Decision-Tree_2023-09-14_18-05-13?type=whiteboard&node-id=0%3A331&t=jxFHr7UTeRBDPXq7-1)を用意しています。

## バーチャルイベントの種類 {#types}

### ウェブキャスト {#webcast}

これは `Webcast` タイプの設定を持つ GitLab 主催のバーチャルイベントで、Marketo 同期を有効化するため **登録が必要** です。ウェブキャストには 2 つの技術プラットフォームが使用されます（オーディエンス/ゴールに基づく）。

* On24（Campaigns Team）: 目標は新規顧客獲得で、ターゲットアカウントとより広範な見込み顧客データベースで MQL を促進するキャンペーンモーションに整合しています。On24 での登録が必要です。
* Zoom（Field Marketing）: 目標は MQL から SAO、および/または SAO から Closed Won への変換/速度を向上させることで、キャンペーンモーションに整合しています。1000 人の参加者で登録上限あり、Marketo ランディングページでの登録が必要です。
* かつてセルフサービスイベントというバーチャルイベントタイプがありました。このタイプは非推奨となりましたが、Marketing Campaigns または Field Marketing と連携することでウェブキャストとして実行できます。

[ウェブキャストハンドブック](/handbook/marketing/virtual-events/webcasts/)

#### ウェブキャストのサブカテゴリ - バーチャルハンズオンワークショップ {#workshops}

Field Marketing はハンズオンワークショップをバーチャルで運営しています。これらのワークショップに広告費を投じるかどうかにかかわらず、マーケターはウェブキャストイベントタイプを使用する必要があります。さらに留意すべきポイント:

* GitLab デモ環境は 250 人を超えるとサポートできないため、登録上限を 400 〜 500 人以内に設定する必要があります。セルフサービスオプションでは登録上限を設定できません。承認制にすることはできますが、Zoom では拒否メールのカスタマイズができません（また、そもそも拒否メールが送信されるかも不明確です）。
* これらのワークショップに Zoom ウェブキャストを使用することで、より大きなオーディエンスからの Q&A を簡単に追跡・管理できます。セルフサービス Zoom 提供のチャット機能では、チャットが長くなり混乱しやすくなります。
* セルフサービス運用のイベントよりも、ウェブキャスト運用のイベントの方がよりプロフェッショナルな見た目と雰囲気になります。

バーチャルワークショップの詳細については、[Field Marketing ページ](/handbook/marketing/growth-marketing/regional-marketing/field-marketing-owned-virtual-events/#virtual-workshops)を参照してください。

### バーチャルカンファレンス {#virtual-conference}

こうした大規模イベントの企画については、Corporate Marketing Events チームと連携してください。[バーチャルカンファレンスハンドブック](/handbook/marketing/virtual-events/external-virtual-events/#virtual-conference) このイベントタイプは、Zoom で対応できる上限を超える参加者数のトラッキングが必要な場合や、複数のトラックを同時並行で進行する必要がある場合のみを対象としています。また、パートナー向けのエキスポホールを設けることも可能です。導入済みの専用ツールを使うことで、複数の Zoom 通話を切り替えるよりもエンドユーザーにとってスムーズで洗練された体験を提供でき、基調講演ステージ、各トラック、エキスポホール、ネットワーキング機能を備えた対面イベントに近い体験を実現できます。

### 外部バーチャルイベント {#external}

注: これらのイベントは GitLab 主催イベントではないため、上記の意思決定ツリーには含まれていません。[外部バーチャルイベントハンドブック](/handbook/marketing/virtual-events/external-virtual-events/)

* **スポンサードデマンドジェネレーションウェブキャスト:** 外部パートナー/ベンダープラットフォーム（例: DevOps.com）で開催されるウェブキャストです。パートナー/ベンダーが登録の促進、モデレーション、自身のプラットフォームでのウェブキャストのホストを担当します。Mktg-Ops がリストをデータベースにアップロードする責任を持ち、MPM がイベント後のフォローアップメール送信を担当します。*[Marketo プログラムテンプレートへのリンク。](https://app-ab13.marketo.com/#PG5523A1)*
* **スポンサードバーチャルカンファレンス:** これはウェブキャストではなく、スポンサーシップ料金を支払ってバーチャルブースと、時にはスピーキングセッションスロットを得るバーチャルカンファレンスです。Campaigns Team が主にイベント後のフォローアップメール送信を担当します。*[Marketo プログラムテンプレートへのリンク。](https://app-ab13.marketo.com/#ME5121A1)*

### GitLab 主催バーチャルイベントの種類別詳細 {#detail-by-type}

|                           |  ウェブキャスト | バーチャルカンファレンス  |
|---------------------------|------------------|----------|
| 参加者数             | 201 〜 1000 | 500+ |
| SLA                       |  45 営業日   |45 営業日+  |
| タイプ                      |  ウェブキャスト |カンファレンス  |
| トラッキング                  | あり     | あり  |
| LP/登録           |  あり     | あり  |
| マーケ<br>プロモーション         |  あり     | あり  |
| マーケ<br>モデレート          | あり     | あり |
| マーケ <br>フォローアップ         |  あり     | あり  |
| ブレイクアウト<br>ルーム         | なし      | あり  |
| 投票/Q&A                 | あり/あり | あり |
| 確認/<br>リマインダー  | あり/あり | あり  |

**FAQ ＆ 注意事項:**

* ブレイクアウトルームは参加者が選択することはできません。ホストのみが参加者をルームに追加できます。各ブレイクアウトルーム内では、ホストから許可を与えられた共同ホストが録画できます。

## ライブ配信方法 {#going-live}

### ウェブキャスト {#go-live-webcast}

現在、Zoom で `Webcast` タイプ設定の GitLab 主催バーチャルイベントを運営できるのは Campaigns Team のみです。この設定には特別な Zoom ライセンスと Marketo との連携が必要になるためです。ウェブキャストのリクエストを開始するには、[ウェブキャストページ](/handbook/marketing/virtual-events/webcasts/)にアクセスし、手順に従ってください。

## バーチャルイベントのプロモーション方法 {#promotion}

### ウェブキャスト {#promotion-webcast}

以下はウェブキャストのプロモーション計画の概要です。MPM はウェブキャストのプロジェクト管理プロセスの一環として、プロモーション依頼用のすべての Issue を作成します。リクエスト元が[バーチャルイベントリクエスト Issue](https://gitlab.com/gitlab-com/marketing/digital-marketing-programs/blob/master/.gitlab/issue_templates/MPM_VirtualEvent_Request.md) を起票すると、MPM が必要なエピックと関連 Issue を作成します。

* **ブログマーチャンダイジング:** ライブイベントの 30 日前に 1 投稿、DRI = Content チーム
* **オーガニックソーシャル:** ライブイベントの 14 〜 7 日前に 1 〜 2 投稿、DRI = Social チーム（シェア用画像が必要）
* **有料広告:** 該当なし、ライブイベントの 21 日前、DRI = DMP（GitLab 所有ページが必要 - about.gitlab または pages.gitlab）
* **ターゲットメール:** ライブイベントの 14 日前と 7 日前に 2 〜 3 回送信、DRI = MPM（コピーはリクエスト元が提供）
* **ニュースレター:** ライブイベントの 15 日前から 1 日前に 1 投稿、DRI = MPM（英語版のみ対応）

## バーチャルイベントの運用 {#operations}

### Zoom の機能 {#zoom-capabilities}

イベントをスケジュールする際、使用したい機能に基づいて適切なイベントタイプを選択するためのガイドとしてこの表を使用できます。GitLab 主催のバーチャルイベントは、Zoom Webcast タイプまたは Zoom Meeting タイプのいずれかに該当する必要があります。

|                                       | Zoom Webcast                | Zoom Meeting                                  |
|---------------------------------------|-----------------------------|-----------------------------------------------|
| 画面共有                           | あり                         | あり                                           |
| ビデオ/音声共有                   | ホスト/パネリストのみ          | 全参加者                              |
| 参加者<br>リスト                   | ホスト/パネリスト<br>に表示 | 全参加者                              |
| 複数ホスト                        | あり                         | あり                                           |
| 参加者数の上限                        | 1,000                       | 200                                           |
| 登録<br>Zoom                  | あり<br>（オプション）           | あり<br>（オプション）                             |
| 登録<br>Marketo               | あり                         | なし                                            |
| Marketo<br>連携                | あり                         | なし                                            |
| 自動追跡<br>とリードフロー   | あり                         | なし                                            |
| 確認メール                    | あり <br>（Zoom から）         | あり<br>（Zoom から）                            |
| 自動リマインダー<br>メール送信           | あり<br>（Zoom から）          | なし*                                           |
| 練習セッション                      | あり                         | あり*<br>（待機室の<br>有効化が必要） |
| ブレイクアウトルーム /<br>最大参加者  | 0 / 0                       | 50 / 200                                      |
| 投票                                 | あり                         | あり                                           |
| Q&A                                   | あり                         | なし                                            |
| チャット                                  | あり                         | あり                                           |
| 手を挙げる                            | あり                         | なし                                            |
| ライブ配信                            | あり                         | あり                                           |

### 参加者エンゲージメント {#participant-engagement}

#### リソース {#zoom-resources}

* [ウェブキャストでの参加者の管理](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063276)
* [ミーティングでの参加者の管理](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065566)

#### チャット {#zoom-chat}

* [ミーティング内チャット](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064400) / [ミーティング内チャットの保存](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0067312)
* [ウェブキャストチャット](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0067761)

**チャットアナウンス**

チャットアナウンスにより、特定のユーザーが同じアカウントの全員に一方向のアナウンスを送信できます。アカウントオーナーと管理者は、アナウンスを送信できるユーザーを最大 50 人追加できます。

[チャットアナウンスの使用](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062229)

#### Q&A {#zoom-questions}

ウェブキャストの Q&A 機能により、参加者がウェブキャスト中に質問を投げかけ、パネリスト、共同ホスト、ホストがその質問に回答できます。公開 Q&A 機能を使うと、参加者は互いの質問に答えることができ、有効化されていれば、互いの質問に賛成投票を行うこともできます。

* [Q&A の使い方を始める](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064380)

#### 投票 {#zoom-polling}

ミーティングやバーチャルイベントで投票を有効にして参加者にアンケートを取ることができます。投票を有効にする方法は[前提条件](/handbook/marketing/virtual-events/self-service-virtual-events/#prerequisites)を参照してください。

投票の結果はダウンロードもできます — [レポート](/handbook/marketing/virtual-events/#reporting)を参照してください。

* [ウェブキャストの投票](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0066668)
* [ミーティングの投票](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0066150)

#### ネットワーキング {#zoom-networking}

現在、上記の参加機能以外に Zoom で利用可能なネットワーキング機能はありません。しかし、イベント終了後に会話を続けるための創造的な方法がいくつかあります。

* イベント用のカスタム Twitter ハッシュタグを作成し、参加者に会話への参加を呼びかける
* LinkedIn グループを作成し、イベント前に参加者を招待する
* セルフサービスイベントを実施する場合は、ブレイクアウトルームを使用して、より親密なディスカッションと 1:1 の機会を作る

### セキュリティ {#zoom-security}

バーチャルイベントを設定する際は、[前提条件](/handbook/marketing/virtual-events/self-service-virtual-events/#prerequisites)に従ってください。[前提条件](/handbook/marketing/virtual-events/self-service-virtual-events/#prerequisites)には、バーチャルイベントとアカウントの安全を確保するための手順が含まれています。

### GDPR とプライバシーコンプライアンス {#zoom-compliance}

マーケティングに関するすべての規制ポリシーへのコンプライアンスを維持するため、登録または参加者リストとイベント確認メールを扱う際は以下のガイドラインに従ってください。

* リスト用のシートにパスワード保護をかける（GitLab ID のみで使用、GitLab のみアクセス可）
* イベント後に Zoom 内の情報を削除する
* スプレッドシートのコピーは使用後に削除する
* 確認メールにオプトアウトリンクを追加する

Zoom 登録ランディングページを作成する際は、以下の文言を追加してください。

>このイベントに登録することで、GitLab がその製品、サービス、イベントについてメールを送信することに同意したものとみなされます。メール内の購読解除リンクまたは[コミュニケーション設定センター](https://about.gitlab.com/company/preference-center/)からいつでもオプトアウトできます。

セルフサービスパートナーバーチャルイベントを作成する場合は、Zoom 登録ランディングページを作成する際に以下の文言を追加し、`[partner name]` をパートナー名に置き換えてください。

>この GitLab と `[partner name]` のイベントに登録することで、GitLab と `[Partner name]` がその製品、サービス、イベントについてメールを送信することに同意したものとみなされます。メール内の購読解除または該当する会社の設定センターからいつでもオプトアウトできます。

### レポート {#reporting}

#### リソース {#reporting-resources}

* [レポートを始める](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060623)

Zoom からバーチャルイベント用にエクスポートできるレポートには 2 種類あります。

1. **Usage:** 指定した期間内のミーティング、参加者、ミーティング時間を確認
1. **Meeting:** ミーティングの登録レポートと投票レポートを確認

登録リストの場合:

1. `Reports` > `Meeting` に移動
1. レポートタイプを選択します。登録レポートの場合は `Registration Report` を選択します。バーチャルイベントやミーティングで投票を有効にしていた場合、`Poll Report` を選択して投票結果をダウンロードできます。
1. イベントの日付を選択します。最大レポート期間は 1 ヶ月です。
1. イベントの横のチェックボックスを選択し、`Generate` をクリックします。
1. ポップアップボックスが表示され、登録者のタイプ（すべて、承認済み、または拒否済み）を選択できます。`all` を選択し、`Continue` をクリックします。
1. 処理後、`Report Queue` にリダイレクトされ、結果を .csv ファイルとしてダウンロードできます。

参加者リストの場合:

1. `Reports` > `Usage` に移動
1. イベントの日付を選択し、`Search` をクリックします。最大レポート期間は 1 ヶ月です。レポートには、少なくとも 30 分前に終了したミーティングの情報が表示されます。
1. 画面右側の `Toggle columns` ドロップダウンから、結果に表示する可視列を切り替えられます（オプション）。
1. イベントが結果に表示されたら、右にスクロールして `Participants` 列を確認し、青色のハイパーリンクで表示された参加者数を確認します。リンクされた参加者数をクリックします。
1. `Meeting Participants` というポップアップボックスが表示されます。ここから、このリストをミーティングデータとともにエクスポートするかどうかをチェックボックスで選択できます。ミーティングデータには、ミーティング ID、所要時間（分）、参加者数、トピック、開始時間、終了時間、ユーザーメールが含まれます。
1. `Export` をクリックします。リストが .csv ファイルとしてエクスポートされます。

### リストアップロード {#list-uploads}

バーチャルイベントから**最低 20 件のリード**をアップロードする場合、Marketing Operations を通じた[通常のリストアップロードプロセス](/handbook/marketing/marketing-operations/list-import/)を利用できます。Marketing Operations プロジェクトで [`event-clean-list-upload.md`](https://gitlab.com/gitlab-com/marketing/marketing-operations/-/blob/master/.gitlab/issue_templates/event-clean-upload-list.md) Issue テンプレートを使用して Issue を作成し、`@jburton` にアサインしてください。

### Zoom ランディングページ登録ソーストラッキング {#zoom-registration}

ウェブキャストの登録を Zoom ランディングページに誘導する場合、Zoom 登録ソーストラッキングは登録者がどこから来ているかを追跡するのに役立ちます。

[Zoom ランディングページでの登録ソーストラッキング](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065543)は、MPM が運用する `Webcast` タイプでのみ利用可能で、セルフサービスバーチャルイベントの `Meeting` タイプ設定では利用できません。

現在、MPM が about.gitlab ランディングページを作成しフォーム入力を Marketo 経由で Zoom と連携させてウェブキャスト登録プロセスを管理しているため、ウェブキャスト登録に Zoom のランディングページは使用していません。Zoom 連携では UTM パラメータを使用して登録元のソースを追跡します。[UTM の使い方と使うタイミングに関する完全なドキュメント](/handbook/marketing/growth-marketing/digital-agency/digital-strategy-management/#utm-tracking)を参照してください。

### ライブ配信 {#live-streaming}

現在のセキュリティ上の懸念により、Zoom から YouTube へのライブ配信は[一時的に停止](https://gitlab.com/gitlab-com/gl-security/secops/operations/-/issues/871)されています。[クラウドに録画される](https://gitlab.com/gitlab-com/gl-security/secops/operations/-/issues/833) Zoom ミーティングに関するセキュリティ上の懸念もあります。バーチャルイベントを録画して後で YouTube にアップロードしたい場合は、クラウドではなくローカルマシンに録画し、[digital production プロジェクト](https://gitlab.com/gitlab-com/marketing/growth-marketing/global-content/digital-production)で Issue を作成して、YouTube アップロード前にデジタルプロダクションチームへ録画のレビューを依頼してください。

## バーチャルイベントのベストプラクティス {#best-practices}

魅力的な動画コンテンツを作成するためのガイダンスをまとめた [GitLab Video Playbook](/handbook/communication/) もあわせて確認することをお勧めします。その多くはバーチャルイベントにも応用できます。

### イベントプランナーのベストプラクティス {#best-practices-event-planners}

* イベントの目標と、イベント／プレゼンテーションの構成に基づいてツール・技術を選択する。
* 全体のストーリー（ナラティブ）を意識する — 脈絡のない講演がただ並ぶよりも、1 日を通して一貫したストーリーが語られるほうが視聴者の関心を引きつけやすくなる。
* イベント前にすべての登壇者に A/V（音声・映像）環境をテストしてもらう。
* ライブ登壇するスピーカーには、事前に Wi-Fi 接続をテスト（必要に応じてトラブルシューティング）してもらうよう依頼する。ライブデモやライブコーディングでは特に重要。
* 時間があれば、全スピーカーとリハーサル（ランスルー）を行い、スライドのレビューやフィードバック、進行フローに関する質問への回答を行う。
* MC、モデレーター、スピーカーと最終確認ミーティングを行う。可能であれば、事前にモデレーターとスピーカーがビデオ通話で顔を合わせて信頼関係を築いておく。
* モデレーターには詳細な進行手順を渡す。特に対面とオンライン双方の登壇者を調整する場合は重要。
* スピーカーにも同様に詳細な案内を行う（一般参加者とは異なるどのアクセス権限や画面が使えるのかなど）。
* 参加者向けに、プラットフォームの使い方を解説する短い動画と書面の両方を用意する。
* 登壇者には少なくとも開始 20 分前にサインインして音声と環境を再テストしてもらう。確認が済んだら一度席を外して時間を有効に使ってもらい、開始 5 分前に戻ってもらう。こうすることで、万一トラブルがあっても対処する時間を確保できる。
* アクセシビリティを高めるためライブキャプション（リアルタイム字幕）を有効にする。
* 誤操作による配信終了を防ぐため、特定の担当者以外はストリームを終了できないように制限する。
* 機材トラブルやスピーカーの欠席など不測の事態に備えてバックアッププランを用意する。すべてのライブデモにバックアップ（録画など）を用意しておく。
* 可能な限り、1 日を通して参加者が入り直す必要のない構成（1 つの通し Zoom セッションなど）にする。再参加が必要になると離脱率が大幅に高まる。
* 休憩や転換時のスライドに視聴者向けの豆知識（Tips）を載せる。せっかく集まってくれた視聴者の時間を最大限有意義に活用する。
* 視聴者のエンゲージメントを維持する工夫:
  * 視聴者アンケート（投票）を実施する。
  * プレゼント企画やスワッグ獲得のチャンスを設ける — 裏側の発送・運用フローを必ず事前に整えておくこと。たとえば、スワッグベンダーから追加費用なしで 25 個まで発送できるなら 25 名分の抽選を行うか、当選者が自分で配送先を入力できるスワッグプラットフォームを活用する。
  * 参加者向けの Slack チャンネルなどを用意してコミュニティをつくり、イベント後も会話を続けられるようにする — CTA の案内も忘れずに！
  * 可能であれば、講演後に参加者やコミュニティがスピーカーと交流できる場を設ける。
* 議論を継続させる仕組みをつくる — カメラが止まった時点でイベントを終わらせないこと。明確な CTA を定め、次のステップや継続的な情報収集・学習の方法を案内する。
* イベント後のコンテンツ活用・配布計画を立てておく。スライドや録画が共有されるかどうか、またいつ頃届くかを参加者に必ず案内する。
  * GitLab 主催イベント・外部イベントを問わず、スピーカーおよびコンテンツ DRI は資料提出期限に間に合うよう、一般公開向けプレゼンテーションに対する関係部門の法務承認ステップをあらかじめスケジュールに組み込んでおくこと。

### イベントプランナーのベストプラクティス（バーチャルスポンサードカンファレンス／イベント） {#best-practices-sponsored-events}

* 対面イベントとは異なり、バーチャルイベントには飲食レセプションなどブースへ人を呼び込む仕掛けが通常ない。ゲーミフィケーションがあっても、実際にブースで会話が生まれる保証はないため、対面イベントと同じような自然流入は期待しないこと。
* 集客を促すため、SDR などのスタッフを配置し、ダイレクトメッセージやセッション参加、その他イベント提供のネットワーキング機能を活用してブースの外でも積極的に交流するようスケジュールを組む。なお、参加者全員への一斉メッセージ送信は嫌がられ無視されやすいため避け、相手に合わせて戦略的に個別メッセージを送るよう SDR に促すこと。
* AMER 地域では、特記がない限り Solution Architect は地域単位のバーチャルスポンサードカンファレンスには参加しない。会期中に技術的な質問が出た場合は、Slack の `#cs-questions` チャンネルに投稿すること。イベント Issue に SA マネージャーを含め、事前に `#cs-questions` チャンネルでも開催予定を共有して質問が来る可能性があることを SA チームに伝えておく。
* ブースでリードと接点ができたらすぐにスタッフから声をかけ、会期中の会話とエンゲージメントを深めてイベント後のアポイント獲得につなげる。
* GitLab に関連するセッションやトラックのリストを作成し、スタッフに聴講を促す。
* 社内のイベント用 Slack チャンネルに進捗を随時投稿するか、目標に対する進捗・最新情報・その日の予定（登壇枠や関連セッションなど）を確認する日次シンクを実施する。
* イベントプランナー自身は、個人名ではなく「GitLab Moderator」というプロフィールを作成すると、個人のアカウントに紐づけずにブランド認知を高めつつ運営管理を行える。また、参加者が誰に話しかければよいか迷った際の窓口にもなる。
* 無料または低価格のイベントでは、採用に関する問い合わせが多く寄せられる傾向がある。あらかじめ回答用のスクリプトを用意しておくこと。

### スピーカーのベストプラクティス {#best-practices-speakers}

* 当日使用するアプリケーション（Zoom、WebEx など）を含め、事前に機材・環境をテストする。
* 電話回線からのダイヤルインが必要になった場合に備え、予備のヘッドフォンと電話を手元に用意しておく。
* ノート PC 内蔵マイクではなく専用マイクを使用する。Bluetooth マイクは遅延や音質劣化が生じやすいため、ヘッドフォンに接続できる有線マイクを推奨する。
* 可能であれば、質問を拾って進行をサポートしてくれる人を確保する。
* 1 人で登壇する場合は、単なる会議や講義のような印象にならないよう、話を補完するスライドやビジュアルを用意する。
  * 可能な限り事前およびセッション冒頭でスライドを共有しておく。機材トラブルが起きても参加者が内容を追いやすくなる。
* カメラ映りの良い色の服を着る — [参考ドキュメント](https://docs.google.com/document/d/1rPvewsTWm8uqGv-6Wr4-_j4ZmBVjL75fU5_YGV98d24/edit?ts=5e74125a)を参照。
* 背景に気を配る（録画されてオンライン公開されることを意識する）。
  * [GitLab ブランドのバーチャル背景](https://about.gitlab.com/press/press-kit/)の使用を推奨。
* スライドには大きく読みやすいフォントを使う（視聴者がどの画面サイズのデバイスで見ているかわからないため）。
* 体を大きく動かしすぎない。
* カメラに目線を向ける。
* 実際のカンファレンス会場に登壇するときと同じ服装で臨む。
* 司会者から紹介を受ける場合は、自分の名前、肩書き、そして「GitLab」の正しい発音を事前に伝えておく。
* 録画データのコピーをもらい、該当するチャンネルで共有する。
* 登壇セッションにチャット機能がある場合:
  * 登壇開始前からチャットに入って対応する専任スタッフを配置する。
  * GitLab の担当者として参加しており、質問に喜んで回答する旨をスタッフからチャットに投稿してもらう。
  * 発表内で言及されるリンクやトピックを把握し、UTM 付きリンクをすぐ貼れるよう準備しておく。あわせて会社のハンドブック、オールリモートガイド、無料トライアルへのリンクも手元に用意しておくとよい。
  * ブース出展を伴うスポンサードイベントの場合は、セッションの最後に「さらに質問があればぜひバーチャルブースへお越しください」と案内し、ブースへのリンクを共有する。

### 参加者向け: バーチャルイベントへの参加を最大限活用する方法 {#best-practices-attendees}

* 参加者がソーシャルメディアでシェアしやすいよう案内・工夫する。
* イベント終了後にコンテンツを視聴・閲覧する方法を改めて案内する。
* イベントで使用するプラットフォームの操作方法をわかりやすく案内する。
* チャットルームや交流エリアでの表示仕様に合わせ、イベントプロフィールの名前の末尾に「- GitLab」または「- 肩書き」を追加する。プラットフォームで絵文字が使える場合（モバイルアプリがある場合に多い）は、キツネの絵文字や自分らしさが伝わる絵文字を添えてもよい。
* 設定可能な場合はバーチャルプロフィールに顔写真を追加する。人間味や親しみやすさが伝わる（顔写真の使用に抵抗がある場合は、代わりに会社ロゴのいずれかを使用してください）。

### 参加者／スタッフのベストプラクティス（バーチャルスポンサードカンファレンス）{#best-practices-attendees-staff}

* バーチャルカンファレンスの大きな利点の 1 つは、企業名や役職で参加者リストを検索できるケースが多いことです。特に営業担当者は、担当アカウントからの参加者を素早く見つけてつながる手段としてぜひ活用してください。ただし、何千人もの参加者に定型文を一斉送信しても好印象は得られず有意義な関係にもつながらないため、必ず相手に関連のある個別メッセージでアプローチしてください。
* 自分の担当領域に関連するセッションやチャットルーム、その他の交流スペースでの議論に積極的に参加してください。自社の登壇枠以外でもソートリーダーとしての存在感を示し、イベント全体で新たなつながりを築くきっかけになります。
* バーチャルイベントへの参加予定も、対面イベントへの出張と同じ重みで扱ってください。長時間のフライトが不要で静かな場所から通話に出られる柔軟性はありますが、対面イベントと同様にイベント対応へしっかり時間を割く必要があります。会期中はスケジュールの大半をブロックし、集中して参加・交流してください。

### パートナーのベストプラクティス {#best-practices-partners}

* バーチャルブース運営のベストプラクティス — 投資効果を最大化し、親しみやすく温かみのある交流を生み、最高の参加者体験を届けるための提案:
  * バーチャル特典、割引、またはプレゼント企画を必ず用意する。
  * 可能であれば 1 名以上のスタッフをブースに常駐させ、いつでも質問に答えられるようにする。
  * すぐに視聴できる動画や、要点がわかりやすくまとまったスライドデッキを用意しておく。
