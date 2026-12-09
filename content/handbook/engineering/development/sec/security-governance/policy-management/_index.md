---
title: Policy Management グループ
description: "GitLab の Policy Management チームは、スキャンを強制し、脆弱性が検出された場合にセキュリティ承認を必須とするソリューションの作成を担っています。"
upstream_path: /handbook/engineering/development/sec/security-governance/policy-management/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T09:33:30-08:00"
translated_at: "2026-12-09T13:09:35+00:00"
translator: codex
stale: false
---

Policy Management グループは [Security Governance ステージ](/handbook/engineering/development/sec/security-governance/)の一部です。FY27 の Sec 再編以前は Security Policies という名称で、Policy Management と [Policy Engine](/handbook/engineering/development/sec/security-governance/policy-engine/)に分割されました。Policy Management は、現在の `group::policy management` に名称変更された `group::security policies` ラベルの履歴を保持します。


## ミッション

Policy Management グループのミッションは、セキュリティチームとコンプライアンスチームが組織全体にセキュリティ統制を適用できるようにすることです。私たちが開発するツールを使えば、顧客はセキュリティスキャンを必須化・自動化し、リポジトリで提案された変更にセキュリティ承認を義務付けることで、セキュリティリスクを予防できます。私たちのビジョンと方向性の詳細は、次の方向性のページを参照してください。 https://about.gitlab.com/direction/security_risk_management/security_policies/security_policy_management/

### GitLab のために推進しているお客様のアウトカム

1. 特定の MR に承認が必要な理由を詳細に説明する情報を提供することで、マージリクエスト承認ポリシーの使用を増やします。
2. 選択されたプロジェクトまたは特定のコンプライアンスフレームワークを持つプロジェクトのみを対象に、現在のワークフローをブロックせずに段階的に適用する方法を提供することで、Security Policies の有効化における採用時間を短縮します。
3. スキャン実行ポリシーの柔軟性を高め、選択されたプロジェクトとグループに対してパイプライン実行アクションで任意のジョブを適用するための無限の可能性をユーザーに提供します。
4. 他のグループがグループおよび組織レベルでのセキュリティコントロールの自動化と管理を支援する新しいタイプのポリシーを導入できるよう支援します。

## 共通リンク

