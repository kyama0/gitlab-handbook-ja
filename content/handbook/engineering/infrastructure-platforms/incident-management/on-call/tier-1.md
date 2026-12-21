---
title: オンコールプロセスとポリシー - Tier 1
upstream_path: "/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-1/"
upstream_sha: "8a9d4b95295bbc1807c85556f97328f631899dd0"
lastmod: "2026-12-21T20:22:00+11:00"
translated_at: "2026-12-21T21:08:38.645Z"
translator: claude
stale: false
---

Tier 1 ローテーションとは、自動化されたシステムからのページに対応するオンコールローテーションを指します。

GitLab の Act 2 R&D 原則では、機能開発チームが最初のコミットから本番環境での安定稼働まで、オンコールを含めて自分たちのサービスに責任を持ちます。原則として、サービスを所有するチームが [Service Team Engineer On Call（STEOC）](#tier-1-for-service-teams-steoc)として Tier 1 ローテーションを担当し、そのサービスのアラートに対応します。Site Reliability Engineering（SRE）は、インフラストラクチャ、自動化、信頼性エンジニアリングに加え、プロダクトチームが自らサービスを確実に運用できるよう支援するための実践に注力します。SRE EOC は共有インフラストラクチャとプラットフォームサービスの一次対応者です。呼び出しに応答がない場合や担当者がいない時間帯には代わりに対応し、サービスチームのエスカレーション先にもなります。

チームは[Tier 2 から Tier 1 への移行手順](./tier-2-path-to-tier-1.md)に従い、サービスごとに Tier 1 に移行します。担当チームがサービスの呼び出しを引き継ぐまでは、引き続き SRE EOC がそのサービスのアラートに一次対応します。

## アクティブな Tier 1 ローテーション

### SRE EOC GitLab.com

- ローテーションリーダー: Sarah Walker
- カバレッジ: 24x7
- スケジュール: [スケジュール](https://app.incident.io/gitlab/on-call/schedules/01K5YWAGZ7YCQGAG7ATQ9XQWHW)
- Slack: [#eoc-general](https://gitlab.enterprise.slack.com/archives/C07G9CP5XRR)

#### 責任範囲

SRE EOC は、共有インフラストラクチャやプラットフォームサービスのアラート、担当チームがまだ Tier 1 ローテーションに入っていないサービスのアラートで呼び出されます。サービスチームが呼び出しに応答しなかった場合や、担当者がいない時間帯にも、代わりに呼び出されます。

インシデント管理の責任に加えて、EOC は別のチームが所有していない本番環境のサポートに必要な時間的制約のある割り込み作業も担当します。これには以下が含まれます:

1. 特定の変更リクエスト (CR) のレビューと処理。これには以下が含まれます:
    1. 進行中のインシデントや調査と矛盾しないよう CR をレビューすること
    1. 作成者が変更を行うための必要な権限を持っていない場合（管理者レベルの変更など）、CR を直接実行すること
    1. 週末に発生する可能性のあるデータベースアップグレードなどの C1 CR 時のサポート
1. インシデント関連の Teleport アクセスリクエストの処理
1. ChatOps コマンドが安全性チェックで失敗した際の例外承認
1. バグのある/フラッピングなアラートの調査と修正
1. 不要になったアラートの削除
1. 要求された本番情報の収集
1. `@sre-oncall` Slack メンションへの対応
1. デプロイ問題に関してリリースマネージャーを支援すること

#### 年末年始の当番体制 {#end-of-year-holiday-coverage}

12 月中旬から 1 月上旬にかけて、多くのチームメンバーが休暇を取ります。この期間には Family and Friends Day も複数回あります。SRE EOC のローテーションではこの間も毎日 24 時間の当番体制が必要なため、事前に計画を立てます。ここでは EOC の手順を説明します。すべてのローテーションに共通する考え方と日程については、[祝日カバレッジ計画](./holiday-coverage-planning.md)を参照してください。

##### EOC の年末年始の当番を決める手順 {#how-eoc-holiday-coverage-is-planned}

1. **希望シフトの記入。** [EOC Coordinator](/handbook/engineering/infrastructure-platforms/incident-management/#engineer-on-call-coordinator)が年末年始の当番調整用の Issue を作成し、対象期間のスプレッドシートを共有します。EOC は、Issue に記載された期限までに、自分のローテーションで担当できる枠に名前を記入してください。
1. **希望シフトのオーバーライド登録。** 締め切り後にシートをロックし、名前が記入されたすべての枠を、incident.io の [SRE EOC](https://app.incident.io/gitlab/on-call/schedules/01K5YWAGZ7YCQGAG7ATQ9XQWHW)のスケジュールにオーバーライドとして登録します。
1. **空き枠。** 希望者がいない枠は、ローテーションのメンバーで次のように埋めます。
   1. 通常のローテーションで自分が当番の枠が空いていて、自分の名前をシートに記入していない場合は、そのまま担当します。すでに決まっているシフトは、以下の手順による割り当てよりも優先されます。
   1. すでにシートに名前を記入している場合は、空き枠の割り当て対象から外れます。
   1. 残りの枠は、シートに名前を記入しておらず、当日に休暇を取らず、その枠の時間帯全体が勤務時間に含まれる EOC に割り当てます。
   1. この条件を満たす人のうち、前年の年末年始に担当した枠が最も少なかった人から順に割り当てます。枠数は、その年の当番調整用の Issue の記録に基づき、自分で希望した枠も割り当てられた枠も数えます。同数の場合は無作為に決めます。
1. **通知。** 空き枠に割り当てられた全員に、年末年始の当番調整用の Issue と [#eoc-general](https://gitlab.enterprise.slack.com/archives/C07G9CP5XRR)でメンションし、担当する正確な日付と時間を伝えます。

##### 各自が行うこと {#what-you-need-to-do}

- **期限までに Workday の PTO カレンダーを最新の状態にしてください。** 空き枠は勤務可能な人に割り当てるため、Workday に登録されていない休暇は考慮できません。
- **期限までに、担当できるシフトに自分の名前を記入してください。** 記入しない場合は、空き枠を割り当てられることがあります。今年担当した枠が多いほど、翌年は空き枠を割り当てられにくくなります。
- 誰がオンコールを担当するかは、**incident.io のスケジュールを正としてください。** ロック後はシートを編集しないでください。担当できなくなった場合は、incident.io で交代をリクエストしてください。

##### Family and Friends Day {#family-and-friends-days}

[Family and Friends Day](/handbook/company/family-and-friends-day/)にオンコールを担当した場合は、その日の代休を取得できます。Family and Friends Day から 30 暦日以内に取得し、Workday に **On-Call Time in Lieu** として登録してください。

### GitLab Dedicated Platform

- ローテーションリーダー: Florbela Viegas
- カバレッジ: 24x7
- スケジュール: [スケジュール](https://gitlab.pagerduty.com/schedules#PE57MNA)

### GitLab Dedicated PubSec

- ローテーションリーダー: Florbela Viegas
- カバレッジ: 24x7
- スケジュール: [スケジュール](https://gitlab.pagerduty.com/schedules#PRP4EC1)

### インシデントマネージャー（IMOC）

- ローテーションリーダー: Devin Sylva
- カバレッジ: 24x7
- スケジュール: [スケジュール](https://app.incident.io/gitlab/on-call/schedules/01K77XZFD7X7E3W8T6GDVMKAFF)

## サービスチーム向け Tier 1（STEOC） {#tier-1-for-service-teams-steoc}

サービスチームは、所有するサービスのアラートに対して呼び出されます。これにより MTTR を短縮し、コードのオーナーシップを確保します。これが機能開発チームの標準的なオンコール体制です。サービスを所有するすべてのチームには、そのサービスの一次対応を担うか、一次対応への移行を進めることが期待されます。[Tier 2](./tier-2.md) ローテーションを担当するチームは、[Tier 2 から Tier 1 への移行手順](./tier-2-path-to-tier-1.md)に従って Tier 1 に移行し、呼び出しを引き継いだ時点で以下の一覧に加わります。

チームは、呼び出し対象として明示的に設定され、そのチームが所有する `Service` ラベルを持つアラートについて呼び出されます。応答されなかった呼び出しの最初のフォールバックとして、EOC がエスカレーションチェーンに含まれます。

### 責任

Tier 1 ローテーションを担当するサービスチームは、次の責任を負います。

1. 所有するサービスを呼び出すよう設定されたアラートへの応答
2. 所有するサービスに関連するインシデントの調査と解決
3. 問題がサービスのスコープ外にある場合や追加のサポートが必要な場合に、EOC または他の Tier 2、Tier 1 チームへエスカレーションする
4. ノイズを減らしてシグナル品質を向上させるためにアラート設定を更新する
5. インシデント後レビューに調査結果と解決策を文書化する
6. [インシデント後レビュー](/handbook/engineering/infrastructure-platforms/incident-review/)に参加し、プロセスを改善して再発を防ぐための是正措置を作成する

アクティブな Tier 1 ローテーションを担当するサービスチーム:

#### Runners Platform

- ローテーションリーダー: Kam Kyrala
- カバレッジ: 24x5
- スケジュール: [Runners Platform のオンコールスケジュール](https://app.incident.io/gitlab/on-call/schedules/01K7HNBCW9EN2MMS4SHAJ5B2WF)

#### 詳細情報

- インシデントマネージャーローテーションは、[エンジニアリンググループの特定のチームメンバー](/handbook/engineering/infrastructure-platforms/incident-management/incident-manager-onboarding/)によって運営されます。
- シフトスケジュール、責任範囲を含むインシデントマネージャーの役割に関する詳細は、[インシデントマネージャーのオンボーディングページ](/handbook/engineering/infrastructure-platforms/incident-management/incident-manager-onboarding/)をご覧ください。
