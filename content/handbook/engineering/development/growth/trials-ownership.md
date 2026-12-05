---
title: トライアルのオーナーシップとコラボレーションのフレームワーク
description: "Growth と Fulfillment/Monetization にまたがるトライアル業務の概念的なオーナーシップモデルと意思決定フレームワーク"
upstream_path: /handbook/engineering/development/growth/trials-ownership/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-03T13:30:52-05:00"
translated_at: "2026-12-05T09:56:04+00:00"
translator: codex
stale: false
---

## 概要 {#overview}

このページでは、GitLab のトライアル業務について **誰が何を所有するか**、そして関係するチームがどのように協力するかを定義します。概念的なオーナーシップモデル（トライアル体験のどの部分について、どのチームが説明責任を負うか）と、CustomersDot のような共有コードベースにコントリビュートするための実践的な意思決定フレームワークの両方を扱います。

トライアルは常に複数のコードベース（GitLab と CustomersDot）にまたがり、複数の顧客状態（新規見込み客と既存の有料顧客）に対応してきました。長年にわたって変化してきたのは、*どのチームがどの部分を所有するか* です。また、ある時期には 1 つのチーム内に十分明確に収まっていたため、文書化されたモデルは不要でした。現在はそうではありません。オーナーシップは Growth と Fulfillment/Monetization に分かれ、トライアルのコードベースは Fulfillment/Monetization のもとに集約されつつあります。これにより、新規と既存のすべてのトライアルタイプが 1 か所にまとめられます。このページでは、その境界を明確にします。

