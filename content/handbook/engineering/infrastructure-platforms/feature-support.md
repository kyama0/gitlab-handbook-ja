---
title: "インフラストラクチャ 機能サポート"
description: "インフラストラクチャ部門が本番環境への機能リリースをサポートする方法"
upstream_path: /handbook/engineering/infrastructure-platforms/feature-support/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:34:58+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T20:11:04-08:00"
---

## はじめに

GitLab の機能が本番環境にリリースされると、Experiment、Beta、Generally Available のいずれかのレベルでリリースされます。
（詳細は [プロダクトドキュメント](https://docs.gitlab.com/ee/policy/development_stages_support.html) を参照してください。）

機能の可用性は、SaaS プラットフォームでその機能をサポートする私たちの能力と密接に関連しています。

機能開発チームは、最初のコミットから本番環境での安定稼働まで、[オンコール](/handbook/engineering/infrastructure-platforms/incident-management/on-call/)を含めて自分たちのサービスに責任を持ちます。これらのガイドラインにより、機能を開発したチームが、期待されるサポート水準を保ってその機能を本番環境で運用できるようにします。[Infrastructure Platforms の各チーム](/handbook/engineering/infrastructure-platforms/)は、それを支えるプラットフォーム、自動化の仕組み、信頼性を維持するための実践方法を提供します。

### 新しい GCP インフラストラクチャリソースのリクエストと作成

Runway は新しいサービスを作成し起動するために推奨される方法です。セルフサービスのオンボーディングは [オンボーディングガイド](https://docs.runway.gitlab.com/guides/onboarding/) から利用可能で、質問は [`#f_runway` Slack チャンネル](https://gitlab.enterprise.slack.com/archives/C05G970PHSA) に向けてください。Runway には自動化された設定が含まれており、多くのインフラストラクチャの本番稼働に向けた要件を標準として提供します。Runway を使用することで、本番環境で新しい機能を Generally Available 状態に昇格させることがより簡単かつ迅速になります。

要件が現在 Runway でサポートされていないか、[Runway のロードマップ](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/969) にない場合、[Sandbox Cloud GCP Group Project Issue テンプレート](https://gitlab.com/gitlab-com/business-technology/engineering/infrastructure/issue-tracker/-/issues/new?issuable_template=gcp_group_account_create_request) を使用して新しいリソースをリクエストできます。GCP プロジェクトが作成された後、必要に応じて設定でき、これにより初期プロビジョニングと IAM 管理が提供されます。これは基本的なリソースを提供し、どんなチームメンバーでも利用可能です。

## 異なる製品成熟度のセベリティレベル

1. 実験的および Beta 機能のインシデントは [Severity 4](/handbook/engineering/infrastructure-platforms/incident-management/#incident-severity) として割り当てられます
1. Generally Available 機能のインシデントは、インシデント管理ページに記載されている [インシデントセベリティテーブル](/handbook/engineering/infrastructure-platforms/incident-management/#incident-severity) に従って割り当てられます。

## 機能を General Availability に促進させる方法

私たちは機能を General Availability に促進させるのを支援できます。

プロトタイプ機能を促進させるには、General Availability に到達するために必要な作業を追跡するエピックで `~expedite_prototype` ラベルを含めます。
インフラストラクチャのリーダーシップはこのラベルをサブスクライブしており、この機能を促進させる意図があることが通知されます。

Infrastructure のリーダーシップは、この迅速化を支援できるかどうかをエピックの DRI と確認します。

このラベルが付いたエピックは、[Prototype Status エピックボード](https://gitlab.com/groups/gitlab-org/-/epic_boards/44867) で表示できます。
