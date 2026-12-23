---
title: "Monte Carlo ガイド"
description: "Monte Carlo (MC) は私たちのデータ可観測性ツールであり、より良い結果をより効率的に提供するのに役立ちます。"
upstream_path: /handbook/enterprise-data/platform/monte-carlo/
upstream_sha: 2219092cf29fece0753ade1685befea4e4adba75
translated_at: "2026-12-23T21:10:39.188Z"
translator: claude
stale: false
lastmod: "2026-12-23T07:34:51+01:00"
---


## 何のために、なぜ使うのか {#what-and-why}

[Monte Carlo](https://www.montecarlodata.com/) (MC) は私たちの[データ可観測性 (Data Observability)](https://www.montecarlodata.com/blog-what-is-data-observability/)ツールであり、**より良い結果をより効率的に提供する**のに役立ちます。

Data Team では通常、データの状態を監視するために Monte Carlo を使います。テスト（Monte Carlo ではモニターと呼びます）の作成と管理には [Monitors as Code（MaC）](https://docs.getmontecarlo.com/docs/monitors-as-code)を使います。モニターの定義は analytics リポジトリでバージョン管理し、すべての変更はマージリクエストを通じて行います。アラートは[通知戦略](/handbook/enterprise-data/platform/monte-carlo/#notification-strategy)に従って通知します。既存のテストには引き続き dbt を使用しており、Monte Carlo への移行計画はありません。

## Monte Carlo の運用方法 {#how-we-operate-monte-carlo}

MC プラットフォーム関連のアラートには [#data-pipelines](https://gitlab.slack.com/archives/C0384JBNVDJ) Slack チャンネルを使用しています。
近い将来、Monte Carlo の通知戦略を完全に実装した上で、モデル関連のアラートには [#data-analytics](https://gitlab.slack.com/archives/CBZD1BA5S) Slack チャンネルを使用する予定です。
この作業は F23Q3 のエピックとして計画されています: [Analytics Engineer の Monte Carlo ツールへのオンボーディング](https://gitlab.com/groups/gitlab-data/-/epics/615)

Monte Carlo は [日次データトリアージ](/handbook/enterprise-data/how-we-work/triage/)の中核であり、[TD Trusted Data Dashboards](/handbook/enterprise-data/platform/dbt-guide/#trusted-data-operations-dashboard)に取って代わる存在となります。

```mermaid
graph TD

mc(Monte Carlo)
sf(Snowflake Data Warehouse)
de(GitLab Team Member)

mc --> |alerts| de
de --> |improves| sf
sf --> |observes|mc
```

GitLab における Monte Carlo 展開の全体作業は、エピック [Tier 1 テーブルを 100% カバーするデータ可観測性ツールを展開し、信頼できるデータ、データ品質、Data Team メンバーの効率を改善する](https://gitlab.com/groups/gitlab-data/-/epics/567)で管理されており、作業ブレークダウンが行われ、Monte Carlo を本番環境で稼働させるまでに必要なステップを反映した Issue が作成されています。

## アクセスの申請 {#requesting-access}

Monte Carlo へのアクセスは、[Lumos App Store](https://app.lumosidentity.com/app_store)で申請します。
一般的な手順は、[Lumos アクセス申請ガイド](/handbook/security/corporate/systems/lumos/ar/)を参照してください。

1. Lumos App Store を開き、**Monte Carlo** を検索します。
1. 次のロールから **1 つ**選び、業務上の必要性を簡潔に記載します:
   - **Viewers**: モニター、アラート、カタログ、リネージュへの読み取り専用アクセス。迷った場合はこちらを選びます。
   - **Editors**: モニターの作成と編集、インシデントのトリアージと更新。
   - **Domain Managers**: ドメインとその内部のアクセスを管理します。
1. リクエストを提出します。Monte Carlo アプリ管理者（Rigerta Demiri と Dennis van Rooijen）が承認します。マネージャーの承認は不要です。

承認されると、申請したロールを持つ Monte Carlo ユーザーが自動的に作成されます（Okta による SCIM プロビジョニング）。
その後、Okta ダッシュボードに **Monte Carlo** タイルが表示されます。
Data 部門に所属しているだけではアクセスは自動的に付与されません。全員が Lumos で申請します。

**ロールの変更:** 必要なロールについて、Lumos で新しいリクエストを提出します。
ロールは Okta グループで管理されるため、Monte Carlo 内で直接変更したロールは、次回の同期時に元に戻ります。

**アクセスの削除:** オフボーディング時に、Monte Carlo ユーザーは自動的に無効化されます。
Monte Carlo のライセンス数には上限があるため、アプリ管理者は 90 日ごとに Lumos でアクセスをレビューし、最近サインインしていないユーザーのアクセスを取り消す場合があります。

## ログイン {#logging-in}

Monte Carlo へのログインには Okta SSO を使用します:

- Okta ダッシュボードの **Monte Carlo** タイルをクリックするか、
- https://getmontecarlo.com/signin にアクセスして GitLab のメールアドレスを入力し、**Sign in with SSO** をクリックします。Okta にリダイレクトされます。

ユーザー名／パスワードではなく、SSO 経由でログインする必要がある点にご注意ください。

![画像](/images/content/handbook/enterprise-data/platform/monte-carlo/screenshot-1.png)

Okta（SSO + SCIM）と Lumos の設定の技術的な詳細は、[corp#5548](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/work_items/5548)および [corp#5562](https://gitlab.com/gitlab-com/gl-security/corp/issue-tracker/-/work_items/5562)に記載されています。

## UI のナビゲート {#navigating-the-ui}

ログインすると、監視されているオブジェクトの詳細と、すでに設定済みの複数のカスタムモニターを含む Monte Carlo モニターのダッシュボードが表示されます。

YAML ファイルを編集して新しいモニターを作成したり、既存のモニターの詳細（定義やスケジュール、関連する異常など）を確認したりできます。
あるいは、上部メニューバーの Incidents メニュー項目をクリックしてすべてのインシデントを一覧表示することも、Catalog ビューで特定のモデルを検索することも、Pipelines でデータがソースから本番モデルへどう流れるかの詳細なリネージュ情報を確認することもできます。

ユーザーに割り当てられたロール（Lumos で申請したロール）によっては、Settings を表示して既存のユーザーや統合（Slack 統合、Snowflake 統合、dbt 統合など）を確認できる場合があります。

別のロールが必要な場合は、Lumos で申請してください（[アクセスの申請](#requesting-access)を参照）。Monte Carlo 内で直接変更したロールは、Okta の同期によって元に戻ります。

UI のナビゲートに関する詳しい情報は、[Monte Carlo 公式ドキュメント](https://docs.getmontecarlo.com/docs/how-to-navigate-the-monte-carlo-ui)を参照してください。

## Monitors as Code（MaC） {#monitors-as-code-mac}

### Monitors as Code とは {#what-is-monitors-as-code}

Monte Carlo のモニターはコードで管理しています。
モニターの定義は、analytics リポジトリの [`monitors-as-code`](https://gitlab.com/gitlab-data/analytics/-/tree/master/monitors-as-code?ref_type=heads) フォルダーに YAML ファイルとして保存し、すべての変更はマージリクエスト（MR）を通じて行います。
モニターを追加または変更するには、analytics リポジトリに MR を作成してください。

詳しくは [Monitors as Code の公式ドキュメント](https://docs.getmontecarlo.com/docs/monitors-as-code)を参照してください。

### Monitors as Code を使う理由 {#why-we-use-monitors-as-code}

モニターをコードで管理すると、次の利点があります。

- **バージョン管理と監査**：モニターを変更するたびに、誰が何のために変更し、どのようなレビューを受けたかを Git で追跡できます。
- **相互レビュー**：適用前にしきい値、スケジュール、通知先をレビューするため、不要なアラートや設定ミスによるアラートを減らせます。
- **一貫性**：命名、ドメイン、通知グループ（Audience）について共通の規約に従うため、モニターを見つけやすく、担当を引き受けて保守しやすくなります。
- **再現性**：リポジトリを唯一の正とするため、モニターを確実に再作成したり、以前の状態に戻したりできます。
- **事業への効果**：精度の高いアラートが適切な相手に届くと、データの問題を早く検知して解決できます。レポートの基になるデータへの信頼が高まり、Data Team のメンバーが誤検知の切り分けに費やす時間も減ります。

### 仕組み {#how-it-works}

- モニターの定義は [`monitors-as-code`](https://gitlab.com/gitlab-data/analytics/-/tree/master/monitors-as-code?ref_type=heads) フォルダーにある YAML ファイルに記述します。
- MR を `master` ブランチにマージすると、GitLab CI パイプラインが `montecarlo monitors apply` を実行し、モニターを Monte Carlo にデプロイします。
- コードで管理するモニターについては、有効・無効の切り替えを除き、UI での編集がロックされます。それ以外の変更を UI や API から行おうとすると、変更がブロックされるか、次回の適用時に上書きされます。
- `monitors-as-code` フォルダー内の YAML が正となります。そこに定義されていないモニターは削除されます。
- すべてのモニターはデフォルトで `monitors-data-quality` ネームスペースを使います。モニターを作成する際に別のネームスペースを設定する必要はありません。
- ドメインごとに YAML ファイルが 1 つあり、そのドメインのすべてのモニターを定義します。ドメインごとにまとめているので、誰でも同じファイルを編集できます。
- 2026 年 12 月に、既存のすべてのモニターを Monitors as Code に移行しました。

### データプロダクトごとのドメインとモニター {#data-product-centric-domains-and-monitors}

データプロダクトを単位として、次の手順でドメインとモニターを作成します。

1. **Monte Carlo の UI で**、まず[データプロダクト](https://docs.getmontecarlo.com/docs/using-data-product-dashboards)を作成し、その主要なアセット（テーブル、ビュー、ダッシュボード）を含めます。
1. **Monte Carlo の UI で**、データプロダクトと同名のドメインを作成します。作成時にはデータプロダクトのタグを使います。
1. **Monitors as Code（MaC）で**、[モニターの追加手順](#add-a-monitor)に従い、そのドメインのモニターを YAML ファイルに定義します。

データプロダクトと対応するドメインがすでにある場合は、手順 3 から始めてください。

こうすると各データプロダクトに対応するドメインがあり、どのモニターもいずれかのドメインに属するため、管理責任が明確になります。

### モニターを追加する {#add-a-monitor}

1. analytics リポジトリにブランチを作成します。
1. `monitors-as-code` フォルダーで、対象ドメインの YAML ファイルを探します。
   - **ドメインの YAML ファイルがすでにある場合**は、同じ種類の既存のモニターをコピーし、そのファイルに新しいブロックとしてモニターを追加します。
   - **ドメインの YAML ファイルがまだない場合**は、ドメインと同名の `.yml` ファイルを作成します。別のドメインのファイルから同じ種類のモニターをコピーし、ドメインを変更します。
   - 各モニターには `name` と `description` が必要です。
   - データソースまたは SQL に加え、`schedule` と `alert_conditions` も必要です。
   - 具体的なフィールドはモニターの種類（テーブル、メトリクス、検証、カスタム SQL など）によって異なります。種類ごとのフィールドは [Monitors as Code](https://docs.getmontecarlo.com/docs/monitors-as-code)を参照してください。
   - YAML で `is_paused:` を使ってモニターのステータスを設定しないでください。新しいモニターは有効な状態で作成されます。柔軟に運用できるよう、一時停止と再開は UI で行います。UI で許可されている変更はこれだけです。YAML に `is_paused:` を直接記述すると、次回の適用時に UI でのステータス変更が上書きされます。
1. 通知が必要な場合は、`audiences:` に通知グループを追加します。`Analytics Engineers` など、[通知戦略](#notification-strategy)にあるグループ名を 1 つ以上指定してください。`audiences:` を指定しないモニターは誰にも通知しません。以下の[モニターの例](#example-monitor)を参照してください。
1. `montecarlo monitors apply --dry-run` を実行して、変更内容をプレビューします。実行場所、CLI と認証情報の設定方法、対象のネームスペースは、[monitors-as-code の README](https://gitlab.com/gitlab-data/analytics/-/blob/master/monitors-as-code/README.md)を参照してください。[プレビューとデプロイ](https://docs.getmontecarlo.com/docs/setting-up-monitors-as-code#preview-and-deploy)も参照してください。
1. MR を作成します。レビュアーがしきい値、スケジュール、通知先を確認します。
1. マージします。パイプラインが変更を適用します。

#### モニターの例 {#example-monitor}

以下は、名前、ドメイン、通知グループ、スケジュール、アラート条件を設定した `custom_sql` モニターの例です。データが正常な場合、クエリは行を返しません。1 行でも返すと、モニターがアラートを発します。

```yaml
montecarlo:
  custom_sql:
    - name: net_arr__mart_crm_opportunity__duplicate_opportunity_id
      description: Net ARR - Check for duplicate opportunity IDs in mart_crm_opportunity
      priority: P2
      audiences:
        - Analytics Engineers
      domains:
        - Net ARR
      schedule:
        type: fixed
        interval_minutes: 1440
        start_time: '2026-12-01T06:00:00+00:00'
      sql: |
        -- Returns a row for each opportunity ID that appears more than once
        select dim_crm_opportunity_id, count(*) as row_count
        from prod.restricted_safe_common_mart_sales.mart_crm_opportunity
        group by 1
        having count(*) > 1
      alert_conditions:
        - type: threshold
          operator: GT
          threshold_value: 0.0
          is_percentage_threshold: false
```

その他のモニターの種類やフィールドについては、[monitors-as-code の README](https://gitlab.com/gitlab-data/analytics/-/blob/master/monitors-as-code/README.md)と `monitors-as-code/monitors/` フォルダー内の既存ファイルを参照してください。

### モニターを編集または削除する {#edit-or-delete-a-monitor}

- **編集**：YAML を変更し、MR を通じてマージします。
- **削除**：YAML から対象のモニターのブロックを削除してマージします。次回の適用時にモニターが削除されます。UI からは削除できません。
- **名前の変更**：名前を変更すると、新しいモニターが作成され、元のモニターが削除されるため、インシデントやアラートの履歴は引き継がれません。マージする前に `--dry-run` で確認してください。

### モニターの命名 {#naming-monitors}

`name` はネームスペース内でモニターを識別するための値です。2024 年 1 月 29 日より後に作成したモニターでは必須です。
それ以前に作成した名前のないモニターは引き続き動作します。

- 新しいモニターには、ランダムな ID を使わず、内容がわかる名前を必ず明示してください。`<domain>__<table>__<check>` の命名規則に従い、すべて小文字のスネークケースで記述します。テーブル名自体にアンダースコアが含まれるため、3 つの部分の区切りにはアンダースコアを 2 つ使います。例は `ae__mart_crm_opportunity__is_sao_distribution` です。
- 名前はネームスペース内で一意でなければなりません。
- 安易に名前を変更しないでください。モニターが再作成され、履歴がリセットされます。
- 既存の `rule_xxxx` という名前はそのままにし、新しいモニターにはわかりやすい名前を付けます。
- 名前を設定しなかった場合、Monte Carlo が `rule_YzgajRfV` のような名前を生成します。移行済みのモニターには、この方法で名前が付きました。

### 運用上のルールと注意点 {#rules-and-gotchas}

- **パイプラインの失敗**：パイプラインが失敗した場合はジョブログを確認します。よくある原因は、YAML の構文エラー、不明なテーブル、ドメインの欠落、誤った認証情報です。
- **ドメインのルール**：モニターのドメインには、そのモニターが読み取るすべてのテーブルが含まれていなければなりません。また、そのうち少なくとも 1 つは、そのドメインが所有している必要があります。条件を満たさないと適用に失敗します。
- **変更はすべて一括で適用**：`apply` はすべての変更をまとめて適用します。そのため、YAML のブロックが 1 つでも壊れていると、全員の変更が適用できなくなります。
- **サポート対象外の種類**：`field_health` モニターは作成できなくなったため、代わりに `metric` を使います。アラート条件に `NUMERIC_QUANTILES` は指定できません。

### 参考資料 {#references}

- [Monitors as Code](https://docs.getmontecarlo.com/docs/monitors-as-code)
- [Monitors as Code の設定（プレビューとデプロイ）](https://docs.getmontecarlo.com/docs/setting-up-monitors-as-code#preview-and-deploy)
- [CLI リファレンス](https://docs.getmontecarlo.com/docs/cli-v1)
- [ウェアハウスのコストとパフォーマンス](https://docs.getmontecarlo.com/docs/cost-agent)
- [認可グループの管理](https://docs.getmontecarlo.com/docs/managing-authorization-groups)
- [データプロダクト](https://docs.getmontecarlo.com/docs/using-data-product-dashboards)
- [監視計画](https://docs.getmontecarlo.com/docs/monitoring-plan)

## Slack アラートへの対応 {#responding-to-a-slack-alert}

現在、さまざまな Slack チャンネルで通知を受け取ったときに、`Fixed`、`Expected`、`Investigating`、`No action needed`、`False positive`（`No status` は Monte Carlo のデフォルトステータス）のいずれかを選んでステータスを割り当てることで、Slack からインシデントをトリアージできます。
調査を開始して何か見つかった場合に、同じ通知スレッドで Slack にコメントを書くと、そのコメントは自動的に Monte Carlo のインシデントに追加されます。

私たちの目標は、Slack でアラートを受け取ったときに GitLab 上に自動的にトリアージ Issue を開き、通常と同様に [データトリアージ手順](/handbook/enterprise-data/how-we-work/triage/)に従えるよう、Monte Carlo を GitLab と統合できるようにすることです。

アラートへの対応方法に関する動画を含む詳細な情報は、Monte Carlo 公式ドキュメント [アラートへの対応方法](https://docs.getmontecarlo.com/docs/explore-monte-carlo-incidents)にあります。

### インシデントのステータス {#incident-status}

各 Monte Carlo インシデントには常にステータスがあります。どのステータスをいつ使うかについては、以下のリストを参照してください:

| Monte Carlo ステータス | コンテキスト | 完了済みまたは予定の対応 | アップタイム計算への影響 |
|---------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|----------------------------|
| Fixed               | インシデントは既にアクティブではない。 | インシデントの解決に積極的に取り組んだ、または自動的に正常化された。 | あり |
| Expected            | Monte Carlo が **正しく** フラグを立てたインシデント。バッチ更新や進行中のスキーマ変更など、起こることが分かっていたもの。 | なし | あり |
| Investigating       | インシデントに積極的に取り組み中 | 根本原因の調査と必要に応じた解決 | あり |
| No action needed    | Monte Carlo が **正しく** フラグを立てたインシデントだが、破壊的変更ではない | なし | なし |
| False positive      | Monte Carlo が **誤って** フラグを立てたインシデント | なし | なし |
| No Status           | Monte Carlo のデフォルトステータス | 調査を開始してステータスを更新 | あり |
| Acknowledged        | Monte Carlo が正しくフラグを立てたインシデントで、データに影響を与えているが、自動的に正常化するか、すでに正常化したため対応は不要。 | なし | あり |

### 異常検知モデルへのフィードバックの提供 {#providing-feedback-to-the-anomaly-detection-model}

Monte Carlo の異常検知モデルに影響を与える方法は 2 つだけあり、[Monte Carlo ドキュメントの Training data セクション](https://docs.getmontecarlo.com/docs/tuning-thresholds#training-data)に記載されています:

1. Mark as normal: 異常はモデルを訓練するデータセットから自動的に除外されます。これはインシデントそのもののステータスではなく、Monte Carlo のアラートグラフ上にカーソルを合わせるとアクセスできる特定の機能です
2. Select training data: モニターのチャートと対話することで、ユーザーはモデルの訓練データから期間を除外できます。除外ウィンドウを使用して、ウェアハウス、データベース、スキーマ、テーブル全体で無視すべき期間を定義することもできます。これは 1 回限りでも、繰り返される休日に設定することもできます。

Monte Carlo でアラートを "normal" としてマークすると、アラートをトリガーした異常データポイントが異常検知モデルの訓練セットに再投入されます。これにより閾値が広がり、同様の異常が将来アラートをトリガーしなくなります。
このアクションの主な結果は次のとおりです:

- 閾値の調整: システムの検出閾値が自動的に広がり、normal として識別したパターンに対応できるようになり、同様のイベントに対するアラートノイズを削減します。
- モデルの再訓練: そのデータポイントが "normal" パターンの一部として含まれた状態で異常検知モデルが再訓練され、今後の異常検知に影響します。
- アラートノイズの削減: 以前は異常としてフラグが立てられていたが、実際には期待される動作であった同様のパターンに対するアラートが少なくなります。

### アラートを Normal としてマークすべきタイミング {#when-to-mark-alerts-as-normal}

次のような場合にアラートを normal としてマークしてください:

- 予期されるビジネス変更: 検出は統計的観点からは妥当な異常だったが、パイプラインの変更や計画されたメンテナンスのような期待される結果だった場合。例えば、ボリューム異常アラートをトリガーするデータの意図的な削除など。
- 問題ではないもの: 同様の異常が将来発生してもアラートを受け取りたくない場合（実際のデータ問題ではなく、通常のビジネスパターンを表しているため）。
- 繰り返されるパターン: システムには異常に見えるが、実際には定期的なビジネスサイクル（月次処理ジョブによるボリュームのスパイクなど）であるパターン。

重要な点として、アラートのステータス（"Expected"、"No action needed"、"False positive"）は、閾値を生成するモデルにはフィードバックを提供しないことに注意してください。アラートステータスに基づいて閾値が変化したり調整されたりすることはありません。モデルへのフィードバックは "Mark as normal" プロセスを通じて管理されます。
アラートを normal としてマークした後、新しい広がった閾値がシステムに反映されるまで数時間かかることがあります。
関連する複数のアラートについては、異常チャートの右上にある `Tune model` ドロップダウンの "Mark all as normal" オプション（[ドキュメントへのリンク](https://docs.getmontecarlo.com/docs/tuning-thresholds#training-data)）を使うと、各イベントを個別にクリックする手間を省けます。

## スキーマ／権限管理 {#schemapermission-management}

Monte Carlo は監視する各データベース（`raw`、`prep`、`prod`）に対して 1 回だけ実行する権限スクリプトが必要です。監視対象データベースに新しいスキーマが追加されたときは必ず、このスクリプトを再実行する必要があります。完全なセットアップ詳細は [公式ドキュメント](https://docs.getmontecarlo.com/docs/snowflake)にあります。データ可観測性ユーザーの認証情報は社内データボールトに保存されています。

> **注:** これは標準の権限処理手順の例外です。可観測性権限は Permifrost ではまだサポートされていないエッジケースであり、これを追跡するオープンな [機能リクエスト](https://gitlab.com/gitlab-data/permifrost/-/issues/120)があります。

### スキーマの追加 {#adding-a-schema}

スキーマが存在するデータベースの権限スクリプトを `$database_to_monitor` に正しい値を設定して再実行します。完全なスクリプトは [公式ドキュメント](https://docs.getmontecarlo.com/docs/snowflake)を参照してください。

### スキーマの削除 {#removing-a-schema}

**Settings → Ingestion → Monte Carlo Snowflake Warehouse Integration** に移動し、スキーマを検索してチェックを外します。

## 監視戦略 {#monitoring-strategy}

デフォルトでは、Monte Carlo で `RAW`、`PREP`、`PROD` データベース内のすべてのテーブルを監視します。監視しない特別な理由がある場合、または契約で指定された上限に達した場合は除きます。監視から除外するテーブルやスキーマは以下に文書化されています。

### サンドボックススキーマの除外 {#exclude-sandbox-schemas}

サンドボックス環境は一般にテスト目的で作成されます。通常、トリアージ用 Slack チャンネルにアラートが届いても、何かアクションを取ることはありません。このため、それらからアラートを受け取らないように、`sandbox` を含むスキーマの監視を除外しています。これは Monte Carlo の除外ルールで設定されています。

## 通知戦略 {#notification-strategy}

すべてのインシデントは Monte Carlo インシデントポータルに報告されます。トリアージ目的で最も重要なもの（対応が必要なもの）は Slack にルーティングされます。次のマトリックスは、データ領域ごとにどのタイプのモニターがどのチャンネルにルーティングされるかを示しています:

| データベース | データスコープ                                          | ボリューム               | フレッシュネス      |  スキーマ変更                                   | カスタムモニター|
|-----------|------------------------------------------------------|----------------------|----------------------|-------------------------------------|----------------------|
| RAW       | TIER1                                                | #data-pipelines      | #data-pipelines      | #analytics-pipelines (1 日 1 回) | #data-pipelines      |
|           | TIER2                                                | -                    | #data-pipelines      | #analytics-pipelines (1 日 1 回) | #data-pipelines      |
|           | TIER3                                                | -                    | #data-pipelines      | #analytics-pipelines (1 日 1 回) | #data-pipelines      |
| PREP      | n/a                                                  | -                    | -                    | -                                   | -                    |
| PROD      | COMMON `*` | #analytics-pipelines | #analytics-pipelines | -                                       | #analytics-pipelines                                       |
|           | WORKSPACE  `**`                                      | -                    | -                    | -                                   | -                    |
|           | WORKSPACE-DATA-SCIENCE     | #data-science-pipelines | #data-science-pipelines                     | -                                   | #data-science-pipelines |
|           | LEGACY `***`                                         | -                    | -                    | -                                   | -                    |

`*` COMMON は COMMON_RESTRICTED の同等物でもあります。`COMMON_PREP` と `COMMON_MAPPING` は除きます
`**` WORKSPACE-DATA-SCIENCE は通知戦略に含めている唯一の workspace スキーマです
`***` `LEGACY` スキーマのうち、MR [!7049](https://gitlab.com/gitlab-data/analytics/-/merge_requests/7049)に従って、これら 2 つのモデル (`snowplow_structured_events_400` と `snowplow_structured_events_all`)のみを一時的に含めています

この通知戦略は、Monte Carlo から Slack へ送信されるあらゆるアラートの基盤となっています。ただし、[Notifications 2.0](https://docs.getmontecarlo.com/docs/notifications-v2)の時点で、Monte Carlo は *Audiences* を導入しました。
これは、上記の通知戦略が現在 Audiences に移行されたことを意味し、次の Audiences を用意して、以下のとおり Slack チャンネルにアラートを送信しています:

| Audience                          | Slack チャンネル                                        |
|-----------------------------------|------------------------------------------------------|
| Analytics Engineers               |      #analytics-pipelines                            |
| Analytics Instrumentation         |      #g_analyze_analytics_instrumentation            |
| Data Engineers                    |      #data-pipelines                                 |
| Data Science                      |      #data-science-pipelines                         |
| Sales Analytics                   |      #sales-analytics-pipelines                      |

## ドメイン {#domains}

Monte Carlo では、ドメインを使ってモニターとインシデントをデータプロダクトごとにまとめます。各ドメインでは、そこに含まれるテーブルとデータセットに応じて、モニターとインシデントが自動的に絞り込まれます。

データプロダクトごとに 1 つのドメインを用意します。Monte Carlo の UI で、データプロダクトと同じ名前のドメインを作成します。手順は[データプロダクトごとのドメインとモニター](#data-product-centric-domains-and-monitors)を参照してください。

コードで管理するモニターはすべて、いずれかのドメインに属します。ドメインはモニターの YAML 内の `domains:` で設定します。指定しなかった場合は、[monitors-as-code フォルダー](https://gitlab.com/gitlab-data/analytics/-/blob/master/monitors-as-code/README.md)にある `montecarlo.yml` の `default_domain` が使われます。

現在のドメインを確認するには、Monte Carlo の UI でドメインのドロップダウンを開きます（[ドメインの使用](#use-domains)を参照）。

### ドメインの使用 {#use-domains}

Monte Carlo UI の右上にドロップダウンボックスがあり、特定のドメインまたはすべてのドメインを選択できます。

![画像](/images/content/handbook/enterprise-data/platform/monte-carlo/Screenshot_MC_domain.png)

## BI 統合 {#bi-integrations}

GitLab で Monte Carlo を最初に展開したとき、当時使用していた BI ツールである Sisense をデフォルトとしました。
しかし最近、Tableau への移行を開始したため、Monte Carlo インスタンスに Tableau 統合を追加しました。

これにより、raw モデルから Tableau Views、Tableau Live Data Sources、Tableau Extract Data Sources などの Tableau オブジェクトへのテーブルおよびフィールドのリネージュを確認できるようになりました。

Sisense 統合と Tableau 統合は Monte Carlo 上で共存しており、関連するすべての Sisense チャートおよび Tableau オブジェクトをリネージュチャート上で確認できます。

## 内部 Monte Carlo ハンドブックページ {#internal-monte-carlo-handbook-page}

追加の内部情報は [社内 GitLab ハンドブック](https://internal.gitlab.com/handbook/enterprise-data/platform/monte-carlo)で参照できます。
