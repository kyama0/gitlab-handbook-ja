---
title: GitLab Procurement チーム
upstream_path: /handbook/finance/procurement/
upstream_sha: "ab93800e4c241789ac67785899fa20ffa1eb0854"
translated_at: "2026-11-05T14:29:10.809889+00:00"
translator: claude
stale: false
lastmod: "2026-11-04T20:19:30+01:00"
---
<!-- markdownlint-disable MD051 -->
## 調達とは何か？ {#what-is-procurement}

Procurement チームは、GitLab と[サプライヤーとの取引の全過程](#vendor-lifecycle-management)を管理します。ベンダーの戦略的な審査と選定、取引条件の交渉、物品やサービスの購入から、契約更新や取引終了時のオフボーディングまでを担当します。

<a href="https://docs.google.com/presentation/d/1p4TVSjwa79zbVs-7iDZ3_YrR8WQgB7jC7ZC_iKyUq3Y/edit#slide=id.g127b84edaab_0_0"><img src="/images/finance/procurement/process2.png" alt="調達プロセス"></a>

### Procurement チームの担当分け {#procurement-team-alignment}

年間支出額が 25,000 米ドルを超える場合の部門別担当者は次のとおりです。

- Marketing - Ashley Abbate
- Sales - Ashley Abbate
- Product - Adrienne Ruhaak
- Engineering - Adrienne Ruhaak
- People - Adrienne Ruhaak
- Finance - Adrienne Ruhaak
- Legal - Adrienne Ruhaak
- 全部門共通（支出額が 25,000 米ドル未満の場合） - Dasha Yarmusik
- 個人用ソフトウェアの購入 - Anam Shaikh

### 共通の目標 {#shared-goals}

Procurement は、上場企業である GitLab を支える部門横断チームです。次の 4 つの目標を掲げ、それぞれの指標で進捗を確認しています。

1. 事業部門の関係者と戦略的な協力関係を築く - 四半期ごとに会議を開き、外部との新規取引や契約更新に伴う支出と、サプライヤー管理の改善機会を確認します
    - 指標：サプライヤーの区分
1. 年間のコスト増を抑え、前年に比べてコストを削減する
    - 指標：**コスト増の回避（ソフトセービング）** は、提示された値上げ幅を抑えた分や、新規購入時の交渉で節約した分を指します。**前年比のコスト削減（ハードセービング）** は前年からの費用の減少分で、契約更新時に限って計上します。単価の引き下げ、ユーザー数の削減、サービス内容や対象範囲の縮小などによる削減が該当します
1. [サードパーティリスクを管理し](#third-party-risk-management)、GitLab のリスクを最小限に抑えながら最良の取引条件を確保する
    - 指標：四半期ごとの取引中のベンダー数と新規ベンダー数。内部監査と外部監査を通じて報告し、推移を確認します
1. 責任ある調達・購入を行い、サプライヤーの多様性を確保する - Zip と Coupa でのオンボーディングと購入の手続きを通じて管理します
    - 指標：[Zip SLA](#review-steps-timeline-and-considerations)と多様なサプライヤー

### ベンダーライフサイクル管理 {#vendor-lifecycle-management}

Procurement チームには、最初の選定や契約から定期的なレビュー、契約更新、取引終了まで、GitLab との取引期間を通じてサプライヤーを管理する手順を整える責任があります。

#### 1. RFP とベンダー選定 {#1-rfp-and-vendor-selection}

新たな支出が発生するとき、既存サービスのベンダーを変更するとき、既存契約について 3 年ごとに市場を調査するときは、担当の Procurement Category Manager が例外を承認した場合を除き、[RFP とベンダー選定の手順](https://internal.gitlab.com/handbook/finance/procurement/)に従ってください。GitLab に最適なパートナーを最良の取引条件で選ぶためです。新規・既存のベンダーを問わず、口頭で条件に合意したり契約を締結したりする前に、この手続きを完了する必要があります。

- [社内ハンドブック](https://internal.gitlab.com/handbook/finance/procurement/)に記載の RFP 手順に従ってください。簡易入札から 5 社以上のベンダーが参加する Procurement 主導の本格的な RFP まで、規模に応じた資料とテンプレートを用意しています。RFP を実施する際は、担当の Procurement Category Manager に必ず知らせてください。手続きの支援や質問への回答を依頼できます。
  - このプロセスの一環として、[RFP インテークテンプレート](https://gitlab.com/gitlab-com/Finance-Division/procurement-team/procurement/-/issues/new#)で Issue を作成し、[Category Manager](#procurement-team-alignment)をタグ付けしてください。

GitLab の業務上の要件の詳細や機密情報を共有する前に、候補のベンダーから[相互秘密保持契約書](/handbook/legal/nda/#)を入手してください。署名権限については[署名権限マトリックス](https://internal.gitlab.com/handbook/company/authorization-matrix/)を参照してください。

すべてのベンダーは[GitLab パートナー倫理規範](/handbook/legal/partner-code-of-ethics/)を守る必要があります。GitLab と取引するには、この規範の遵守を契約で約束することが必須です。（イベント関連の契約では、ベンダーがサービスを提供する場合を除き、通常この取り決めは不要です）

#### 2. 交渉、プライバシー、セキュリティ、コンプライアンスレビュー {#2-negotiation-privacy-security-and-compliance-review}

支出額に応じて、Procurement が契約の価格と取引条件の交渉を支援または主導します。

ベンダーと共有するデータの種類によっては、Privacy と Security がベンダーの審査を完了する必要があります。また、提供されるサービスの性質や、第三者からそのベンダーを推薦されたかどうかによっては、Ethics and Compliance チームによる腐敗・贈収賄防止の審査が必要です。審査の結果、同チームがリスク軽減のための追加措置を推奨する場合もあります。

これらの要件と手順の詳細については、[レビュー手順、スケジュール、考慮事項のセクション](#review-steps-timeline-and-considerations)をご参照ください。

#### 3. 契約締結 {#3-contracting}

コンプライアンス上、ベンダーとの業務にはすべて契約の締結が必要です。契約を締結するまで作業を始めてはいけません。契約には [NDA](/handbook/legal/nda/#)、サービス基本契約書、業務範囲記述書などが含まれます。契約手続きは Legal チームが支援します。詳しくは [Legal のレビュー手順](#4a-legal-review-3-to-21-days)を参照してください。

GitLab を代表して契約書に署名できるチームメンバーはごく少数です。詳しくは[権限マトリックス](https://internal.gitlab.com/handbook/company/authorization-matrix/)を参照してください。

#### 4. ベンダーのオンボーディング {#4-vendor-onboarding}

GitLab がベンダーに支払うには、ベンダー自身が GitLab のシステムでオンボーディングを完了する必要があります。詳しくは[新規サプライヤーのオンボーディング](#2b-new-supplier-onboarding-2-3-days-if-required)を参照してください。

#### 5. 定期ベンダーレビューと管理 {#5-recurring-vendor-reviews-and-management}

四半期ごとの「Quarterly Procurement & Business Spotlights」で、Procurement チームと一緒に、今後の契約更新や解約の予定、新たな支出を伴うプロジェクトを確認します。また、[ベンダーの区分](https://docs.google.com/spreadsheets/d/1tgNYN15VcHwNCeM6_D3ligLiJdYlesvsq3TNEG0VRBI/edit?usp=sharing)が Strategic、Niche、Commodity、Transactional のどれに当たるかを確認します。

サプライヤーの区分がわかると、契約更新、RFP の実施、定期的なビジネスレビュー、継続的な改善計画の策定など、適切な管理方法を判断しやすくなります。

ベンダーとビジネスレビューを行う際は、次の点を話し合うことをお勧めします。

- 契約の成功基準
- うまくいっていること
- 改善できること
- 現在の問題点と期待する是正措置
- 契約とその利用状況の概要

##### ベンダーとの契約更新 {#vendor-renewals}

Procurement チームは四半期ごとに各部門の関係者と会議を開き、その時点から 12 か月先までの契約更新予定を確認します。特に重視するのは直近の 2 四半期です。更新予定の一覧は Zip と Coupa から取得します。事業責任者と一緒に一覧を確認し、優先順位を決めてください。契約条件を確認し、次の点を判断する時間を十分に取れるよう、更新手続きは少なくとも更新日の 90 日前までに始めることをお勧めします。

- ベンダーに追加で求めるセキュリティ要件はあるか？
- ベンダーの初回オンボーディング以降、制裁スクリーニングツールの Risk Rate が制裁対象と一致する可能性を検出したことはあるか？
- 腐敗に関するリスクの状況に変化はあったか？
- 過去 3 年間でベンダーの価格に関する RFP が実施されたか？
- 解約や支出の削減を希望しているか？その場合、契約上、事前通知が必要か？
- 契約条件を変更したいか？

#### 6. キャンセル {#6-cancellation}

次の方法でキャンセル（解約や契約を更新しない場合を含む）の予定を把握します。

1. **自動通知：** 更新時期が近づくと、購入品目の DRI に通知が届きます
1. **Procurement 主導：** Procurement チームが四半期ごとの「Category Spotlight」会議で、更新が近づいている契約や現在の購入状況を確認します
1. **DRI 主導：** DRI やほかの関係者が、製品、イベント、サービスが不要になったと判断する場合があります

いずれの場合も、解約や契約の非更新など、キャンセルを希望する場合は次の手順に従ってください。

1. Zip の申請フォームに記入し、キャンセルする契約書の写しを添付して **解約・非更新リクエスト** を提出します。
1. Procurement と Legal は Zip で申請者と連携し、誰が、いつ、どのようにベンダーに通知するかを案内します。契約を更新しない場合は、通常、事業責任者が Legal の指示に従ってベンダーに通知します。
   - ベンダーとデータを共有している場合は、Security と Privacy にも情報を共有し、レビューに加わってもらいます。データの返却や削除に必要な対応を判断するためです。
1. ソフトウェアの利用終了など、一部のキャンセル申請では IT も Zip のワークフローに加わります。IT はアクセス権の解除やシステムのオフボーディングに必要な手順を特定し、実施します。これには Compass の [Tech Stack Update](https://app.serval.com/new-request)の手順で Remove a System リクエストを提出することも含まれます。
1. 必要に応じて、申請者と事業責任者の一方または両方が、チームメンバー全員または影響を受けるメンバーにキャンセルを知らせる計画を立て、実施する必要があります。

解約や契約の非更新を予定している場合は、Procurement がカテゴリー責任者や予算責任者と四半期ごとに開く「Category Spotlight」会議で Procurement に相談してください。Procurement は四半期ごとに、この会議で共有されたものを含め、把握しているすべてのキャンセル予定を Legal と確認し、通知要件が満たされているかを確かめます。その後、Procurement と Legal は事業責任者と協力して上記の手続きを完了します。四半期ごとの会議以外でキャンセルが決まった場合は、できるだけ早く担当の Procurement Category Manager に知らせ、上記の手続きを完了してください。

## 調達プロセス {#the-procurement-process}

物品やサービスの調達先として複数のサプライヤーを比較する場合や、GitLab を代表して[個人経費](/handbook/finance/expenses/)にも[例外リスト](#what-are-the-exceptions-to-the-po-policy)にも該当しない購入を行う場合は、購入や作業を始める前に必ず Procurement に相談してください。調達手続きは次のタイミングで開始してください。

1. 口頭かメールかを問わず、取引条件、法的条件、価格条件についてサプライヤーと合意する前
1. 新規取引や継続取引の契約書や見積書を受け取ったらすぐに
    - サプライヤーから契約を受け取った場合は、Procurement チームにレビューを依頼するとサプライヤーに伝えてください
1. 複数のサプライヤーを比較するときや [RFP プロセス](https://internal.gitlab.com/handbook/finance/procurement/)を開始するとき
1. いつ、何から始めるべきか迷ったら、Slack の #procurement チャンネルで @procurement_team をメンションし、支援を求めてください。担当の [Procurement Category Manager](#procurement-team-alignment)に直接連絡することもできます。

### 調達プロセスの開始方法 {#how-to-start-the-procurement-process}

調達手続きの大部分は調達システムの Zip で行います。Zip には [Okta のホームページ](https://gitlab.okta.com/app/UserHome#)からアクセスできます。アクセス権が必要な場合は[こちらから申請してください](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Individual_Bulk_Access_Request&_gl=1*bsfkbc*_ga*MzkwMDUyMjg5LjE2MzU3NzYxMDA.*_ga_ENFH3X7M5Y*MTY3NzYyMDEwMi4xMzkuMS4xNjc3NjIwOTc3LjAuMC4w)。

Zip のトレーニング資料については、[Zip エンドユーザーガイド](/handbook/business-technology/enterprise-applications/guides/zip-guide/)および [Zip リクエスト提出のヒント](/handbook/finance/procurement/tips-for-submitting-a-zip-request)ページをご参照ください。

購入内容によって、Procurement への依頼方法と調達手続きの始め方が異なります。

1. 次の場合は Zip リクエストを提出してください
   1. [既存ベンダーのサービス契約を更新するための購入申請](/handbook/business-technology/enterprise-applications/guides/zip-guide/#how-to-initiate-a-new-request)
   1. [**25,000 ドル未満** の新規支出の購入申請](/handbook/business-technology/enterprise-applications/guides/zip-guide/#how-to-initiate-a-new-request)
   1. [既存の発注書（PO）の変更申請](/handbook/business-technology/enterprise-applications/guides/zip-guide/#how-to-do-a-request-change)
   1. [デモやトライアルを含む 0 ドルの契約レビュー](/handbook/business-technology/enterprise-applications/guides/zip-guide/#how-to-request-a-signature-on-a-poc-agreement)
   1. パートナーへの収益の支払い
   1. [個人用ソフトウェア](/handbook/finance/procurement/individual-use-software/)
   1. [解約または非更新の通知](/handbook/finance/procurement/#6-cancellation)
1. 新規の支出、既存サービスのベンダー変更、またはサービスの契約更新を 3 年間続けた後の調達では、[RFP プロセス](https://internal.gitlab.com/handbook/finance/procurement/)に従ってください
   1. 250,000 ドル超：Procurement 主導の RFP。通常は 5 社以上が入札
   1. 100,000 ドル 〜 250,000 ドル：事業部門主導の RFP。2 〜 3 社の入札が必要
   1. 25,000 ドル 〜 100,000 ドル：事業部門主導の簡易入札。2 社の入札が必要
   1. 25,000 ドル未満：入札不要

### 外部就労者を採用する場合 {#hiring-a-contingent-worker}

外部就労者を採用する場合は、GitLab の[外部就労者ポリシー](/handbook/finance/procurement/contingent-worker-policy/)をお読みください。就労形態に応じた契約方法を幅広く説明しています。主な区分は、人員補充のための派遣スタッフ（派遣会社から一時的に受け入れる人材）、コンサルティングサービス（外部の専門サービス）、独立コントラクター（例外的な場合のみ）の 3 つです。各区分の特徴、契約期間の上限、国別の採用ガイドライン、コントラクターの契約延長手続き、身元調査の要件を詳しく確認できます。チームメンバーが就労形態を誤って分類するリスクを抑えながら、いつ、どのように外部就労者と契約すべきか判断するためのポリシーです。

注：Professional Services チームの下請業者には、Revenue Partner Payments の手順を使ってください。

### レビュー手順、スケジュール、考慮事項 {#review-steps-timeline-and-considerations}

購入申請の処理には 5 日から 3 週間以上かかる場合があります。レビューにかかる期間は、次のような要因で変わります。

1. ベンダーが新規か既存か
1. 交渉が必要かどうか
1. ベンダーと共有するデータの種類と、Security および Privacy によるレビューの要否
1. 契約の複雑さと GitLab の[ベンダー利用規約](/handbook/finance/procurement/vendor-guidelines/)との整合性
1. ベンダーの回答の速さと交渉に応じる姿勢

各レビューの承認までの目標期間を以下に示します。実際の期間は、前述の要因や申請者が提供した情報の正確さ、漏れの有無によって変わります。次の追加承認の条件に 1 つでも該当する場合は、関係する各チームがレビューを終えられるよう、余裕を持って Zip リクエストを提出してください。以下のスケジュールでは間に合わず、事業への影響を具体的かつ定量的に示せる場合は、[緊急リクエストの手順](#what-if-i-have-an-urgent-request)に従ってください。

#### 1. 制裁スクリーニング（Ethics & Compliance）：30 分 〜 3 日以上（必要な場合） {#1-sanctions-screening-ethics--compliance-30-minutes---3-days-if-required}

- ベンダーの完全な名称を Zip リクエストに使用してください。これが制裁スクリーニングツール Risk Rate での自動スクリーニングの基礎になります。不完全な名称（例：「Ernst and Young GmbH」ではなく「EY Germany」）は誤検知を引き起こし、不要な遅延につながる可能性があります。
- Risk Rate の照合で該当する制裁リストに一致するものがなく、かつベンダーの所在地が高リスク国でなければ、自動的に承認されます。一致する可能性を Risk Rate が検出した場合や、ベンダーの所在地が高リスク国の場合は、GitLab の Trade Compliance Counsel にエスカレーションし、個別に審査してもらう必要が生じることがあります。
- Trade Compliance Counsel が該当の有無をすばやく判断できるよう、Zip の該当欄にベンダーのウェブサイトまたは LinkedIn ページをあらかじめ入力してください。

#### 2.A. バイヤーレビュー（Procurement）：2 日 {#2a-buyer-review-procurement-2-days}

- リクエストを提出する際に適切な契約書類がアップロードされていることを確認してください
- 申請額が契約金額と一致し、正しい請求コードを選択していることを確認してください

#### 2.B. 新規サプライヤーのオンボーディング：2 〜 3 日以上（必要な場合） {#2b-new-supplier-onboarding-2-3-days-if-required}

- 所要日数はサプライヤーの対応の速さ次第です。
- Zip にサプライヤー情報を提出し、Procurement チームが Coupa にベンダーを登録すると、Coupa からサプライヤーにメールが届きます。支払いに必要な銀行口座情報と税務情報の入力を依頼するメールです。
- Procurement チームはこれらの情報を持っていないため、サプライヤーに代わって入力することはできません。代理で入力すると SOX コンプライアンスガイドラインに違反します。
- 2 日たっても登録が完了していない場合は、サプライヤーに直接メールを送り、できるだけ早く登録を済ませるよう依頼してください。メールの Cc には procurement@gitlab.com を入れてください。登録が完了するまで、契約のレビューも承認もできません。

#### 3.A. FP&A レビュー：2 日 {#3a-fpa-review-2-days}

- FP&A は初期レビューを担当し、申請額が予算内に収まっているか、Zip に入力した請求コードが正しいかを確認します。最終承認の準備が整った時点で Coupa に情報を送れるようにするためです。

#### 3.B. IT レビュー：2 日（新規ソフトウェアの購入またはコントラクターの場合） {#3b-it-review-2-days-if-purchasing-new-software-or-for-contractors}

- IT がレビューを完了できるよう、申請者は [IT 新規ソフトウェアアンケート](https://docs.google.com/spreadsheets/d/1SgyzxDDiTbig0VtZ5RPgX92U_VlQu1mq/edit?usp=sharing&ouid=115328509315203543998&rtpof=true&sd=true)への回答をベンダーに依頼し、回答を購入申請に添えて提出してください

#### 4.A. Legal レビュー：3 〜 21 日 {#4a-legal-review-3-to-21-days}

レビューから契約締結までの期間は、以下の条件によって変わります。契約ごとに事情が異なるため、SLA は目安としてお使いください。追加の条件や要件、リスクが判明した場合は、期間が延びることがあります。交渉を効率よく進めるには、GitLab の修正案やコメントにベンダーとその法務担当者が速やかに回答する必要があります。サプライヤーの回答が遅れれば、承認も遅れます。

**ベンダーの種類とレビュー時間**

- **既存ベンダーの更新またはアップセル：3 〜 5 日**
  - 既存ベンダーには、提供される製品やサービスに適用できる契約条件がすでにあるため、通常はレビューにかかる時間が大幅に短くなります。ただし、新しい製品やサービスを追加する場合は、既存契約を変更するために追加のやり取りが必要になることがあります。
  - :warning: 添付書類や変更契約書を含む契約条件の全文をアップロードするか、既存契約への直接リンクを提示する必要があります。今回の申請に適用される箇所も明記してください。たとえば「ベンダー XYZ との既存のサービス基本契約書（Zip req #67890）を参照してください。今回申請する新しいソフトウェアモジュールには変更契約書 #3 が適用されます」と記載します。「ベンダーとの既存契約が適用されます」とだけ書いたり、説明がなくても Legal が該当する条件を見つけられると決めつけたりしては**いけません**。

- **新規ベンダー：1 〜 3 週間以上**
  - 新規ベンダーの場合は、購入する製品やサービスの利用条件を GitLab が初めて取り決めるため、最も時間がかかります。
  - **契約書類はすべて英語の Word（.docx）形式で提出する必要があります。** PDF では修正箇所を効率よく記入できないため、Legal のレビューには使用できません。申請を提出する前に、ベンダーに Word 版を依頼してください。
  - 契約を締結できる条件に合意するまでの交渉には、詰めるべき細部や必要な修正の程度に応じて、1 週間から数か月かかることがあります。
  - ベンダーが [GitLab の標準条件](/handbook/finance/procurement/vendor-guidelines/vendor-agreement/)をすぐに受け入れない場合は、修正案のやり取りや交渉を重ねる必要が生じ、SLA の期間が延びることがあります。
  - Legal チームは、可能な限り、レビューを割り当てられてから少なくとも 5 営業日が経過した後にベンダーに修正案を返すことを目指しています。

**契約の種類**

- **ソフトウェア（SaaS およびオンプレミス）：** 最も厳密なレビューが必要です。GitLab の権利と義務が（i）提供されるソフトウェアに照らして妥当で、（ii）GitLab の契約基準と業界標準に沿っていることを確認します。
- **プロフェッショナルサービス・研修：** 知的財産権の帰属が GitLab の意図に沿っているか、GitLab が負う義務が妥当かを詳しく確認する必要があります。
- **マーケティング・イベント：** イベントやプログラムに応じて義務が標準化されているため、通常はレビューにかかる時間が最も短くなります。イベントによっては、不可抗力やキャンセル（違約金を含む）に関する交渉や、契約条件が申請した GitLab チームメンバーの要望に沿っているかの確認が必要です。
- **データ処理契約（DPA）/標準契約条項（SCC）：** サプライヤーと個人データを共有する場合や、サプライヤーが GitLab に代わって個人データにアクセスしたり収集したりする場合に必要です。DPA/SCC は通常、契約書に添付しますが、Privacy の判断で別途契約が必要になる場合もあります（後述のプライバシーレビューの手順を参照）。

*交渉や Security、Privacy、PeopleOps によるレビューは、購入申請が以下の基準を満たす場合に限り必要です。このうち 2 つ以上が必要な場合は、Legal のレビューと並行して、必要な手続きを同時に進めます。*

#### 4.B. 交渉：12 日 {#4b-negotiation-12-days}

- Procurement チームは、25,000 ドルを超える SaaS 契約と 100,000 ドルを超える単発契約の交渉を担当します
  - **この手順を省くと、Procurement が交渉できるようになるまで発注書は承認されません**
- 大規模な契約や複雑な契約でどの程度の交渉が必要か、サプライヤーが予算やベンチマークの指標にどの程度応じるかによって、SLA の期間が延びる場合があります。高額な購入の場合は、Zip で申請する前に Procurement に相談しておくと、早めに交渉を始められます。
- Legal の修正案をベンダーに送る担当者は次のように決まります。
  - 契約金額が 100,000 ドルを超える場合や、Procurement がすでにベンダーと交渉や連絡を進めている場合は、Procurement が Legal の修正案をベンダーに送ります。送付した時点で、関係者が状況を把握できるよう申請にコメントを残します。それ以外の場合は関係者または申請者が送付を担当します。
  - [どのような場合に誰が担当するかの詳細はこちらをご覧ください](/handbook/business-technology/enterprise-applications/guides/zip-guide/#legal-approval--redlines)

#### 4.C. セキュリティレビュー：4 〜 14 日 {#4c-security-review-4-14-days}

- オレンジまたはレッドに分類されるデータを収集、処理、保存するベンダー、ソフトウェア提供者（SaaS およびオンプレミス）、独立コントラクターやコンサルタントには、[Security によるサードパーティリスク管理](/handbook/security/security-assurance/security-risk/third-party-risk-management/)のレビューが必要です（フィールドマーケティングのイベントを除く）
- レビューを開始できるのは、サプライヤーがセキュリティアンケートに回答し、セキュリティ関連資料を提出した**後**です。回答と資料の準備には 1 〜 2 週間かかることが多く、両方が完了した時点からセキュリティレビューの SLA の期間が始まります。レビュー開始までの期間は、サプライヤーの対応の速さとセキュリティ対策の成熟度次第です。
- **ヒント：** 承認を早めるには、SOC-2 レポートや ISO27001 認証書など、セキュリティ基準への準拠を示す資料を ZipHQ リクエストにアップロードしてください。サプライヤーの担当者には、GitLab の Security Risk Team から依頼が届くので、できるだけ早く対応してほしいと伝えてください。
- 質問がある場合は Slack の #procurement チャンネルで @securityrisk をメンションしてください。

#### 4.D. コンプライアンスレビュー：4 〜 14 日 {#4d-compliance-review-4-14-days}

- Zip リクエストの最初のページには、腐敗防止の観点から追加審査の要否を判断する質問があります。たとえば、ベンダーが GitLab に代わって政府機関とやり取りするか、政府関係者から推薦されたベンダーか、といった質問です。回答が 1 つでも「はい」の場合、Ethics & Compliance チームは、そのベンダーとの取引に伴うコンプライアンスリスクが許容範囲を超えていないか検討する必要があります。
- この判断のため、Ethics & Compliance チームは追加調査を行い、その一環としてベンダーに直接アンケートを送る場合があります。リスクを詳しく把握するため、ベンダーの所有構造や関係する規制当局との過去のやり取りを尋ねます。また、すでにリスク軽減策を講じているかを把握するため、腐敗防止プログラムの有無を確認します。調査にかかる時間はベンダーの回答の速さに大きく左右されます。
- リスクが存在する場合、Ethics & Compliance チームはそのリスクを軽減するために何かできることがあるか検討します。リスク軽減策としては、例えばベンダー契約に追加条項を設けることが挙げられます。

#### 4.E. PeopleOps レビュー：1 〜 4 日 {#4e-peopleops-review-1-4-days}

- PeopleOps は、プロフェッショナルサービスの購入申請をすべてレビューし、身元調査が必要かどうかを判断します。
- GitLab の[人事ポリシー](/handbook/people-group/contracts-probation-periods/#background-screenings)により、コントラクターは身元調査を受ける必要があります。GitLab はコントラクターの雇用主が実施済みの身元調査も受け入れます。調査が一度も行われていない場合は、GitLab が実施するか、調査の実施を依頼します。
- 身元調査を依頼するには、`background_check_request` テンプレートを使って [Lifecycle Management](https://gitlab.com/gitlab-com/temporary-service-providers/lifecycle/-/issues) プロジェクトに Issue を作成します。
- 身元調査を完了または開始したことを示す証明が共有されるか、コントラクターが身元調査の申請を提出した時点で承認されます。
- Sr. Background Check Specialist は、身元調査で懸念事項が見つかった場合にのみフォローアップします。
- Zip のプロフェッショナルサービス購入申請の身元調査に関する質問や証明は、[backgroundchecks@gitlab.com](mailto:backgroundchecks@gitlab.com)に送信できます。

#### 4.F. プライバシーレビュー：4 〜 14 日 {#4f-privacy-review-4-14-days}

- SaaS の購入にはすべてプライバシーレビューが必要です。SaaS 以外の購入でも、サプライヤーがレッドまたはオレンジに分類されるデータを GitLab から受け取る場合や、GitLab に代わって収集する場合は対象になります。既存ベンダーが前回の調達時に全面的なプライバシーレビューを問題なく完了している場合は、24 か月ごとに全面的なレビューが必要です
- レビューは、サプライヤーがプライバシーおよび貿易コンプライアンス評価フォームに記入した**後**に始まります。EU から米国に個人データを移転する場合は、移転影響評価フォームへの記入も必要です。サプライヤーが必要なフォームに回答するまでに 1 週間かかることが多く、回答がすべて揃った時点から SLA の期間が始まります。
- レビュー開始までの期間は、サプライヤーの回答の速さと DPA/SCC の要否によって決まります。
- DPA/SCC は多くの場合、サプライヤーとの契約に含まれます。Privacy は原則として GitLab の DPA/SCC を使うことを希望します。ただし、サプライヤーが自社の DPA/SCC を主契約の別紙として提示した場合は、Legal と Privacy がそれをもとに最終案を取りまとめることがあります。Procurement は最終バイヤーレビューの段階で署名済みの DPA/SCC を入手します。
- **ヒント：** 承認を早めるには、サプライヤーのプライバシー通知へのリンクを追加し、移転影響評価ガイドをアップロードしてください。サプライヤーが自社の DPA/SCC の使用を求めている場合は、その Word 版もアップロードしてください。

#### 5. 最終バイヤーレビューと Coupa 購入申請作成：2 日 {#5-final-buyer-review-and-coupa-req-creation-2-days}

- Procurement はすべての情報が正確で、契約書にスタンプが押されていることを最終確認します。その後、最終承認を受けるため、Coupa で購入申請を作成します。

#### 6. Coupa での承認と契約締結：4 日 {#6-coupa-approvals-and-execute-contract-4-days}

- この段階では、必要に応じて FP&A、担当部門、経営幹部の最終承認を得るための購入申請が Coupa に作成されています。
- 必要な承認がすべて揃ったら、Procurement が GitLab とベンダーの署名を得るために契約書を回付し、その旨を Coupa の購入申請にコメントします。双方が署名したら、Procurement は締結済みの契約書の写しを Coupa に添付し、購入申請を承認して PO を発行します。
  - 注：GitLab チームメンバーの中で契約に署名できるのは特定の人物のみです。[権限マトリックス](https://internal.gitlab.com/handbook/company/authorization-matrix/)をご参照ください
- Coupa で承認ステータスを確認する方法については、[Zip エンドユーザーガイド](/handbook/business-technology/enterprise-applications/guides/zip-guide/#how-to-check-status-of-a-new-request)をご参照ください。
  - 注：この手順にかかる時間は、必要な承認者が Coupa で承認するまでの時間と、契約書に署名が揃うまでの時間によって変わります

#### 7. リクエスト詳細の確定 {#7-finalize-request-details}

- 購入申請が承認されました！サプライヤーには PO の写しと、請求書の提出方法を説明する案内が Coupa から届きます。提出方法は次の 2 つです。
  - サプライヤーの Coupa ポータルから直接提出する（推奨）
  - 請求書に PO 番号を記載して [ap@gitlab.com](mailto:ap@gitlab.com)に送信する
  - **この手順に従わないと支払いが遅れます。GitLab のチームメンバーが Coupa にアップロードした請求書は、支払い処理に回りません。**
- この承認段階で、Procurement は署名の効力発生日に基づいて契約期間の開始日と終了日を決めるなど、申請内容の詳細を確定します。必要に応じて Zip で更新アラートも設定します。
- この時点で契約書への署名と PO の発行が済んでいるため、サプライヤーとの作業を開始したり、サービスの提供を受け始めたりできます。

### 緊急リクエストがある場合は？ {#what-if-i-have-an-urgent-request}

計画が立てられず、購入申請をエスカレーションする正当な理由がある場合は、以下のプロセスに従ってください。

- 次の情報を添えて、Slack の #procurement チャンネルにエスカレーションの依頼を投稿してください。
  - Zip リクエストへのリンク
  - 対応が必要な期日
  - 期日に間に合わない場合に事業に及ぶ、具体的かつ定量化できる影響
    - 「サプライヤーが今日中の署名を希望している」という理由でのエスカレーションは認められず、依頼は却下されます。
    - 「金曜日までに署名しないと価格が 45,000 ドル上がる」「金曜日までに署名しないと広報の締め切りに間に合わず、ブランドに重大な悪影響が出る」など、事業への具体的で明確な影響がある依頼は審査の対象になります。
- 本当に緊急で事業上不可欠な依頼は審査します。ただし、緊急対応は通常の業務に支障をきたし、期日どおりに提出された依頼の SLA を守ることも難しくなる点にご留意ください。
- リスクや対応に割ける余力によっては、緊急の依頼に応じられない場合があります。
- 期限のある重要な申請が必要とわかっている場合は、エスカレーションを避けるため、期限から通常の承認期間を逆算し、さらに 1 〜 2 週間早く Zip に申請を入力してください。契約内容が未確定でも、手続きを早めるために入力しておいてください。

## PO ポリシーの例外は何か？ {#what-are-the-exceptions-to-the-po-policy}

PO ポリシーの例外は以下のとおりです：

1. 5,000 ドル未満の単発の購入（または年間 5,000 ドル未満）
1. 慈善寄付（寄贈）
1. 面接候補者の経費精算
1. 機密性の高い外部弁護士費用
1. 機密の採用業務
1. 法定税費用
1. PEO プロバイダー
1. AR/顧客返金
1. 取締役会メンバーへの支払い
1. ファイナンス、バンキング、投資（利息、負債、外貨、手数料を含む）
1. コーポレートクレジットカード
1. 上記以外の緊急支払い（VP, Corporate Controller と PAO の一方または両方の承認が必要）
1. 事業保険（緊急支払い）
1. 福利厚生
1. 緊急支援サービス

## サードパーティリスク管理 {#third-party-risk-management}

Procurement チームは、コンプライアンスとリスク管理の観点から、サードパーティとの取引に伴う次のリスクを軽減する手順を定めました。

- 以下のようなサードパーティの行動によって引き起こされる財務上の不正行為またはリスク：
  - データ漏洩
  - セキュリティ侵害
  - 事業継続性
  - その他
- サードパーティの財務状況の悪化による供給への支障
- サードパーティの行動による信用の失墜
- サードパーティの行動による規制または法律の違反
- サードパーティによる顧客サービスの中断

### 財務健全性の確認が必要な場合 {#when-do-we-require-a-financial-viability-check}

次のいずれかに当てはまる場合は、財務健全性の確認が必要です。

1. ベンダーが非公開会社、LLC、または自営業者である
1. 提供されるサービスが事業の継続に必要である
1. クラウドホスティングサービスを利用する
1. 稼働率の要件がある顧客へのサービス提供に直接関わる
1. ベンダーが廃業すると復元できなくなるデータを預ける
1. 代替のソフトウェアやサービスへの切り替えに 1 週間を超える期間がかかる

### GitLab とベンダーの権利と責任を契約でどう定めるか？ {#how-do-we-ensure-terms-to-establish-gitlab-and-our-vendors-rights-and-responsibilities}

GitLab が物品やサービスの調達にあたってサードパーティと契約を結ぶ必要がある場合は、必ず GitLab Legal Procurement チームが契約条件をレビューします。契約を締結する前に、次の点を確認するためです。

1. 調達する製品やサービスの種類に照らして、契約条件が公正かつ妥当であること
1. ベンダーが次の事項を守るよう、契約に適切な義務が定められていること
   - GitLab の行動規範やその他の社内ポリシー
   - 適用される法律、規則、規制（個人データの保護を含む）
   - 物品またはサービスの提供、サポート、供給

GitLab Legal Procurement チームは契約条件を確認するほか、すべての契約がチームの要望に沿うよう、Procurement や事業部門の関係者と頻繁に連携しています。技術的に複雑なアプリケーションやプラットフォームサービスの契約から、GitLab のイベントに合わせた契約書の起草まで、幅広い要望に対応しています。

### 顧客サービスの中断をどのように防ぐか？ {#how-do-we-prevent-disruption-in-customer-service}

GitLab が顧客との契約で義務を負うのと同様に、サードパーティとの契約にも、ベンダーが GitLab に対して負う義務を定めます。たとえば、次のような条項を設けることがあります。

1. 稼働時間/ダウンタイムのコミットメント（SaaS プロバイダーの場合）
1. SLA（サポートの場合）
1. 解約権
1. サービスが中断した場合に GitLab が救済を求められるようにするその他の契約条項

## 大規模な社内イベントの手続き {#large-internal-events-process}

SKO、President's Club、Commit など、総費用が 100 万ドルを超える大規模な社内イベントでは、契約の締結や作業の開始に先立って次の手続きを済ませてください。

この規模のイベントでは、少なくとも開催の 18 〜 24 か月前までに計画を固めておくことをお勧めします。社内承認の取得や必要な RFP の実施、ホテルの客室の一括予約や貸し切りの手配に十分な時間を確保できます。

1. 担当の Procurement Category Manager と FP&A Business Partner に相談し、イベント運営に必要なベンダーと予算総額の項目別内訳を決めます。宿泊、飲食、イベント企画、現地サポート、観光、移動などが該当します。
1. Procurement の担当者と、ベンダーの選定方法や必要な [RFP](https://internal.gitlab.com/handbook/finance/procurement/)の実施時期を決めます。RFP は少なくとも開催日の 20 か月前までに実施することをお勧めします。
1. RFP が完了したら、上位 2 〜 3 か所の候補地と各候補地の費用総額を E Group DRI（CRO/CMO）と VP of Finance に提示し、第一候補の開催地とその予算を決めてもらいます。すべての情報を 1 件の Issue にまとめ、そこで承認を記録できるようにしてください。
1. 開催地と予算が仮決定したら、まず CFO に提示して承認を得ます。その後、四半期ごとの取締役会で、または必要に応じてメールで、取締役会の承認を求めます。取締役会の承認には数週間かかる場合があります。CFO と取締役会の承認は、少なくとも開催日の 18 か月前までに得ておくことをお勧めします。
1. 経営幹部の承認がすべて揃ったら、Zip リクエストを作成して正式な承認を記録し、契約書への署名を取得して PO を発行します。

## <i class="fas fa-book"></i> 役立つドキュメントとテンプレート {#helpful-documents-and-templates}

### 契約テンプレート {#contract-templates}

- [GitLab ベンダー利用規約](vendor-guidelines/)
- [ロゴ使用許可テンプレート](https://drive.google.com/file/d/1Vtq3UHc8lMfIbVFJ3Mc-PZZjb6_CKAvm/view?usp=sharing)
- [データ処理付録（編集可能）](https://docs.google.com/document/d/1U8jCxpRc21fNu6_VsYxsSSun3G7s4b2Q/edit?usp=share_link&ouid=101595031187349560306&rtpof=true&sd=true)
- [EU 標準契約条項](https://drive.google.com/file/d/17I4nirg99UPsrDi28VS1-R0B2FcKTKbz/view?usp=share_link)
- [米国コントラクター契約書](https://docs.google.com/document/d/1KDkv6oWv6V-6k9v5GhjF7WPMoQJOV5iubCZzLGn7xfY/edit#)
- [SOW テンプレート](https://docs.google.com/document/d/1IUgGGxmNSPZ3gJK-qt2LZ1vsKJZG1oWs/edit?usp=sharing&ouid=101595031187349560306&rtpof=true&sd=true)
- [変更リクエストテンプレート](https://docs.google.com/document/d/1AHagOA8g_RSt9cpVHrlxiRHKOutcxvJ6/edit?usp=sharing&ouid=101595031187349560306&rtpof=true&sd=true)

#### ドキュメント {#documentation}

- [非開示契約（NDA）プロセス](/handbook/legal/nda/)
- [保険証明書リクエストプロセス](/handbook/legal/procurement-guide-collaborating-with-gitlab-legal/#requesting-a-certificate-of-insurance)
- [ContractWorks へのサードパーティ契約アップロード](/handbook/legal/vendor-contract-filing-process/)
- [会社情報](https://gitlab.com/gitlab-com/Finance-Division/finance/-/wikis/company-information) - 会社の各法人に関する一般情報
- [商標](/handbook/marketing/brand-experience/trademark-guidelines/) - GitLab の商標使用に関する情報
- [権限マトリックス](https://internal.gitlab.com/handbook/company/authorization-matrix/) - 支出や会社に義務を負わせる契約の締結に関する権限一覧と、法的書類への署名手順

#### その他のサービス {#other-services}

- [ホームオフィスと備品](office-equipment-supplies/)
- [個人用ソフトウェア](individual-use-software/)
- [RFP とベンダー選定プロセス](https://internal.gitlab.com/handbook/finance/procurement/)
- [ベンダー利用規約](vendor-guidelines/)
- [非開示契約（NDA）](/handbook/legal/nda/#)
- [慈善寄付](charitable-contributions/)
- [費用が発生しない契約（トライアルやデモを含む）](trial-agreement/)
<!-- markdownlint-enable MD051 -->