* Slack チャンネル：`#g_srm_security_policies`（名称変更を進めており、[Sec 再編 Issue 2](https://gitlab.com/gitlab-org/software-supply-chain-security/reorg-act2-2026-06/-/issues/2)で追跡しています）
* Slack エイリアス：@govern_security_policies_be、@govern_security_policies_fe
* Google グループ：sec-govern-security-policies@gitlab.com

## 作業の進め方

### 優先順位付け

[インターロックデッキ](https://interlock-deck.gitlab.io/#filter=group%3A%3Asecurity_policies)を使用して、取り組む内容とその順序を追跡します。各イニシアチブには以下のフィールドが含まれています。

1. 名前 - エピックの説明とリンク
1. BE DRI / FE DRI - 積極的に関与するバックエンドとフロントエンドの [DRI](/handbook/engineering/development/sec/security-governance/policy-management/planning/#epic-engineering-dri)を示す
1. サイズ
1. ターゲットリリース

完了したアイテムは、[エピックの完了定義](/handbook/engineering/development/sec/security-governance/policy-management/planning/#definition-of-done-for-epics)の条件がすべて満たされた後にテーブルから削除されます。エピックはこの時点でクローズされます。

### ワークフロー

Policy Management グループは、概ね GitLab の[プロダクト開発フロー](/handbook/product-development/how-we-work/product-development-flow/)に従います。

私たちの計画は、エピックレベルの機能に対して [3 フェーズのリリース計画](/handbook/engineering/development/sec/security-governance/policy-management/planning/#three-phase-release-plan-experiment--beta--ga)（実験 → ベータ → GA）を採用した、四半期ごとのインターロック主導のアプローチに従っています。私たちの運営方法の詳細は[計画ページ](/handbook/engineering/development/sec/security-governance/policy-management/planning/)にあります。

現在のワークフローは[ワークフローページ](/handbook/engineering/development/sec/security-governance/policy-management/workflow/)にフローチャートとして可視化されています。

機能の取り組み方に関する現在のプロセスは[機能プロセスページ](/handbook/engineering/development/sec/security-governance/policy-management/feature_process/)にあります。

毎週水曜日に、EMEA と AMER の両方が参加しやすい時間帯に [Policy Engine](/handbook/engineering/development/sec/security-governance/policy-engine/) と合同の同期ミーティングを行います。それ以外はすべて非同期です。

#### エージェントを使った開発 {#agentic-development}

エンジニアはエージェントを使ってコードを書き、テストし、改善します。時間のかかるタスクもひとまとまりで委任します。エージェントが加えた変更にはエンジニアが責任を持ち、作業の方向性を示し、レビューと検証を行います。

#### MR レビュー

変更のリスクに応じてレビューの度合いを決めます。

1. 低リスク：Duo の指摘に対応し、必須チェックに合格するとマージされます。人によるレビューは不要です。
1. 中リスク：1 人のレビュアーが必要です。エージェントに指示したエンジニアも担当できます。
1. 高リスク（データベーススキーマ、認証と認可、請求、シークレット、顧客データ、公開 API の契約）：独立した 2 人目のレビュアーが必要です。

レビューは 24 時間以内の完了を目指します。

Policy Management の担当領域内の MR で人によるレビューが必要な場合は、次のガイドラインに従います。

1. 最初のレビューはチーム、ステージ、セクションのメンバーに優先して依頼しますが、どのエンジニアもレビュアーを務められます。その領域に詳しいレビュアーは、次の点でチームの助けになります。
   * ドメインに精通したレビュアーによる迅速なレビュー
   * ドメイン内で行われる変更に対する追加の認識
   * ドメインで何が起きているかと整合しない変更を特定する
1. GraphQL の変更については、MR はできるだけ早くフロントエンドエンジニアによってレビューされるべきです。これにより、インターフェースを検証し、テストが書かれる前に変更を加えられるようになります。

### Issue ボード

* [Policy Management デリバリーボード](https://gitlab.com/groups/gitlab-org/-/boards/1754674?milestone_title=Started)
  * エンジニアが作業できるプライマリボード。ソフトウェアを提供する際に使用するワークフローラベルのみを含むよう削減されています。
* [Policy Management 計画ボード](https://gitlab.com/groups/gitlab-org/-/boards/1420731?label_name%5B%5D=group%3A%3Apolicy%20management)
  * 現在および今後のマイルストーンの作業を把握するために主にプロダクトマネージメントが使用する、マイルストーン中心のボード。
* [Policy Management EM ボード](https://gitlab.com/groups/gitlab-org/-/boards/4738985)
  * エンジニアに割り当てられた Issue の数でエンジニアの負荷を把握するためにエンジニアリングマネージメントが使用する、エンジニア中心のボード。

#### Issue とマージリクエストのラベル

GitLab には Issue とマージリクエストのラベリング規則があります。私たちはこの規則に従いますが、アーティファクトを私たちにルーティングするために必要な特定のラベルがあります。これらのラベルを使用して、Issue ボードで私たち向けの Issue をフィルタリングします。またメトリクスと KPI レポートにも使用されます。

| ラベル | 意味 |
| ----- | ------- |
| ~"section::sec" | Issue または MR が Sec セクションのロードマップに属することを示す。|
| ~"devops::security governance" | Issue または MR が Security Governance ステージのロードマップに含まれることを示します。 |
| ~"group::policy management" | Issue または MR に取り組むのが Policy Management グループであることを示します。 |
| ~"Category:Security Policy Management" | Issue または MR がセキュリティポリシー管理機能カテゴリの一部であることを示す。|
| ~backend | Issue または MR が GitLab のバックエンドの一部であることを示す。|
| ~frontend | Issue または MR が GitLab のフロントエンドの一部であることを示す。|

新しい Issue を作成する際は、必要なラベルをコピーするために `/copy_metadata #373191` クイックコマンドを使用します。

## 品質

### Package and QA を実行する必要がある MR の分類方法

以下に変更がある場合は、MR で `Package and QA` ダウンストリーム [E2E](https://docs.gitlab.com/ee/development/testing_guide/end_to_end/) ジョブを手動でトリガーして結果をレビューすることをお勧めします。

* GraphQL（API レスポンス、クエリパラメータ、スキーマなど）
* Gemfile（バージョン変更、gem の追加／削除）
* E2E テストで UI 要素を識別するために使用される「data-qa-selector」属性を含む Vue ファイル
* データベーススキーマ／クエリの変更
* 脆弱性レポートページ、MR セキュリティウィジェット、パイプラインセキュリティタブ、セキュリティポリシー、設定、ライセンスコンプライアンスページに直接影響するフロントエンドの変更

QA ジョブを手動でトリガーするには：

1. MR のパイプラインタブに移動します。
1. `Stages` の右側の `>` 矢印をクリックし、`package-and-qa` アイテムをクリックします。

MR レビューサイクル中に少なくとも 1 回、最新のパイプラインで QA ジョブを実行することをお勧めします。

## モニタリング

* [Grafana の Stage Group ダッシュボード](https://dashboards.gitlab.net/d/stage-groups-security_policies/stage-groups-security-policies-group-dashboard?orgId=1)

### チームが追跡するメトリクス

#### エンジニアリング生産性メトリクス

* 重大度別のオープンバグ合計数
* タイプ別 MR 全体割合 %
* グループの MR 率（スループット）
* レビューからマージまでの時間。目標は 24 時間以内
* フレイキーテスト Issue
* 低速 RSpec テスト Issue

これらの指標は、チームのキャパシティと作業の流れを測るものです。個人の成果を測るためには使いません。

#### プロダクトメトリクス

Security Policies 機能の採用状況：

* セキュリティポリシープロジェクトが割り当てられたプロジェクト数
* セキュリティポリシープロジェクトが割り当てられたグループ数
* 少なくとも 1 つの適用可能なスキャン結果ポリシーを持つオープンマージリクエスト数
* 少なくとも 1 つのスキャン結果ポリシーを持つプロジェクト数
* 少なくとも 1 つの適用可能なスキャン結果ポリシーを持つマージリクエストを作成したユーザー数
* セキュリティポリシープロジェクトが割り当てられたプロジェクトでマージリクエストを作成したユーザー数
* 特定の期間内の Security Risk Management アクションのユニーク数
* 特定の期間内の Security Policies アクションのユニーク数
* 特定の期間内の Security Policies 訪問のユニーク数
* 特定の期間内にセキュリティポリシーを持つマージリクエストを作成したユーザーのユニーク数

## コントリビュート

### ライセンス機能のローカルテスト

機能が現在のライセンス階層を確認する必要がある場合、GitLab.com でも動作することを確認することが重要です。

これをローカルでエミュレートするには、以下の手順に従います。

1. 環境変数をエクスポートします：`export GITLAB_SIMULATE_SAAS=1`[^1]
1. 同じシェルセッション内で `gdk restart` を実行します。
1. Admin > Settings > General > "Account and limit" で「Allow use of licensed EE features」を有効にします。

詳細については、[関連するハンドブックエントリ](https://docs.gitlab.com/ee/development/ee_features.html#act-as-saas)を参照してください。

### クロススタックコラボレーション

フロントエンドエンジニアがバックエンドに貢献することや、その逆も推奨しています。その場合はグループ内のその領域の専門家と緊密に協力し、人によるレビューが必要な変更では、その人にレビュアーを依頼してください。

こうすることで、変更がベストプラクティスに従い、十分にテストされ、意図しない副作用がないことを確認しやすくなります。また、Policy Management のコードベースに入る変更をチーム全体で把握できます。

### コミュニティコントリビュート

Policy Management グループはコミュニティからのコントリビューションを歓迎します。どのコントリビューションにも、Policy Management のエンジニアの誰かが迅速にフィードバックを返してください。コミュニティからのコントリビューションへの対応は、チームのすべてのエンジニアが担います。レビューする時間がない場合は、Engineering Manager にタグを付けてください。別のチームメンバーに割り当てることができます。

## 脚注

[^1]: 環境変数の設定手順については、GitLab Development Kit（GDK）設定ページの[環境変数](https://gitlab-org.gitlab.io/gitlab-development-kit/configuration/#environment-variables)セクションを参照してください。
