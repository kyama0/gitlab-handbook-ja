---
title: "CSE オンボーディング（First Order）"
description: "新規顧客向けのオンボーディング（First Order）CSE 支援モデル。成約前のキックオフ予約、0 日目から 150 日目までの状況確認、オンボーディングの 4 つの目標、そしてすべての新規顧客が適切に整えるべき基盤を説明します。"
weight: 30
upstream_path: "/handbook/customer-experience/csm/segment/cse/customer-onboarding/"
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
lastmod: "2026-12-14T16:39:59Z"
translated_at: "2026-12-14T21:11:15+00:00"
translator: codex
stale: false
---

オンボーディング支援モデルでは、Customer Success Engineer（CSE）が、対象となる新規顧客の GitLab 利用開始から
最初の 150 日間を支援します。顧客が順調に利用を始め、基礎に自信を持ち、購入した GitLab を活用できるようにするためです。
90 日目までにオンボーディングの目標を達成することを目指します。遅れや中断も想定し、CSE 主導のオンボーディングが終了する
150 日目までは余裕を設けています。

オンボーディングは、[3 つの CSE 支援モデル](/handbook/customer-experience/csm/segment/cse/)の 1 つです。有料のアドオンではなく、
サブスクリプションに含まれます。顧客による GitLab の初回購入から始まるため、
First Order オンボーディングとも呼ばれます。

## 対象となる顧客 {#who-is-covered}

