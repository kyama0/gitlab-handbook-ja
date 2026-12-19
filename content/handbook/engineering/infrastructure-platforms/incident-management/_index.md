---
title: インシデント管理
upstream_path: "/handbook/engineering/infrastructure-platforms/incident-management/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:00:51+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T13:07:56-05:00"
---

{{% alert color="warning" %}}
GitLab のチームメンバーが GitLab.com の可用性の問題を Reliability Engineering に知らせる際は、[インシデントの報告](#reporting-an-incident)で簡単な手順を確認してください。
{{% /alert %}}

{{% alert color="warning" %}}
GitLab のチームメンバーは、[現在の EOC の確認方法](#who-is-the-current-eoc)で、今誰が Engineer On Call（EOC）を担当しているかを調べられます。
{{% /alert %}}

{{% alert color="warning" %}}
GitLab のチームメンバーは、最近のインシデントの状況を[インシデントボード](https://gitlab.com/gitlab-com/gl-infra/production/-/boards/1717012?&label_name%5B%5D=incident)で確認できます。ステータスがどのように変わるかについては、[インシデントのワークフロー](#incident-workflow)を参照してください。
{{% /alert %}}

{{% alert color="warning" %}}
incident.io がダウンしている場合や、その他の理由で利用できない場合は、[incident.io がダウンしたときの手順](incident-io-down.md)に従ってください。
{{% /alert %}}

## インシデント管理 {#incident-management}

インシデントとは、サービスの品質低下や停止を招いている、またはそのおそれがある **異常な状態** です。サービスへの影響を防いだり、サービスを復旧したりするには、人の手による対応が必要です。
インシデントには _必ず_ 直ちに対応します。

インシデント管理の目的は、混乱した状況を整理し、インシデントを迅速に解決することです。そのために、次の仕組みを設けています。

1. インシデントを解決できるチームメンバーを常に確保するための、対応チームの[オンコール体制](./on-call/)
1. インシデントに対応するメンバーのために明確に定めた[役割と責任](#incident-response-roles)と[ワークフロー](#incident-workflow)
1. 情報の流れと解決までの道筋を管理するためのチェックポイント
1. 得られた教訓や手法を整理し、共有するためのインシデントレビュー

[インシデント対応が始まる](#reporting-an-incident)と、該当する[インシデント告知チャンネル](#incident-announcement-channels)に自動でメッセージが送信されます。メッセージには、そのインシデントについてテキストでやり取りするための専用 Slack チャンネルへのリンクが含まれます。
そのチャンネルに、インシデント専用の Zoom リンクが作成されます。
非公開に設定されていないインシデントのチャンネルには、[GitLab for Slack アプリ](https://docs.gitlab.com/user/project/integrations/gitlab_slack_application/)（`@GitLab`）が自動的に追加されます。対応者はアプリを手動で招待せずに [GitLab Duo](https://docs.gitlab.com/user/project/integrations/gitlab_slack_application/#gitlab-duo)を利用できます。
さらに、[Production tracker](https://gitlab.com/gitlab-com/gl-infra/production)に GitLab Issue が作成されます。

### インシデント管理のライフサイクル {#incident-management-lifecycle}

GitLab では、インシデント管理を次のステップからなるフィードバックループと捉えています。

1. **準備** — インシデントに関わる可能性のある全員に向けて、手順を文書化し、必要な研修を実施します。適切な監視とアラートの仕組みを整え、適任者をオンコールのローテーションに組み込むことも準備の一環です。
1. **特定** — 計測、アラート、監視、顧客やチームメンバーからの報告、セキュリティ報告を通じて問題を特定します。問題を特定したら、インシデントを宣言します。
1. **調査** — サービス停止や障害の原因を調べ、影響を暫定的に評価します。この評価をもとに重大度を判断します。
1. **封じ込め** — できる限り早く影響を抑え、サービスを安定させます。影響を封じ込めた時点で、インシデントを「軽減済み」（mitigated）と見なします。
1. **修復** — サービスをより確実に安定させるための対策を講じます。すべての異常が解消した時点で修復が完了し、インシデントを「解決済み」（resolved）と見なします。
1. **回復** — テストとドキュメント全般を改善します。再発防止や今後の対応時間の短縮に向けて洗い出した是正措置（Corrective Actions）に、この段階で着手する場合もあります。
1. **学び** — 根本原因を分析し、インシデントレビューや振り返りを行い、追加の是正措置を洗い出します。これらの結果をすべてステップ 1 のドキュメントや研修の更新に生かすことで、フィードバックループが一巡します。

監視とアラートの仕組みについては、ハンドブックの[監視に関するページ](/handbook/engineering/monitoring/)を参照してください。機能開発チームは、[Tier 1](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-1/#tier-1-for-service-teams-steoc)と [Tier 2](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2/)のオンコールローテーションを通じて、担当サービスの専門知識を提供します。これらのローテーションが、廃止された[開発エスカレーションプロセス](/handbook/engineering/workflow/development-processes/infra-dev-escalation/process/)に代わります。

### メトリクス {#metrics}

インシデント対応の実績を、MTTR、30 分以内に影響を軽減できた割合、社内で検知した割合などの目標指標と照らし合わせて追跡します。各指標の定義、対象範囲、ダッシュボードへのリンクは、[インシデントの指標](./metrics.md)のページにあります。

### 計画メンテナンス {#scheduled-maintenance}

`C1` に該当する計画メンテナンスは、未宣言のインシデントとして扱うのが望ましいです。

変更を担当する Engineering Manager は、メンテナンス開始予定時刻の 30 分前に、オンコール担当の SRE、Release Manager、CMOC に、まもなくメンテナンスが始まることを知らせるのが望ましいです。

メンテナンス中に問題が起きたときにほかのエンジニアにもすぐに参加してもらえるよう、調整や連絡には Situation Room Zoom を使うことをお勧めします。

メンテナンス作業中にその作業に関連するインシデントが発生した場合は、インシデントが続く間、担当の EM が Incident Manager を務めるのが望ましいです。

作業中にメンテナンスとは無関係のインシデントが発生した場合は、その対応を優先できるよう、計画メンテナンスを担当するエンジニアは Situation Room Zoom から退出するのが望ましいです。

計画メンテナンス中に一時的なエラーが予想される場合は、該当するステータスページを更新し、その旨もユーザーに知らせるのが望ましいです。
また、メンテナンス時間を[サービスレベル契約](/handbook/engineering/infrastructure-platforms/service-level-agreement/)上のダウンタイムに算入しないよう、[メンテナンス時間帯を設定する](https://runbooks.gitlab.com/monitoring/set_maintenance_window/)必要があります。

## オーナーシップ {#ownership}

インシデントごとに Incident Lead を明示的に指定する必要があります。誰をオーナーにするか迷ったら、EOC に相談できます。
Incident Lead はいつでも、オーナーの責任を別のエンジニアに委ねたり、IM にエスカレーションしたりできます。
インシデントのオーナーは常に **1 人** で、そのオーナーのみがインシデントを解決済みと宣言できます。
Incident Lead はいつでも、次のエスカレーション先に支援を求められます。Incident Lead の役割は、常にその時点のオーナーに割り当てておくのが望ましいです。

## インシデント管理の体制 {#incident-management-structure}

GitLab のインシデント管理では、次の 2 つの重要な概念を区別しています。

1. **インシデント対応の役割** — 誰が担当するかにかかわらず、インシデント対応に必要な役割を、具体的な責任と行動に基づいて定めています。現在は Incident Lead、Incident Responder、Communications Manager の 3 つがあります。

2. **対応チーム** — 各役割に担当者を割り当てるチームやローテーションです。環境別（GitLab.com と Dedicated など）や専門分野別に対応チームが分かれていることがあります。

この違いを理解すると、インシデント発生時に誰が何をするのかが明確になり、インシデント管理全体を通じて適切に連携できます。

<i class="fa-brands fa-youtube"></i> [インシデント対応の役割とチームの違いを動画で詳しく見る](https://youtu.be/vmK9-7roDFM)

## インシデント対応の役割 {#incident-response-roles}

インシデント対応では責任分担を明確にすることが重要です。迅速に解決するには、各自が作業に集中できるようにし、誰が誰にタスクを委任するかを明確にする必要があります。影響を軽減するには、作業の重複を防ぎ、適切な順序で対応を進めることが欠かせません。

| **役割** | **説明** | **必要になる場面** |
| ---- | ----------- | ---- |
| [**Incident Lead**](./roles/incident-lead.html) | インシデントのオーナーとして対応を調整し、解決まで指揮を執ります。担当者には常に incident.io でこの役割を割り当てておくのが望ましいです。 | すべてのインシデントに Incident Lead が必要です。インシデントごとに明示的に指定してください。選び方については、[ワークフローのセクション](#incident-lead)を参照してください |
| [**Incident Responder**](./roles/incident-responder.html) | 技術面の調査と影響の軽減を担当します。インシデントの原因となった技術的な問題を切り分け、解決する責任を負います。 | すべてのインシデント |
| [**Communications Lead**](./roles/communications-lead.html) | 複数の媒体を通じて関係者や顧客に情報を伝えます。社外への連絡やステータスの更新を管理します。 | S1/S2 のインシデント、または多くの連絡や情報発信が必要な場合 |

## 対応チーム {#response-teams}

インシデントを解決できるチームメンバーを常に確保するため、オンコールのスケジュールを管理しています。

オンコール担当のチームメンバーは、呼び出しを受けるとインシデント対応に参加し、上記の役割のいずれかを担います。

オンコールの手順とポリシーについては、ハンドブックの[オンコールに関するページ](./on-call/)を参照してください。

信頼性の高いサービスを構築、デプロイ、運用する責任は各チームにあります。GitLab の Act 2 R&D 原則では、機能開発チームが最初のコミットから本番環境での安定稼働まで、オンコールを含めて自分たちのサービスに責任を持ちます。原則として、サービスを所有するチームが [Service Team Engineer On Call（STEOC）](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-1/#tier-1-for-service-teams-steoc)としてそのサービスのアラートに一次対応します。このチームには、障害時にサービスを復旧するための背景知識、対応能力、権限があります。

Site Reliability Engineering（SRE）は、インフラストラクチャ、自動化、信頼性エンジニアリングに加え、プロダクトチームが自らサービスを確実に運用できるよう支援するための実践に注力します。SRE の Engineer On Call（EOC）は、共有インフラストラクチャとプラットフォームサービスの一次対応者です。呼び出しに応答がない場合や担当者がいない時間帯には代わりに対応し、サービスチームが支援を必要とするときはエスカレーション先になります。

私たちはサービスごとにこの体制へ移行しています。各チームが [Tier 2 から Tier 1 への移行手順](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2-path-to-tier-1/)に従って自分たちのサービスの呼び出しを引き継ぐまでは、引き続き EOC がそのサービスに一次対応し、チームの [Tier 2](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2/) ローテーションにエスカレーションします。

サービスを所有するチームは、その信頼性を維持する責任も負います。サービスの信頼性が合意した基準を下回ると、[エラーバジェット](/handbook/engineering/error-budgets/)に基づいて機能開発を停止し、担当チームは信頼性を回復するための作業を優先します。

インシデントの解決を支えるオンコールのローテーションを以下にまとめます。

### Tier 1

自動システムから通知を受けるオンコールのローテーションです。

| **チーム** | **主な役割** | **機能** | **環境** | **担当者** |
| ---- | ---- | ----------- | ---- | ---- |
| **Engineer On Call (EOC)** | [Incident Responder](./roles/incident-responder.html)| 主に、共有インフラストラクチャや担当チームがまだ Tier 1 ローテーションに入っていないサービスの自動アラートと、GitLab.com のエスカレーションに一次対応します。サービスチームに代わって対応するほか、エスカレーション先も務めます。この役割に期待されることは[オンコールのハンドブック](/handbook/engineering/infrastructure-platforms/incident-management/on-call/#general-expectations-for-on-call)を参照してください。EOC のチェックリストは[ランブック](https://gitlab.com/gitlab-com/runbooks/blob/master/on-call/checklists/eoc.md)にあります。ランブックは EOC が幅広い問題を調査するのに役立ちます。ランブックだけで対応できない場合は、[Incident Manager と CMOC に支援を求めて](#how-to-engage-response-teams)エスカレーションします。 | GitLab.com | 通常は SRE が担当し、インシデントを宣言できます。incident.io の「GitLab.com Production EOC」オンコールスケジュールに参加します。 |
| **Incident Manager On Call (IMOC)** |[Incident Lead](./roles/incident-lead.html) | 複雑なインシデントの際に、現場の対応を調整し、指揮を執ります。 | GitLab.com | [incident.io](https://app.incident.io/gitlab/on-call/schedules/01K77XZFD7X7E3W8T6GDVMKAFF)のローテーション |
| **Service Team Engineer On Call (STEOC)** | [Incident Responder](./roles/incident-responder.html) | チームが所有するサービスの自動アラートに一次対応します。機能開発チームでは、これが標準です。 | GitLab.com | サービスを所有するチームのエンジニアが担当します。ローテーションは [Tier 1 のページ](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-1/#tier-1-for-service-teams-steoc)に掲載されています。 |

重大度の低いインシデントでは、呼び出しを受けた人が複数の役割を担う場合があります。たとえば、S4 のインシデントでは EOC が Incident Lead と Incident Responder を兼ねることがあります。重大度が上がるほど、各役割を別々の人が担うことが重要になり、[Tier 2](#tier-2)の担当者を呼び出す必要があります。

### Tier 2 {#tier-2}

担当者から手動で呼び出しを受けるオンコールのローテーションです。

| **チーム** | **役割** | **機能** | **環境** | **担当者** |
| ---- | ---- | ----------- | ---- | ---- |
| **Communications Manager On Call (CMOC)** | [Communications Lead](./roles/communications-lead.html) | Communications Manager の役割を担います。 | すべての環境 | 通常は GitLab のサポートチームのメンバー |
| **Infrastructure Leadership** | n/a | 重大度の高いインシデントのエスカレーションに対応し、#cto で随時最新の状況を共有します。 | すべての環境 | Infrastructure, Platform 部門の Staff+ または EM |
| **Subject Matter Expert (Tier 2 SME)**| [Incident Responder](./roles/incident-responder.html) |  インシデント発生時に要請に応じて専門知識を生かし、対応を支援します。 | GitLab.com / Dedicated | [専門知識を持つエンジニア](/handbook/engineering/infrastructure-platforms/incident-management/tier2-escalations.md) |

## 役割とチームの対応関係 {#role-team-mapping}

次の表に、インシデント対応で通常どのチームがどの役割を担うかを示します。

| **役割** | **主なチーム** | **代替チーム** |
| ---- | ---- | ---- |
| Incident Lead | インシデントの種類によって異なります（[Incident Lead](./roles/incident-lead.html)を参照 | EOC、IMOC、Product Engineers |
| Incident Responder | サービスチームに Tier 1 ローテーションがあるサービスでは STEOC、それ以外では EOC | EOC、Product Engineers、その他の Subject Matter Experts |
| Communications Lead | CMOC | N/A |

## 役割別の責任の詳細 {#detailed-role-responsibilities}

### Incident Lead の責任 {#incident-lead-responsibilities}

Incident Lead は、インシデント対応を進め、インシデントの情報を最新に保つ責任を負います。この役割は自動的には割り当てられません。インシデントの種類に応じて担当者を決めるのが望ましいです。詳しい選び方は、[ワークフローのセクション](#incident-lead)を参照してください。Incident Lead は、必要に応じて遠慮なく EOC や IMOC などに協力を求めてください。

詳しくは、[Incident Lead の責任](./roles/incident-lead.html)を参照してください。

### Incident Responder の責任 {#incident-responder-responsibilities}

Incident Responder は、インシデントの技術的な調査や解決に携わるすべての人を指します。影響を受けたサービスの担当チームに Tier 1 ローテーションがある場合、一次対応者はそのチームのオンコールエンジニア（STEOC）です。それ以外の場合は EOC が一次対応します。関連する専門知識を持つ GitLab のチームメンバーは誰でも、支援を求められることがあります。

詳しくは、[Incident Responder の責任](./roles/incident-responder.html)を参照してください。

### Communications Lead の責任 {#communications-lead-responsibilities}

Communications Lead は、深刻なインシデントが発生した際に GitLab を代表して情報を発信します。ステータスページの更新を管理し、関係者への通知を調整します。社外の顧客への重大な影響が確認されたインシデントについては、遅滞なく情報を公開できるようにします。

複数のチャンネルで連携して情報を発信する必要がある深刻なインシデントでは、IMOC はインシデントが続く間、Communications Lead に情報発信を任せます。

詳しくは、[Communications Lead の責任](./roles/communications-lead.html)を参照してください。

## チーム別の責任の詳細 {#detailed-team-responsibilities}

### Service Team Engineer On Call（STEOC）の責任 {#service-team-engineer-on-call-steoc-responsibilities}

Service Team Engineer On Call は、チームが所有するサービスのアラートに一次対応し、そのサービスでインシデントが発生した際には Incident Responder を務めます。問題がサービスの範囲外の場合や SRE の支援が必要な場合は EOC に、インシデント対応の調整が必要な場合は IMOC にエスカレーションします。

STEOC は [Incident Responder の責任](./roles/incident-responder.html)と [Tier 1 を担当するサービスチームの責任](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-1/#tier-1-for-service-teams-steoc)を確認しておくことをお勧めします。

### Engineer On Call (EOC) の責任 {#engineer-on-call-eoc-responsibilities}

Engineer On Call は、共有インフラストラクチャと、担当チームがまだ Tier 1 ローテーションに入っていないサービスの主な Incident Responder として、宣言されたインシデントの影響軽減と解決に責任を負います。サービスチームにローテーションがある場合は、呼び出しに応答がなければ EOC が代わりに対応し、SRE の支援が必要な場合は STEOC を支援します。支援が必要な場合や、インシデントの調査にほかの人の協力が必要な場合、EOC は IMOC に協力を求めるのが望ましいです。

EOC は [Incident Responder の責任](./roles/incident-responder.html)を確認しておくことをお勧めします。

### Incident Manager On Call (IMOC) の責任 {#incident-manager-on-call-imoc-responsibilities}

Incident Manager On Call は通常、Incident Lead を務め、インシデント対応の現場で指揮と調整を担います。

重大度の低いインシデントでは、Incident Lead が Communications Lead を兼ねることもよくあります。IMOC は [Incident Lead の責任](./roles/incident-lead.html)と [Communications Lead の責任](./roles/communications-lead.html)の両方を確認しておくことをお勧めします。

_シフトの組み方の概要や、PTO を取得するときや交代要員が必要なときの一般的な対応例については、[Incident Manager のオンボーディング資料](/handbook/engineering/infrastructure-platforms/incident-management/incident-manager-onboarding/#frequently-asked-questions)を参照してください_

### Infrastructure Leadership の責任 {#infrastructure-leadership-responsibilities}

Engineer On Call（EOC）と Incident Manager On Call（IMOC）は、どちらも Infrastructure Leadership にエスカレーションできます。
Infrastructure Leadership が当番の IMOC に代わって対応するのは、当番の IMOC が対応できない場合に限ります。

Infrastructure Leadership を直接呼び出すには、`/inc escalate` を実行し、`Oncall Teams` ドロップダウンメニューから `Infrastructure leadership escalation` を選択してください。

Infrastructure Leadership を呼び出すのは次の場合です。

1. S1 のインシデントが発生した場合は、すべてのケースで Slack の #cto に状況を報告するために呼び出します。
2. IMOC が呼び出しに 15 分以内に応答できない場合に呼び出します。
3. 複数のインシデントが同時に進行して EOC に過度の負担がかかっている場合や、複数の SRE 間で調整が必要な場合は、復旧作業の調整を手伝ってもらい、必要に応じて応援を手配してもらうために呼び出せます。

呼び出しを受けた Infrastructure Leadership は、次のように対応します。

1. インシデント対応の通話に参加する。
2. ほかの SRE の応援が必要かどうかを Incident Responder に尋ねる。
3. IMOC に、担当業務を遂行できる状況かどうかを確認する。
4. Incident Responder が修復作業に専念できるよう、IMOC と CMOC からの技術的な問い合わせの主な窓口を務める。
5. 進行中のすべての S1 インシデントについて、Slack の #cto チャンネルで状況を報告する。

#### CTO への状況報告 {#cto-updates}

Infrastructure Leadership は、GitLab.com と GitLab Dedicated で発生するすべての S1 インシデントについて、対応開始時、ステータスが大きく変わったとき（Investigating から Fixing への変更など）、解決時に、Slack の #cto チャンネルで状況を報告するのが望ましいです。
報告には GitLab.com で使用する incident.io の標準の Summary 形式を使うことをお勧めします。通常はインシデントの概要をコピーして貼り付けられます。
既存の概要が不十分な場合は、Slack の @incident ボットに、経営陣向けのインシデント概要の下書きを依頼できます。

```markdown
:s1: **Incident on GitLab.com**

**Problem**:
(include high level summary)
**Impact**:
(describe the impact to users including which service/access methods and what percentage of users)
**Causes**:
(List of causes if known)
**Response Strategy**:
(What we're doing to remediate the issue)
**— Production Issue —**
Main incident: (link to the incident)
Slack Channel: (link to incident slack channel)

cc @bill, @Siva
```

## チームコーディネーター {#team-coordinators}

### Incident Manager Coordinator {#incident-manager-coordinator}

1. 毎月第 1 火曜日頃に、次の作業を行います。
   - コーディネーターは、[IM のオンボーディング／オフボーディングボード](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/boards/5078854?label_name%5B%5D=IM)で、未完了の `~IM-Onboarding::Ready` と `~IM-Offboarding` の Issue を確認し、該当するチームメンバーをスケジュールに追加します。
   - スケジュールを更新するには、incident.io で [Incident Manager - GitLab SaaS のスケジュール](https://app.incident.io/gitlab/on-call/schedules/01K77XZFD7X7E3W8T6GDVMKAFF)を編集します。
   - 編集時に、変更を適用する日時（通常は第 1 月曜日の 00:00 UTC）をローテーションごとに必ず設定してください。
2. [`#im-general`](https://gitlab.slack.com/archives/C01NY82EJF6)にスケジュールの変更を告知します。MR へのリンクを添え、誰を追加または削除したかを簡潔に伝えます。
3. 月に 1 回、[IM のオンボーディング／オフボーディングボード](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/boards/5078854?label_name%5B%5D=IM)のすべての Issue を確認し、期限を過ぎていないか調べる必要があります。
   期限を過ぎた Issue があれば、コーディネーターはその作成者に、オンボーディングを終えるのにさらに時間や支援が必要かどうかを確認する必要があります。

### Engineer on-call Coordinator {#engineer-on-call-coordinator}

EOC Coordinator は、オンコール担当の SRE の生活の質を高めることと、全社のオンコールエンジニアが自信を持って対応できるように手順を整えることに力を入れています。

EOC Coordinator の担当業務は次のとおりです。

1. EOC の生活の質（QoL）を高めるために、手順やツールの改善点を洗い出し、PI に記録する。
2. 定期的なトレーニングとワークショップを調整する。
3. インシデントレビューや特に注目すべきインシデントの後に、SRE 同士で知識を共有できるようにする。
4. SaaS Platforms 内のほかのチームと調整し、優先順位を決めて、インシデント管理に関わる大規模な変更を進める。

EOC Coordinator は、オンコールとインシデント管理の主要な課題について Ops チームと緊密に連携し、必要に応じて組織内のほかのチームにも協力を求めます。

## 参考資料 {#references}

### その他のエスカレーション {#other-escalations}

必要に応じて、Infrastructure Platforms の各チームにも支援を求められます。
Infrastructure Platforms のリーダーには、PagerDuty の [Infrastructure Platforms Escalation](https://gitlab.pagerduty.com/escalation_policies#PDJ160O)から連絡できます（詳しくは[チームのページ](/handbook/engineering/infrastructure-platforms/)を参照してください）。
Delivery のリーダーには PagerDuty で連絡できます。Delivery グループのページで、[Release Management へのエスカレーション](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/#release-management-escalation)の手順を参照してください。

### インシデントの影響を軽減する方法 - EOC/Incident Manager {#incident-mitigation-methods---eocincident-manager}

1. S1 または S2 のインシデントでユーザーへの影響が広範囲に及ぶことを確認した場合、EOC は、影響の軽減に必要であれば、追加の許可を得ずに[ユーザーをブロックする](https://docs.gitlab.com/ee/administration/moderate_users.html#block-a-user)権限を持ちます。必ず [`Admin Notes` に関する Support のガイドライン](../../../support/workflows/admin_note/#adding-the-note)に従い、インシデントへのリンクと、ブロックの理由を説明する補足事項をメモに残してください。
    1. ユーザーをブロックした場合は、次のフォローアップが必要です。時間の余裕に応じて、インシデント対応中に行っても、影響を軽減した後に行っても構いません。
        1. アカウントでの活動が[不正利用にあたる](/handbook/security/security-operations/trustandsafety/abuse-on-gitlab-com/#abuse-categories)場合は、アカウントを永久にブロックしてクリーンアップできるよう、[Trust and Safety](/handbook/security/security-operations/trustandsafety/#gitlab-team-members-can-reach-trust-and-safety-via)にそのユーザーを報告してください。事象の性質によっては、EOC は SIRT チームへの連絡も検討できます。
        1. 不正利用にあたらない場合は、[関連する機密のインシデント Issue を作成し、CMOC に割り当てます](https://gitlab.com/gitlab-com/gl-infra/production/-/issues/new?issuable_template=confidential_incident_data)。CMOC からユーザーに連絡し、アカウントを一時的にブロックする必要があった理由を説明してもらいます。
        1. ユーザーのトラフィックに悪意があったかどうかを EOC が判断できない場合は、[SIRT](/handbook/security/security-operations/sirt/) チームに調査を依頼してください。
        1. 影響を抑えるためにアカウントをブロックしておく必要がなくなったら、EOC が、軽減策の効果が続いていることと、原因となった動作が判明し、再発しないことを確認します。その確認結果をもとに、IMOC がブロックを解除するかどうかを決めます。
            1. 不正利用が疑われる場合や悪意の有無が不明な場合は、ブロックを解除してはいけません。[Trust and Safety](/handbook/security/security-operations/trustandsafety/#gitlab-team-members-can-reach-trust-and-safety-via) または [SIRT](/handbook/security/security-operations/sirt/)のレビューが終わるまでブロックを継続してください。
            1. CMOC は、アクセスが復旧する前にユーザーに連絡するか、通知を準備しておくのが望ましいです。
            1. 承認後、管理者権限を持つ対応者（通常は EOC）がブロック解除を実行し、承認者、実行者、日付、理由を管理者メモに追記します。

### Incident Manager に協力を求めるタイミング {#when-to-engage-an-incident-manager}

次のいずれかに該当する場合は、Incident Manager に協力を求めることをお勧めします。

1. S1/P1 の報告があった場合、またはセキュリティインシデントが発生した場合
1. GitLab.com アプリケーションの特定のパス全体、または機能の一部をブロックする必要がある場合
1. GitLab.com の本番システムへの不正アクセスがあった場合
1. S3 以上のインシデントが 2 件以上ある場合（ほかの SRE に作業を割り振るのを手伝ってもらうため）

**ご注意ください**。インシデントの重大度が上がると（たとえば S3 から S1 に変更されると）、incident.io が EOC、IMOC、CMOC を自動的に呼び出します。

### 複数のインシデントが同時に発生した場合の対応 {#what-happens-when-there-are-simultaneous-incidents}

複数のインシデントが同時に発生することがあります。1 人の Incident Manager が複数のインシデントに対応できる場合もありますが、特に重大度が高く対応に追われるインシデントが 2 件同時に発生すると、1 人で対応するのは困難です。

複数のインシデントが発生し、ほかの Incident Manager の応援が必要だと判断したら、次の手順に従ってください。

1. Slack の #im-general と該当する[インシデント告知チャンネル](#incident-announcement-channels)の両方に、ほかの Incident Manager の応援を求めるメッセージを投稿します。
2. Slack 経由で対応がない場合、`/inc escalate` を使って Infrastructure Leadership にエスカレーションします。

### 週末のエスカレーション {#weekend-escalations}

EOC は週末もアラートに対応する責任があります。ただし、`~severity::1` または `~severity::2`  _でない限り_、週末に影響の軽減作業を行うのは避けましょう。`~severity::3` と `~severity::4` のインシデントでは、月曜日から金曜日の通常の営業時間内に軽減作業を行っても構いません。質問があれば、[Infrastructure Engineering Manager](https://gitlab.com/gitlab-com/gl-infra/managers)に連絡してください。

`~severity::3` や `~severity::4` のインシデントが繰り返し発生し、週末の作業が必要な場合は、これらを 1 件の `severity::2` インシデントにまとめるのが望ましいです。
重大度の決定に支援が必要な場合、EOC と Incident Manager は `/inc escalate` を使って Infrastructure Leadership に連絡することを推奨します。

### Incident Manager へのエスカレーション {#incident-manager-escalation}

Engineer on Call（EOC）が呼び出しに応答しない場合、呼び出しは Incident Manager（IM）にエスカレーションされます。
重大度の低いものも含め、incident.io 経由のすべてのアラートがこのエスカレーションの対象です。
たとえば、呼び出しが殺到し、EOC が個々の呼び出しの確認に手が回らない場合に起こり得ます。
その場合、IM は Slack の該当する[インシデント告知チャンネル](#incident-announcement-channels)で EOC に連絡し、支援が必要かどうかを確認するのが望ましいです。

メッセージの例

```plaintext
@sre-oncall, I just received an escalation. Are you available to look into LINK_TO_INCIDENT_ESCALATION, or do you need some assistance?
```

EOC が対応できずに応答がない場合は、incident.io アプリでインシデントをエスカレーションすることをお勧めします。これにより、Infrastructure Engineering のリーダーにアラートが届きます。

### 対応チームを呼び出す方法 {#how-to-engage-response-teams}

インシデント対応中に Incident Responder（EOC）、IMOC、Communications Manager（CMOC）の協力が必要になったら、以下のいずれかの方法でオンコール担当者を呼び出してください。PagerDuty のインシデントまたは incident.io のエスカレーションが発生し、選択した **Impacted Service** に応じて適切な担当者が呼び出されます。

- Slack で `/inc escalate` コマンドを実行し、次の表を参考に `Oncall team` ドロップダウンメニューから該当するチームを選択します。

| 呼び出すチーム | サービス名 |
| ----- | ----- |
| dotcom EOC | dotcom EOC |
| dotcom IMOC | dotcom IMOC |
| CMOC | dotcom CMOC |

### 顧客との直接のやり取りを必要とするインシデント {#incidents-requiring-direct-customer-interaction}

S1 または S2 のインシデント対応中に、1 人以上のお客様と直接話したほうがよいと判断した場合は、そのための Zoom ミーティングを新たに開くのが望ましいです。主に次の 2 つのケースが該当します。

1. 影響が特定の 1 人または少数のお客様に限られ、GitLab.com の使い方をお客様に聞くことが解決の糸口になる場合。
1. 数時間にわたる全面停止やリージョン単位の災害復旧（DR）など、大規模なインシデントが発生し、主要なお客様と直接話すのが望ましい場合。通常は、別の手段でも状況をお伝えしたり、追加の質問に答えたりするためです。

お客様と直接話すには手間がかかり、影響の軽減作業に集中できなくなるおそれもあります。この方法は必要性が明らかな場合に限り、控えめに使うことをお勧めします。

お客様と直接話すための通話は、現在の Incident Manager が次の手順で手配します。

1. お客様との通話に専念する 2 人目の Incident Manager を決めます。すでにインシデント対応に参加している人の中に担当できる人がいなければ、#im-general に `/here A second incident manager is required for a customer interaction call for XXX` などと投稿して応援を求めます。
2. 状況を共有し、追加の支援を得るため、[Infrastructure Leadership の当番](#infrastructure-leadership-responsibilities)を呼び出します。
3. 主担当の CSM としてお客様との通話に専念する Customer Success Manager を決めます。誰に頼めばよいかわからない場合は、Infrastructure Leadership にも相談してください。
4. この 2 人に、これまでの経緯と現在の状況を把握できるよう、インシデント対応の本会議への参加を依頼します。影響の軽減作業に集中するために必要であれば、別の Zoom ミーティングで情報を共有しても構いません（その後、お客様との通話にも使えます）。

これまでの経緯と現在の状況を把握したら、Engineering Communications Lead は次の手順でお客様との通話を開始し、進行します。

1. まだ Zoom ミーティングを開始していなければ、新たに開始します。主担当の CSM を招待します。
1. Engineering Communications Lead と CSM は、所属が `GitLab` であることと各自の役割（`CSM`、`Engineering Communications Lead`）がわかるように Zoom の表示名を設定するのが望ましいです。
1. CSM を通じて、話し合いに参加していただく必要のあるお客様を招待します。
1. Engineering Communications Lead と Incident Manager は、双方の通話で正確な情報を共有できるよう、非同期での状況報告を優先する必要があります。インシデント専用の Slack チャンネルの利用を検討し、お客様との通話を始める前に共有方法を決めておいてください。
1. Engineering Communications Lead と CSM は、インシデント対応に必要な間、2 人ともお客様との Zoom に参加し続けるのが望ましいです。話の流れを見失わないよう、どちらも社内のインシデント対応用 Zoom とお客様との通話用 Zoom を行き来するのは避けてください。

EOC やほかの開発者を含め、インシデント対応の参加者のほぼ全員がお客様と直接作業する必要がある場合もあります。その場合は必ずお客様との通話用 Zoom を使い、社内のインシデント対応用 Zoom は使わないでください。こうすれば、お客様と通話やテキストチャットでやり取りしながら、一次対応者は必要なときにインシデント対応用 Zoom ですぐに社内のやり取りを再開できます。

## 是正措置 (Corrective Actions) {#corrective-actions}

是正措置（CA）は、インシデントを受けて作成する作業項目です。
`~"corrective action"` ラベルを付けるのは、インシデントを受けて作成した Issue に限るのが望ましいです。
是正措置は、同様のインシデントの再発防止や影響を軽減するまでの時間短縮を目的としており、インシデント管理サイクルの一部をなしています。
後の分析に役立てるため、是正措置は必ずインシデント Issue に関連付けてください。

是正措置を担当するのは、影響を受けたサービスを所有するチームです。信頼性が合意した基準を下回ると、[エラーバジェット](/handbook/engineering/error-budgets/)に基づいて機能開発を停止するため、担当チームは新機能の開発よりも、サービスの信頼性を回復するための是正措置を優先します。

[Production Engineering プロジェクト](https://gitlab.com/gitlab-com/gl-infra/production-engineering/-/issues/new)で是正措置の Issue を作成する際は、[是正措置の Issue テンプレート](https://gitlab.com/gitlab-com/gl-infra/reliability/-/blob/master/.gitlab/issue_templates/incident-corrective-action.md)を使うことをお勧めします。これにより、形式やラベルに加え、[完了までのサービスレベル目標](/handbook/product-development/how-we-work/issue-triage/#severity-slos)の適用方法や監視方法も統一できます。

`~"corrective action"` ラベルが付いた Issue には、自動的に `~"infradev"` ラベルが付与されます。
各チームが開発時と同じ手順に従って、[定められた期間内](/handbook/product-development/how-we-work/issue-triage/#severity-slos)にこれらの Issue を解決できるようにするためです。
詳しくは [infradev プロセス](/handbook/product/product-processes/#infradev)を参照してください。

### 是正措置 Issue 作成時のベストプラクティスと例 {#best-practices-and-examples-when-creating-a-corrective-action-issue}

- [SMART](https://en.wikipedia.org/wiki/SMART_criteria)の基準に従い、具体的で、測定でき、達成可能で、関連性があり、期限が明確な措置にする。
- 是正措置のきっかけとなったインシデントへのリンクを張る。
- 関連するインシデントのうち最も高い重大度を示す Severity ラベルを付ける。
- 作業の[緊急度](/handbook/product-development/how-we-work/issue-triage/#priority)を示す優先度ラベルを付ける。原則としてインシデントの重大度に合わせるのが望ましい。
- 該当する場合は、影響を受けたサービスのラベルを付ける。
- プロジェクト内のどのエンジニアが是正措置の Issue を引き受けても進め方がわかるよう、背景を十分に説明する。
- 次のような是正措置は避ける。
  - 抽象的すぎて具体性に欠ける（最もよくある誤り）
  - インシデントの表面的な症状にしか対処しない
  - 人為的なミスが増える
  - インシデントの再発防止にも、影響を軽減するまでの時間短縮にも役立たない
  - 速やかに実施できない（期限が明確でない）
- 記述例（ポストモーテムのベストプラクティスを扱う複数のページから抜粋）

| 悪い表現 | より良い表現 |
| ------------ | ------ |
| 停止の原因となった問題を修正する | （具体的）ユーザーの住所入力フォームで無効な郵便番号が入力されても安全に処理する |
| この状況の監視方法を調べる | （実行可能）このサービスのエラー率が 1% を超えたら必ずアラートが出るようにする |
| 更新前にデータベーススキーマを解析できることをエンジニアに確認してもらう | （範囲が明確）スキーマの変更を提出前に自動でチェックする仕組みを追加する |
| アーキテクチャを改善して信頼性を高める | （期限が明確で具体的）サービスの単一障害点をなくすため、冗長ノードを追加する |

## ランブック {#runbooks}

オンコールエンジニア向けに[ランブック](https://gitlab.com/gitlab-com/runbooks)を用意しています。プロジェクトの README に、上記の役割ごとのチェックリストへのリンクがあります。

**GitLab.com の停止時には**、runbooks リポジトリのミラーが Ops インスタンス https://ops.gitlab.net/gitlab-com/runbooks で利用可能です。

### 現在の EOC の確認方法 {#who-is-the-current-eoc}

現在の EOC を確認するには `@sre-oncall` ハンドルを使ってください

### 現在の EOC にいつ連絡するか {#when-to-contact-the-current-eoc}

現在の EOC には Slack の `@sre-oncall` で連絡できます。このハンドルを使うのは次の場合に限ってください。

1. デプロイパイプラインを停止するために支援が必要な場合。なお、[インシデントを報告](/handbook/engineering/infrastructure-platforms/incident-management/#reporting-an-incident)してカスタムフィールド「Blocks Deployments」を「Yes」に設定することでも停止できます。
1. [変更管理](/handbook/engineering/infrastructure-platforms/change-management/)の手順に従って本番環境を変更する際に、必須の手順として EOC に承認を求める必要がある場合。
1. それ以外の相談については、[支援を受ける方法](/handbook/engineering/infrastructure-platforms/getting-assistance/)を参照してください。

Slack で `@sre-oncall` に連絡があれば、EOC はできる限り早く応答しますが、状況によってはすぐに対応できない場合があります。緊急で直ちに応答が必要な場合は、[インシデントの報告](/handbook/engineering/infrastructure-platforms/incident-management/#reporting-an-incident)を参照してください。

## インシデントの報告 {#reporting-an-incident}

GitLab のチームメンバーが GitLab.com でインシデントの疑いのある事象を報告する際は、以下の手順に従ってインシデントを宣言してください。EOC がオンラインになり、インシデントについてやり取りできるようになるまで、オンラインのままお待ちください。ご協力ありがとうございます！

### Slack 経由でインシデントを報告する {#report-an-incident-via-slack}

GitLab の Slack で `/incident` または `/inc` と入力し、画面の指示に従ってインシデント Issue を作成します。
迷ったときは常に安全を期して重大度を高めに選び、本番環境で起きた問題については確信が持てなくてもインシデントを宣言するほうがよいでしょう。
重大度の高いバグも、この手順で報告することをお勧めします。必要に応じて適切なエンジニアリングチームに確実に協力を求められるためです。

![インシデント宣言の Slack ウィンドウ](/images/engineering/infrastructure/incident-management/incident-declare-slack.png)
_インシデント宣言の Slack ウィンドウ_

| フィールド | 説明 |
| ----- | ----------- |
| Name | 何が起きているかを簡潔に記入します。空欄にしておき、後で変更しても構いません |
| Incident Type | 影響を受けるサービスに応じて、GitLab.com、Dedicated、SIRT、Gameday から適切な種類を選びます |
| Initial status | 問題を確認済みですぐに調査したい場合は「Active incident」を、初期調査を行う場合は「Triage a problem」を選びます |
| Severity | 重大度を判断できなくても、顧客への影響が大きい場合は S1 または S2 を選んでください。詳しくは[インシデントの重大度](#incident-severity)を参照してください。EOC が自動的に呼び出されるのは S1 と S2 の場合だけです。 |
| Summary (optional) | 何が起き、どのような影響があったのか、現時点で把握している内容を記入します。詳しく書いても構いません |

![インシデント宣言の結果](/images/engineering/infrastructure/incident-management/incident-declare-results.png)

_インシデント宣言の結果_

GitLab にインシデント Issue が作成され、インシデント専用の Slack チャンネルも開設されます。incident.io が両方へのリンクを該当する[インシデント告知チャンネル](#incident-announcement-channels)に投稿します。そのリンクから専用の Slack チャンネルに参加し、オンコールエンジニアとインシデントについて話し合ってください。S3 または S4 を宣言し、EOC の支援が必要な場合は、そのチャンネルに `/inc escalate` と入力してエスカレーションしてください。

## Outage、Degraded、Disruption の定義およびコミュニケーションのタイミング {#definition-of-outage-vs-degraded-vs-disruption-and-when-to-communicate}

以下は、Status.io の用語に基づく Service Disruption（Outage）、Partial Service Disruption、Degraded Performance の定義を初めて改訂したものです。
データは [Key Service Metrics Dashboard](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1)のグラフに基づいています。

Outage と Degraded Performance の判定基準は次のとおりです。

1. `Degraded` は、サービスの Apdex が文書に定めた SLO を下回るか、エラー率が文書に定めた SLO を上回る状態が 5 分間続いた場合です。
1. `Outage`（Status = Disruption）は、エラー率がグラフの Outage ラインを上回る状態が 5 分間続いた場合です

![性能低下とサービス停止](/images/handbook/engineering/infrastructure-platforms/incident-management/SLI-degraded-outage.png)

Degraded と Outage のどちらでも、発生から 5 分が経過したら、Engineer on Call と Incident Manager は CMOC に社外への連絡の支援を求めるのが望ましいです。短時間で解消したインシデント（「blip」）も含め、継続時間が合計 5 分を超えるすべてのインシデントについて、発生から 1 時間以内に、できる限り早く公表することをお勧めします。

SLO は [runbooks/rules](https://gitlab.com/gitlab-com/runbooks/blob/master/rules/service_apdex_slo.yml)に記載されています。

GitLab.com が Degraded または Disrupted の状態にあるかどうかは、次のグラフで確認します。

1. Web サービス
    - [Error Ratio](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=8&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=web&var-stage=main&var-sigma=2)
    - [Apdex](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=web&var-stage=main&var-sigma=2&fullscreen&panelId=7)
1. API サービス
    - [Error Ratio](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=8&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=api&var-stage=main&var-sigma=2)
    - [Apdex](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=7&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=api&var-stage=main&var-sigma=2)
1. Git サービス（外部からの Git 操作）
    - [Error Ratio](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=8&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=git&var-stage=main&var-sigma=2)
    - [Apdex](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=7&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=git&var-stage=main&var-sigma=2)
1. GitLab Pages サービス
    - [Error Ratio](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=8&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=pages&var-stage=main&var-sigma=2)
    - [Apdex](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=7&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=pages&var-stage=main&var-sigma=2)
1. Registry サービス
    - [Error Ratio](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=8&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=registry&var-stage=main&var-sigma=2)
    - [Apdex](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=7&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=registry&var-stage=main&var-sigma=2)
1. Sidekiq
    - [Error Ratio](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=sidekiq&var-stage=main&var-sigma=2&fullscreen&panelId=8)
    - [Apdex](https://dashboards.gitlab.net/d/general-service/service-platform-metrics?orgId=1&fullscreen&panelId=7&var-PROMETHEUS_DS=Global&var-environment=gprd&var-type=sidekiq&var-stage=main&var-sigma=2)

Partial Service Disruption は、GitLab.com のサービスやインフラストラクチャの一部だけでインシデントが発生している状態です。たとえば、次のような問題が発生していても、それ以外は GitLab.com が正常に稼働している場合が該当します。

1. CI/CD の保留中ジョブの遅延
1. リポジトリミラーリングの遅延
1. マージリクエストなど特定の機能に影響する重大度の高いバグ
1. 1 台の Gitaly ノードで不正利用や性能低下が発生し、一部の Git リポジトリに影響が出ている状態。Gitaly のサービスメトリクスで確認できます

### 重大度の高いバグ {#high-severity-bugs}

重大度の高いバグの場合も、[インシデントの報告](/handbook/engineering/infrastructure-platforms/incident-management/#reporting-an-incident)の手順でインシデントを作成することをお勧めします。作成されたインシデント Issue で経緯と対応を追跡できます。

進行中または予定されているデプロイに重大度の高いバグが含まれる場合は、[デプロイをブロックする](/handbook/engineering/deployments-and-releases/deployments/#deployment-blockers)手順に従ってください。

## セキュリティインシデント {#security-incidents}

セキュリティに関係する可能性があるインシデントでは、Slack で `/security` を使って Security Engineer on-call を呼び出してください。詳しくは [Security Engineer On-Call の呼び出し方法](/handbook/security/security-operations/sirt/engaging-security-on-call/)を参照してください。

## コミュニケーション {#communication}

インシデントの影響を受けるすべての人にとって、情報は貴重です。不意の事態を極力減らし、今後の見通しを伝えるには、情報の流れを適切に管理することが欠かせません。私たちは、関係者が適切に計画を立てられるよう、状況の変化を随時伝えることを目指しています。

情報の伝え方は、次の 3 点に応じて決めます。

1. 情報の種類
1. 誰に伝えるか
1. どの程度急いで伝える必要があるか

また、関係者全員が対応に集中できるよう、情報過多を避ける必要があります。

そのため、以下の手段を用意しています。

1. インシデントごとに専用の Zoom 通話を用意します。該当する[インシデント告知チャンネル](#incident-announcement-channels)で案内された専用の Slack チャンネルに、Zoom 通話へのリンクがあります。
1. 複数人が記入する必要がある場合は、[共有テンプレート](https://docs.google.com/document/d/1NMZllwnK70-WLUn_9IiiyMWeXs-JKPEiq-lordxJAig/edit#)をもとに Google ドキュメントを作成します。
1. 社内への状況報告には[インシデント告知チャンネル](#incident-announcement-channels)を使います。
1. status.io を通じて status.gitlab.com を定期的に更新します。更新情報は Twitter などの各種メディアに配信されます。
1. [Production](https://gitlab.com/gitlab-com/production) 関連の Issue（インシデントと変更の Issue）には、Infrastructure の作業キューとは別に専用のリポジトリを用意しています。

### インシデント告知チャンネル {#incident-announcement-channels}

インシデントの告知には、次の 3 つの専用 Slack チャンネルを使います。

- [#incidents](https://gitlab.slack.com/archives/incidents)ですべてのインシデントを告知します
- [#incidents-dotcom](https://gitlab.slack.com/archives/incidents-dotcom)ですべての .com のインシデントを告知します
- [#incidents-dedicated](https://gitlab.slack.com/archives/incidents-dedicated)で [Dedicated](/handbook/support/workflows/dedicated/)のすべてのインシデントを告知します

### ステータス {#status}

インシデントに関する[情報発信](#communication)は status.io で管理し、status.io が [status.gitlab.com](https://status.gitlab.com)を更新します。status.io のインシデントには **state** と **status** があり、CMOC が更新します。

status.io でインシデントを作成するには、Slack で `/woodhouse incident post-statuspage` を使用できます。

#### セキュリティインシデント中のステータス {#status-during-security-incidents}

たとえば次のような場合は、status.io への投稿やツイートを見送ることがあります。そうすることで、セキュリティアップデートをリリースするまで GitLab Self-Managed インスタンスの安全を守れる場合があります。

- パス内の問題のある文字列を除外するなど、URL の一部だけをブロックできる場合。
- GitLab.com のログを検索した結果、過去 1 週間に該当 URL の使用がない場合。

#### State と Status {#states-and-statuses}

state と status の定義と変更のルールは次のとおりです。

| **State** | **定義** |
| ----- | ---------- |
| Investigating | インシデントが見つかったばかりで、影響や原因がまだはっきりしない状態です。EOC が対応を開始してから 30 分を超えてもこの状態が続く場合は、Incident Manager On Call にエスカレーションするのが望ましいです。 |
| Active | インシデントが進行中で、まだ影響を軽減できていない状態です。**注意** 影響を軽減した後は、インシデントを `Active` のままにしないようにしましょう。 |
| Identified | インシデントの原因が特定できたと考えられ、**影響を軽減するための対策を立て、合意した状態です**。 |
| Monitoring | 対策を実施し、メトリクスを監視して通常の水準で稼働しているか確認している状態です。どの対策で解決に至ったかが明確で、影響が再発しないと十分に確信できる場合は、この状態を飛ばすほうが望ましいです。 |
| Resolved | インシデントの影響が軽減され、ステータスが Operational に戻った状態です。解決後は、インシデントを[レビュー対象としてマーク](/handbook/engineering/infrastructure-platforms/incident-review)し、[是正措置](/handbook/engineering/infrastructure-platforms/incident-management/#corrective-actions)を定められます。|

Status は state とは別に設定できます。両者を一致させる必要があるのは、問題が

| **Status** | **定義** |
| ------ | ---------- |
| Operational | インシデントの起票前と解決後のデフォルトのステータスです。すべてのシステムが正常に稼働しています。 |
| Degraded Performance | ユーザーに断続的に影響が出ていますが、広範囲またはシステム全体に及ぶ影響はメトリクスでも報告でも確認されていません。 |
| Partial Service Disruption | ユーザーに影響が及ぶ割合が SLO に違反する水準です。Incident Manager On Call に対応を要請し、解決まで 30 分を超える時間にわたって監視を続ける必要があります。 |
| Service Disruption | サービス停止（Outage）です。Incident Manager On Call に対応を要請する必要があります。 |
| Security Issue | セキュリティ脆弱性が公表され、セキュリティチームがステータスページへの掲載を要請した状態です。 |

## 重大度 {#severities}

### インシデントの重大度 {#incident-severity}

組織全体で適切に対応できるよう、インシデントの開始時に **その時点で** 得られる情報に基づいて重大度を決めるのが望ましいです。新たな情報が得られたら重大度を変更できますし、見直すことをお勧めします。重大度にはインシデントの影響が最も大きかった時点の水準を反映し、影響の軽減後や解決後もその水準を維持するのが望ましいです。**顧客への影響と GitLab への影響のどちらか一方でも基準を満たしたら、その行の重大度を割り当てるのが望ましいです。**

Incident Manager と Engineers On-Call は、重大度を判断する際に次の表を参考にできます。

| 重大度 | 影響 | GitLab の対応 | 例 |
|--------|-------------|-------------|---------------------|
| Severity:1 **緊急** | **顧客への影響** <br> ユーザーへの影響が極めて大きく、ユーザーの顧客や事業成果にまで影響が及ぶ <br><br> **または** <br><br> **GitLab への影響** <br> 事業に損害が生じる可能性が高いか、損害が深刻である <br> Dedicated の場合 <br>    - Dedicated フリートの規模の調整や運用に深刻な支障が出る <br>      または <br>      - 影響の大小を問わず、目に見える影響があり、対応をエスカレーションした Dedicated 顧客が解約するリスクが高い |直ちに総力を挙げて対応する | - 顧客向けサービスの停止 <br> - データ侵害の確認または RED/ORANGE データの露出 <br> - 顧客データの喪失 <br> - GitLab のプラットフォームまたはサプライチェーンに対する、手順が単純で実行可能と確認された攻撃 <br> - 現に悪用されている重大な RCE、またはパッチが未適用で到達可能であり、悪用の可能性を判断するテレメトリがない重大な RCE <br> - 報道、顧客、研究者によるゼロデイの公表などで公になった重大な脆弱性 <br> - 外部の第三者が強い権限を持つ GitLab サービスアカウントを掌握 <br> - Dedicated 事業への影響として、フリートの変更や規模の調整を自動で行えず、バージョンのずれや手作業が大幅に増加 <br> - Dedicated 事業への影響として、対応能力が限界に達し、重要顧客、特にエスカレーション中の高リスク顧客への対応品質が低下 <br> - GitLab Self-Managed の月次マイナーリリースまたはメジャーリリースに間に合わないリスク |
| Severity:2 **高** | **顧客への影響** <br> ユーザーへの影響が大きく、社内業務に支障が出る <br><br> **または** <br><br>**GitLab への影響** <br> 事業に損害が生じる可能性があるか、損害の程度が大きい <br> Dedicated の場合 <br> - 修正作業によりフリートへの展開が 1 週間を超えて滞る <br> または <br>  - 製品に目に見える影響はないが、対応をエスカレーションした Dedicated 顧客が解約するリスクが高い | 要員の割り当て、チーム間の調整、関係者への定期的な状況報告を行う | - 一部の顧客が顧客向けサービスを利用できない<br> - 主要機能に重大な影響が及んでいる<br> - 権限昇格にアカウントの侵害、または内部者の動機と知識が必要となるケース<br>- 悪用の証拠があるか、報道機関が強い関心を寄せている重大度の高い脆弱性<br>- GitLab の機密性の高いシステムへの不正アクセスの疑い<br>- GitLab のクラウドインフラストラクチャでのマルウェア検出 |
| Severity:3 **中** | **顧客への影響** <br> ユーザーへの影響は中程度で、社内業務に支障が出る可能性がある <br><br> **または** <br><br> **GitLab への影響** <br> 事業に損害が生じる可能性が低いか、損害が軽微である | 通常の運用手順の範囲を超える対応に要員を振り向ける | - 軽微な性能低下<br>- 重要度の低い機能が本来の性能を発揮できない<br>- 重要度の低いシステムでの一般に出回っているマルウェアの検出  |
| Severity:4 **低** | **顧客への影響**: <br> ユーザーへの影響は小さく、社内業務のやり方が変わる可能性がある <br><br> **または** <br><br> **GitLab への影響** 事業への損害はごくわずか | 標準手順に従って問題を解決する | - 顧客に不便が生じるが、回避策がある<br>- 利用を続けられる程度の性能低下<br>- RED/ORANGE データに影響のない GitLab セキュリティポリシー違反  |

### アラートの重大度 {#alert-severities}

1. アラートの重大度でインシデントの重大度が決まるとは限りません。1 件のインシデントで重大度の異なるアラートがいくつも発生することがありますが、インシデントの重大度は上記の定義に従って判断します。
1. 将来的には、個々のアラートを特定の SLO ごとに集約できるサービスレベル監視を通じて、インシデントの重大度の判定を自動化することを目指しています。

## インシデントデータの分類 {#incident-data-classification}

GitLab の[データ分類基準](/handbook/security/policies_and_standards/data-classification-standard/#data-classification-levels)では、データの分類レベルを 4 段階に定めています。

- RED データは、Issue が機密であっても、決してインシデントに含めるべきではありません。
- ORANGE と YELLOW のデータは含めても構いません。担当の Incident Manager は、インシデント Issue が機密に設定されているか、データが内部ノートに記載されていることを確認するのが望ましいです。

Incident Manager は、状況を慎重に見極めて判断することが望まれます。原則として、可能な限り Issue 全体を機密にするよりも内部ノートを使うことをお勧めします。
特に目立った情報を含まない数行のログなら、データセキュリティ上の問題はないかもしれません。一方、大量のログやクエリなどのデータには、より厳しいアクセス制限が必要です。

## インシデントのワークフロー {#incident-workflow}

### 概要 {#summary}

インシデントのライフサイクル全体を incident.io で管理します。`S1` と `S2` のインシデントにはすべてレビューが必要です。その他のインシデントも、[こちらの手順](/handbook/engineering/infrastructure-platforms/incident-review/#the-criteria-which-triggers-a-review)でレビューできます。

インシデントを[報告](/handbook/engineering/infrastructure-platforms/incident-management/#reporting-an-incident)し、サービスの品質低下が解消して再発の可能性が低くなった時点で解決済みにします。

### 断続的または自然に解消するインシデント {#intermittent-and-self-resolving-incidents}

断続的または自然に解消するインシデントでは、対応者が調査している間はインシデントを `Active -> Investigating` に保ち、影響の軽減やサービスの復旧に取り組んでいる間は `Active -> Fixing` を使用します。サービスが正常で、対応者が再発を監視している場合は、是正措置を講じていない場合や、原因が外部にあり私たちの管理外である場合も含め、`Active -> Monitoring` を使用します。影響が再発した場合は、対応内容に応じてインシデントを Investigating または Fixing に戻します。

再発のリスクが不明な場合、Incident Lead は、解決済みにするまでどのくらい Monitoring を続けるかを伝えるのが望ましいです。監視期間は、再発のパターンと、対応者が復旧にどれだけ確信を持てるかに応じて決めることをお勧めします。近いうちに再発する可能性が低くなるまで、顧客向けの status.io のインシデントは解決済みにしないでください。

### Incident Lead {#incident-lead}

Incident Lead は、インシデント対応を進め、インシデントの情報を最新に保つ責任を負います。インシデントの開始後に担当者を明示的に指定します。
インシデントの種類に応じて、たとえば次のように担当者を選ぶことをお勧めします。

- 単純なインシデントでは、影響を受けたシステムに最も詳しいチームメンバー（多くの場合は報告者）が適任です。
- 複雑なインシデントでは調整が必要なため、通常は IMOC（Sev1/2）または EOC（Sev3/4）が指揮を執るのが望ましいですが、プロダクトエンジニアやエンジニアリングマネージャーもこの役割を担えます。
- Delivery 関連のインシデントでは、Release Manager が適任であることが多いです。
- セキュリティインシデントでは、通常は Security チームのメンバーが指揮を執るのが望ましいです。

### タイムライン {#timeline}

incident.io のウェブ画面でインシデントを開き、ページ下部の Activity セクションで「Highlights」を「All Activity」に変更すると、タイムラインが表示されます。
インシデント専用の Slack チャンネルの投稿に `:pushpin:` (📌) または `:star` (⭐) の絵文字でリアクションすると、タイムラインに項目を追加できます。`:pushpin:` でリアクションすると、GitLab インシデント Issue に公開コメントが残ります。`:star:` でリアクションすると、GitLab インシデント Issue に内部コメントが追加されます。Slack メッセージに添付された画像は incident.io のタイムラインに追加されますが、GitLab Issue には投稿されません。

### ラベル付け {#labeling}

現在は GitLab のラベルだけでインシデントの状態を表す運用をやめ、すべてのインシデントについて incident.io の情報を正としています。
ただし、一部のラベルは incident.io がインシデントの状態に応じて設定します。

#### ワークフローのラベル付け {#workflow-labeling}

| **ラベル** | **ワークフロー状態** |
| ----- | -------------- |
| `~Incident::Active` | インシデントが進行中であることを示します。初期の重大度は起票時に割り当てます。インシデントを `Active -> Investigating` または `Active -> Fixing` にすると、このラベルが付きます |
| `~Incident::Mitigated` | インシデントが軽減されたことを示します。このラベルは、インシデントステータスが `Active -> Monitoring` に設定されている場合に適用されます |
| `~Incident::Resolved` | SRE の対応が終わり、アラートの原因となった状態が解消したことを示します。インシデントが "Post-incident" または "Closed" のライフサイクル段階にあるときに適用されます。 |

#### 他のインシデントラベル {#other-incident-labels}

指標の集計や追跡に使うメタデータとして、インシデント Issue に次のラベルを付けます。

| **ラベル** | **目的** |
| ----- | ------- |
| `~incident`（自動付与） | 指標の追跡や、インシデント Issue をひと目で見分けるために使います。 |
| `~blocks deployments` | インシデントがアクティブな場合、デプロイをブロックすることを示します。このラベルは、incident.io のカスタムフィールド「Blocks Deployments」が「yes」になると付きます。`~severity::1` および `~severity::2` インシデントに自動的に適用されます。 |
| `~blocks feature-flags` | インシデントがアクティブな間、フィーチャーフラグの変更をブロックすることを示します。このラベルは、incident.io のカスタムフィールド「Blocks Deployments」が「yes」になると付きます。`~severity::1` および `~severity::2` インシデントに自動的に適用されます。 |

### 重複 {#duplicates}

重複したインシデントが作成された場合、EOC が適切なプライマリインシデントに統合します。
統合先にできるのはオープンなインシデントだけなので、統合のために一時的に再オープンする必要がある場合があります。

### フォローアップ Issue {#follow-up-issues}

incident.io で「Follow-up」が作成されると、GitLab Issue が自動的に作成されます。インシデント Slack チャンネルにリンクを貼ることで、任意の GitLab Issue を Follow-up 項目として追加できます。
Follow-up 項目はデフォルトで [incident-follow-ups プロジェクト](https://gitlab.com/gitlab-com/gl-infra/incident-follow-ups/-/issues)に作成されます。インシデントの終了後、適切なプロジェクトに移すことをお勧めします。

### ワークフロー図 {#workflow-diagram}

```mermaid
  graph TD
    A(Incident is declared) --> |initial severity assigned| B(Active->Investigating)
    A -.-> |If duplicate| Z(Merged)
    B --> |"Fix identified"| C(Active->Fixing)
    B --> |"Impact stopped; watch for recurrence"| D(Active->Monitoring)
    C --> |"Fix deployed"| D(Active->Monitoring)
    D --> |"Impact recurs"| B
    D --> |"Incident resolved"| E(Resolved)
    E --> |"S1 or S2"| F(Post-Incident Review)
    E --> |"S3 or S4"| G(Incident Closed)
```

## ニアミス {#near-misses}

ニアミス（「ニアヒット」「ヒヤリハット」とも呼びます）とは、インシデントにつながるおそれがあったものの、実際にはインシデントに至らなかった想定外の出来事です。

### 背景 {#background}

米国では、航空安全報告システムが 1976 年以来、ヒヤリハットの報告を収集しています。ニアミスの観察とその他の技術の進歩により、死亡事故の発生率は約 65%減少しました。
[出典](https://en.wikipedia.org/wiki/Near_miss_(safety))

[John Allspaw は次のように述べています](https://qz.com/504661/why-etsy-engineers-send-company-wide-emails-confessing-mistakes-they-made)。

> ニアミスはワクチンのようなものです。誰にも何にも害を及ぼすことなく、
> 将来、会社がより深刻なミスを防ぐ力を高めてくれます。

### ニアミスの取り扱い {#handling-near-misses}

ニアミスが発生した場合は、通常のインシデントと同じように扱うのが望ましいです。

1. [インシデント](/handbook/engineering/infrastructure-platforms/incident-management/#reporting-an-incident) Issue がまだなければ作成します。実際にインシデントが発生していたらどの程度の影響があったかに応じて重大度ラベルを付け、さらに `~Near Miss` ラベルも付けます。
1. [是正措置](/handbook/engineering/infrastructure-platforms/incident-management/#corrective-actions)は実際のインシデントと同じように扱うのが望ましいです。
1. インシデントレビューの責任者には、ニアミスに気付いたチームメンバーを指定するのが望ましいです。状況によっては、発生の経緯に最も詳しいチームメンバーが適任です。
