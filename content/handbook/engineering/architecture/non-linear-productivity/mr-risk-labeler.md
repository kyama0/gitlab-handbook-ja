---
title: "MR Risk Labeler"
description: "MR Risk Labeler がマージリクエストを低・中・高リスクに評価する方法と、その評価によるレビュー・承認担当者の変化。"
upstream_path: /handbook/engineering/architecture/non-linear-productivity/mr-risk-labeler/
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
lastmod: "2026-12-15T21:45:31-06:00"
translated_at: "2026-12-17T06:11:52+09:00"
translator: codex
stale: false
---

## 概要 {#overview}

MR Risk Labeler は各マージリクエストのリスクを低、中、高の 3 段階で評価します。必要な人によるレビューの程度は、この評価で決まります。`gitlab-org/gitlab` と、各プロジェクトのルールに `mode: live` が設定されているプロジェクトで稼働しています。他のプロジェクトでも[オンボーディングを進めています](#pilot-projects)。これは [Non-Linear Productivity チーム](/handbook/engineering/architecture/non-linear-productivity/)の [MR Bot](https://gitlab.com/groups/gitlab-org/-/work_items/24135) プロジェクトの一部です。

Compliance が支持するエージェントによる承認経路はこれです。GitLab Duo が承認して作成者がマージするなど、他の経路は支持していません。チームが別のエージェントを使ってマージリクエストを承認している場合は、`#non_linear_productivity_initiatives` で相談してください。移行を支援します。

## 評価があなたにとって意味すること {#what-the-rating-means-for-you}

![作成者とリスク別のマージ条件。低リスクの場合、@gitlab-bot が承認し、作成者がメンテナーまたはマージグループのメンバーであれば自分でマージできます。それ以外の作成者の場合はマージ権限を持つ人がレビューなしでマージします。中リスクの場合、メンテナー向けの経路では、GitLab Duo、続いて @gitlab-bot が承認した後、メンテナーまたはマージグループのメンバーである作成者が自分でマージできます。それ以外の作成者には人間のメンテナーによる承認が必要です。高リスクの場合、作成者単独でのマージはできず、人間のメンテナーが承認します。](/images/handbook/engineering/architecture/non-linear-productivity/mr-self-merge-risk-matrix.svg)

| 作成者 | 低リスク | 中リスク | 高リスク |
| --- | --- | --- | --- |
| メンテナーでもマージグループのメンバーでもない | `@gitlab-bot` が承認し、マージ権限を持つ人が人によるレビューなしでマージ | 人間のメンテナーが承認 | 人間のメンテナーが承認 |
| マージグループのメンバー | `@gitlab-bot` が承認し、作成者がマージ | GitLab Duo の後に `@gitlab-bot` が承認し、作成者がマージ（[メンテナー向けの経路](#how-approval-works)のみ） | 人間のメンテナーが承認 |
| メンテナー | `@gitlab-bot` が承認し、作成者がマージ | GitLab Duo の後に `@gitlab-bot` が承認し、作成者がマージ（[メンテナー向けの経路](#how-approval-works)のみ） | 人間のメンテナーが承認 |

ここでの Maintainer は、プロジェクトへの Maintainer または Owner アクセス権を持つすべての人を指します。
プロジェクトの直接メンバー、親グループから権限を継承したメンバー、招待されたグループを通じて権限を得たメンバーが含まれます。

マージグループは `gitlab-org/allowed-to-merge` です。その直接のメンバーは、Maintainer ロールを持っていなくても `gitlab-org/gitlab` の `master` にマージできます。この権限はそのプロジェクトにのみ適用されます。[自分がマージグループに所属しているかを確認するには？](#am-i-in-the-merge-group)を参照してください。

すべてのリスクレベルで、次が適用されます。

- いつでも人にレビューを依頼できます。
- GitLab Duo の指摘はマージ前に解消してください。
- `@gitlab-bot` の承認が有効なのは、[CODEOWNERS](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/CODEOWNERS) のエントリに `@gitlab-bot` が記載されている場合だけです。記載のないエントリが適用されるパスには、引き続きコードオーナーの承認が必要です。
- マージを実行できるのはマージ権限を持つ人だけです。`gitlab-org/gitlab` では Maintainer とマージグループの直接のメンバーが該当します。
- プッシュすると `@gitlab-bot` の承認は取り消され、新しいコミットが再評価されます。
- [コードレビューのガイドライン](/handbook/engineering/workflow/code-review/#maintainer)に従い、SOX または FedRAMP の統制対象の変更は、評価にかかわらず人が承認する必要があります。

## 実行するタイミング {#when-it-runs}

マージリクエストを開いたとき、準備完了にしたとき、コミットをプッシュしたとき、またはターゲットブランチを変更したときに実行されます。
ドラフト、クローズ済み、コミュニティからの貢献、フォークからのマージリクエスト（依存関係更新ボット自身のフォークを除く）、`~"automation:prevent-risk-flow"` ラベルが付いたマージリクエストは対象外です。

## 評価の仕組み {#how-the-rating-works}

各プロジェクトのルールは [`gitlab-merge-request/instructions/<project-id>/`](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/-/tree/main/instructions) にあり、`CODEOWNERS` で保護されています。ルールは常にそのリポジトリのデフォルトブランチから読み込むため、評価対象のマージリクエストが自身を判定するルールを変更することはできません。

1. 変更した各ファイルを、`docs`、`specs`、`db`、`code` などの**領域**に対応付けます。
1. モデルが、各領域をその領域の**評価基準**に従って評価します。
1. 一部の領域には、最低の階層である**下限**があります。たとえば、`db` と `authz` が高リスクを下回ることはありません。
1. マージリクエストには、領域の中で**最も高い**階層を付けます。高リスクのファイルが 1 つでもあれば、高リスクです。

評価は、差分の大きさではなく、間違いがあった場合のコストを反映します。どの領域にも一致しないファイルがある場合や、差分が大きすぎる場合、マージリクエストには評価を付けず、通常のレビューを行います。

`gitlab-org/gitlab` については、[領域と下限](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/-/blob/main/instructions/278964/mr-risk-rules.yml)および[コードの評価基準](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/-/blob/main/instructions/278964/code.md)を参照してください。

### ラベル {#labels}

| ラベル | 意味 |
| --- | --- |
| `~"gitlab-bot::risk::<tier>"` | 総合評価。使用するのはこのラベルです。 |
| `~"gitlab-bot::auto-approve"` または `::manual-approve` | 人による承認が必要かどうか |
| `~"<area>-risk::<tier>"` | 各領域の評価 |
| `~"gitlab-bot::category::project-rules"` | 適用したルールセット。プロジェクト固有のルールです。 |

これらは本運用中のプロジェクトで使う名前です。本運用に入っていないプロジェクトでは、各ラベルに `test-` 接頭辞が付き、ラベルを受けて承認などが実行されることはありません。

ラベラーは、各領域の評価とフィードバック用のリンクを記載した社内ノート（Reporter 以上に表示）も投稿します。

## 承認の仕組み {#how-approval-works}

[`triage-ops`](https://gitlab.com/gitlab-org/quality/triage-ops/-/blob/master/triage/processor/mr_approval_flow/reconcile_approval.rb) が `@gitlab-bot` として承認します。承認の根拠にするのは、`triage-ops` 自身が開始した実行による、現在のコミットの最新評価だけです。プロジェクト別の設定は [`config/mr_approval_flow.yml`](https://gitlab.com/gitlab-org/quality/triage-ops/-/blob/master/config/mr_approval_flow.yml) にあります。評価するマージリクエストの範囲（`scopes`）、`@gitlab-bot` が承認するかどうか（`approve`）、さらに自動マージを設定する範囲（`auto_merge`）を定めます。

- **低リスク：** `@gitlab-bot` が承認します。作成者にマージ権限があれば自分でマージでき、なければ権限を持つ別の人がレビューなしでマージします。プロジェクトの `auto_merge` 設定の対象であれば、`@gitlab-bot` は自動マージも設定します。`gitlab-org/gitlab` ではボットによる依存関係更新のみが対象です。
- **メンテナー向けの経路：** 低リスクまたは中リスクのマージリクエストで、作成者がプロジェクトの Maintainer または Owner 権限を持つ場合、GitLab Duo が評価対象のコミットを承認した後に `@gitlab-bot` が承認します。ただし、レビュアーが変更を要求しておらず、`@gitlab-bot` または GitLab Duo によるコミットがなく、フォークからのマージリクエストでもないことが条件です。権限は直接付与、親グループからの継承、招待されたグループ経由のいずれでも構いません。`gitlab-org/gitlab` の `master` が対象であれば、マージグループの直接のメンバーもこの経路を利用できます。マージは作成者が実行します。`@gitlab-bot` が低リスクのマージリクエストを承認するすべてのプロジェクトでは、`config/mr_approval_flow.yml` で `maintainer_path` も設定しています。ラベラーが本運用に入っていないプロジェクトでは何も自動承認されません。この経路が稼働するのは、`triage-ops` の CI/CD 変数 `MR_RISK_MAINTAINER_PATH` が `1` の場合だけです。[条件の一覧](#can-i-merge-my-own-medium-risk-merge-request)は FAQ を参照してください。

プッシュまたはターゲットブランチの変更があると、承認は直ちに取り消されます。ドラフトへの切り替え、評価ラベルの削除、`~"automation:prevent-risk-flow"` または `~"Community contribution"` の追加でも同様です。メンテナー向けの経路では、GitLab Duo の承認が無効になった場合や、レビュアーが変更を要求した場合にも承認が取り消されます。

## 試行プロジェクト {#pilot-projects}

ラベラーは `gitlab-org/gitlab` と、`mr-risk-rules.yml` に `mode: live` と記載されたすべてのプロジェクトで稼働しています。
[`instructions/README.md` のプロジェクト一覧](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/-/blob/main/instructions/README.md)には、本運用前も含め、ルールのあるすべてのプロジェクトと各ルールへのリンクがあります。他のプロジェクトでもオンボーディングを進めています。試験運用の進捗は[パイロット用 Issue](https://gitlab.com/gitlab-org/gitlab/-/work_items/638927)（社内限定）で追跡しています。
導入するには[オンボーディング手順](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/#onboarding-a-project-to-the-mr-risk-labeler)に従ってください。
コミュニティからの貢献と、依存関係更新ボット自身のフォークを除くフォークからのマージリクエストは対象外です。

## FAQ {#faq}

### リスクフローを再試行するには？ {#how-do-i-retry-the-risk-flow}

- **`@gitlab-bot` が承認に使える評価を得るには：** マージリクエストをドラフトにしてから再度準備完了にするか、コミットをプッシュします。
- **新しい評価だけを確認するには：** プロジェクトの最上位グループに対応するラベラーのサービスアカウントをコメントでメンションします。たとえば `gitlab-org` 配下のプロジェクトでは `@ai-mr-risk-labeler-gitlab-org` です。このアカウントはラベラーが稼働するすべてのプロジェクトのメンバーで、名前は `ai-mr-risk-labeler-` から始まります。ラベラーはエージェントセッションへのリンクを返信します。この実行では承認は行われず、`@gitlab-bot` による既存の承認も取り消されます。

### マージリクエストに評価がないのはなぜですか？ {#why-does-my-merge-request-have-no-rating}

ドラフト、コミュニティからの貢献、依存関係更新ボット以外のフォーク、`~"automation:prevent-risk-flow"` ラベル付きのいずれかに該当するか、どの領域にも該当しないファイルを変更した可能性があります。通常のレビューを受けてください。

### 評価が間違っているようです。どうすればよいですか？ {#the-rating-looks-wrong-what-do-i-do}

ラベラーのノートにあるフィードバック用のリンクを使い、必要に応じて人間のレビューを依頼します。プロジェクトのルールを変更するには、その [`instructions/` フォルダー](https://gitlab.com/components/agents-and-flows/gitlab-merge-request/-/tree/main/instructions)に対するマージリクエストを作成します。

### 自分の中リスクのマージリクエストをマージできますか？ {#can-i-merge-my-own-medium-risk-merge-request}

Maintainer の経路で、以下をすべて満たす場合に限ります。

- プロジェクトでラベラーが本運用中であること。直近の評価でマージリクエストに `test-` 接頭辞のない[ラベル](#labels)が付いていること。
- プロジェクトの [`config/mr_approval_flow.yml`](https://gitlab.com/gitlab-org/quality/triage-ops/-/blob/master/config/mr_approval_flow.yml)に `approve: true` と `maintainer_path` が設定されていること。`@gitlab-bot` が低リスクのマージリクエストを承認するすべてのプロジェクトが該当します。
- `triage-ops` の CI/CD 変数 `MR_RISK_MAINTAINER_PATH` が `1` であること。
- プロジェクトの Maintainer または Owner 権限があること。直接付与、親グループからの継承、招待されたグループ経由のいずれでも構いません。`gitlab-org/gitlab` の `master` 宛てのマージリクエストでは、マージグループの直接のメンバーも対象です。
- GitLab 上でターゲットブランチへのマージ権限があること。
- GitLab Duo が評価対象のコミットを承認済みであること。
- 誰も変更を要求していないこと。
- `@gitlab-bot` または GitLab Duo によるコミットがなく、`Duo-Session:` トレーラーを含むコミットもないこと。
- フォークからのマージリクエストではなく、`~"automation:prevent-risk-flow"` ラベルが付いていないこと。

確実に判断するには、`@gitlab-bot` の承認と、**Maintainer の経路で承認した**ことを示す内部ノートを確認します。両方があればマージできます。なければ、人間の Maintainer が承認します。

### `@gitlab-bot` が承認したのに、マージできないのはなぜですか？ {#gitlab-bot-approved-so-why-cant-i-merge}

- 変更したパスに適用される CODEOWNERS エントリに `@gitlab-bot` が記載されていないと、コードオーナーの承認が引き続き必要です。
- マージ権限がない可能性があります。権限を持つ人にマージを依頼してください。その人がレビューする必要はありません。
- GitLab Duo の指摘、未解決のスレッド、パイプラインを確認してください。

### 自分がマージグループに所属しているかを確認するには？ {#am-i-in-the-merge-group}

[`gitlab-org/allowed-to-merge`](https://gitlab.com/groups/gitlab-org/allowed-to-merge/-/group_members)（社内限定）の直接のメンバーであれば所属しています。グループの Members ページには `gitlab-org` から継承されたメンバーも全員表示されますが、これらの人はマージグループのメンバーには該当しません。追加されると GitLab からメールが届きます。

メンバーは一元管理されており、グループへのアクセス申請は受け付けていません。自分が対象になるはずだと思う場合は、Slack の `#non_linear_productivity_initiatives` で尋ねてください。

### 引き続き、人にレビューを依頼できますか？ {#can-i-still-ask-a-person-to-review}

はい。通常どおりレビュアーにレビューを依頼してください。どちらの経路でも、レビューの依頼で `@gitlab-bot` の承認が取り消されることはなく、承認を削除する必要もありません。自動マージが設定されていてレビューを待ちたい場合は、自動マージをキャンセルしてください。Maintainer の経路では、レビュアーが変更を要求すると、`@gitlab-bot` が承認を取り消します。

### 誰に連絡すればよいですか？ {#who-do-i-contact}

Slack の `#non_linear_productivity_initiatives` で尋ねてください。問題を報告するときは、マージリクエストへのリンクを付けます。
