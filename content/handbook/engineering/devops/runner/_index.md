---
title: "Runner"
description: "GitLab Runner チームページ。"
upstream_path: /handbook/engineering/devops/runner/
upstream_sha: 268c06e14ae370d36a0ee4cc36d9feec84b6b906
translated_at: "2026-12-12T09:40:50+09:00"
translator: claude
stale: false
lastmod: "2026-12-12T04:55:53+05:30"
---

## ビジョン

GitLab Runner について私たちが目指すのは、大規模な環境でも、ほとんど手間をかけずに Runner をセットアップして日々運用できるようにすることです。

[Environment Service](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/README.md) は GitLab プラットフォームの基本構成要素です。GitLab Runner は、Environment Service でワークロードを実行するための計算リソースを提供します。

## ミッション

私たちのミッションは、あらゆるコンピューティングプラットフォーム上で GitLab CI/CD ジョブを効率的に実行できるよう組織を支援し、あらゆる規模において運用効率が高く高度なセキュリティを持つ方法でそれを実現することです。

## チーム構成

Verify:Runner は 2 つのチームで構成されています。

- [CI Functions Platform](/handbook/engineering/devops/runner/ci-functions-platform/_index.md)
- [Runner Core](/handbook/engineering/devops/runner/runner-core/_index.md)

### CI Functions Platform

{{< team-by-manager-slug manager="nicole-williams" team="(Principal|Functions)" >}}

### Runner Core

{{< team-by-manager-slug manager="adebayo_a" >}}

### Runner Leadership

{{< team-by-manager-slug manager="nicole-williams" team="(Principal|Manager)" >}}

## 連絡方法

Slack

