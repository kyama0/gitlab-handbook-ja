---
title: "Code Scanning グループのコードレビュープロセス"
description: "Code Scanning グループがリスクに基づいてアナライザーとルールの変更をレビューし、マージする方法。"
upstream_path: /handbook/engineering/development/sec/security-factory/code-scanning/code_review/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:21:00+00:00"
translator: codex
stale: false
lastmod: "2026-12-04T17:21:53Z"
---

## 概要

このページでは、旧 Static Analysis グループである Code Scanning グループのコードレビュープロセスを説明します。グループが所有するプロジェクトに、GitLab の[コードレビューガイドライン](/handbook/engineering/workflow/code-review/)を適用します。

### リスクに基づくレビュー {#risk-based-review}

私たちは[リスクに基づくレビュー](/handbook/engineering/workflow/code-review/#risk-based-review)に従います。マージリクエストに必要なレビューは、レビュアーがプロジェクトのメンテナーであるかどうかではなく、変更のリスクで決まります。

| リスク | 必要なレビュー |
| ---- | ------------- |
| 低 | 人によるレビューは不要です。GitLab Duo の指摘に対応し、すべての必須チェックに合格するとマージされます。 |
| 中 | 作成者以外のグループメンバー 1 人がレビューします。 |
| 高 | 独立した 2 人目のレビュアーが必要です。 |

高リスクに該当するのは、データベーススキーマの変更や、認証、認可、シークレット、顧客データ、公開 API の契約に対する重要な変更など、コードレビューガイドラインに記載されている変更です。私たちのプロジェクトでは、アナライザーが出力するセキュリティレポートの形式の変更も、GitLab がそれを取り込むため高リスクです。

[MR Risk Labeler](/handbook/engineering/architecture/non-linear-productivity/mr-risk-labeler/) を導入したプロジェクトでは、ラベラーがプロジェクト独自のリスクルールに従って評価します。ラベラーが評価しないマージリクエストや未導入のプロジェクトでは、[コードレビューガイドライン](/handbook/engineering/workflow/code-review/)に沿った通常のレビューを行います。

すべてのリスクレベルで次の条件が適用されます。

- パイプラインが成功し、セキュリティスキャンで問題が検出されず、変更行のテストカバレッジが 100% に近く、新しい動作に対する機能テストがあります。
- 作成者は、マージする前に GitLab Duo の指摘に対応します。
- 作成者はいつでも人にレビューを依頼できます。
- SOX などのコンプライアンス統制の対象となる変更には、引き続き所定のレビューと承認が必要です。
- 社外のコミュニティからのコントリビューション、FedRAMP の統制対象の変更、法律・規制・契約で求められる変更には、必ず人による承認が必要です。

レビューのサイクルタイムを 24 時間以内にすることを目指しています。間に合わない場合は、別のレビュアーが引き継げるよう、マージリクエストでその旨を伝えてください。

### レビュアー

Code Scanning グループのすべてのメンバーには、定期的にコードレビューに参加することが期待されます。MR コーチのローテーションで行っているように、GitLab チームメンバーと社外のコミュニティのどちらからのコントリビューションも対象です。

オンボーディングの最終段階でチームメンバーページを更新し、新しいチームメンバーを各 SAST アナライザーのレビュアーとして追加します。

```yaml
  secure-SAST-kics: reviewer
  secure-SAST-kubesec: reviewer
  secure-SAST-pmd-apex: reviewer
  secure-SAST-security-code-scan: reviewer
  secure-SAST-semgrep: reviewer
  secure-SAST-sobelow: reviewer
  secure-SAST-spotbugs: reviewer
  secure-SAST-tracking-calculator: reviewer
  secure-common-command: reviewer
  secure-common-report: reviewer
  secure-common-ruleset: reviewer
```

### コードオーナー {#code-owners}

どのエンジニアも、グループのプロジェクトの[コードオーナー](/handbook/engineering/workflow/code-review/#code-owner-approvals)として承認する資格があります。Code Scanning グループのエンジニアは、オンボーディングの完了時に各プロジェクトの `CODEOWNERS` ファイルに追加され、他のグループのエンジニアも追加を依頼できます。承認資格をメンテナー以外にも広げており、既存のメンテナー 2 人の承認を必要とする段階的なメンテナー認定手順は廃止しました。

- メンバーがグループに加入または離脱したら、各プロジェクトの `CODEOWNERS` ファイルを更新してください。
- マージボタンを押すことやリリースタグを付けることには、引き続きプロジェクトのマージ権限が必要です。Engineering Manager がオンボーディングの一環としてこの権限を手配します。
- `gitlab-org/gitlab` などグループ外のプロジェクトには、[コードレビューガイドライン](/handbook/engineering/workflow/code-review/#maintainer)に記載されているメンテナーの要件が適用されます。

新しいレビュアーは、[エンジニアリングのレビューワークフロー](/handbook/engineering/workflow/code-review/#reviewer-mentorship-program)に記載されているレビュアーメンターシッププログラムを利用できます。

### 注意点

私たちのプロジェクトには特に注意して確認する必要がある点があります。リスク評価にかかわらず、グループのすべての作成者とレビュアーは次の点を確認してください。

1. マージ前の下流パイプラインの実行：これは `gitlab-org` のメンバーには自動的に発生しますが、コミュニティの貢献には手動のトリガーが必要です
1. タグのリリース前にパイプラインの失敗を修正する必要があります。[バージョニングとリリースプロセス](https://gitlab.com/gitlab-org/security-products/analyzers/common#versioning-and-release-process)を参照してください。
1. アナライザーは CI テンプレートと同期を保つ必要があります。mobsf などの場合、特定のケースではアナライザーのバージョンを同期させる必要があります。
