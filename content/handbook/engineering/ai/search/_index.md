---
title: Global Search グループ
description: "Global Search チームは、GitLab.com および自己管理インスタンスにワールドクラスの検索機能を提供することに注力しています。"
upstream_path: "/handbook/engineering/ai/search/"
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
lastmod: "2026-12-04T18:49:25+01:00"
translated_at: "2026-12-11T13:02:21+00:00"
translator: claude
stale: false
---

## 私たちの取り組み {#what-we-do}

Global Search グループは、GitLab 全体の検索を開発・運用しています。コード、Issue、マージリクエスト、コメント、コミット、マイルストーン、プロジェクト、ユーザー、Wiki をグループ単位またはプロジェクト単位で検索でき、グローバル検索が有効な環境では GitLab 全体も検索できます。担当する検索エンジンは、完全一致コード検索用の GitLab Zoekt（GitLab 19.5 で一般提供を開始）と Advanced Search 用の Elasticsearch です。また、基本検索で使う PostgreSQL と Gitaly の処理経路と、GitLab.com、Self-Managed、Dedicated でこれらのシステムに必要なインデックス作成・管理ツールも担当しています。さらに、GitLab のエージェントが MCP 検索ツールを通じて呼び出す検索 API と、検索品質の測定も担当しています。2026 年 10 月からは、GitLab.com で検索ごとに、結果がクリックされたかどうかと最初にクリックされた結果の順位を記録しています。次世代のコード検索、ランキング、情報取得の方向性は、[Project Telescope の設計ドキュメント](/handbook/engineering/architecture/design-documents/telescope/)に記載されています。