- [`#runner_help`](https://gitlab.slack.com/archives/CBQ76ND6W)
- [`#g_runner_core`](https://gitlab.slack.com/archives/C09EDQXBMPH)
- [`#g_ci_functions_platform`](https://gitlab.slack.com/archives/C09HJ2UL9L4)

サポート依頼:
お客様のサポート依頼については、Request for Help プロジェクトで [Issue を作成](https://gitlab.com/gitlab-com/request-for-help/-/issues/new?issuable_template=SupportRequestTemplate-Runner)してください。

## Stable Counterpart

カウンターパートの包括的なリストについては、[Runner プロダクトカテゴリー](/handbook/product/categories/#runner-group)を参照してください。

## 技術ビジョン {#technical-vision}

Runner Core および CI Functions Platform チームの優先事項と技術ロードマップは、[Runner の技術ビジョン](/handbook/engineering/architecture/design-documents/runner_technical_vision/) によって導かれています。これは、GitLab Runner があらゆる規模での CI/CD ワークロードを容易にインストール・設定・実行できるよう進化していくためのアーキテクチャ設計図です。

## 私たちの働き方

### 優先順位付けフレームワーク

私たちのチームは、いくつかの重要な要因に基づいて作業の優先順位付けとスケジュールを行うという明確なコミットメントを維持しています（優先度順）。

- **優先対応が必須の Issue**（infradev、セキュリティ、可用性）には最優先で、ただちにリソースを割り当てます。私たちが担当するサービスがエラーバジェットを使い切った場合、バジェット内に戻るまで機能開発を停止します
- **重大なバグ解決** によって品質と信頼性を維持します
- **プラットフォームの基本構成要素となる機能**を開発し、[Runner の技術ビジョン](#technical-vision)の実現を進めるとともに、Environment Service に計算リソースを提供する GitLab Runner の役割を強化します
- **技術的負債の削減**によって持続可能な開発速度を保ちます。不安定なパイプラインを修正するための作業時間にも予算を確保します
- **メンテナンス活動** でシステムの健全性を保ちます
- **コミュニティコントリビューション** によりユーザーへ価値を届け、コントリビューターのエンゲージメントをサポートします

このフレームワークにより、リソース配分の意思決定を導き、GitLab Runner の信頼性、セキュリティ、継続的な進化において最も重要なものに集中できるようにします。

### エージェントを活用した開発 {#agentic-development}

私たちはエージェントを使って開発することを基本としています。

- すべてのエンジニアは、コードを手で編集する代わりにエージェントを使ってコードを作成、テスト、改善します。提案を求めるだけでなく、時間のかかるタスク（たとえば、内容を整理した Issue への対応、テストスイートの作成、複数の Runner プロジェクトにまたがる依存関係のアップグレード）を丸ごとエージェントに任せます。
- エージェントに指示を出すエンジニアが、その変更の品質、セキュリティ、信頼性、ロールアウトに引き続き責任を持ちます。
- EM もエージェントを使ってプロダクトのコードを改善し、エンジニアリングのデリバリー計画に責任を持ちます。

エージェントを使って作業するとき、チームでは次のリソースを活用します。

- [AI 支援開発プレイブック](/handbook/engineering/workflow/ai-assisted-development/)は R&D 共通の枠組みで、エージェントの自律性のレベル、ハーネス、効率化の手法を扱います。
- [`AGENTS.md`](https://gitlab.com/gitlab-org/gitlab-runner/-/blob/main/AGENTS.md) は `gitlab-runner` プロジェクトにあり、コードベースの構成とコーディング規約をエージェントに伝えます。
- releases プロジェクトの [`release-manager` スキル](https://gitlab.com/gitlab-org/ci-cd/runner-tools/releases/-/tree/main/.claude/skills/release-manager)は、機能フリーズ、月次リリース、バックポート、パッチリリース、fleeting プラグインのリリースの各作業でリリースマネージャーを支援します。このスキルが状況を確認して各手順を提案し、リリースマネージャーがすべてのリリース操作を確認します。
- [Issue トリアージツール](https://gitlab.com/gitlab-org/ci-cd/runner-tools/issue-triager)は、重大度が未設定の新しいバグ報告を評価し、重大度と優先度のラベルを付けます。[Runner Core のバグトリアージ判断表](/handbook/engineering/devops/runner/runner-core/bug-triage-matrix/)のルールに該当する場合は、クローズを提案します。人が付けたラベルは変更しません。

### サービスの運用責任

各チームは、自らリリースするものに最初のコミットから本番運用まで責任を持つ体制に移行しています。これには、自ら運用するサービスのオンコール対応も含まれます。

- チームはコードに加え、自分たちが担当するコンポーネントの品質、セキュリティ、信頼性、運用性にも責任を持ちます。
- 私たちが自らデプロイするサービスでは、段階的なロールアウト、フィーチャーフラグ、自動ロールバックを使います。
- サービスの運用は私たちが担当し、SRE はインフラストラクチャ、自動化、信頼性エンジニアリングの面で私たちと協力します。

## 共有責任

Runner Core グループと CI Functions Platform グループは自律的に運営されますが、メンテナンスのオーバーヘッドを分散するために特定の責任については協力しています。

### リリース

各イテレーションの終わりに、Runner および関連プロジェクトをリリースします。リリースプロセスは [releases プロジェクトの README](https://gitlab.com/gitlab-org/ci-cd/runner-tools/releases/-/blob/main/README.md) にドキュメント化されています。

[リリース済み Runner バージョンのリスト](https://gitlab.com/gitlab-org/gitlab-runner/-/wikis/Released-runner-versions)を Runner プロジェクトの wiki でメンテナンスしています。

#### リリースマネージャーローテーション

各マイルストーンで、[team-tasks プロジェクト](https://gitlab.com/gitlab-com/runner-group/team-tasks/-/issues?sort=created_date&state=opened&first_page_size=100)に Issue が自動作成され、そのイテレーションのリリースマネージャーとして 1 名のエンジニアが割り当てられます。この自動化は [team-tasks-release-rotation プロジェクト](https://gitlab.com/gitlab-org/ci-cd/runner-tools/team-tasks-release-rotation)で管理されています。

生成された各 Issue には、リリースプロセスを完了するための詳細な手順が含まれています。担当期間中に休暇などで勤務できない予定がある場合は、本人が代わりの担当者を探します。

リリースマネージャーはエージェントを使ってリリース手順を実行し、その結果を検証します。まだ手作業が必要な手順はすべて自動化の候補とし、リリースマネージャーがそのための Issue を作成します。

### メンテナンスローテーション

Runner チームには、サポート、トリアージ、コミュニティへのエンゲージメント活動について一貫したカバレッジを確保するため、毎週ローテーションするメンテナンスアサインメントがあります。

#### 仕組み

毎週、その週の役割割り当てを含む Issue が [team-tasks プロジェクト](https://gitlab.com/gitlab-com/runner-group/team-tasks/-/issues)に自動作成されます。チームメンバーは、ワークロードのバランスを取り、全員がチーム運営のあらゆる側面に精通し続けるために、自動的に異なる責任にローテーションされます。

#### 責任

各セクションの詳細な手順は、チームタスクジェネレーターの [Issue テンプレート](https://gitlab.com/gitlab-org/ci-cd/runner-tools/runner-team-task-issue-generator/-/blob/main/template.md?ref_type=heads)で確認できます。

| タスク | 説明 |
| ------ | ------ |
|    **🐛 Bug Wrangler 🤠**     |   入ってくるバグをトリアージし、適切な重要度と優先度のラベルが付いていることを確認する責任があります。     |
|   **🛟 Support & Security Responder 🚒**     |    入ってくるセキュリティ脆弱性とサポート依頼の監視、ラベル付け、対応を行う責任があります。セキュリティレビュープロセスの詳細は、チームリソースページで確認できます。    |
|     **🥷 Merge Marauder 🏴‍☠️**    |    コミュニティコントリビューターからのマージリクエストがタイムリーに対応されるよう確認する責任があります。    |
|     **💬 Community Contribution Triager 📌**    |    新しいコミュニティコントリビューションの初期トリアージを担当します。    |

当番業務ではエージェントを使うことを第一とします。エージェントを使って、バグのトリアージとラベル付け、サポート依頼とセキュリティ報告の調査、コミュニティからのコントリビューションのレビューとその後の対応を進めてください。判断と回答には、引き続き当番のチームメンバーが責任を持ちます。

#### あなたのアサインメントを確認する

担当を確認するには、[team-tasks プロジェクト](https://gitlab.com/gitlab-com/runner-group/team-tasks/-/issues)でその週の Issue をチェックしてください。Issue は毎週月曜日にその週のローテーションスケジュールとともに自動作成され、週を通して担当業務の完了を追跡するためのチェックボックスが含まれています。

## チームリソース

[専用ページ](/handbook/engineering/devops/runner/team-resources/#overview)を参照してください。