GitLab を初めて購入する新規顧客のうち、対象条件を満たす顧客がこの支援を受けられます。
有料の [Success Tier](/handbook/customer-experience/success-services/)を購入した顧客や、この支援モデルの対象外の顧客は、
[Professional Services](https://about.gitlab.com/services/)やデジタルオンボーディングなど、
別の支援モデルを通じてオンボーディングを受けます。

## 0 日目から 150 日目までの流れ {#day-0-to-day-150-at-a-glance}

0 日目はサブスクリプションの開始日です。

| 時期 | 実施内容 |
| --- | --- |
| 成約前 | 商談を担当する Account Executive（AE）または Solutions Architect（SA）が、顧客との最後の打ち合わせの場で、地域担当の CSE の予約リンクを使ってオンボーディングのキックオフを予約します |
| 0 日目（サブスクリプション開始） | GitLab Digital Success から顧客にウェルカムメールが届きます |
| 14 営業日以内 | CSE が主導してオンボーディングのキックオフを実施します |
| 2 週間ごと（少なくとも月 1 回） | オンボーディングの目標に対する進捗を CSE と確認します |
| 90 日目 | オンボーディングの目標達成を目指す日です |
| 150 日目 | CSE 主導のオンボーディングが終了し、CSE がアカウントを次の担当者に引き継ぎます |

## オンボーディングの 4 つの目標 {#the-four-onboarding-goals}

CSE と顧客は、次の 4 つの目標に対する進捗を確認します。

1. **ソースコード管理：** 顧客のコードが GitLab にあり、チームが GitLab 上で作業している。
1. **マージリクエストでの CI：** マージリクエストでパイプラインが実行されている。
1. **セキュリティスキャナー：** パイプラインでセキュリティスキャンが実行されている（GitLab Ultimate）。
1. **ライセンスの利用：** 顧客が購入したライセンスを利用している。

## キックオフの前に {#before-the-kickoff}

CSE は、商談を担当した AE と SA が記録した情報（チャンピオン、スケジュール、購入の背景にあるビジネス成果）を確認します。
ライセンスが有効化され、サポートにアクセスできることを確認し、商談中に判明した障害について AE と SA と認識を合わせます。
成約後は Growth AE がアカウントを引き継ぎます。担当の Growth AE が決まっていれば、CSE は任意参加者としてキックオフに招待します。

## オンボーディングのキックオフ {#the-onboarding-kickoff}

キックオフは CSE が主導し、商談を担当した AE と SA が顧客に CSE を紹介して、直接引き継ぎます。次の内容を扱います。

- 自己紹介と、GitLab チームが顧客とどのように連携するか。
- 顧客が目指すビジネス成果と、オンボーディングの 4 つの目標。
- 150 日目までの状況確認の頻度。
- 最初の 30 日間についての合意：パイロットチーム、必須の設定項目、次のアクション。
- GitLab.com の顧客向けの GitLab Onboarding Agent の紹介。

## すべての新規顧客が適切に整えるべき基盤 {#foundations-every-new-customer-should-get-right}

初期の導入・活用には 3 つの領域が最も大きく影響し、初期の話し合いの柱になります。
CSE は自由に回答できる質問を使い、各領域について顧客の計画、進捗、そして何より顧客がどの程度自信を持っているかを
理解したうえで、ウェビナー、ドキュメント、動画などの適切なイネーブルメントを案内します。

1. **グループとプロジェクトの階層：** 組織の成長に合わせて拡張できるように GitLab を構成します。
   [グループとサブグループ](https://docs.gitlab.com/user/group/subgroups/)を参照してください。
1. **ユーザーの認証と認可：** シングルサインオンとアクセス管理。
   [GitLab.com グループ向け SAML SSO](https://docs.gitlab.com/user/group/saml_sso/)、
   [Self-Managed インスタンス向け SAML](https://docs.gitlab.com/integration/saml/)、
   [LDAP](https://docs.gitlab.com/administration/auth/ldap/)を参照してください。
1. **早期の DevSecOps 導入：** 最初からパイプラインにセキュリティスキャンを組み込みます。
   [アプリケーションセキュリティの開始方法](https://docs.gitlab.com/user/application_security/get-started-security/)
   と、ウェビナー[開発ライフサイクルの安全性を確保する包括的なアプローチ](https://www.youtube.com/watch?v=0O7Mpfu9Khg)を参照してください。

質問とリソースは、GitLab.com と Self-Managed の両方のデプロイメントを対象としています。GitLab University では、
[システム管理者向けオンボーディングページ](https://university.gitlab.com/pages/system-admin-onboarding)と、
[GitLab.com での SSO と SCIM の設定](https://university.gitlab.com/learn/course/set-up-sso-and-scim-for-gitlabcom/set-up-sso-and-scim-for-gitlabcom/set-up-sso?page=2)に関するコースも提供しています。

## 各セッションの後に {#after-each-session}

CSE は 24 時間以内に要約と次のステップを添えてフォローアップし、まだ有効化されていないライセンス、
窓口が 1 人しかいないこと、顧客が挙げたブロッカーなどのリスクをアカウントチームに知らせます。

## オンボーディングが滞った場合 {#when-onboarding-stalls}

キックオフを実施できない場合は、CSE が顧客側の連絡先を増やし、商談を担当した AE に協力を求めます。その後、CSE のマネージャーが対応に加わります。
それでも顧客から応答がなければ、オンボーディングを終了し、契約更新チームに知らせます。キックオフ後に顧客からの連絡が途絶えた場合、
目標に対する進捗が遅れた場合、利用状況データが届かない場合にも、CSE は決められた手順に沿って対応します。

## オンボーディング終了時 {#when-onboarding-ends}

CSE 主導のオンボーディングは 150 日目に終了します。CSE は次のことを行います。

- 最終報告を作成し、Growth AE と、以後の支援を引き継ぐ
  [Assigned CSE](/handbook/customer-experience/csm/segment/cse/cse-assigned/)または
  [Pooled](/handbook/customer-experience/csm/segment/cse/pooled/)チームに共有します。
- ライセンスの利用が計画より遅れている場合は、オンボーディングの結果を Renewals Manager（RM）に引き継ぎます。

150 日目を過ぎて顧客が追加の支援を必要とする場合は、Growth AE が CSE へのリクエストを提出します。

## 関連ページ {#related-pages}

- [CSE ホームページ](/handbook/customer-experience/csm/segment/cse/)
- [ウェビナーとハンズオンラボ](/handbook/customer-experience/csm/segment/cse/webinars-and-labs/)は、すべての新規顧客の
  オンボーディングに役立つ補完的なリソースです
