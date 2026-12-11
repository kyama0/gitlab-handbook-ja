---
title: "MR を迅速に進めるためのプレイブック"
description: "AI を使ってマージリクエストを迅速に進めるための実践例を、今週直面している問題別にまとめました。"
no_list: true
upstream_path: /handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-09T13:43:17+02:00"
translated_at: "2026-12-12T08:27:14+09:00"
translator: codex
stale: false
---

<!-- Generated from https://gitlab.com/gitlab-org/keystone-projects/mr-acceleration-with-ai/-/blob/v1.0.1/playbook/0_index.md (release v1.0.1). Changes made here are overwritten by the next sync. -->

各カードの冒頭にある「**まずはここから**」には、今日から取り組める手順があります。今週の自分の状況に合うタイトルのカードを選んでください。

## 1. 作業を継続して進める {#1-keep-work-flowing}

[「作業を継続して進める」の章を開く](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/)

- **1.1** [AI の助けを借りて、優先して取り組むべき仕事を見つけたい](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#i-want-to-find-important-things-to-work-on-with-the-help-of-ai)
- **1.2** [より多くの変更を届けたい](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#i-want-to-ship-more)
- **1.3** [作業の切り替えが苦手、あるいは情報に埋もれてしまう](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#i-struggle-with-context-switching-or-i-get-lost-in-information)
- **1.4** [自分の判断が不要な作業は、不在中も進めたい](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#i-want-things-that-dont-need-my-input-to-happen-even-when-i-am-not-there)
- **1.5** [エージェントがツールで同じ問題に何度もつまずく](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/keep-the-work-going/#my-agent-keeps-hitting-the-same-tooling-problems)

## 2. MR を作成してセルフレビューする {#2-create-and-self-review-mrs}

[「MR を作成してセルフレビューする」の章を開く](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/)

- **2.1** [自分の MR にコメントが多すぎる](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#my-mrs-get-too-many-comments)
- **2.2** [コード自体はおおむね正しいが、既存の実装になじまない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#the-code-is-kind-of-correct-but-does-not-make-sense-in-context)
- **2.3** [実装内容を理解できていない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#i-dont-understand-the-implementation)
- **2.4** [自分の MR が大きすぎる](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#my-mrs-are-too-big)
- **2.5** [エージェントが同じ検索や間違いを繰り返す](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#my-agent-repeats-the-same-search-or-the-same-mistake)
- **2.6** [セッションをまたぐと作業の続きがわからなくなる](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#i-lose-the-thread-between-sessions)
- **2.7** [エージェントが現状と異なる古い情報を書く](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#my-agent-writes-facts-that-are-no-longer-true)
- **2.8** [スクリーンショットの撮影を自動化したい](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#i-want-my-screenshots-automated)
- **2.9** [クエリの実行計画を適切に記載するのが難しい](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#its-difficult-to-write-proper-query-plans)
- **2.10** [ちょっとしたことでマージチェックが失敗する](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#merge-checks-are-red-on-trivial-things)
- **2.11** [レビューを繰り返しても収束しない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/create-mr-phase/#review-rounds-dont-converge)

## 3. コードをレビューする {#3-review-code}

[「コードをレビューする」の章を開く](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/reviewing-code/)

- **3.1** [レビューする MR が多すぎる](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/reviewing-code/#i-have-too-many-mrs-to-review)
- **3.2** [AI が生成するコメントが長すぎる](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/reviewing-code/#my-ai-generated-comments-are-too-verbose)
- **3.3** [MR をレビューするための背景情報が足りない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/reviewing-code/#i-dont-have-enough-context-to-review-an-mr)
- **3.4** [エージェントが適切にレビューしているか確信が持てない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/reviewing-code/#i-am-not-confident-that-the-agents-are-doing-a-good-review)

## 4. デプロイする {#4-deploy}

[「デプロイする」の章を開く](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/deploy/)

- **4.1** [リリース時に大きな問題を起こしたくない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/deploy/#i-dont-want-to-cause-big-issues-when-shipping)
- **4.2** [自分の変更が本番環境でどう動作するか分からない](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/deploy/#i-dont-know-how-my-change-behaves-in-production)
- **4.3** [ロールアウト後にフィーチャーフラグがたまっていく](/handbook/engineering/workflow/ai-assisted-development/mr-acceleration-with-ai/deploy/#my-feature-flags-pile-up-after-rollout)
