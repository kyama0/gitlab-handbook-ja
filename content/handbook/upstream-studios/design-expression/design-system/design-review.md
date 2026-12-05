---
title: "Design System のレビュープロセス"
description: "Pajamas Design System に関連するプロジェクトでマージリクエストを承認しマージするレビュアーとメンテナーの役割。"
upstream_path: /handbook/upstream-studios/design-expression/design-system/design-review/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T16:57:19+09:00"
translator: codex
stale: false
lastmod: "2026-12-03T12:46:55-06:00"
---

## 概要 {#overview}

Pajamas Design System は、単一のリポジトリ [`design.gitlab.com`](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com) で管理しています。次のものが含まれます。

1. Pajamas のガイダンスは `contents/` にあります。
1. Vue コンポーネントライブラリの GitLab UI は `packages/gitlab-ui/` にあります。デザイントークンは `packages/gitlab-ui/src/tokens/` にあります。
1. アイコンとイラストをまとめた GitLab SVGs は `packages/gitlab-svgs/` にあります。

このページでは、Pajamas での[リスクに応じたレビュー](#risk-based-review)の進め方と、あなたやコミュニティメンバーが作成したマージリクエスト（MR）の承認とマージにおける[レビュアー](#reviewer)と[メンテナー](#maintainer)の役割を説明します。Figma ファイルについては、[Figma ファイルのレビュー](#figma-file-reviews)を参照してください。

## リスクに応じたレビュー {#risk-based-review}

私たちはリスクに応じてレビューを行います。MR に必要なレビューは、リスクの区分によって決まります。

| リスク区分 | 対象 | レビュー |
|---|---|---|
| 低 | バグ、リグレッション、誤字、リンク切れ、ドキュメント、例の修正と、それらの修正に伴うテストやスナップショットの更新、定例の依存関係更新。 | GitLab Duo のレビュー指摘に対応し、必須の自動チェックにすべて合格すると、自動的にマージされます。 |
| 中 | トークン、コンポーネント、バリアント、アイコン、イラスト、パターン、ガイダンスを新たに追加する場合。既存の動作、見た目、ガイダンスを意図的に変更または改善する場合も含みます。 | 変更対象のパスのコードオーナーが 1 人でレビューします。 |
| 高 | 利用側との互換性を損なう変更。トークン、アイコン、イラストの削除や名前変更、コンポーネント API（props、スロット、イベント）の破壊的変更が該当します。`CODEOWNERS` の変更も対象です。 | 独立した 2 人目のレビュアーとしてメンテナーがレビューします。 |

リスク区分は MR の作成者が設定します。判断に迷う場合は、高い方の区分を選んでください。SOX コンプライアンスの適用範囲にある変更では、引き続き所定の承認が必要です。

## レビュアー {#reviewer}

中リスクの MR は、リポジトリの [`CODEOWNERS`](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/.gitlab/CODEOWNERS) ファイルで変更対象のパスに指定されているコードオーナーがレビューします。たとえば、Design System のメンテナーはデザイントークンとコアコンポーネントを、Product Designer は UX パターンと拡張コンポーネントを、データ可視化グループはチャートとダッシュボードを担当します。

GitLab のすべての Product Designer は、Pajamas に影響する MR のデザインレビューとコードレビューを行うことができ、参加を推奨しています。[GitLab チームメンバー](/handbook/communication/top-misused-terms/)や広く GitLab コミュニティから寄せられるコントリビューションも対象です。

レビューの際は、次のガイドラインに従ってください。

- 一般的な[コードレビューのガイドライン](https://docs.gitlab.com/development/code_review/)。
- [Product Designer 向けの一般的な MR レビューガイドライン](/handbook/upstream-studios/product-design/workflow/mr-reviews/)。
- [Pajamas のコントリビューションガイドライン](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/CONTRIBUTING.md)。

レビューでは、自動チェックで確認できない点に注目してください。インタラクションデザイン、アクセシビリティ、ビジュアルデザイン、コンテンツ、そしてそのコンポーネントを使用するプロダクト領域に変更がどう影響するかを確認します。[Pajamas UX メンテナー向けレビューチェックリスト](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/doc/maintainer-checklist.md)を参考にし、[レビュー応答のサービスレベル目標（SLO）](/handbook/engineering/workflow/code-review/#review-response-slo)に従って応答してください。

Product Designer は Pajamas でレビューに加えて実装も担います。そのため、デザインシステムに関する業務の多くは、自分で MR を作成することです（[実装と出荷](/handbook/upstream-studios/product-design/workflow/#build-and-ship)を参照）。

## メンテナー {#maintainer}

メンテナーは、GitLab プロダクト、デザインガイドライン、コードベースに精通しています。すべての変更を承認するわけではありません。次の役割を担います。

- 高リスクの変更をレビューします。
- リスク区分の定義と `CODEOWNERS` ファイルを管理します。
- 低リスクの変更を自動的にマージできるよう、見た目のリグレッション、アクセシビリティ、テストカバレッジなどの自動チェックを十分な水準に保ちます。
- コントリビューターを指導します。

優れたメンテナーに求められる資質については、[Engineering のレビューワークフロー](/handbook/engineering/workflow/code-review/#maintainer)を参照してください。

## Figma ファイルのレビュー {#figma-file-reviews}

コンポーネントは本番コードで実装します。Design System チームのデザイナーは、補助的な参考資料として [Pajamas UI Kit](https://design.gitlab.com/get-started/uik-file-structure) の Figma ファイルを保守します。Figma ファイルには、このページで説明したレビュープロセスを適用しません。その他の Figma レビューはすべて、各チームの Figma 組織設定を通じて、チームごとに、場合によってはデザイナーごとに進めます。