このチームは、特定の機能向けのカスタム検索（たとえば Issue の「フィルターバー」など）は所有しません。これは Issue Tracking カテゴリーの一部であり、[Project Management グループ](/handbook/product/categories/#project-management-group)が所有しています。

## チームメンバー {#team-members}

以下のチームメンバーは、Global Search グループの常設メンバーです。John Mason がこのグループの Engineering Manager 代行です。

<!--
This list is maintained by hand. `group-by-slugs` matches each argument exactly against the
`slug` field in team.yml, and a slug that no longer matches is skipped silently -- the page
builds green with that person simply missing. Re-check the slugs whenever membership changes.

Slugs come from the file names under data/team_members/person in
https://gitlab.com/gitlab-com/www-gitlab-com

-->

{{< group-by-slugs john-mason rkumar555 siddharthdungarwal >}}

## 現在取り組んでいること {#what-were-working-on}

<!--
Updated with each weekly recap, by whoever publishes that recap. If a theme below
is no longer in the latest recap, replace it rather than letting it accumulate.

Do not date this summary by hand. The page footer already renders "Last modified
<date>" from git, so a hard-coded week only adds a second freshness claim that
goes stale on its own. Link the recaps and let the footer carry the date.
-->

チームの最新の週次振り返りの要約で、振り返りの公開ごとに更新します。各テーマに関連する個々のマージリクエストを含め、詳細は振り返り自体に記載しています。

- **Zoekt のインデックスとタスクの管理を Rails モノリスから移します。** 完全一致コード検索では現在、インデックス作成の方針を Rails で決定し、Go で実行しています。[順序立てた切り出し](https://gitlab.com/groups/gitlab-org/-/epics/23570)により、インデックスの計画、タスクのスケジュール、ノードの選択を段階的に Zoekt サービスへ移します。各段階はネームスペースごとに切り替えられ、Rails にはフォールバック用のプランナーを恒久的に残すため、移行中は両者を並行して稼働できます。
- **検索を測定可能にします。** 検索レポートの多くは、シグナルが欠けているというよりも、誤ったシグナルに依存していました。文書化されたレイテンシしきい値が実際に出力される値と異なる、エンドポイントが異なる 2 つの目標に対して二重に評価される、セマンティック検索のエンドポイントにサービスレベル指標がまったくない、といった問題です。これらの修正は、チームが[次に取り組むことを提案している](https://gitlab.com/gitlab-org/search-team/artifacts/-/blob/main/specs/search-relevancy-tracking/SPEC.md)検索品質の測定の前提条件です。
- **グループ概要のサブグループとプロジェクトの一覧を Elasticsearch に移します。** これはグループとプロジェクトの名前を解決するドロップダウンとオートコンプリート、すなわちグループの*検索機能*であり、Advanced Search が以前から提供しているグループ範囲のコンテンツ検索とは別のものです。GitLab.com で段階的に展開しており、大規模なグループでは「99+」ではなく実際の結果件数が表示されます。
- **検索 API の対象範囲を広げ、堅牢性を高めます。** Elasticsearch の 10,000 ドキュメントという結果ウィンドウを超えるほど後方の結果ページは、以前はサーバーエラーで失敗していましたが、現在は空のページを返します。また、すでにインデックス化されていたもののクエリできなかったマージリクエストのフィルターを API で公開しました。REST のコード検索結果を GraphQL と同じ構造にする取り組みは進行中です。

振り返りは毎週公開します。

- Global Search の週次振り返り（社内向け） [gitlab-org/search-team/recaps](https://gitlab.com/gitlab-org/search-team/recaps/-/tree/main/recaps/weekly)

## 私たちが運用するもの {#what-we-run}

サービスのオーナーシップは、アラートとエラーバジェットの通知先を決めるための機械可読な唯一の情報源である [runbooks のサービスカタログ](https://gitlab.com/gitlab-com/runbooks/-/blob/master/services/service-catalog.yml)に定義されています。両サービスのアラートは `#g_global_search_alerts` に通知され、週次エラーバジェットレポートは `#g_global_search` に送信されます。Global Search Engineering Manager は、チームが所有する両サービスの DRI を務め、日常の運用作業をチームに委任します。

| システム | サービスカタログのエントリ | SRE ガイド | アラート |
| --- | --- | --- | --- |
| Elasticsearch（Advanced Search） | `search`、オーナー `global_search` | [runbooks.gitlab.com/search](https://runbooks.gitlab.com/search/)、[runbooks.gitlab.com/elastic](https://runbooks.gitlab.com/elastic/) | [`Service::Elasticsearch`](https://alerts.gitlab.net/#/alerts?filter=%7Btype%3D%22search%22%2C%20tier%3D%22inf%22%7D) |
| GitLab Zoekt（完全一致コード検索） | `zoekt`、オーナー `global_search` | [runbooks.gitlab.com/zoekt](https://runbooks.gitlab.com/zoekt/) | [`Service::Zoekt`](https://alerts.gitlab.net/#/alerts?filter=%7Btype%3D%22zoekt%22%2C%20tier%3D%22inf%22%7D) |

Advanced Search クラスターの設定は、[`elastic-cloud`](https://gitlab.com/gitlab-com/gl-infra/observability/elastic-cloud)リポジトリでコードとして管理され、マージ時に Atlantis によって適用されます。Kibana UI で行った変更は、次回の Terraform apply で元に戻ります。

**ActiveContext** 抽象化レイヤーと、セマンティックコード検索の基盤となるベクターストアは、Global Search ではなく [AI Core Infra の Semantic Code Search チーム](/handbook/engineering/ai/ai-platform/ai-core-infra/semantic-code-search/)が所有しています。ActiveContext がバックエンドのストアとして利用する可能性のある Elasticsearch クラスターは、引き続き Global Search が所有するため、インシデントによっては両チームの対応が必要になります。

### インシデントのエスカレーション {#incident-escalation}

- Global Search グループは、Elasticsearch（Advanced Search）、GitLab Zoekt（完全一致コード検索）、Dedicated の OpenSearch クラスターについて、最初のコミットからオンコールを含む本番運用までを担当します。DRI は Engineering Manager です。アラートは `#g_global_search_alerts` に通知され、`global-search-team` Slack グループを通じてチームに届きます。[Tier 2 On-Call Program](/handbook/engineering/infrastructure-platforms/incident-management/on-call/tier-2/)では、引き続き SRE が Tier 1 を担当し、Search が自チームのサービスに関する Tier 2 のエスカレーションを受けます。
- 2026 年 12 月現在、3 地域にエンジニアが 1 名ずついるため、Tier 2 は勤務時間内はチームが担当し、それ以外はほかのグループの Elasticsearch の専門家が担当します。FY28 の人員計画では、チーム内で交代勤務を組めるよう、FY28 第 1 四半期に SRE が加わり、第 3 四半期までに EMEA に 3 名、インドに 2 名、米国・カナダに 2 名がそろった時点で、ほかのグループからの応援を終了します。それまで適用する専門家のオンボーディングとオフボーディングの手順は、[私たちの働き方](/handbook/engineering/ai/search/how-we-work/#incident-escalation)を参照してください。
- インシデント発生時に開発状況を把握するには、[Global Search インシデント管理ドキュメント](https://gitlab.com/gitlab-org/search-team/training-materials/-/tree/main/2021-12-14-production-incident-management)を参照してください。エラーバジェットは毎週 `#g_global_search` で確認します。バジェットを使い切ったサービスは、バジェットが回復するまで機能開発を停止します。

## ステーブルカウンターパート {#stable-counterparts}

以下の他の機能チームのメンバーは、私たちのステーブルカウンターパートです。

| **名前**                                                 | **ロール** |
| ---------------------------------------------------------| ------------------------------------------------------------------------------- |
| [Ashraf Khamis](/handbook/company/team#ashrafkhamis)     | [Senior Technical Writer](/job-description-library/product/technical-writer/) |
| [Cleveland Bledsoe Jr](/handbook/company/team#cleveland) | [Senior Support Engineer](/job-description-library/engineering/support-engineer/) |
| [Brenda Nyaringita](/handbook/company/team#bnyaringita)  | [Support Engineer(EMEA)](/job-description-library/engineering/support-engineer/) |

## 私たちとの協働 {#working-with-us}

私たちに知らせたいことがある場合は、関連プロジェクトで `~"group::global search"` ラベルを付けて Issue を作成してください。緊急の Issue は、上の[チームメンバー](#team-members)に記載されている Product Manager または Engineering Manager に連絡してください。私たちは一般的な[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)と[エンジニアリングワークフロー](/handbook/engineering/workflow/)に従います。作業のスケジュール、レビュー、自動化、インデクサーのリリース、インシデントのエスカレーションといった私たち独自のプロセスは、[私たちの働き方](/handbook/engineering/ai/search/how-we-work/)に記載しています。

- [Global Search チームのマイルストーンボード](https://gitlab.com/groups/gitlab-org/-/boards/1339901?label_name[]=group%3A%3Aglobal%20search)
- [Global Search チームのエピック](https://gitlab.com/groups/gitlab-org/-/epics?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=group%3A%3Aglobal%20search)
- [Global Search ロードマップ](https://gitlab.com/groups/gitlab-org/-/roadmap?state=all&sort=start_date_asc&layout=MONTHS&timeframe_range_type=CURRENT_YEAR&label_name%5B%5D=group%3A%3Aglobal+search&label_name%5B%5D=Roadmap&progress=COUNT&show_progress=true&show_milestones=false&milestones_type=ALL)
- Global Search チームの Slack チャンネル（社内向け） [#g_global_search](https://gitlab.slack.com/app_redirect?channel=g_global_search)
- 本番環境のインシデントは、上の[インシデントのエスカレーション](#incident-escalation)を参照してください。

### 私たちの開発方法 {#how-we-build}

- **エージェントを優先します。** 2027 年 2 月から、Engineering Manager を含むチームの全エンジニアがエージェントにタスク全体を任せ、コードの作成、テスト、改善に活用します。Zoekt オーケストレーターとクエリゲートウェイもこの方法で開発しました。チームとして測定するのは、スループット、サイクルタイム、変更の取り消し、インシデントです。個人別の成果は指標にしません。
- **リスクに応じてレビューします。** 低リスクの変更は、Duo の指摘に対応し、すべてのチェックに合格したらマージします。中リスクの変更は人が 1 名レビューします。エージェントに指示を出したエンジニアが担当しても構いません。高リスクの変更（インデックススキーマとマイグレーション、認可、顧客データ、公開 API の仕様）には、独立した 2 人目のレビュアーが必要です。レビューサイクルの目標は 24 時間です。詳細、リスク区分の表、`gitlab-org/gitlab` の承認ルールとの関係は、[私たちの働き方](/handbook/engineering/ai/search/how-we-work/#mr-reviews)を参照してください。
- **チーム内では同期、チーム間では非同期で働きます。** チームは EMEA の拠点を中心に時差 3 時間の範囲内で働きます。FY28 にはチームの拡大に合わせて EMEA に 2 人目の Engineering Manager を配置します。ほかのチームとは Issue、MR、Slack を使って非同期で協力します。

## 参考資料 {#reference}

- Advanced Search が対応するスコープと、各スコープが利用できる環境は、[Advanced Search: 利用可能なスコープ](https://docs.gitlab.com/user/search/advanced_search/#available-scopes)に記載されています。
- [GitLab Advanced Search 開発ガイドライン](https://docs.gitlab.com/ee/development/advanced_search.html)
- [Advanced Search マイグレーションレビューガイドライン](https://docs.gitlab.com/development/search/advanced_search_migration_review/)は、マイグレーションの 2 人目のレビュアー用のチェックリストです。[`advanced-migrations`](https://gitlab.com/groups/gitlab-org/search-team/maintainers/advanced-migrations) と [`advanced-framework`](https://gitlab.com/groups/gitlab-org/search-team/maintainers/advanced-framework) の各グループには、その分野に詳しいエンジニアが登録されています。リスクに応じたレビューに合わせて、[`.gitlab/CODEOWNERS`](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/CODEOWNERS)の両グループのセクションでは、承認を必須から任意に変更しているところです。その変更がマージされるまでは、引き続き該当グループの承認が必要です。
- [Zoekt 設計ドキュメント](/handbook/engineering/architecture/design-documents/code_search_with_zoekt/)
- [Semantic Code Search](/handbook/engineering/ai/ai-platform/ai-core-infra/semantic-code-search/) — AI Core Infra が所有する ActiveContext フレームワークとコード向け RAG
- 関連ページ: [私たちの働き方](/handbook/engineering/ai/search/how-we-work/)、[Jobs to be Done](/handbook/engineering/ai/search/jtbd/)、[Advanced Search のロールアウトタイムライン](/handbook/engineering/ai/search/es-rollout-timeline/)

### 検索 Issue の重大度ラベル（`~advanced search`、`~global search`） {#severity-labels-for-search-issues-advanced-search-global-search}

全社の [Issue トリアージ](/handbook/product-development/how-we-work/issue-triage/)ページが、Global Search の重大度の判断先としてこのセクションを参照しているため、このページに残しています。

| 操作の種類 | `~severity::1` - ブロッカー | `~severity::2` - クリティカル | `~severity::3` - 重大 | `~severity::4` - 低 |
| ------------------|--------------------------|---------------------------|-------------------------|----------------------|
| グローバルなレコードの取得 | 10 秒超からタイムアウトまで | 7 〜 10 秒 | 4 〜 7 秒 | 2 〜 4 秒 |
| 挿入したレコードが検索可能になるまでの時間 | 15 分超 | 15 〜 10 分 | 10 〜 5 分 | 3 〜 5 分|

- グローバルなレコードの取得: GitLab.com のグローバルスコープの検索でレコードを取得するまでの時間です。レコードには、プロジェクト、ユーザー、グループなどのエンティティが含まれます。
- 挿入したレコードが検索可能になるまでの時間: 新しいレコードを追加してから、そのレコードを検索で取得できるようになるまでの経過時間です。このプロセスは、[Go インデクサー](https://gitlab.com/gitlab-org/gitlab-elasticsearch-indexer)、[Sidekiq キュー](https://docs.gitlab.com/ee/development/advanced_search.html#how-does-it-work)、Elasticsearch データベースなど、多くの基盤技術に依存します。