このフレームワークは、CustomersDot でのトライアル業務において Growth の自立性を実現する取り組みを基盤としています（[エピック #20063](https://gitlab.com/groups/gitlab-org/-/epics/20063)を参照）。その目標は、Growth が所有するトライアルのエントリーポイントで迅速に動けるようにする一方で、Fulfillment/Monetization が基盤となるトライアルコードベース、請求、プロビジョニングインフラストラクチャを所有し、維持することです。

## 概念的なオーナーシップモデル {#conceptual-ownership-model}

オーナーシップは、単一のリポジトリに沿ってではなく、**チームが何について説明責任を負うか** に沿って分割されます。オーナーシップは、トライアル体験の *レイヤー*（エントリーポイントかコードベースか）と、*顧客状態*（新規見込み客か既存の有料顧客か）という 2 つの観点で決まります。

### 中核原則: エントリーポイントとコードベース {#core-principle-entry-points-vs-codebase}

| 領域 | オーナー | 含まれるもの |
| --- | --- | --- |
| **トライアルのエントリーポイント** | Growth | ユーザーをトライアルに *参加させる* 接点。GitLab（アプリケーション）では、登録とトライアル申し込みフロー、リード獲得、プロダクト内のトライアル CTA とアップグレードプロンプト、トライアル関連の実験、オンボーディング、トライアル開始に関するメッセージング。CustomersDot では、**トライアルのエントリーエンドポイントとその基本的なコントローラー接続**、つまりトライアルリクエストを受け取り、基盤となるトライアルシステムに引き渡す薄いレイヤー。 |
| **トライアルコードベース** | Fulfillment / Monetization | トライアルの開始後にそれを *実行する*、エントリーレイヤーより深いすべてのもの。トライアル作成、エンタイトルメント、トライアルの状態とライフサイクル、プロビジョニング、請求統合、すべてのトライアルタイプを支える共有 CustomersDot サービスとデータ。 |

Growth は、トライアルを開始する薄い CustomersDot エントリーレイヤーを含め、**関心をトライアル開始につなげること** に説明責任を負います。Fulfillment/Monetization は、トライアル開始後に **トライアルが実際に機能すること**、すなわちエントリーポイントの背後にあるプロビジョニング、エンタイトルメント、請求、ライフサイクルのシステムと、そのコードの長期的な健全性に説明責任を負います。

CustomersDot 内の境界線は深さです。Growth はトライアルの **エントリーエンドポイントと基本コントローラー** を所有します。リクエストがトライアル作成、プロビジョニング、エンタイトルメント、請求、共有サービスのいずれかに入った時点から、Fulfillment/Monetization の所有になります。変更が境界線のどちら側にあるか判断に迷う場合は、以下の [意思決定フレームワーク](#decision-framework)を使用してください。

このオーナーシップの分割は、エントリーレイヤーを *構築すること* に適用されます。**Growth が構築または変更する可能性がある薄いエントリーレイヤーを含め、CustomersDot 全体の運用サポート、インシデント、オンコールは Fulfillment/Monetization が引き続き担当します**（[エンジニアリングエクセレンスと継続的な保守のオーナーシップ](#engineering-excellence-and-sustaining-ownership)を参照）。

より深いトライアルコードベースを Fulfillment/Monetization のもとに集約することで、オーナーシップを複数のチームに分散させるのではなく、新規見込み客向けトライアル、有料顧客向けのアドオン／拡張トライアル、将来のあらゆるトライアルのバリエーションを含む、すべてのトライアルタイプの *実装* を 1 つのチームが所有します。特にトライアルの *エンタイトルメント* は、すべてのトライアルのエンタイトルメントを支援する Fulfillment の Entitlements 領域に属します。

### 顧客状態: 新規見込み客と既存の有料顧客 {#customer-state-new-prospect-vs-existing-paid-customer}

トライアルは 2 つの異なる顧客状態に対応し、歴史的にはそれが Growth と Fulfillment の業務を分ける境界線でした。

- **新規見込み客向けトライアル** — まだ有料顧客ではないユーザーや組織が、トライアルを通じて GitLab を評価します。Growth はエントリーポイント（獲得、申し込み、アクティベーション、有料プランへの転換）を所有します。トライアルをプロビジョニングして実行するトライアルコードベースは、Fulfillment/Monetization が所有します。
- **既存の有料顧客向けトライアル** — 既存の有料顧客が、アドオン、上位ティア、追加機能を試用します（たとえば、有効なサブスクリプションに加えて機能を試用する場合）。ここでのエントリーポイントは、プロダクト内の拡張やアップグレードの接点に近くなります。プロビジョニング、エンタイトルメント、請求への影響は Fulfillment/Monetization が所有します。

両方の状態に共通するルールは、**Growth がトライアルを開始するエントリーポイントを所有し、Fulfillment/Monetization がそれを実現するコードベースを所有する** ことです。

### エンジニアリングエクセレンスと継続的な保守のオーナーシップ {#engineering-excellence-and-sustaining-ownership}

ユーザー向けの機能ではないものの、トライアルシステムを健全に保つ業務、すなわちトライアルコードベース内の **可観測性、監視、パフォーマンス改善、信頼性、技術的負債、リファクタリング** は、コードベースオーナーである **Fulfillment/Monetization** が所有します。これは、そのコードに最後に機能をリリースしたチームに関係なく適用されます。

{{% alert title="サポートとオンコールは Fulfillment が引き続き担当します" color="warning" %}}
**Growth が作成または変更した場合でも、薄いトライアルエントリーレイヤーを含め、CustomersDot のすべての運用サポート、インシデント、オンコールは Fulfillment/Monetization が引き続き担当します。** エントリーレイヤーのコードにコントリビュートしても、CustomersDot のサポート負担が Growth に移ることはありません。これにより、有料顧客を支える本番システムの責任が分断されることを避け、CustomersDot のオンコールとインシデント対応を単一のオーナーのもとに維持します。
{{% /alert %}}

実際には、以下のようになります。

- Fulfillment/Monetization は、トライアルのエントリーエンドポイントと基本コントローラーを含む、CustomersDot のトライアルコードベース全体の運用可能性と長期的な保守性（計測、アラート、ダッシュボード、パフォーマンス、インシデント対応、オンコール）に対する DRI です。
- エントリーレイヤーを含め、CustomersDot のあらゆる部分に関するサポート Issue、バグレポート、インシデントは、Fulfillment/Monetization がトリアージして所有します。Growth は依頼された場合にエントリーレイヤーの詳細について支援しますが、サポート DRI ではありません。
- Growth は、所有するエントリーポイントの **プロダクトアナリティクスと実験トラッキング** を計測します。これらのイベントが共有コードから発生する場合でも同様です。Growth は配置とレビューについて Fulfillment/Monetization と調整します。
- Growth がトライアルコードベースに機能をコントリビュートすると、Fulfillment/Monetization がそのコードの継続的な保守とサポートのオーナーシップを引き継ぎます（以下の意思決定フレームワークを参照）。そのため、Growth のコントリビューションは、コードベースオーナーの品質、テスト、可観測性の基準を満たす必要があります。

### トライアルリクエストのライフサイクル: 各段階のオーナー {#trial-request-lifecycle-who-owns-each-hop}

このモデルを適用する最も明確な方法は、トライアルリクエストを最初から最後までたどることです。オーナーシップは、コードが存在する **リポジトリではなく**、各ステップの **機能**（トライアルの開始か実現か）に従います。判断に役立つ目印は、*トライアルを開始するための GitLab から CustomersDot への* アウトバウンド呼び出しは Growth のエントリーポイントである一方、*結果をプロビジョニングするための CustomersDot から GitLab への* インバウンド呼び出しは、そのプロビジョニングコードが GitLab 内で実行される場合でも Fulfillment/Monetization に属することです。

| # | トライアルフローのステップ | コードが実行される場所 | オーナー |
| --- | --- | --- | --- |
| 1 | トライアル UI/UX — トライアルフォーム、CTA、アップグレードプロンプト、オンボーディング | GitLab | **Growth** |
| 2 | GitLab から CustomersDot へ送信するトライアル申請の構築と送信 | GitLab | **Growth** |
| 3 | CustomersDot のトライアルエントリーエンドポイントと基本コントローラーで申請を受信（最初の申請処理とルーティングを作成／変更） | CustomersDot | **Growth** |
| 4 | エントリーポイントの背後にあるトライアル作成、適格性の適用、エンタイトルメントの付与、プロビジョニングロジック | CustomersDot | **Fulfillment/Monetization** |
| 5 | トライアルの請求、サブスクリプション、ライフサイクル処理 | CustomersDot | **Fulfillment/Monetization** |
| 6 | GitLab に戻り、名前空間、ライセンス、プラン／アドオンの状態を更新するプロビジョニング | GitLab | **Fulfillment/Monetization** |
| 7 | フロー全体の運用可能性とサポート — 監視、アラート、インシデント、オンコール（GitLab のエントリーレイヤーを除く） | GitLab + CustomersDot | **Fulfillment/Monetization** |

要約すると、**Growth は UI/UX と、CustomersDot にトライアルを送信する行為（ステップ 1～3）を所有します。Fulfillment/Monetization は、申請によって発生するすべての処理、すなわち作成、エンタイトルメント、請求、GitLab の名前空間／ライセンスを更新するプロビジョニングコールバック（ステップ 4～6）に加え、そのすべてのサポート（ステップ 7）を所有します。**

オーナーシップの判断と従うべきステップを組み合わせたエンドツーエンドの実例については、以下の [実例](#worked-examples)を参照してください。

## 意思決定フレームワーク {#decision-framework}

上記の概念的なオーナーシップモデルは、*説明責任* を定義します。この意思決定フレームワークは、**共有コードベースへのコントリビューション**（主に CustomersDot）における実践的な適用方法です。Growth が直接コントリビュートできる場合と、コードベースオーナーである Fulfillment/Monetization に関与を求める必要がある場合を示します。Growth が直接コントリビュートする場合でも、マージされたコードの継続的な保守のオーナーシップは Fulfillment/Monetization に残ります。

### Growth が独立してコントリビュートする {#growth-contributes-independently}

Growth のチームメンバーは、**トライアルのエントリーレイヤー**、すなわち GitLab アプリケーションのトライアル接点と、CustomersDot の薄いトライアルエントリーエンドポイントおよび基本コントローラーに限定され、プロビジョニング、エンタイトルメント、請求、共有システムに及ばない変更に直接コントリビュートできます。

**Growth が所有する変更の例:**

1. **トライアルのエントリーエンドポイントと基本コントローラー**: プロビジョニング、エンタイトルメント、請求の動作を変更しない限り、トライアルリクエストを受信してルーティングする CustomersDot のエンドポイントと基本コントローラーに対する変更
1. **トライアル開始時の適格性チェック**: ダウンストリームでのエンタイトルメント付与方法とは別に、エントリーポイントでトライアルを *開始できる* 対象を制限するエントリーレベルのゲート（たとえば、ドメイン制限、ユーザー属性、地域制限）
1. **トライアル UX とエントリーフロー**: トライアル申し込みフロー、オンボーディング体験、トライアルから有料プランへの転換の接点
1. **トライアルのトラッキングとアナリティクス**: トライアル開始時と転換時の動作に関する計測、アナリティクスイベント、実験トラッキング
1. **トライアル開始時のメッセージング**: トライアル開始に関連するコピー、メールテンプレート、アプリ内メッセージング
1. **トライアルのフィーチャーフラグ**: トライアルのエントリーポイント機能や実験を制御するフィーチャーフラグ

変更がエントリーレイヤーから始まっても、より深い動作が必要な場合（たとえば、プロビジョニングで適用する必要がある新しい適格性ルールや、トライアルのプロビジョニング方法に影響する期間変更）は、コードベースオーナーの領域に入ります。[コードベースオーナーに関与を求める](#engage-the-codebase-owner-fulfillmentmonetization)を参照してください。

**独立したコントリビューションのプロセス:**

1. 標準の GitLab [コントリビューションガイドライン](../../workflow/code-review/)に従う
2. 適切なラベルを適用する: `devops::growth`、`group::activation`（または関連する Growth グループ）、`CustomersDot`
3. 周知のため [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment)で Fulfillment/Monetization に通知する
4. CustomersDot のコードベースに触れる場合、コードレビューに Fulfillment/Monetization のメンテナーを含める

### コードベースオーナー（Fulfillment/Monetization）に関与を求める {#engage-the-codebase-owner-fulfillmentmonetization}

Growth は、請求、サブスクリプション、プロビジョニングインフラストラクチャ、または有料顧客に影響する共有システムに関する変更について、Fulfillment/Monetization のトライアルコードベースオーナーに関与を求める必要があります。

{{% alert title="チーム名に関する注記" color="info" %}}
このページでは、一元化されたオーナーシップモデルを反映し、トライアルコードベースオーナーを **Fulfillment/Monetization** と表記します。現在この業務を行うのは、[Fulfillment セクション](../fulfillment/#teams)の Entitlements グループ（旧 Provision チーム）です。
{{% /alert %}}

**コードベースオーナーが所有する変更の例:**

1. **請求統合**: Zuora 統合、決済処理、請求書生成に対するあらゆる変更
1. **サブスクリプションのプロビジョニング**: サブスクリプションの作成、アクティベーション、管理方法の変更
1. **ライセンス生成**: ライセンスキーの生成、検証、配布に対する変更
1. **Zuora 統合**: Zuora API 呼び出し、データ同期、請求ワークフローに関するあらゆる業務
1. **共有インフラストラクチャ**: データベーススキーマ変更、複数システムで使用される API エンドポイント、CustomersDot の中核サービス
1. **コンプライアンスとセキュリティ**: PCI コンプライアンス、データプライバシー、セキュリティコントロールに影響する変更

**Fulfillment/Monetization に関与を求めるプロセス:**

1. 適切な受付テンプレートを使用し、[fulfillment-meta](https://gitlab.com/gitlab-org/fulfillment-meta)プロジェクトで Issue を作成する
2. [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment)で連絡し、リクエストについて話し合う
3. アプローチとタイムラインを合わせるため、必要に応じて同期ミーティングを設定する
4. コードベースオーナーの [プロジェクト管理プロセス](../fulfillment-monetization/#project-management-process)に従う
5. DRI として Fulfillment/Monetization のチームメンバーと実装について協力する

### 判断と相談 {#judgment-call--consultation}

変更が Growth の領域に属するか、Fulfillment/Monetization の関与が必要か判断に迷う場合は、相談するほうを選びます。以下の要素を検討してください。

**以下の場合は Fulfillment/Monetization に相談する:**

1. 変更が請求の正確性や収益認識に影響する可能性がある
1. 変更の「影響範囲」（影響を受けるユーザー／システムの数）が不明である
1. 変更にプロビジョニング、ライセンス、請求に固有のドメイン知識が含まれる
1. 変更が有料顧客や本番システムに影響する可能性がある
1. 変更が共有コードパスやインフラストラクチャを変更する

**相談方法:**

1. Issue のリンクと簡単な説明を [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment)に投稿する
2. 関連する Fulfillment/Monetization のチームメンバー（その領域に詳しい PM、EM、エンジニア）をタグ付けする
3. アプローチについて話し合うため、必要に応じて短時間の同期ミーティングをリクエストする
4. 今後の参考のため、決定を Issue に記録する

## エスカレーション経路 {#escalation-paths}

優先順位の競合が発生した場合や、Growth がコードベースオーナーの現在のキャパシティを超える速度で進める必要がある場合は、以下のエスカレーション経路を使用します。

### レベル 1: 直接コントリビューション {#level-1-direct-contribution}

**使用する状況:** Growth に変更を実装する能力はあるものの、コードベースオーナーのレビューと承認が必要な場合。

**プロセス:**

1. Growth が CustomersDot のコントリビューションガイドラインに従って変更を実装する
2. Fulfillment/Monetization のメンテナーにレビューをリクエストする
3. フィードバックに対応し、必要に応じてイテレーションを行う
4. Fulfillment/Monetization が正確性と潜在的な影響についてレビューする
5. コードベースオーナーの承認を得てマージする

**タイムライン:** 複雑さに応じて通常 1～2 マイルストーン

### レベル 2: リーダーシップレベルでの優先順位の見直し {#level-2-leadership-level-reprioritization}

**使用する状況:** 業務に Fulfillment/Monetization による実装が必要だが、キャパシティや競合する優先事項によってブロックされている場合。

**プロセス:**

1. Growth PM が Growth Product Director にエスカレーションする
2. Growth Director が Fulfillment Product Director と優先順位について話し合う
3. ビジネスへの影響と緊急性を共同で評価する
4. Director レベルで優先順位の見直しを決定する
5. Fulfillment/Monetization がマイルストーン計画を適宜調整する

**タイムライン:** 通常、計画に 1 マイルストーン + 実装時間が必要

### レベル 3: リソース配分の調整 {#level-3-resource-allocation-adjustments}

**使用する状況:** 継続的なキャパシティ制約により、チーム構成や責任の構造的な変更が必要な場合。

**プロセス:**

1. Director が継続的なキャパシティギャップを特定する
2. 一時的なチームメンバーの貸し出し、採用、組織再編という選択肢を評価する
3. 部門横断的なリソース配分が必要な場合は VP レベルにエスカレーションする
4. 合意したリソース調整を実施する
5. 新しい責任と引き継ぎを文書化する

**タイムライン:** 構造変更には通常 1～2 四半期

## コラボレーションプロセス {#collaboration-process}

### コミュニケーションチャンネル {#communication-channels}

1. **主要な Slack チャンネル:**
   - [#s_growth](https://gitlab.slack.com/channels/s_growth) - Growth チームのチャンネル
   - [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment) - Fulfillment/Monetization チームのチャンネル
   - 質問、コラボレーションのリクエスト、ステータス更新にはこれらのチャンネルを使用する

2. **Issue トラッキング:**
   - Growth の Issue: `devops::growth` ラベルが付いた [gitlab-org/gitlab](https://gitlab.com/gitlab-org/gitlab)
   - Fulfillment/Monetization の Issue: [gitlab-org/fulfillment-meta](https://gitlab.com/gitlab-org/fulfillment-meta)
   - CustomersDot の Issue: [gitlab-org/customers-gitlab-com](https://gitlab.com/gitlab-org/customers-gitlab-com)

### 定期的な連携 {#regular-touchpoints}

Growth と Fulfillment/Monetization の各チームは、以下を通じて定期的なコミュニケーションを維持する必要があります。

1. 共有 Slack チャンネルでの非同期更新
2. 関連する Issue とマージリクエストでのメンション
3. 四半期ごとの計画調整セッション
4. 複雑な取り組みのため、必要に応じて行う同期ミーティング

### コードレビュープロセス {#code-review-process}

1. GitLab の SOX コンプライアンスで求められる[コードレビュー](https://gitlab.com/gitlab-com/rnd-compliance/-/wikis/IT-General-Controls/CDot-GitLab-Project#cdotpc2-change-approval)の要件に従う。現時点では、CustomersDot の変更には、コードベースオーナーである Fulfillment/Monetization のメンテナーによるレビューが必要
2. Growth のエンジニアは、影響を受ける領域に詳しい Fulfillment/Monetization のチームメンバーにレビューをリクエストする必要がある
3. Fulfillment/Monetization は迅速なレビュー（標準的な変更は営業日の 24 時間以内）を約束する
4. 緊急の変更では、レビューを迅速化するため [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment)で調整する

## 実例 {#worked-examples}

以下の例では、**オーナーシップの判断**（[ライフサイクルのステップ](#trial-request-lifecycle-who-owns-each-hop)に対応）と **実際に行うこと** を組み合わせています。エンジニアリングとプロダクトの両方の意思決定を扱います。これらをパターンとして使用してください。新しい状況に明確に当てはまらない場合は、ライフサイクルの表と [意思決定フレームワーク](#decision-framework)に戻ってください。

### Growth が独立してコントリビュートする（エントリーレイヤー、ステップ 1～3） {#growth-contributes-independently-entry-layer-steps-13}

これらはエントリーレイヤーに限定され、プロビジョニング、エンタイトルメント、請求を変更しないため、Growth の領域にとどまります。

**トライアル期間または開始時の適格性に関する実験** — たとえば、あるセグメントで 30→60 日のトライアルをテストしたり、エントリーポイントで企業規模に応じてトライアルを *開始できる* 対象を制限したりする場合。

- **オーナー:** Growth（ステップ 1～3）。*注意事項:* 期間または適格性ルールを **プロビジョニング／エンタイトルメント中に適用する** 必要がある場合、その適用はステップ 4 です → Fulfillment/Monetization に関与を求めます。セールス／リードのルーティングに影響する可能性がある適格性は判断が必要です。最初に相談してください（以下を参照）。
- **行うこと:** 実験計画を含む Issue を作成 → エントリーレイヤーの変更とアナリティクスを実装 → 周知のため [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment)に投稿 → CustomersDot の変更について Fulfillment/Monetization のメンテナーにレビューをリクエスト → デプロイして監視。

**トライアルフォームにフィールドを追加し、CustomersDot に渡す。**

- **オーナー:** Growth — GitLab UI + 送信ペイロード（ステップ 1～2）と、それを受け入れる CustomersDot のエントリーエンドポイント／コントローラー（ステップ 3）。フィールドが *トライアルのプロビジョニングまたはエンタイトルメントの方法を変更する* 必要がある場合はステップ 4 が関係します → Fulfillment/Monetization に関与を求めます。
- **行うこと:** フォームと送信の変更を実装 → フィールドを受け入れるようエントリーコントローラーを拡張 → メンテナーにレビューをリクエスト → プロビジョニングに影響する場合、ステップ 4 を調整するため fulfillment-meta Issue を作成。

**トライアル開始時と転換時にアナリティクス／実験トラッキングを追加する。**

- **オーナー:** Growth — 共有コードからイベントが発生する場合でも、所有するエントリーポイントのプロダクトアナリティクス（ステップ 1～3）。
- **行うこと:** GitLab の計測ガイドラインに従ってイベントを実装 → 共有コードに触れる箇所について Fulfillment/Monetization と配置／レビューを調整 → 標準のメンテナーレビュー → イベントが正しく発生することを検証。

### Fulfillment/Monetization に関与を求める（コードベース、ステップ 4～6） {#engage-fulfillmentmonetization-codebase-steps-46}

これらはプロビジョニング、エンタイトルメント、請求、または GitLab へのプロビジョニングコールバックに触れるため、コードベースオーナーが必要です。

**トライアルから有料プランへの転換／サブスクリプション作成フロー。**

- **オーナー:** Fulfillment/Monetization（ステップ 4～5）。サブスクリプション作成と請求に触れ、収益認識に影響する可能性があります。
- **行うこと:** [fulfillment-meta](https://gitlab.com/gitlab-org/fulfillment-meta)で Issue を作成 → Fulfillment/Monetization の PM + エンジニアと同期 → 設計に協力 → Fulfillment が実装または綿密にレビュー → 共同テスト → 調整されたデプロイ。

**トライアルの名前空間に申請後、正しいアドオン／ティアが設定されない、またはライセンス／シート数やサブスクリプションレコードが誤っている。**

- **オーナー:** Fulfillment/Monetization — GitLab へのプロビジョニングコールバック（ステップ 6）とエンタイトルメント／請求ロジック（ステップ 4～5）は、ステップ 6 が GitLab リポジトリで実行される場合でも完全に所有します。
- **行うこと:** Fulfillment/Monetization をコードベース + サポート DRI として割り当て → 問題が引き渡し部分（ステップ 3↔4 の境界）で発生している場合、Growth がエントリーレイヤー／申請のコンテキストを提供。

### 共有業務 — 境界に沿って分割する {#shared-work--split-along-the-boundary}

**既存の有料顧客が、プロダクト内からアドオンまたは上位ティアを試用する。**

- **オーナー:** 共有。Growth はアドオントライアルを開始するプロダクト内の拡張／アップグレードの接点（エントリーポイント、ステップ 1～3）を所有し、Fulfillment/Monetization はその付与に関するエンタイトルメント、プロビジョニング、請求（ステップ 4～6）を所有します。これは、モデルにおける既存の有料顧客の状態です。
- **行うこと:** Growth がエントリーポイント／CTA を実装して計測 → エンタイトルメントとプロビジョニングについて Fulfillment/Monetization に関与を求める → **申請データの受け渡し仕様**（トライアルのエンタイトルメントを付与、追跡、失効する方法）について合意 → 共同レビュー → 調整されたデプロイ。

**新しいエントリー体験と新しいプロビジョニングの両方を備えた新しいトライアルタイプ。**

- **オーナー:** 共有 — 業務を分割します。Growth がエントリーポイント（ステップ 1～3）のスコープを定め、Fulfillment/Monetization が作成／エンタイトルメント／プロビジョニング（ステップ 4～6）のスコープを定めます。
- **行うこと:** 2 つの部分の間の申請データの受け渡し仕様について事前に合意 → 両方のバックログにまたがるリンクされた Issue として追跡 → エントリーポイントの変更は通常プロビジョニング側に依存するため、マイルストーンを調整。

### 判断が必要 — 最初に相談する {#judgment-call--consult-first}

**セールスワークフローやリードのルーティングに影響する可能性があるエントリーレイヤーの適格性** — たとえば、大企業のトライアルを制限し、直接的なセールス対応を促す場合。

- **オーナー:** Growth のエントリーポイントに関する事項ですが、ダウンストリームへの影響があります → 構築前に Fulfillment/Monetization（およびセールスのステークホルダー）に相談します。
- **行うこと:** 提案を [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment)に投稿 → Fulfillment/Monetization の PM をタグ付け → 影響について短時間の同期ミーティング → 決定を Issue に文書化し、その結果に基づいて進める。

### Fulfillment/Monetization が全面的に所有する（継続的な保守 + サポート、ステップ 7） {#fulfillmentmonetization-owns-outright-sustaining--support-step-7}

**CustomersDot のトライアルエンドポイントで障害が発生している／遅い／アラートが不足している。**

- **オーナー:** Fulfillment/Monetization — **Growth が作成したエントリーエンドポイントを含む** トライアルコードベースの可観測性、パフォーマンス、インシデント、オンコール（ステップ 7）。エントリーレイヤーのコードにコントリビュートしても、サポート負担は Growth に移りません。
- **行うこと:** Fulfillment/Monetization がインシデントと運用可能性の修正を所有し、計測／パフォーマンス業務のスコープを定める → Growth はエントリーポイントのコンテキストやアナリティクスのニーズを共有し、依頼に応じてエントリーレイヤーの詳細を支援 → Fulfillment が実装し、作成されたアラート／ダッシュボードを所有。

**顧客から報告されたトライアルの問題**（プロビジョニングされない、エンタイトルメントが誤っている、請求の問題）。

- **オーナー:** エントリーポイントを構築したチームに関係なく、CustomersDot のサポート DRI である Fulfillment/Monetization。
- **行うこと:** Fulfillment/Monetization でトリアージ → 根本原因がエントリーレイヤー（ステップ 1～3）にある場合にのみ Growth を関与させる。

## リソース {#resources}

### 関連ドキュメント {#related-documentation}

- [Fulfillment セクションのハンドブック](../fulfillment/#teams) - Entitlements グループ（旧 Provision）
- [Growth チームのハンドブック](./) - Growth チームのプロセスと実験ガイドライン
- [Growth の実験ガイドライン](./experimentation/) - Growth が実験を実施する方法
- [Fulfillment のプロジェクト管理プロセス](../fulfillment-monetization/#project-management-process) - Fulfillment の受付と計画
- [Growth-Feature Product Owner のコラボレーションプロセス](../../../product/groups/growth/#collaboration-process-with-other-product-teams) - Growth の一般的なコラボレーションモデル

### 技術リソース {#technical-resources}

- [CustomersDot リポジトリ](https://gitlab.com/gitlab-org/customers-gitlab-com) - CustomersDot の主要コードベース
- [CustomersDot アーキテクチャドキュメント](https://gitlab.com/gitlab-org/customers-gitlab-com/-/tree/main/doc) - 技術ドキュメント
- [Provision Tracking System の監視](https://gitlab.com/gitlab-org/customers-gitlab-com/-/blob/main/doc/provision_tracking_system/failure_monitoring.md) - PTS 監視ガイド

### 主な連絡先 {#key-contacts}

- **Growth Product Director:** [Growth チームのハンドブック](./#leadership)を参照
- **Growth Engineering Director:** [Growth チームのハンドブック](./#leadership)を参照
- **Trial Codebase Engineering Manager（Fulfillment/Monetization）:** [Fulfillment のチーム](../fulfillment/#teams)の Entitlements グループを参照
- **Fulfillment/Monetization Product Management:** [Fulfillment のチームの Entitlements](../fulfillment/#teams)と[共有のステーブルカウンターパート](../fulfillment-monetization/#stable-counterparts)を参照

## フィードバックとイテレーション {#feedback-and-iteration}

このフレームワークは生きたドキュメントです。私たちはコラボレーションから学びながら、これらのガイドラインをイテレーションして改善します。改善提案は、以下を通じて行えます。

1. [gitlab-org/fulfillment-meta](https://gitlab.com/gitlab-org/fulfillment-meta)の Issue
2. [#s_growth](https://gitlab.slack.com/channels/s_growth)または [#s_fulfillment](https://gitlab.slack.com/channels/s_fulfillment)でのディスカッション
3. Growth または Fulfillment/Monetization のリーダーシップへの直接的なフィードバック

GitLab のイテレーションのバリューに従い、各チームがこのフレームワークを試し、フィードバックを集め、実際の経験に基づいて改善を提案することを推奨します。
