---
title: "スケジュール自動化（スケジュール型フロートリガー）"
status: ongoing
creation-date: "2026-12-10"
authors: ["@squadri", "@pmartinsgl"]
coaches: []
dris: ["@mnohr", "@kkislay"]
owning-stage: "~devops::ai coding"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/scheduled_automations/
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
lastmod: "2026-12-18T18:17:02Z"
translated_at: "2026-12-20T10:11:25+09:00"
translator: codex
stale: false
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->

{{< engineering/design-document-header >}}

## 概要

この文書では、Duo Agent Platform（DAP）で[スケジュール自動化](https://gitlab.com/groups/gitlab-org/-/work_items/22284)をどのように実装したかと、設計上の各判断の理由を記録します。イベントタイプは `scheduled` で、[Automations への名称変更](https://gitlab.com/groups/gitlab-org/-/work_items/23940)前はスケジュール型トリガーと呼んでいました。

スケジュール自動化は、人の操作や GitLab イベントを必要とせず、スケジュールに従ってフローを実行します。自動化ごとに、フローと同じロールで**複合 ID を無効にした専用サービスアカウント**を用意し、そのアカウントで実行します。スケジュールは新しい `ai_flow_schedules` テーブルに保存します。cron ワーカーは、`Ci::PipelineSchedule` がすでに大規模環境で使っている仕組みを再利用して、実行を指示します。

リリース状況は次のとおりです。

- **Customer Zero（社内向け、実験段階）：** [gitlab-org&23872](https://gitlab.com/groups/gitlab-org/-/work_items/23872)。完了しました。
- **ベータ版（19.6）：** [gitlab-org&24075](https://gitlab.com/groups/gitlab-org/-/work_items/24075)。完了しました。実験機能とベータ機能が有効な環境では[デフォルトで有効](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270414)です。インスタンス、グループ、プロジェクト単位で無効にできます。
- **一般提供（GA）：** [gitlab-org&23873](https://gitlab.com/groups/gitlab-org/-/work_items/23873)。対応中です。実行回数の制限、スキップ状況の表示、残るセキュリティ修正を扱います。ロールの選択を含めるかは未定です。

## 背景と課題

DAP にはスケジュールに従って処理を実行する仕組みがなく、すべてのトリガーはイベント（`mention`、`assign`、`merge_request_ready`、`work_item_status_changed`）に反応するものでした。お客様からは、夜間の脆弱性修正、週次のダイジェスト、月次のトリアージ、古いブランチの削除などを定期実行したいという要望がありました。お客様はこれを[有効期間の長い PAT を使った CI パイプラインのスケジュール実行](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3470652106)で実現していましたが、セキュリティ上の懸念が生じ、競合ツールと比べて DAP を選ぶ利点が薄れていました。

難しかったのはスケジュールの管理よりも、誰の権限で実行するかでした。対話型トリガーはすべて**複合 ID** を使います。フローのサービスアカウントがトリガーを起動した人の代理で動作するため、実行時に使えるのは両者に共通する権限だけです。午前 2 時に作動するスケジュールには権限を突き合わせる相手がいないため、次の 3 つの問題が生じます。

1. **認可：** 複合 ID がなければ、エージェントはサービスアカウントのロールで許可された操作をすべて単独で実行できます。複合 ID に依存していた制御は、今後は単独で機能する必要があります（[脅威モデル](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65)）。
2. **請求と利用資格：** Duo はシートを持つ人を前提に利用資格を確認していました。サービスアカウントはアドオンのシートを持てないため、スケジュール実行は「forbidden to access Duo Workflow」エラーで失敗しました（[スケジュール型トリガーの Issue での請求に関する議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3676881696)）。
3. **負荷：** 無人実行では、決まった時刻にエージェントのセッション、OAuth トークン、ワークフローのレコード、パイプラインを作成します（[#636077](https://gitlab.com/gitlab-org/gitlab/-/work_items/636077)）。

## 決定事項

スケジュール自動化は、**自動化ごとに用意した、複合 ID が無効なプロジェクトレベルの専用サービスアカウント**で実行します。フローの複合 ID 用の共有アカウントとは別のアカウントなので、同じフローのイベント型自動化は従来どおりに動作します。

- 自動化のサービスアカウントにはフローのサービスアカウントと同じロールを割り当てます。上限は Maintainer です。自動化の作成、フローの変更、指示の設定を行う人は、そのプロジェクトで自動化のサービスアカウントと同等以上のロールと、プロジェクトメンバーを追加する権限を持っている必要があります。
- 1 つの自動化で使えるのは、イベントタイプ `scheduled` か、`mention` などのイベント型のタイプのどちらか一方です。スケジュールでもイベントでも実行するフローには、それぞれのタイプの自動化を 1 つずつ用意します。
- 実行時の請求先はサービスアカウントです。利用資格はシートではなく、ネームスペース（DAP が使える Premium または Ultimate）に基づいて判定します。実行ごとに有効期間 2 時間の `ai_workflows` OAuth トークンを発行します。
- スケジュールは `ai_flow_schedules`（`Ai::FlowSchedule`）に保存し、`CronSchedulable` と `Schedulable` を再利用します。cron ワーカーは実行時刻を迎えたスケジュールをバッチでディスパッチします。スケジュール数の上限はプロジェクトごとに 100 件です。
- GA では専用サービスアカウントを使用し、GA 後に IAM Trigger ID に移行します（[#645664](https://gitlab.com/gitlab-org/gitlab/-/work_items/645664)）。[未解決の質問](#open-questions)の「GA での ID」を参照してください。

### 実行の流れ

```mermaid
flowchart TD
  CRON["Scheduler worker<br/>every 10 minutes, fixed offset (3-59/10)"] --> DUE["Find due, active schedules<br/>batches of 500, 7 second delay"]
  DUE --> ADV["Advance next_run_at first<br/>missed runs are not backfilled"]
  ADV --> ON{"Automation on?"}
  ON -->|no| USKIP["Uncounted skip<br/>logged only"]
  ON -->|yes| GATE{"Project not archived or pending deletion?<br/>Beta features on?<br/>Scheduled automations allowed?<br/>Flow execution on?"}
  GATE -->|no| CSKIP["Counted skip<br/>skip count + 1<br/>Skipped status and reason in the UI"]
  GATE -->|yes| SA{"Dedicated service account valid?"}
  SA -->|no| FAIL["Failure<br/>failure count + 1"]
  SA -->|yes| SYNC["Lower the account's role<br/>if the flow's role dropped"]
  SYNC --> QUOTA{"Usage quota available?"}
  QUOTA -->|no| CSKIP
  QUOTA -->|yes| TOKEN["Mint ai_workflows OAuth token<br/>2 hours, previously 1 hour"]
  TOKEN --> RUN["Workflow runs as the dedicated account<br/>billed to the account<br/>session credited to the automation"]
  RUN -->|error| FAIL
  RUN -->|started| OK["Dispatched<br/>skip and failure counts reset to 0<br/>later run failures show on the session only"]
  CSKIP --> THIRDS{"Third counted skip in a row?"}
  FAIL --> THIRDF{"Third failure in a row?"}
  THIRDS -->|no| NEXT["Wait for the next scheduled run"]
  THIRDF -->|no| NEXT
  THIRDS -->|yes| DEACT["Deactivate schedule, turn automation off<br/>audit event, email project Owners and Maintainers<br/>with the cause"]
  THIRDF -->|yes| DEACT
```

## 製品の動作

### 作成と編集

- プロジェクトの **Automate > Automations** ページで **Scheduled** タブを開き、スケジュール自動化を作成します。
- フォームでは 15 分ごとから月 1 回までの頻度を選べます。頻度に応じて時刻、曜日または日付（1 〜 28 日）、タイムゾーンも指定できます（[#596075](https://gitlab.com/gitlab-org/gitlab/-/work_items/596075)）。毎正時にスケジュールが集中しないよう、デフォルト値はランダムに設定します。バックエンドは cron 式とタイムゾーンを保存します。
- 実行が指定時刻ちょうどに始まる保証はありません。ディスパッチャーが 10 分ごとに動作するため、開始が数分遅れる場合があります。
- スケジュール以外を編集しても次回の実行時刻は変わりません。cron 式またはタイムゾーンを変更すると再計算されます。
- 指示を入力する **Instructions** 欄は、指示を受け付けるフローにだけ表示されます。基盤フローでは Duo Developer が、カスタムフローではすべてが対象です。ヘルプテキストには、フローが指示を無視する場合があると表示されます（[#633436](https://gitlab.com/gitlab-org/gitlab/-/work_items/633436)）。

### 実行時の表示

- 実行時には「Duo Scheduled \<project\> \<name\>」という名前のサービスアカウントとして動作します。
- スケジュール実行から生じたセッションの開始元には、個人ではなく自動化が表示されます（「Started by automation …」、[gitlab-org&23940](https://gitlab.com/groups/gitlab-org/-/work_items/23940)）。
- 自動化の一覧と詳細パネルには、前回の実行ステータス、最近の実行、実行メトリクスが表示されます。

### 実行のスキップ

スキップとは、設定やクォータなど、自動化の外部の条件が原因で実行を開始しなかったことを指します。[!278717](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278717)（2026 年 12 月 10 日にマージ）以降、ユーザーが対処できる理由でスキップした場合は、失敗と同様に無効化の判定に含めます。

| 種類 | 理由 | 動作 |
|---|---|---|
| 無効化の判定に含めるスキップ | 利用クォータの超過、実験機能とベータ機能の無効化、スケジュール自動化設定の無効化、フロー実行の無効化、プロジェクトのアーカイブ、プロジェクトの削除待ち | 一覧と詳細パネルに **Skipped** ステータスと理由が表示されます（[#640543](https://gitlab.com/gitlab-org/gitlab/-/work_items/640543)）。連続スキップ回数が 1 増えます。 |
| 無効化の判定から除くスキップ | 自動化がオフ、実行時刻の前（`next_run_in_future`）、`ai_flow_schedules` フラグがオフ、スケジュールが無効 | ログにだけ記録します。スキップ回数は変わりません。 |

無効化の判定対象となるスキップは、予定していた実行を 1 回見送るごとに 1 回と数えます。ディスパッチャーが 10 分ごとに動く回数ではありません。見送った実行を後から補うことはなく、次の予定時刻に実行します。

### 無効化とメール通知

次の 2 つの場合にスケジュールを無効化します。それぞれ別のカウンターで回数を記録します。

- **3 回連続の失敗**（`consecutive_failure_count`）。ディスパッチ前に起きたエラーのうち、既知のスキップ理由に該当しないものを失敗とします。サービスアカウントが無効（削除、ブロック、無効化、プロジェクトからの除外）、対象に対してフローを実行できない、ワークフローを作成できない、予期しないエラーが起きた、といった場合です。インシデント時のプラットフォームの問題も予期しないエラーに含み、人が修正する必要のある問題と同様に数えます。
- **無効化の判定に含めるスキップが 3 回連続した場合**（`consecutive_skip_count`）。

実行が成功すると両方のカウンターをリセットします。スキップがあっても失敗のカウンターはリセットせず、失敗があってもスキップのカウンターはリセットしません。

無効化すると、次のことが起きます。

- スケジュールが無効になり、自動化の切り替えスイッチがオフになります。
- `flow_trigger_updated` 監査イベントに原因を記録します。たとえば「Deactivated flow trigger after 3 consecutive skipped runs of its schedule」と記録します。
- プロジェクトの Owner と Maintainer に、原因を記したメールが 1 通届きます。スキップの場合は、直近の実行をスキップした理由を記載します。プロジェクトに Owner も Maintainer もいない場合、親グループの Owner と Maintainer に送信します。

自動化を再びオンにすると、スケジュールを再度有効にし、両方のカウンターをリセットします（[#636763](https://gitlab.com/gitlab-org/gitlab/-/work_items/636763)）。原因となった設定をオンに戻すだけでは、すでに無効になったスケジュールは再開しません。

GitLab Credits を使い切ると、無効化に先立ち、別のメールを送信します（[!273107](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273107)）。

- ネームスペースの GitLab Credits を使い切ったためにスケジュール実行をスキップすると、同じ受信者にメールが届きます。
- クレジットはルートネームスペースに属するため、配下のすべてのスケジュールが一斉にスキップされます。スキップしたプロジェクトやスケジュールの数にかかわらず、クレジット切れ 1 回につき、各受信者に届くメールは 1 通です。GitLab.com 以外では、インスタンス全体がクレジット切れの対象です。
- スキップされたスケジュールが再び正常に実行されると、クレジット切れの期間が終了します。クレジットが回復しない場合は、30 日後に再びメールを送信します。
- これらのスキップも無効化の判定に使うため、予定した実行を 3 回見送ると無効化のメールも届きます。

ベータ版では失敗するたびにメールを送っていたため、失敗が続くスケジュールから 3 通のメールが届きました。19.7 で[#639832](https://gitlab.com/gitlab-org/gitlab/-/work_items/639832)により `RunPipelineScheduleWorker` の動作に合わせ、失敗のメールは無効化の際に 1 通だけ送るように変更しました（[!270548](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270548)）。

両カウンターをリセットするのは、実行が完了した時点ではなくディスパッチした時点です。開始後にエージェントのエラーやトークンの期限切れで失敗した場合は、**Recent runs** のセッションに表示されます。スケジュールには記録せず、無効化の判定にも含めません。

### インスタンス、グループ、プロジェクトの設定

スケジュール自動化を実行できるかどうかは、次の 3 つの設定で決まります（[#634138](https://gitlab.com/gitlab-org/gitlab/-/work_items/634138)、[#634139](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139)）。

| 設定 | 適用先 | オフの場合の動作 |
|---|---|---|
| 実験機能とベータ機能 | インスタンスとトップレベルグループ | フォームのスケジュール実行オプションを非表示にし、API 経由の作成も拒否します。既存のスケジュールは実行をスキップします。 |
| **Allow flow execution** | インスタンス、グループ、プロジェクト | 実行を一時停止します。自動化は引き続き作成できますが、どれも実行しません。フォームと一覧には「Flow execution is turned off」と表示します。スケジュール自動化のチェックボックスは操作できなくなりますが、設定値は保持します。 |
| **Allow scheduled triggers**（`duo_scheduled_triggers_enabled`） | インスタンス、グループ、プロジェクトのフロー実行設定の配下 | フォームのスケジュール実行オプションを無効にします。既存のスケジュール自動化は保持し、**Not running** と表示します。開始済みの実行はキャンセルしません。既存の自動化は引き続き編集（スケジュールを除く）や削除ができます。 |

いずれかの設定がオフの間は、予定していた実行を 1 回ずつスキップとして数えます。3 回見送るとスケジュールが無効になり、手動でオンに戻す必要があります。

**Allow scheduled triggers** は階層間で継承する設定で、デフォルトではオンです。グループの値は、そのサブグループとプロジェクトに適用されます。親グループまたはインスタンスが設定をロックしていなければ、プロジェクトで上書きできます。ロック時は「Set by \<group\>」と表示します。他の Duo 設定もすべて同じ動作です（[設定とスキップの議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139#note_4028092007)、[設定の UX 仕様](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139#note_4117396214)）。

## 監査とログ

### 監査イベント

| イベント | 発生時点 | 記録内容 |
|---|---|---|
| `flow_trigger_created` | 自動化の作成時 | 作成者と作成した自動化（フロー、スケジュール、指示を含む）（[#633436](https://gitlab.com/gitlab-org/gitlab/-/work_items/633436)） |
| `flow_trigger_updated` | 自動化の編集時 | 変更者と、フロー、スケジュール、指示それぞれの変更前後の値（[#633457](https://gitlab.com/gitlab-org/gitlab/-/work_items/633457)、[#633436](https://gitlab.com/gitlab-org/gitlab/-/work_items/633436)） |
| `flow_trigger_updated`（無効化） | 失敗が 3 回、または無効化の判定に含めるスキップが 3 回続き、スケジュールが無効になったとき | 原因。例として「Deactivated flow trigger after 3 consecutive skipped runs of its schedule」や「… consecutive failures of its schedule」（[!278717](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278717)） |
| `flow_trigger_deleted` | 自動化の削除時 | 削除者と削除した自動化 |
| サービスアカウントの作成 | 新しいスケジュール自動化用に専用アカウントを作成したとき | 作成者、作成したアカウント、カタログ項目とその利用元、アカウントに付与したロール |
| `autonomous_oauth_token_created` | スケジュール実行ごとにトークンを発行したとき | プロジェクトを対象範囲とするアカウント（発行者と付与先）。詳細として、スコープ、`expires_in`（上限を適用した値で、現在は 7200 秒）、`trigger_source`、`token_type`（`oauth` または `stateless_jwt`）を記録します。ステートレス JWT では、リクエストからトークンをたどる唯一の手がかりとなる `jti` も記録します。 |
| `duo_session_created` | ワークフローの作成時 | セッション |

コンプライアンス関連の設定が監査イベント名を参照するため、Automations への名称変更でもイベント名は維持しました。変更したのはメッセージだけです（[gitlab-org&23940](https://gitlab.com/groups/gitlab-org/-/work_items/23940)）。

### 実行の記録とログ

| 記録先 | 記録内容 |
|---|---|
| ワークフローの行（`duo_workflows_workflows`） | `trigger_flow_trigger_id`、`trigger_flow_schedule_id`、`trigger_source`（`scheduled`）、`trigger_event_type`。実行を起点に、自動化、そのスケジュール、作成者をたどれます。 |
| スケジュールの行（`ai_flow_schedules`） | `last_run_at`、`last_run_status`（`success`、`skipped`、`execution_error`）、`last_run_error`、`consecutive_failure_count`、`consecutive_skip_count`。自動化の一覧と詳細パネルに表示します。 |
| アプリケーションログ（`Scheduled flow run skipped`） | スキップごとに、その理由、`consecutive_skip_count`、スケジュールの無効化に至ったかどうか |
| アプリケーションログ（実行失敗） | 構造化フィールドに記録した失敗理由（[!270079](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270079)） |
| `dispatch_ai_flow_schedule_run` | スキップを含め、ディスパッチを試みるたびに出力 |

### 把握している不足点

- **スキップ履歴：** 保持するのは直近のスキップだけです（[#641236](https://gitlab.com/gitlab-org/gitlab/-/work_items/641236)）。
- **実行量：** ルートネームスペース別のスケジュール実行量の計測は未実装です（[#637760](https://gitlab.com/gitlab-org/gitlab/-/work_items/637760)）。
- **監査記録の実行主体：** 監査記録にはアカウント名しか残りません。IAM Trigger ID に移行すると、アカウントと、実際に動作した自動化の両方を記録できる見込みです（[#645664](https://gitlab.com/gitlab-org/gitlab/-/work_items/645664)）。

## 設計上の判断とその理由

### ID と専用サービスアカウント

| 決定事項 | 理由 |
|---|---|
| スケジュール実行には**複合 ID を使わない**プロジェクトレベルのサービスアカウントを使います（[複合 ID を使わないアカウントについての合意](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3494571948)）。 | スケジュールには権限を突き合わせる相手がいません。Security は、人が起動しないフローに最小権限のプロジェクトアカウントを使う案を支持しました（[最小権限のアカウントに対する Security の賛同](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3570074678)）。 |
| スケジュールの作成者として実行するパイプラインスケジュールの所有者モデルは採用しません（[作成者としての実行に対する Security の反対意見](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3553308592)）。 | [スケジュールの作成者として実行する案](#run-as-the-person-who-created-the-schedule)を参照してください。 |
| スケジュール自動化ごとに、フローの共有アカウントとは別の**専用サービスアカウント**を用意します（[専用アカウントの議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3733879119)、[専用アカウントとベータリリースの決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3748604130)）。 | `composite_identity_enforced` はアカウントごとに 1 つのフラグで、すべての権限チェックが参照します。アカウントを分ければ、共有アカウントの複合 ID に影響しません。同じフローをスケジュールでも人の操作でも起動できるようにするという Product の要件を満たせます（[同じフローをスケジュールでも操作でも起動するという Product の要件](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3707266790)）。 |
| 1 つの自動化に `scheduled` と他のイベントタイプを混在させることはできません（[スケジュール専用であることを検証する Issue](https://gitlab.com/gitlab-org/gitlab/-/work_items/634159)）。 | 自動化のアカウントでは、スケジュール実行時には複合 ID をオフに、イベントによる実行時にはオンにする必要があります。両方を使いたいユーザーは、同じフローにタイプごとの自動化を 1 つずつ作成します。 |
| フローのアカウントと同じロールでアカウントを作成しますが、Owner は付与しません（[!253659](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253659)、[アカウントのロール要件の変更](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253667#note_3821841258)）。 | フローのロールは、フローを有効にした人がすでに受け入れた権限水準です。作成時に `can_assign_role?` を確認するため、自分より上位のロールは付与できません。 |
| 自動化ごとにアカウントを 1 つ用意し、フローのプロジェクト内に限定します。他の自動化では再利用できません（[脅威モデル](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65)、[脅威モデルに対する Authorization チームの意見](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65#note_3881046335)）。 | 共有アカウントのロールを引き上げると、それを使うすべての自動化の権限が強くなります。個別のアカウントなら影響を 1 つの自動化に限定できます。 |
| アカウントのロールはフローのアカウントのロールに追従します（[!255986](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/255986)）。 | 実行時には引き上げを承認できる人がいないため、各実行の直前にできるのは引き下げだけです。引き上げは人が自動化を編集した場合に限り、編集者のロールを上限とします。 |
| サービスアカウントだけで実行する経路を利用できるのは、スケジュール専用の自動化による実行だけです（[#634159](https://gitlab.com/gitlab-org/gitlab/-/work_items/634159)）。 | 詳細はコンフィデンシャル Issue を参照してください。 |
| SA+SA 複合 ID の案はクローズし、IAM Trigger ID を採用する方針にしました（[SA+SA のクローズ時のコメントと GA の ID 案](https://gitlab.com/gitlab-org/gitlab/-/work_items/617178#note_4429017388)、[#645664](https://gitlab.com/gitlab-org/gitlab/-/work_items/645664)）。 | [SA+SA 複合 ID](#sasa-composite-identity)を参照してください。 |
| GA では専用サービスアカウントを使用し、GA 後に IAM Trigger ID に移行します（[SA+SA のクローズ時のコメントと GA の ID 案](https://gitlab.com/gitlab-org/gitlab/-/work_items/617178#note_4429017388)）。 | 専用アカウントは Security のレビュー済みです。IAM Trigger（[IAM Trigger ADR 002](https://gitlab.com/gitlab-org/primitives/trigger/-/merge_requests/10)）は専用アカウントでは解消できない課題に対処できますが、提供日は未定です。GA の要件にすると GA の日程も決まりません。移行後も、お客様に保証する動作は同じです。自動化ごとに 1 つの ID を使い、ロールはフローのアカウントを上限として Owner は付与せず、監査記録には自動化の名前を残します。 |

### 認可とセキュリティ

| 決定事項 | 理由 |
|---|---|
| 自動化を作成できるのは管理権限を持つ人（Maintainer、Owner、`manage_ai_flow_triggers` を持つカスタムロール）だけです。作成とフロー変更には、アカウントと同等以上のロールと、プロジェクトメンバーを追加する権限も必要です（[gitlab-org&23984](https://gitlab.com/groups/gitlab-org/-/work_items/23984)、[#633416](https://gitlab.com/gitlab-org/gitlab/-/work_items/633416)）。 | アカウントの作成は単独で動作するプロジェクトメンバーを新設するため、メンバーの招待と同じ規則に従います。フローの変更はアカウントの動作を変えます。スケジュールだけの編集はアクセス権を変えないので、通常の権限で行えます。 |
| 自動化の `description` をフローの目標として使うことはありません（[#633415](https://gitlab.com/gitlab-org/gitlab/-/work_items/633415)）。 | 説明文がエージェントへの指示になるとは誰も想定しません。従来は、そうと分からない入力がフローの動作を左右していました。 |
| スケジュール自動化に指示を指定できます。ただし設定や変更には同じ権限チェックが必要で、すべての変更を監査します（[#633436](https://gitlab.com/gitlab-org/gitlab/-/work_items/633436)）。 | 当初はスケジュール実行への指示を拒否する予定でした。指示は有用ですが、権限の弱い人がより強い権限のアカウントの動作を指示できるリスクがあります。実行時には人がいないため、編集時に確認して対処します。 |
| 基盤フローをスケジュール実行できるのは、`supported_events` で対応を明示した場合だけです（[#636764](https://gitlab.com/gitlab-org/gitlab/-/work_items/636764)）。 | スケジュール実行には対象のマージリクエストや Issue がありません。それらを必要とするフローは毎回失敗し、失敗メールを送信して無効になりましたが、ユーザーは事前に判別できませんでした。 |
| 外部エージェントと `config_path` の自動化では、保存時とディスパッチ時のどちらもスケジュール型のイベントを許可しません（[#633444](https://gitlab.com/gitlab-org/gitlab/-/work_items/633444)）。 | いずれも、フローのツール定義の範囲外にあるリポジトリ定義のワークロードを、サンドボックスのないジョブでトークンを使って実行します。別途レビューするまで無人実行の対象から外します。 |
| スケジュール自動化はフローと同じロールの専用アカウントで、複合 ID を使わずに実行することを UI とドキュメントに明記します（[#633450](https://gitlab.com/gitlab-org/gitlab/-/work_items/633450)）。 | ロールが同じでも、複合 ID がないと実行可能な操作が増えます。フローのロールを設定する人がそのことを把握する必要があります。 |
| `flow_trigger_updated` 監査イベントにフロー、スケジュール、指示の変更前後の値を記録します（[#633457](https://gitlab.com/gitlab-org/gitlab/-/work_items/633457)）。 | 従来のイベントでは変更者は記録されても、変更内容は分かりませんでした。 |
| デフォルトのロールには引き続きフローのロール（初期値は Developer）を使い、ユーザーが引き下げられるようにする必要があります（[デフォルトロールの議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3641336827)、[デフォルトロールの引き下げに関する Security の要件](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3738930903)）。 | Product は追加設定なしで動く初期値を求めました。Security は妥当な初期値に加え、簡単に引き下げる方法を求めています。ベータ版は利用を明示的に選ぶ方式だったため、ロール選択機能（[#628995](https://gitlab.com/gitlab-org/gitlab/-/work_items/628995)）は必須ではありませんでした。GA 前に提供するかは未定です。 |
| 最初は社内向けにリリースし、その後、実験機能とベータ機能の設定に従い、個別にオフにもできるベータ版としてリリースします（[専用アカウントとベータリリースの決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3748604130)、[gitlab-org&24075](https://gitlab.com/groups/gitlab-org/-/work_items/24075)）。 | GA 用の制御がすべて整う前に提供できます。社内リリース時に[AppSec レビュー](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/appsec-reviews/-/work_items/473)でこの機能をテストしました。 |
| 脅威分析の草案では 2 件の指摘の重大度を引き下げました（[脅威分析草案の評価](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65#note_3876755453)）。 | どちらも、既存の権限または管理者の明示的な許可ですでに与えられるアクセス権を必要とするものでした。同じ分析に含まれる別の指摘への対処はロール選択機能に依存し、GA で提供するかどうかについてはまだ合意していません。 |
| MVC では、フローが他の自動化を起動する場合のループ防止機構を設けません（[MVC の対象範囲に関する Product の決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3480838652)）。 | 明確な設計案がありませんでした。実際には、スケジュール実行がイベント型自動化を起動することはできず、ループのリスクは小さいといえます。アカウントの複合 ID がオフなのでイベントには呼び出し元のコンテキストがなく、トリガーを起動したユーザーが人でなければ `RunService` が拒否します（`non_human_trigger_not_permitted`）。人が起動したフローから他のフローを起動する場合は、通常の連鎖回数の制限が適用されます。 |

### 認証情報

| 決定事項 | 理由 |
|---|---|
| 実行ごとに専用アカウント用の新しい `ai_workflows` OAuth トークンを発行します。対象をプロジェクトに限定し、発行を監査します（[脅威モデルの概要](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65#note_3877677674)）。 | お客様がパイプラインのスケジュール実行で使っていた有効期間の長い PAT を、実行ごとの短命なトークンで置き換えます。 |
| トークンの有効期間を **1 時間から 2 時間に延長**しました（[!277088](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277088)、2026 年 12 月 9 日マージ）。 | スケジュール実行が 60 分を超えると、正常に動作していても途中で API にアクセスできなくなりました。実際のスキャンには 62 〜 83 分かかっていました（[#627195](https://gitlab.com/gitlab-org/gitlab/-/issues/627195)）。同じフローでも人が起動した場合はすでに有効期間が 2 時間でした（[!257225](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257225)）。 |
| 2 時間の指定にはインスタンス全体の OAuth の上限（7200 秒）を適用します。この値を渡すのはスケジュール実行の 2 つの処理経路だけで、他の呼び出し元は 1 時間のままです（[!277088](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277088)）。 | 上限を超えるには AppSec による例外の承認が必要です。定数を直接変更すると、Workhorse のフロー ID を使う経路の有効期間まで延びてしまいます。すべての DAP トークンに共通の上限を用い、トークン再利用のリスクも 1 時間と 2 時間でほぼ変わらないことから、AppSec は同意しました（[有効期間を 2 時間にすることへの AppSec の承認](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277088#note_4397133668)）。Workhorse ランタイムでのスケジュール実行は今も 1 時間です（[#645969](https://gitlab.com/gitlab-org/gitlab/-/issues/645969)）。 |

### 請求と利用資格

| 決定事項 | 理由 |
|---|---|
| アカウント自体を課金対象とし、サブスクリプションの共有枠を消費します。月ごとの無料割り当てはありません（[サービスアカウントの請求に関する Product の決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3683107843)）。 | CustomersDot は `subject_type` を指定すれば人以外にも利用分を帰属できるため、新しい課金モデルは不要でした。お客様はアカウントにユーザー別上限を設定するか、サブスクリプションの上限を使って支出を管理できます（[支出管理の詳細](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3687787166)）。 |
| アカウントに Duo シートは不要です。利用資格はネームスペースに基づき、DAP を利用できる Premium または Ultimate が対象です（[Fulfillment による利用資格の確認](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3683350347)、[請求と利用資格のまとめ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3710296442)）。 | シートは従来のシートベースのモデルに由来し、サービスアカウントはシートを持てません。作成者のシートに利用資格を結び付けると、その人が離れたときに動かなくなります。 |
| スケジュール実行のワークフローは毎回、作成する前にクレジットのクォータをチェックします。超過時のスキップは無効化の判定に含めます（[クォータチェックの確認](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3706310320)、[#640543](https://gitlab.com/gitlab-org/gitlab/-/work_items/640543)）。 | 他の DAP フローと同じ必須のチェックです。前払いの共有枠もオンデマンド課金もなければ、実行費用を賄えません。クォータにはユーザーが対処できるため、失敗ではなくスキップとして理由とともに表示します。 |

### データモデルとスケジューリング

| 決定事項 | 理由 |
|---|---|
| `Ai::FlowSchedule` モデルと `ai_flow_schedules` テーブルを新設し、`CronSchedulable` と `Schedulable` は再利用します（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)、[!250227](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250227)）。 | [`Ci::PipelineSchedule` を拡張する案、または STI でテーブルを共有する案](#extend-cipipelineschedule-or-share-a-table-with-sti)を参照してください。Scalability も同意しました（[新しいテーブルに対する Scalability の承認](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3645612570)）。 |
| GraphQL 経由でスケジュールを管理します（[GraphQL API の提案](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3411704964)、[!250821](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250821)）。 | パイプラインスケジュールは REST を使いますが、既存のワークフロー API と方式をそろえます。 |
| スケジュール自動化の適用範囲はプロジェクト単位です（[MVC の対象範囲に関する Product の決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3480838652)）。 | 既存のフロートリガーに合わせます。自動化の範囲を拡大する際にグループ単位での適用を再検討します（[#603490](https://gitlab.com/gitlab-org/gitlab/-/work_items/603490)）。 |
| ワークフローに起動元のスケジュールを記録します（`trigger_flow_schedule_id`）（[実行元の追跡に関する議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3648389000)）。 | セキュリティインシデント時に、実行を起点として自動化とその作成者を特定できます。 |
| 編集時には、`cron` または `cron_timezone` を変更しない限り、`next_run_at` を維持します（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)）。 | `Ci::PipelineSchedule#allow_next_run_at_update?` に合わせます。 |
| 作成時のデフォルト値はランダムに設定します。スケジューラーワーカーは毎正時から一定の分数をずらして 10 分ごとに動作します（`3-59/10`）（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)、[#596075](https://gitlab.com/gitlab-org/gitlab/-/work_items/596075)）。 | デフォルト値をランダムにすると、開始時刻の分が分散し、すべてのスケジュールが毎正時に起動するのを防げます。ワーカーは `pipeline_schedule_worker` と同じ cron 式を使います。 |
| 自動化からイベントタイプ `scheduled` がなくなったら、そのスケジュールを削除します（[#638859](https://gitlab.com/gitlab-org/gitlab/-/work_items/638859)）。 | 残った古い行は毎回ディスパッチされても実行されず、プロジェクトの上限件数も消費していました。 |

### スケーラビリティと負荷

| 決定事項 | 理由 |
|---|---|
| 500 件ずつバッチでディスパッチし、バッチの間隔を 7 秒空けます（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)）。 | `PipelineScheduleWorker` と同じ方式です。当初の処理量は少なく、値は容易に調整できます。 |
| 一時的な理由で開始できない実行はスキップし、キューへの再投入や後日の埋め合わせはしません（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)、[設定とスキップの議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139#note_4028092007)）。 | [スキップした実行を延期して再度キューに入れる案](#defer-and-re-enqueue-skipped-runs)を参照してください。 |
| スキップと失敗は別々に記録します。ベータ版ではスキップを無効化の判定に含めませんでした（[設定とスキップの議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139#note_4028092007)）。 | 設定がオフの場合に失敗とみなせば、ディスパッチャーが 3 回動作した段階ですべてのスケジュールを無効化し、失敗メールを送信してしまいます。失敗だけを表す必要のある公開 GraphQL フィールド `consecutive_failure_count` の意味も変わってしまいます。 |
| スキップしたこととその理由を UI に表示します（[#640543](https://gitlab.com/gitlab-org/gitlab/-/work_items/640543)）。 | 従来はスキップした自動化も **Never run** と表示され、問題がないように見えました。クォータや設定など、よくある原因にはユーザー自身が気付けば対処できます。 |
| 無効化の判定に含めるスキップが 3 回続いたら無効化し、専用のカウンター、監査イベント、メールを用います（[#640772](https://gitlab.com/gitlab-org/gitlab/-/work_items/640772)、[!278717](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278717)）。 | スキップが続くスケジュールはいつまでも有効なまま、実行されない次回の予定を表示し続け、ディスパッチャーが動くたびにスキップのメトリクスを出力していました。数えるのはユーザーに示す理由のあるスキップだけです。自動化を意図的にオフにしている場合などは数えません。ディスパッチャーの動作ごとではなく、予定した実行を見送るたびに 1 回と数えるので、3 回なら予定を 3 回見送ったことを意味します。 |
| 同じフローの複数の自動化が同時に起動すればすべて実行します。前回の実行が続いていても、次の実行を開始します（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)、[MVC の対象範囲に関する Product の決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3480838652)）。 | [同じフローの重複実行をなくし、実行時間の重なりを防ぐ案](#deduplicate-same-flow-runs-and-prevent-overlap)を参照してください。 |
| 失敗が 3 回連続したら無効化し、Owner と Maintainer にメールで通知します（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)）。 | スケジュールが停止する前に管理者がアカウントを修正する時間を確保できます。Webhook の自動無効化や `pipeline_schedule_owner_unavailable` と同じ方式です。 |
| 失敗するたびではなく、無効化した時点でメールを 1 回だけ送ります（[#639832](https://gitlab.com/gitlab-org/gitlab/-/work_items/639832)）。 | スケジュール自動化は 19.6 からデフォルトでオンです。障害時にはすべてのスケジュールが同じタイミングで失敗するため、失敗ごとの通知では「スケジュール数 × 3 × 受信者数」通のメールが送られていました。個々の失敗はすでに UI とログで確認できます。 |
| プロジェクトごとにスケジュール数を制限します。当初の上限は 10 件で、その後 100 件に引き上げました（[スケジュール数の上限に関する議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3932423241)、[上限に関する Scalability の意見](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3935990362)、[!259001](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259001)）。 | 1 人でスケジューラーを占有できないよう、Scalability は上限を求めました。Product は、大規模プロジェクトで数百件のスケジュールが使われると想定しています。 |
| ベータ版ではスケジュール数の上限を変更しません。利用状況を観測できるようにしたうえで、`RunService#execute` にルートネームスペースをキーとする実行時の利用枠を設けます（[Project Bulkhead の段階的な計画](https://gitlab.com/gitlab-org/gitlab/-/work_items/636077#note_4089712175)、[実行枠のキーに関する決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/636077#note_4141152427)）。 | スケジュール数で制限できるのは設定件数だけで、実行回数は制限できません。ワークフロー作成前に利用枠を適用すれば、スケジュール実行とイベント駆動の実行をともに対象にでき、プランの制限の仕組みにも合います。ディスパッチャーの動作ごとに各プロジェクトの上限を設けることで、同じネームスペース内のプロジェクト間の公平性を保ちます。 |
| GA 前に `duo_workflows_workflows` にデータ保持期間の管理とパーティショニングを追加します（[テーブルの保持期間に関する Scalability の要望](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3648311023)、[#624353](https://gitlab.com/gitlab-org/gitlab/-/work_items/624353)）。 | スケジュール実行により、テーブルの規模が従来よりはるかに速く拡大するためです。 |

## 検討した代替案

### スケジュールの作成者として実行する案 {#run-as-the-person-who-created-the-schedule}

パイプラインスケジュールと同じモデルを採用し、作成者の権限か、作成者が添付するトークンを使って実行する案です。なじみのある方式で、新しいアカウントも課金対象も追加せずに済むため、Product が提案しました（[MVC の対象範囲に関する Product の決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3480838652)）。

**却下しました**（[作成者としての実行に対する Security の反対意見](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3553308592)、[作成者のトークンに関する Security の追加コメント](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3710885233)）。

- 単一の ID では作成者の権限を狭める仕組みがなく、複合 ID と同等の制御はできません。
- スケジュール実行する CI パイプラインの動作は、レビュー済みのブランチを実行するため固定されています。一方、エージェントの動作は読み取った内容に左右されます。Issue やファイルを書ける人なら、Guest や、公開プロジェクトでは匿名ユーザーであっても、作成者の権限でエージェントを動かせる可能性があります。
- 攻撃者が引き起こした操作が、監査証跡では作成者の行為として記録されます。
- `ai_workflows` のスコープは `CI_JOB_TOKEN` よりも広くなっています。
- ユーザートークンの漏えいはすでに、対応に多くのコストがかかるセキュリティ報告の原因であり、認証・認可（AuthN/Z）に関する Code Yellow の一因にもなりました。
- 請求が個人のシートに結び付き、その人が離れたり、シートを失ったりすると動かなくなります。

### フローの共有サービスアカウントで複合 ID をオフにする案

フローの既存アカウントを再利用し、その複合 ID フラグをオフにします。新しいアカウントが不要だったため、最初の実装ではこの方式を使いました。

**却下しました**（[共有アカウントの問題と回避策の提案](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3694781666)、[リリースを妨げる問題としての Product の評価](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3701482164)）。

- `composite_identity_enforced` はアカウントごとに 1 つのフラグであり、すべての権限チェックが参照します。実行ごとには変更できません。
- オフにすると、そのフローのすべてのイベント型自動化で複合 ID が使えなくなります。エージェントにメンションした人が、自分のロールではなくアカウントのロールの全権限で操作できてしまいます。Product は、これは権限チェックの回避に当たり、このままではリリースできないと判断しました。
- 逆にフラグがオンであれば、スケジュール実行は必ず失敗します。

### フローごとにスケジュール型とイベント型のどちらか一方だけを許可する案

共有アカウントを維持し、各フローにはスケジュール自動化とイベント型自動化のどちらか一方だけを許可します。

**却下しました**（[共有アカウントの問題と回避策の提案](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3694781666)、[同じフローをスケジュールでも操作でも起動するという Product の要件](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3707266790)）。

- ユーザーは定期実行するジョブを手動でも起動したいことが多く、そのために同じフローを 2 つ維持しなければならなくなります。
- より適した ID モデルを導入した時点で、このための検証処理と UX は不要になります。

専用アカウントを使えば、フロー単位での競合は解消します。残る制限は、1 つの自動化でスケジュール型とイベント型を併用できないことだけです。フローの複製は必要ありません。

### フローごとに 2 つのアカウントを用意し、実行ごとに選ぶ案

各フローに人が起動するときのアカウントと自律実行用のアカウントを用意し、実行ごとに一方を選びます。

**却下しました**（[対になるアカウントの議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3699192603)）。アカウント数が倍増し、ユーザーからは 1 つの自動化に見えても実行記録が 2 つの ID に分散します。実装も複雑になり、別途セキュリティレビューが必要です。自動化ごとに専用アカウントを用意すれば、より簡単に同じ結果を得られます。

### SA+SA 複合 ID {#sasa-composite-identity}

フローのアカウントと自動化のアカウントを組み合わせ、実行時には 2 つのうち下位のロールを適用する案です（[#617178](https://gitlab.com/gitlab-org/gitlab/-/work_items/617178)）。

- **利点：** 下位のロールを適用するモデルを維持でき、フローのロールを超えることがありません。他のフローを起動するフローにも対応できます。
- **保留した後、クローズしました**（[専用アカウントとベータリリースの決定](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3748604130)、[SA+SA のクローズ時のコメントと GA の ID 案](https://gitlab.com/gitlab-org/gitlab/-/work_items/617178#note_4429017388)）。認証チームはまず設計文書とセキュリティレビューを必要としていましたが、専用アカウントのレビューはすでに済んでいました。その後、SA+SA 案はクローズし、IAM Trigger ID（[#645664](https://gitlab.com/gitlab-org/gitlab/-/work_items/645664)）を採用する方針にしました。IAM Trigger ID なら、トークンを 1 回の実行に結び付け、両者を監査記録に残せます。

### `Ci::PipelineSchedule` を拡張する案、または STI でテーブルを共有する案 {#extend-cipipelineschedule-or-share-a-table-with-sti}

**却下しました**（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)）。

- `Ci::PipelineSchedule` は、必須の ref、入力と変数、CI のプラン制限に連動する日次上限など、CI 固有の仕組みと結び付いています。
- テーブルを共有すると、わずか 4 列（`cron`、`cron_timezone`、`next_run_at`、`active`）を共用するために、null を許可する ref、条件付きの検証、ディスパッチャーが必要になります。
- テーブルとワーカーを分け、共通処理を concern として共有する方式は、`ContainerExpirationPolicy` と `Packages::Cleanup::Policy` ですでに機能しています。

### スキップした実行を延期して再度キューに入れる案 {#defer-and-re-enqueue-skipped-runs}

上限に達した実行を再試行するか、設定をオフにしている間に見送った実行を後から補います。

**却下しました**（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)）。

- 延期回数や再試行の上限を状態として保持する必要があり、このコードベースの既存のスケジュール型ワーカーに前例はありません。
- 延期した実行が次の予定と衝突する可能性があります。
- 高負荷時に実行をスキップすれば負荷が下がりますが、再試行すれば逆に負荷が増えます。設定をオンに戻した時点で見送った実行を補おうとすると、短時間に実行が集中します。

### 同じフローの重複実行をなくし、実行時間の重なりを防ぐ案 {#deduplicate-same-flow-runs-and-prevent-overlap}

同じフローで 2 つの自動化が同時に起動したら片方だけを実行し、前回の実行が続いている間は次の実行をスキップします。

**V1 では却下しました**（[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)）。

- 「同じフロー」の定義が曖昧で、実行元を正しく記録できなくなります。また、ユーザーは意図して両方の自動化を作っています。
- 実行時間の重なりを防ぐには、ワークフローの状態を問い合わせ、一時停止中や待機中の実行の扱いを決める必要があります。実行が滞ったときに後続をいつまでも止めないよう、タイムアウトも必要です。
- イベント型自動化やパイプラインスケジュールも重複を排除しません。既存の MR があるか調べるなど、競合を避けるのはフローの役割です。

### Guest をデフォルトのロールにする案

**採用しませんでした**（[Guest をデフォルトにする案の議論](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3637854822)）。多くのスケジュール実行フローはラベルや MR などを変更する必要があり、Guest を初期値にすると追加設定なしでは機能しません。Security の要件はロールを容易に引き下げられることであり、ロール選択機能（[#628995](https://gitlab.com/gitlab-org/gitlab/-/work_items/628995)）があれば対応できます。GA 前に提供するかは未定です。

## 既知の制限

- **プロジェクト内でのみ利用可能です。** スケジュール自動化を作成できるのはプロジェクト内に限ります。エピックなどのグループの作業アイテムを対象にするものも含め、グループレベルの自動化はスケジュールを設定できません（`group_trigger_not_autonomous`）。
- **プロジェクトをまたいで実行できません。** アカウントが属するプロジェクトは 1 つだけなので、スケジュール実行からグループ内の他のプロジェクトを操作できません（[#603490](https://gitlab.com/gitlab-org/gitlab/-/work_items/603490)）。
- **Maintainer と Owner に限定されます。** スケジュール自動化を作成できるのは、Maintainer または Owner のロール、あるいは `manage_ai_flow_triggers` を含むカスタムロールを持つ人です。Developer は作成できません。作成者にはプロジェクトメンバーを追加する権限と、フローと同等以上のロールも必要です。
- **自動化ごとに 1 タイプだけです。** 1 つの自動化で `scheduled` と他のイベントタイプを併用できません。同じフローにそれぞれの自動化を 1 つずつ作成します。
- **後続の自動化を起動できません。** スケジュール実行はイベント型自動化を起動できません。たとえば、スケジュール実行がマージリクエストを作成しても、マージリクエストの作成に反応する自動化は動作しません。実行アカウントの複合 ID がオフなので、誰の代理で自動化を実行するのかを特定できないためです。
- **対応するフローには制限があります。** 基盤フローはスケジュール実行への対応を明示する必要があります。スケジュール実行には対象のマージリクエストや Issue がありません。外部エージェントや `config_path` フローはスケジュールを設定できません。
- **ロールはまだ選択できません。** アカウントにはフローのロールを適用します（[#628995](https://gitlab.com/gitlab-org/gitlab/-/work_items/628995)）。
- **指示が無視される場合があります。** 指示を使うかどうかは個々のカスタムフローが決めます。
- **即時実行はできません。** スケジュールをオンデマンドで実行する機能はありません（[#634875](https://gitlab.com/gitlab-org/gitlab/-/work_items/634875)）。
- **実行時刻には幅があります。** 設定時刻から数分遅れて開始する場合があります。UI で設定できる最短の間隔は 15 分です。見送った実行を後から補うことはありません。
- **スケジュール数の上限はプロジェクトごとに 100 件です。**
- **スキップ履歴には制限があります。** 直近のスキップだけを保持します（[#641236](https://gitlab.com/gitlab-org/gitlab/-/work_items/641236)）。
- **設定をオフにするとスケジュールの無効化につながります。** スケジュール自動化、フロー実行、ベータ機能のいずれかをオフにしたまま各スケジュールで 3 回の実行を見送ると、そのスケジュールは無効になります。設定をオンに戻しても再開しません。自動化を 1 つずつ手動でオンに戻す必要があります。
- **請求に関する制限があります。** サービスアカウントには月ごとの無料割り当てがありません。前払いの共有枠もオンデマンド課金もなければすべての実行をスキップし、3 回でスケジュールが無効になります。
- **トークンの有効期間は原則 2 時間です。** ただし、Workhorse ランタイムでのスケジュール実行は引き続き 1 時間です（[#645969](https://gitlab.com/gitlab-org/gitlab/-/issues/645969)）。
- **実行中の失敗では無効になりません。** ディスパッチ前の失敗だけを数えるため、ディスパッチ後に毎回失敗するフローも繰り返し実行され、クレジットを消費し続けます。
- **インシデントによってスケジュールが無効になることがあります。** プラットフォームのエラーも失敗に数えるため、約 30 分のインシデントで 15 分間隔のスケジュールが無効になる可能性があります。スケジュールは 1 つずつ手動でオンに戻す必要があります。

## 未解決の質問 {#open-questions}

1. [ ] **GA での ID：** GA では専用アカウントを使い、お客様には実装方式ではなく動作を保証するという提案でよいでしょうか（[SA+SA のクローズ時のコメントと GA の ID 案](https://gitlab.com/gitlab-org/gitlab/-/work_items/617178#note_4429017388)）。Rails が IAM Trigger トークンを発行できるのはいつでしょうか。グループ所有のスケジュール自動化は IAM の権限付与モデルで動作するでしょうか（[#645664](https://gitlab.com/gitlab-org/gitlab/-/work_items/645664)）。
1. [ ] **GA でのロール選択**（[#628995](https://gitlab.com/gitlab-org/gitlab/-/work_items/628995)、[GA 前にロール選択機能が必要かという質問](https://gitlab.com/gitlab-org/gitlab/-/work_items/628995#note_4457778836)）。今も GA 前にロール選択機能を提供する方針でしょうか。この機能がないと、アカウントには常にフローのロールを適用します。選択を省くと使いやすく、導入しやすくなります。提供すれば、Security が求めるとおりロールを容易に引き下げられ、脅威モデルの指摘にも対処できます。
1. [ ] **実行時の利用枠**（[#637763](https://gitlab.com/gitlab-org/gitlab/-/work_items/637763)）。[実際の利用量](https://gitlab.com/gitlab-org/gitlab/-/work_items/637760)を基にどのしきい値を設定しますか。[汎用イベントトリガー](../generic_triggers)の Webhook イベントタイプ（マージリクエスト、Issue、ノート、Wiki ページ）による実行も `RunService#execute` を通るため、ここに利用枠を設けると集計対象になります。スケジュール実行とイベント駆動の実行は同じワークフローを作り、同じクレジットを使うため、利用枠を共通にする案です。この案でよいでしょうか。枠を超過した実行はユーザーにどう表示しますか。
1. [ ] **残る負荷対策：** 実行時の利用枠に加えて、[スケジューラーの設計メモ](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3642562838)にある自動化ごとの日次上限も実装しますか。これは `Ci::PipelineSchedules::CalculateNextRunService` と同様に、`next_run_at` の間隔を空けるものです。Redis を使うレート制限とサーキットブレーカーの初期値はどうしますか（[#636077](https://gitlab.com/gitlab-org/gitlab/-/work_items/636077)）。
1. [ ] **GA でのスケジュール数の上限：** プロジェクト単位のままにしますか。それともネームスペース単位に変え、プランに応じて件数を変えますか（[スケジュール数の上限に関する Scalability の意見](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180#note_3935990362)）。
1. [ ] **設定による無効化：** 現在はインスタンスのベータ機能などを管理者がオフにすると、すべてのスケジュールがそれぞれ実行を 3 回見送った時点で無効になり、原因を解消できるのは管理者だけです。設定をオンに戻したらそれらのスケジュールを再開すべきでしょうか。それとも、設定がオフであることによるスキップは無効化の判定から除くべきでしょうか。
1. [ ] **UI でのスキップと失敗の区別：** 一覧でも「スキップによる無効化」と「失敗による無効化」を区別して表示する必要がありますか。それともメールと監査イベントで十分でしょうか。
1. [ ] **即時実行**（[#634875](https://gitlab.com/gitlab-org/gitlab/-/work_items/634875)）。誰が利用できますか。手動実行の失敗を無効化の判定に含めますか。クレジットを保護するにはどのようなレート制限が必要でしょうか。
1. [ ] **GA 前に残るセキュリティ対応：** コンフィデンシャル Issue の[#642104](https://gitlab.com/gitlab-org/gitlab/-/work_items/642104)、[#634157](https://gitlab.com/gitlab-org/gitlab/-/work_items/634157)、[#634158](https://gitlab.com/gitlab-org/gitlab/-/work_items/634158)、[#632137](https://gitlab.com/gitlab-org/gitlab/-/work_items/632137)、[#632136](https://gitlab.com/gitlab-org/gitlab/-/work_items/632136)で追跡しています。
1. [ ] **実行中のアカウントに許す操作：** 自律実行用のアカウントにはロールにかかわらず、トークン、シークレット、メンバーの管理と取り消せない操作を禁止すべきでしょうか（[脅威モデル](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65)）。
1. [ ] **メンバーページでのロール変更：** フローや自動化のアカウントのロール、カスタムロール、許可リストを変更するとき、UI には何を表示し、何を確認すべきでしょうか（[脅威モデル](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65)）。
1. [ ] **プロジェクトの移管と共有：** プロジェクトを移管または共有した場合、スケジュール自動化とそのアカウントはどうなりますか（[脅威モデル](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65)）。
1. [ ] **ステートレストークン：** [!277088 の未解決の質問](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277088#note_4436552549)を参照してください。
1. [ ] **実行中の失敗の繰り返し：** パイプラインスケジュールに合わせ、設計上、スケジュールはディスパッチ前の失敗だけを追跡します。たとえば、フローが必要とするツールに対してロールの権限が不足し、実行中に何回も続けて失敗する場合、スケジュールは無効化せずに所有者に通知すべきでしょうか。
1. [ ] **判定対象とする失敗：** [!278717](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278717)がスキップを扱うのと同様に、無効化の判定には既知の恒久的な失敗だけを含め、予期しないエラーは記録だけにすべきでしょうか。短いインシデントで実行頻度の高いスケジュールが無効になるのを防ぐため、無効化の条件に最短経過時間も設けるべきでしょうか。

## 参考資料

1. [スケジュール自動化のエピック](https://gitlab.com/groups/gitlab-org/-/work_items/22284)
1. [トリガーの実装（スケジュール型／cron トリガー）](https://gitlab.com/gitlab-org/gitlab/-/work_items/594180)
1. [Customer Zero](https://gitlab.com/groups/gitlab-org/-/work_items/23872)、[ベータ版](https://gitlab.com/groups/gitlab-org/-/work_items/24075)、[GA](https://gitlab.com/groups/gitlab-org/-/work_items/23873)の各エピック
1. [権限チェックと入力制限](https://gitlab.com/groups/gitlab-org/-/work_items/23984)
1. [Triggers から Automations への名称変更](https://gitlab.com/groups/gitlab-org/-/work_items/23940)
1. [グループとプロジェクトの設定](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139)
1. [脅威モデル（自律実行専用サービスアカウント）](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/threat-models/-/work_items/65)
1. [AppSec レビュー](https://gitlab.com/gitlab-com/gl-security/product-security/appsec/appsec-reviews/-/work_items/473)
1. [Project Bulkhead のスケジュール実行フローの利用枠](https://gitlab.com/gitlab-org/gitlab/-/work_items/636077)
1. [トークンの有効期間を 2 時間に延長](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277088)
1. [IAM Trigger ID への移行](https://gitlab.com/gitlab-org/gitlab/-/work_items/645664)
1. [フィードバック用 Issue](https://gitlab.com/gitlab-org/gitlab/-/work_items/636519)
1. [汎用イベントトリガーの設計文書](../generic_triggers)

## チーム

関係者に最新の状況が伝わるよう、この文書に関連するすべての MR で現在のチームにメンションしてください。全員に変更の承認を求めているわけではありません。

```text
@mnohr @squadri @ck3g @RajGurung @kkislay
```
