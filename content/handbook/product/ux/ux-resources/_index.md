---
title: UX リソース
description: "Upstream Studios の一部である Product Design、UX Research、Technical Writing、Design System の各 UX チームメンバー向けのリソースとツール。"
upstream_path: /handbook/product/ux/ux-resources/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
lastmod: "2026-12-03T12:47:46-06:00"
translated_at: "2026-12-05T17:05:39+09:00"
translator: codex
stale: false
---

このページでは、UX 部門が使用するツール、ワークフロー、プレイブック、リソースに素早くアクセスできます。役立つものが不足していると思ったら、MR を送ってください。

## クイックリンク

### ワークフローとオペレーション

- [Product Designer のワークフロー](/handbook/upstream-studios/product-design/workflow/) - 日々のデザインプロセスとコラボレーション
- [Product Design Operations](/handbook/upstream-studios/product-design/operations/) - Issue 管理、ラベリング、スケジューリング
- [UX Researcher のワークフロー](/handbook/upstream-studios/experience-research/)
- [Technical Writing のワークフロー](/handbook/marketing/product-and-technical-marketing/technical-writing/)
- [UX オペレーション](/handbook/upstream-studios/operations/) - 人員計画、調達、ラベル、カレンダー

### デザインシステム

- [Pajamas Design System](https://design.gitlab.com) - GitLab のプロダクトデザインシステム
- [Figma 上の Pajamas UI Kit](https://www.figma.com/community/file/781156790581391771)
- [GitLab Design プロジェクト](https://gitlab.com/gitlab-org/gitlab-design) - ワークフローとプロセスのドキュメント
- [SVG リポジトリ](https://gitlab.com/gitlab-org/gitlab-svgs) - GitLab の SVG アセット

## リサーチ・分析ツール

### Dovetail

リサーチの知見を管理・分析するためのリサーチリポジトリ。必要に応じて[アクセスをリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Individual_Bulk_Access_Request)してください。

### Gong

セールスの会話を録音し、分析を提供する会話インテリジェンスツール。関心のあるトピックについて通話を検索したり、話すべき顧客を特定したりできます。"Collaborator" ロールの[アクセスをリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Individual_Bulk_Access_Request)してください。

### Highspot

セールスイネーブルメントや競合リサーチを含む Go-to-market 情報。SSO 経由で利用できます。必要に応じて[アクセスをリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Individual_Bulk_Access_Request)してください。詳細については [Highspot ハンドブックページ](/handbook/sales/field-communications/gitlab-highspot/)を参照してください。

### UX Research Library

[UX Research Library](https://uxr-library.com) には、GitLab の UX Researcher が実施したすべてのリサーチが含まれています。AI チャットを通じてインサイトを見つけたい場合は、左ナビの Research Agent を確認してください。（GitLab FTE 内部リンク）

### Jobs to Be Done (JTBD)

私たちは、顧客が成し遂げようとしているジョブの観点からプロダクトとソリューションを捉えるために [JTBD フレームワーク](/handbook/product/ux/jobs-to-be-done/)を使用します。JTBD は、スコープの決定、方向性の検証、UX スコアカードによる既存エクスペリエンスの評価、ジャーニーマッピングなど、デザインプロセス全体を通じて使用されます。

## コラボレーションと共有

### Upstream Forum

[Upstream Forum](/handbook/product/ux/upstream-forum/) は、UX チームメンバーが自分の作業を共有し、議論するための定例ミーティングです。

### Upstream Studios カレンダー

[Upstream Studios の Google カレンダー](/handbook/upstream-studios/operations/#upstream-studios-calendar) は、Upstream Studios チームのミーティングとイベントの SSOT です。

### ツール

#### GDK、Caproni、コーディングエージェント {#gdk-caproni-and-coding-agents}

Product Designer はエンジニアと一緒に実装します（[Product Design のワークフロー](/handbook/upstream-studios/product-design/workflow/)の「実装と出荷」を参照）。[GitLab Development Kit（GDK）](https://gitlab-org.gitlab.io/gitlab-development-kit/) または [Caproni](https://gitlab-org.gitlab.io/caproni/gitlab/) で GitLab をローカルで実行し、Claude Code などのコーディングエージェントに作業させます。タスクを丸ごと任せ、成果物をレビューしてください。[コード変更の手順ガイド](/handbook/product/ux/ux-resources/designers-step-by-step-guide-to-make-code-changes/)では、ローカルの変更からマージリクエストまでの流れを説明しています。

#### Figma

私たちは、初期の探索や多様なコンセプト案の検討に [Figma](https://www.figma.com/design/) を使います。デザインの主な成果物は、ソリューションを形にした、動作するプロトタイプと本番コードです。[Pajamas UI Kit](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/Pajamas-UI-Kit)には、GitLab のデザインシステムである [Pajamas](https://design.gitlab.com/) のデザインアセット、コンポーネント、スタイルが含まれています。すべての Product Designer がオンボーディング中に Figma へのアクセス権を付与されます。必要なアクセス権がない場合は Lumos で申請してください。

Figma の管理者とそのロールのスコープは以下のように定義されています。

|管理者|スコープ|
|-----|-----|
|@tauriedavis|Tech Stack オーナー、ユーザー管理（プロビジョニング/デプロビジョニング）、請求|
|@vkarnes|Tech Stack オーナーのバックアップ|
|@jeldergl|ユーザー管理（プロビジョニング/デプロビジョニング）、デザインオペレーション|
|@danmh|デザインオペレーション|

#### Figjam

私たちは、デザインフィードバックの収集、ワークフローのマッピング、ブレインストーミング、アフィニティマッピング、その他ビジュアルでホワイトボードのようなワークスペースが必要なあらゆる場面で [Figjam](https://www.figma.com/figjam/) を使用します。

UX 部門の全員とすべての Product Manager は、新しい Figjam ボードを作成できる Figma アカウントを取得できます。Figma アカウントを持たないチームメンバーからフィードバックを得るために Figjam ボードを共有したい場合は、共有ダイアログから匿名リンクを送信できます。

#### AI ツール

タスクを丸ごとエージェントに委任する方法、プロトタイプや本番コードを一緒に構築する方法、避けるべきこと、ユーザーを中心に据え続ける方法については、[AI の活用](/handbook/upstream-studios/how-we-work/ai-usage/)を参照してください。

#### Dovetail

私たちは、リサーチの知見を管理・分析するために [Dovetail](https://dovetailapp.com/) を使用します。アクセスが必要な場合は、[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues)を送ってください。

#### Gong

セールス向けの会話を録音し、それらの会話に関する分析とインサイトを提供する会話インテリジェンスツール。UX チームメンバーが話すべき顧客を特定したり、関心のあるトピックについて通話を検索したりするのに役立ちます。リクエストに応じて UX チームメンバーが利用できます。使用したい場合は[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues)を作成してください。"Collaborator" ロールをリクエストできます。

#### Highspot

セールスイネーブルメントや競合リサーチを含む Go-to-market に関する情報を含みます。Highspot は SSO 経由でアクセスでき、リクエストに応じて利用できます。使用したい場合は[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues)を作成してください。詳細については [Highspot ハンドブックページ](/handbook/sales/field-communications/gitlab-highspot/)を参照してください。

### チュートリアル

- [Product Designer 向けの技術チュートリアル](https://www.youtube.com/playlist?list=PL05JrBw4t0Kq-bYO9jCJaN45BBpzWSLAQ) - ベストプラクティスの動画プレイリスト
- [コード変更の手順ガイド](/handbook/product/ux/ux-resources/designers-step-by-step-guide-to-make-code-changes/) - コーディングエージェントを使い、ローカルの変更から本番コードのマージリクエストを作成するまで

### YouTube チャンネル

- [UX Team](https://www.youtube.com/playlist?list=PL05JrBw4t0Kq89nFXtkVviaIfYQPptwJz)
- [UX Scorecards](https://www.youtube.com/playlist?list=PL05JrBw4t0KqC_DsJRUHPcHzHP0a-zGK0)
- [Upstream Forum](https://www.youtube.com/playlist?list=PL05JrBw4t0KrnZyGS8eHMpubQJI_5Zwjb)
- [GitLab Design Talks - Iteration](https://www.youtube.com/watch?v=0lhjzU-QZ2w)
- [GitLab Design Talks - Collaboration](https://www.youtube.com/watch?v=VrXQiik3Q9U)
- [GitLab Design Talks - Design Leadership & Career Development](https://www.youtube.com/watch?v=gDzRKJE1ca0)

### ユーザーペルソナ

[ユーザーペルソナ](/handbook/marketing/product-and-technical-marketing/product-and-solution-marketing/roles-personas/user-personas/)は、実際に GitLab を使う人々を表します。UX チームとマーケティングチームは、ユーザーエクスペリエンスとデザインに関する意思決定に役立てるためにペルソナを使用します。

## プレイブックとガイド

- [ダークモードロールアウトプレイブック](/handbook/product/ux/ux-resources/dark-mode-rollout-playbook/) - ダークモードを実装するための期待値、ワークフロー、ガイダンス
- [デザイン判断のためのデータ](/handbook/product/ux/ux-resources/designers-guide-to-data) - デザインの意思決定を裏付けるデータを見つけるためのツール
- [ユーザーエクスペリエンスチームのための実験](/handbook/product/ux/ux-resources/experimentation/) - 実験を計画、デザイン、評価する方法

## GitLab チームから

チームメンバーは、私たちの専門技術を前進させるための業界向けリソースを作成してきました。

- [Building Design Systems: Unify User Experiences through a Shared Design Language](https://www.apress.com/gp/book/9781484245132) - Taurie Davis、Sarrah Vesselov 著
- [Hemingway](https://www.figma.com/community/plugin/786036229607794895/Hemingway) - Michael Le による Figma プラグイン
- [GitLab-ipsum](https://gitlab-ipsum.netlify.app/) - Patrick Deuley、Jeremy Elder 作
