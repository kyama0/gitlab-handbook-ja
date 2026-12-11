---
title: Duo CLI
description: "私たちは、GitLab Duo の AI 機能を開発者のターミナルに直接届けるインテリジェントなコマンドラインインターフェースを構築し、GitLab の DevSecOps プラットフォームとの自然言語によるやり取りを通じて生産性を高めています。"
aliases:
  - /handbook/engineering/ai/editor-extensions-multi-platform/duo-cli/
  - /handbook/engineering/ai/ai-clients/duo-cli/
upstream_path: "/handbook/engineering/ai/ai-clients/developer-clients/duo-cli/"
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
lastmod: "2026-12-04T13:18:24-08:00"
translated_at: "2026-12-11T12:59:58+00:00"
translator: codex
stale: false
---

## 概要 {#overview}

Duo CLI 機能チームは、[Developer Clients グループ](/handbook/engineering/ai/ai-clients/developer-clients/)に属し、このグループは [AI Clients ステージ](/handbook/engineering/ai/ai-clients/)内にあります。

共通の計画プロセス、ワークフローボード、便利なリンク、ダッシュボードについては、[Developer Clients グループのページ](/handbook/engineering/ai/ai-clients/developer-clients/)を参照してください。

## 公開ドキュメント {#public-docs}

[GitLab Duo CLI ドキュメント](https://docs.gitlab.com/user/gitlab_duo_cli/)

---

## 👨‍💻 チームメンバー {#-team-members}

{{< group-by-slugs aelhusseiny tomasvik  elwyn-gitlab  mltheuser.gitlab ametke-jimenez andrei.zubov alexandergolubev >}}

### 安定したカウンターパート {#stable-counterparts}

以下の人々は、Duo CLI チームの[安定したカウンターパート](/handbook/leadership/#stable-counterparts)です。

{{< group-by-slugs james.casey ychen16 >}}

---

## 💬 Slack {#-slack}

- **チームチャンネル：** [#f_duo_cli](https://gitlab.enterprise.slack.com/archives/C09GLR7UK0D)
- **公開ステージチャンネル：** [#s_ai-clients-questions](https://gitlab.enterprise.slack.com/archives/C058YCHP17C)

---

## 💻 スコープ {#-scope}

Duo CLI チームは、AI を活用したコマンドラインインターフェースとして GitLab Duo CLI を開発することに注力しています。これにより、開発者は自然言語を使って GitLab の DevSecOps プラットフォームとやり取りできます。私たちの目標は、開発者が多くの時間を費やすターミナルに AI を活用した支援を直接届け、開発者のワークフローを効率化することです。

---

## 🔗 進行中の作業、リソース、リンク {#-active-work-resources--links}

### 開発リソース {#development-resources}

- **リポジトリ**： [GitLab Language Server — CLI パッケージ](https://gitlab.com/gitlab-org/editor-extensions/gitlab-lsp/-/tree/main/packages/cli?ref_type=heads)
- **Issue トラッカー**： [Duo CLI の進行中の作業](https://gitlab.com/groups/gitlab-org/-/boards/9839597?epic_id=3743089)
- **エピック**： [Duo CLI 開発エピック](https://gitlab.com/groups/gitlab-org/-/epics/19070)

### コミュニケーションチャンネル {#communication-channels}

- **Slack**： [#f_duo_cli](https://gitlab.enterprise.slack.com/archives/C09GLR7UK0D)
- または、Duo CLI から [`/feedback`](https://docs.gitlab.com/user/gitlab_duo_cli/use/#slash-commands) コマンドを使用するだけで GitLab Issue を作成できます

### Issue のラベル {#issues-labels}

[AI Clients のラベル付けガイダンス](/handbook/engineering/ai/ai-clients/#-how-we-label-issues-and-merge-requests)を確認してください

---

### はじめに {#getting-started}

[はじめにガイド](https://docs.gitlab.com/user/gitlab_duo_cli/#get-started)

ベータ版の自動モードをテストするには、[Duo CLI 自動モード（ベータ版）](auto-mode/)を参照してください。

### 最初の顧客としての GitLab {#gitlab-as-customer-zero}

GitLab は Duo CLI の最初の顧客です。R&D チームは社内の Software Factory の一部として Duo CLI を日常業務に使います。GitLab のチームメンバーが遭遇したバグや使いづらい点は、お客様が同じ問題に直面する前に優先して修正します。

GitLab で Duo CLI を利用する方は、普段は手作業で行う業務に使い、足りない点を教えてください。MR も歓迎します。特に試していただきたいワークフローは次のとおりです。

- **コードタスク**： 生成、説明、リファクタリング、デバッグ、テスト作成
- **GitLab ワークフロー**： MR レビュー、Issue 分析、CI/CD デバッグ、セキュリティレビュー
- **高度なシナリオ**： 複数ファイルの変更、アーキテクチャ計画、大規模なコードベース

**フィードバックのカテゴリー：**

- **バグ**： クラッシュ、エラー、パフォーマンスの問題にはバグテンプレートを使用します
- **機能**： 不足している機能や改善には機能テンプレートを使用します
- **ユーザビリティ**： 分かりにくいワークフロー、不明瞭なエラー、ドキュメントの不足を報告します
- **成功事例**： うまく機能していることや生産性向上の成果を共有します
