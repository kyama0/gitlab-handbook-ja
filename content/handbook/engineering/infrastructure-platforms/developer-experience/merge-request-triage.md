---
title: 外部コミュニティからのマージリクエストトリアージ
description: "GitLab.com プロジェクトで広いコミュニティから開かれた新しいマージリクエストをトリアージするためのガイドライン"
upstream_path: /handbook/engineering/infrastructure-platforms/developer-experience/merge-request-triage/
upstream_sha: "60db84426cd8c717ff0748c78a8b0da9058ab5f0"
translated_at: "2026-12-17T06:09:44+09:00"
translator: codex
stale: false
lastmod: "2026-12-16T15:45:45+01:00"
---

GitLab では、私たちのミッションは[すべての人が貢献できる](/handbook/company/mission/#mission)よう、あらゆる創造的な作業を読み取り専用から読み書き可能に変えることです。GitLab はコミュニティの貢献を高く評価しており、コミュニティのコード貢献を引き続き成長させたいと考えています。GitLab はコミュニティが [`gitlab-org` グループ](https://gitlab.com/gitlab-org)配下のプロジェクトおよび [`gitlab-com/www-gitlab-com` プロジェクト](https://gitlab.com/gitlab-com/www-gitlab-com)に対して Issue を提出し、マージリクエストを開くことを奨励しています。これらの貢献は価値あるものであり、できる限り効果的に処理する必要があります。その中心となるのがトリアージ — タイプと製品グループによる分類プロセスです。

GitLab チームメンバーであれば誰でもマージリクエストをトリアージできます。未トリアージのマージリクエスト数を少なく保つことはメンテナビリティに不可欠であり、私たち全員の共同責任です。他の業務と並行していくつかのマージリクエストをトリアージしたり、定期的に時間をスケジュールすることを検討してください。

新たに受け取るコミュニティからのマージリクエストのトリアージはいくつかの部門に分かれています。[Developer Experience](/handbook/engineering/infrastructure-platforms/developer-experience/)はトリアージの自動化を維持し、[マージリクエストコーチ](/handbook/marketing/developer-relations/engineering/merge-request-coach-lifecycle)が部分的なマージリクエストトリアージを担い、最終的にトリアージの自動化がトリアージプロセスを完了させます。さらに、[Developer Relations Engineering](/handbook/marketing/developer-relations/engineering/)がコミュニティコラボレーションの取り組みを推進し、GitLab への貢献に対してサポートと認識を受けられるようコミュニティと連携します。

## `gitlab-org` グループのマージリクエストトリアージ

### トリアージレベル（`gitlab-org`）

3 つのトリアージレベルを定義しています。

#### 初期トリアージ（`gitlab-org`） {#initial-triage-gitlab-org}

マージリクエストは以下の条件を満たすと初期トリアージ済みとみなされます:

- `~"Community contribution"` ラベルが適用されている
- プロセスの詳細とともに [`@gitlab-bot`](https://gitlab.com/gitlab-bot) による「ありがとう」メッセージが投稿されている

初期トリアージは [Developer Relations Engineering チーム](/handbook/marketing/developer-relations/engineering/)によって[コミュニティ貢献お礼メモ](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#community-contribution-thank-you-note)のリアクティブトリアージ自動化を通じて自動化されています。

#### 部分トリアージ（`gitlab-org`） {#partial-triage-gitlab-org}

マージリクエストは以下の条件を満たすと部分的にトリアージ済みとみなされます:

- [タイプラベル](https://docs.gitlab.com/ee/development/labels/index.html#type-labels)が適用されている。
  - （`~"type::bug"` と `~"Deferred UX"` の場合）[重大度ラベル](https://docs.gitlab.com/ee/development/labels/index.html#severity-labels)が適用されている。
- [ステージラベル](https://docs.gitlab.com/ee/development/labels/index.html#stage-labels)が適用されている。
- [グループラベル](https://docs.gitlab.com/ee/development/labels/index.html#group-labels)が適用されている（例: `~"group:editor"`）。グループラベルが存在しない場合はステージラベルで十分です。

部分トリアージは[マージリクエストコーチ](/handbook/marketing/developer-relations/engineering/merge-request-coach-lifecycle)によって[新しく作成されたコミュニティマージリクエスト](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#newly-created-community-merge-requests)トリアージレポートを通じて完了されます。

Issue に関連する MR の場合、以下のクイックアクションを使用して適切なメタデータを確認することで部分トリアージを完了できます:

```shell
/copy_metadata <issue link>
```

#### 完全トリアージ（`gitlab-org`）

完全トリアージはコミュニティのマージリクエストの状態に応じて 3 つのサブカテゴリに分かれています。

##### オープンなマージリクエストの完全トリアージ（`gitlab-org`） {#complete-triage-for-open-merge-requests-gitlab-org}

マージリクエストは以下の条件を満たすと完全トリアージ済みとみなされます:

- `workflow::ready for review` ラベルが付いている
- レビュアーが割り当てられている

社外のコミュニティからのコントリビューションには常に人による承認が必要です。そのため、[リスクに基づくレビュー](../../workflow/code-review.md#risk-based-review)で人によるレビューなしにマージできる低リスクの扱いは適用されません。私たちはすべてのエンジニアが[コードオーナー](../../workflow/code-review.md#code-owner-approvals)を務められるよう資格の範囲を広げており、今後はより多くのエンジニアがこうした変更を承認できるようになります。

##### マージ済みマージリクエストの完全トリアージ（`gitlab-org`） {#complete-triage-for-merged-merge-requests-gitlab-org}

マージリクエストは以下の条件を満たすと完全トリアージ済みとみなされます:

- `~"Community contribution"` ラベルが付いてマージされたマージリクエストにマイルストーンが設定されている。

このトリアージプロセスは [Developer Relations Engineering チーム](/handbook/marketing/developer-relations/engineering/)によって [Triage Operations のコミュニティマージリクエストへのマイルストーン追加](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#add-milestone-to-community-merge-requests)のスケジュールされたトリアージ自動化を通じて自動化されています。

### 非アクティブなマージリクエストのトリアージポリシー（`gitlab-org`）

非アクティブなマージリクエストポリシーは、GitLab チームが積極的なマージリクエストに取り組む時間を確保し、古いマージリクエストが劣化した状態に陥るのを防ぐために作成されました。これは GitLab チームメンバーがマージリクエストを前進させようとする 2 つのしきい値を設けることで実現しています。

Developer Relations Engineering チームメンバーは[コミュニティマージリクエストの注意が必要](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations#community-merge-requests-requiring-attention)トリアージレポートを通じて、最初のしきい値に達したマージリクエストを前進させようとします。

それが成功しない場合、2 番目のしきい値でエンジニアリングマネージャーが決断を下します。あなたの努力を大切にしています — そのため、マージリクエストをクローズするすべての決断は人間が行い、自動化されていません。

### 外部コミュニティからのマージリクエストトリアージ SLO（`gitlab-org`）

コミュニティの貢献は価値があり、コミュニティへの迅速なフィードバックとエンゲージメントの向上を確保するためにできる限り効果的に処理する必要があります。そのために以下の[サービスレベル目標（SLO）](https://en.wikipedia.org/wiki/Service-level_objective)を定義します:

| トリアージレベルまたは応答メトリクス | SLO |
| ------------ | ---------- |
| [初期トリアージ](#initial-triage-gitlab-org) | 2 時間（[自動化済み](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#community-contribution-thank-you-note)） |
| [部分トリアージ](#partial-triage-gitlab-org) | 7 日 |
| [マージ済みマージリクエストの完全トリアージ](#complete-triage-for-merged-merge-requests-gitlab-org) | 1 日（[`gitlab-org/gitlab` では自動化済み](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#add-milestone-to-community-merge-requests)） |
| [レビュアー割り当てまでの時間](#complete-triage-for-open-merge-requests-gitlab-org) | 2 時間（[自動化済み](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#reactive-ready-command)） |

SLO が満たされない場合は [Developer Relations Engineering チーム](/handbook/marketing/developer-relations/engineering/)に連絡してください。

## `gitlab-com/www-gitlab-com` プロジェクトのマージリクエストトリアージ

### トリアージレベル（`gitlab-com/www-gitlab-com`）

GitLab ウェブサイトは GitLab.org とは異なるチームが所有・管理しているため、追加のトリアージプロセスを定義する必要があります。

#### 初期トリアージ（`gitlab-com/www-gitlab-com`） {#initial-triage-gitlab-comwww-gitlab-com}

上記の `gitlab-org` グループと同じです。

#### 完全トリアージ（`gitlab-com/www-gitlab-com`）

完全トリアージはコミュニティのマージリクエストの状態に応じて 3 つのサブカテゴリに分かれています。

##### オープンなマージリクエストの完全トリアージ（`gitlab-com/www-gitlab-com`） {#complete-triage-for-open-merge-requests-gitlab-comwww-gitlab-com}

マージリクエストは以下の条件を満たすと完全トリアージ済みとみなされます:

- [GitLab ウェブサイトコミュニティチーム](https://gitlab.com/gitlab-com-community)のメンバーによってレビュアーが割り当てられている。
- レビュアーによってレビューされている。

通常、レビュアーはマージリクエストが更新したページの[コードオーナー](https://docs.gitlab.com/ee/user/project/codeowners/)です。コードオーナーが割り当てられていない場合、トリアージャーはそのページが属する関連チームに連絡してレビュアーを特定します。

##### アイドル状態のマージリクエストの完全トリアージ（`gitlab-com/www-gitlab-com`） {#complete-triage-for-idle-merge-requests-gitlab-comwww-gitlab-com}

マージリクエストは以下の条件を満たすと完全トリアージ済みとみなされます:

- [マージリクエストのクローズポリシー](https://docs.gitlab.com/ee/development/contributing/merge_request_workflow.html#merge-request-ownership)に従ってクローズされている。

このトリアージプロセスは [GitLab ウェブサイトコミュニティチーム](https://gitlab.com/gitlab-com-community)のメンバーまたは関連する[コードオーナー](https://docs.gitlab.com/ee/user/project/codeowners/)によってケースバイケースで手動で行われます。

### 外部コミュニティからのマージリクエストトリアージ SLO（`gitlab-com/www-gitlab-com`）

コミュニティの貢献は価値があり、コミュニティへの迅速なフィードバックとエンゲージメントの向上を確保するためにできる限り効果的に処理する必要があります。そのために以下の[サービスレベル目標（SLO）](https://en.wikipedia.org/wiki/Service-level_objective)を定義します:

| トリアージレベル | トリアージ SLO |
|------------- | ---------- |
| [初期トリアージ](#initial-triage-gitlab-comwww-gitlab-com) | 2 時間（[自動化済み](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#community-contribution-thank-you-note)） |
| [レビュアー割り当てまでの時間](#complete-triage-for-open-merge-requests-gitlab-comwww-gitlab-com) | 7 日（[自動化済み](/handbook/engineering/infrastructure-platforms/developer-experience/triage-operations/#reactive-ready-command)） |
| [アイドル状態のマージリクエストの完全トリアージ](#complete-triage-for-idle-merge-requests-gitlab-comwww-gitlab-com) | 7 日 |

SLO が満たされない場合は、マージリクエストで [`@gitlab-com-community`](https://gitlab.com/gitlab-com-community) に連絡してください。
