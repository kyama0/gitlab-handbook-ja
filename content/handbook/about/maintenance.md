---
title: "コンテンツウェブサイトと DRI"
description: "公開ハンドブックと社内ハンドブックを含む GitLab のコンテンツウェブサイトのチーム構成、DRI、担当範囲。"
upstream_path: "/handbook/about/maintenance/"
upstream_sha: "dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace"
lastmod: "2026-12-18T13:57:31+01:00"
translated_at: "2026-12-20T10:00:10+09:00"
translator: claude
stale: false
---

## 概要 {#overview}

この領域は従来 *「ハンドブック」* と呼ばれてきましたが、時を経て複数のサイト、プロジェクト、リポジトリ、コンテンツの種類を含むまでに範囲が拡大しています。

そのため、曖昧さを避けてこの責任範囲に関する議論を適切に組み立てるために、ここでは「コンテンツウェブサイト」という用語を使用します。

詳細については[方向性ページ](direction.md)をご覧ください。

ヘルプが必要な場合は、[ハンドブック編集セクション](editing-handbook/_index.md#need-help)をご覧ください。緊急の場合は[エスカレーション情報](../about/escalation.md)をご確認ください。

## チーム構成 {#team-structure}

GitLab の「コンテンツウェブサイト」の [DRI](/handbook/people-group/directly-responsible-individuals/)は、[`@gitlab-com/content-sites`](https://gitlab.com/groups/gitlab-com/content-sites/-/group_members?with_inherited_permissions=exclude)グループに直接所属するメンバーです。現在の役割と責任は以下のとおりです。

| 役割 | オーナー | 現在の担当者 | 責任 | 相談できること |
| ------ | ------ | ------ | ------ | ------ |
| Handbook DRI | [People Group](/handbook/people-group/) | [Devin Rogozinski](https://gitlab.com/drogozinski) | コンテンツ戦略、主要な変更の調整、[方向性](/handbook/about/direction/)の策定 | コンテンツや構成に関する質問、コンテンツの大きな変更 |
| Handbook Technical DRI | [ETA](/handbook/eta/)、[Developer Advocacy](/handbook/marketing/product-and-technical-marketing/developer-advocacy/) | [Nitin Garg](https://gitlab.com/nitin-garg)、[Michael Friedrich](https://gitlab.com/dnsmichi) | 技術的な意思決定とアーキテクチャ、[ハンドブックの開発](https://handbook.gitlab.com/docs/development/)、Issue のトリアージ、編集ガイドライン、保守、依存関係の更新とセキュリティアップグレード、[ハンドブックのロードマップ](/handbook/about/direction/#roadmap) | コードオーナーによるレビュー、CODEOWNERS やグループのアクセス権の変更、エスカレーション |
| 保守 | ボランティアグループ | [`@gitlab-com/content-sites/handbook-tools`](https://gitlab.com/groups/gitlab-com/content-sites/handbook-tools/-/group_members?with_inherited_permissions=exclude) | CI/CD、Hugo レイアウト、スクリプト、リンターのコードレビュー、時間の許す範囲での[ハンドブックの開発](https://handbook.gitlab.com/docs/development/)、「パイプラインのグリーン維持」グループからのエスカレーション対応 | [リダイレクトのレビュー](https://handbook.gitlab.com/docs/development/#redirects)、ローカルでの編集やビルドに関する問題 |
| パイプラインのグリーン維持 | ボランティアグループ | [`@gitlab-com/content-sites/keep-main-green`](https://gitlab.com/groups/gitlab-com/content-sites/keep-main-green/-/group_members?with_inherited_permissions=exclude) | `main` のパイプラインを監視し、失敗したジョブを必要に応じて修正するか、元に戻す | `main` で失敗したパイプライン |

注意：両ボランティアグループとも、エスカレーションを解決するために `content-sites` グループでオーナーロールを持っています。

コンテンツウェブサイトの保守に協力したい場合は、[ハンドブックのメンテナーとして参加する](/handbook/about/contributing/#join-handbook-maintainers)を参照してください。

## コンテンツウェブサイトとは {#what-are-the-content-websites}

| 名称 | プロジェクト | 用途 | 依存関係 | 備考 |
| ---- | ------- | ------- | ------------ | ----- |
| [公開ハンドブック](/) | [`handbook`](https://gitlab.com/gitlab-com/content-sites/handbook/) | 公開ハンドブックの内容のほか、[職務記述書ライブラリ](/job-description-library/)などを掲載 | Docsy GitLab テーマ、データファイル | 通常「ハンドブック」と呼ばれます。 |
| [社内ハンドブック](https://internal.gitlab.com/) | [`internal-handbook`](https://gitlab.com/gitlab-com/content-sites/internal-handbook) | [非公開](/handbook/communication/confidentiality-levels/#not-public)に分類されるコンテンツを掲載 | Docsy GitLab テーマ、データファイル | [社内ハンドブックの使い方](/handbook/about/handbook-usage/#the-internal-handbook)を参照してください。 |
| Docsy GitLab テーマ | [`docsy-gitlab`](https://gitlab.com/gitlab-com/content-sites/docsy-gitlab) | 両ハンドブックサイトの共通テーマと[ハンドブックの開発ドキュメント](https://handbook.gitlab.com/docs/development/)を提供 | 上流の Docsy テーマ | 新しいテーマは社内ハンドブックに適用してから公開ハンドブックに適用します。 |
| データファイル（YML） | [`www-gitlab-com`](https://gitlab.com/gitlab-com/www-gitlab-com) | [グループ別の機能](/handbook/product/categories/features/)ページなどが利用する `team.yml`、`stages.yml`、`features.yml` などのデータを提供 | [`www-gitlab-com` の README](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/README.md)を参照 | `scripts/sync-data.sh` が両ハンドブックサイトにデータを同期します。 |

### コンテンツウェブサイトに該当しないもの {#what-are-not-content-websites}

1. [`about.gitlab.com`](https://about.gitlab.com) マーケティングウェブサイト。
1. [`gitlab.com`](https://gitlab.com) サイト。
1. [`docs.gitlab.com`](https://docs.gitlab.com) 製品ドキュメントサイト。
1. 上記以外の GitLab が管理または所有するウェブサイト。

## Issue トリアージ {#issue-triage}

以下のガイドラインは、[コンテンツサイトプロジェクト](https://gitlab.com/gitlab-com/content-sites/)における[対象範囲内](#what-are-the-content-websites)の Issue のトリアージに使用されます。

トリアージガイドラインは[製品の Issue トリアージ](/handbook/product-development/how-we-work/issue-triage/#priority)情報を基準としています。ただし、コンテンツサイトではグループ構造とリソースが異なるため、ガイドラインも異なります。

Issue のトリアージを支援するための[トリアージボット](https://gitlab.com/gitlab-com/content-sites/handbook-tools/triage-bot)が存在します。

### Issue の種類とリソース配分 {#types-of-issues-and-resourcing}

ハンドブックの Issue は通常、以下のいずれかに分類されます：

1. コンテンツ：必要な修正を含む、ハンドブックのテキスト更新に関連するすべて。
1. 機能：テーマやショートコードなど、ハンドブックの動作に関する新機能や改善。
1. オペレーション：テーマ、パイプライン、ローカル開発、リンター、その他のメンテナンス、および関連ドキュメント。

Issue は、該当する場合にカテゴリとは別にバグとして扱われることがあります（機能ではない場合）。

コンテンツウェブサイトを監督するチームは、Issue がハンドブックへの貢献や使用のブロッカーでない限り、一般的にオペレーションの Issue のみにリソースを配分します。

### 優先度 {#priority}

優先度ラベルは Issue の重要性を示し、スケジューリングを導くために使用されます。
優先度ラベルは GitLab のニーズに基づいて設定することが期待されています。
優先度はあらゆる種類の Issue に適用できます。

バグ Issue の場合、優先度は通常[深刻度](#severity)と一致します。
不明な場合は優先度を深刻度に合わせてください。

| 優先度 | 重要性 | 意図 |
| -------- | ---------- | --------- |
| `~"hb-priority::1"` | 緊急 | チーム容量の制限に関わらず、できる限り早急に対応します。目標解決時間は 30 日です。 |
| `~"hb-priority::2"` | 高 | 近いうちに対応し、チームのリソースを提供します。目標解決時間は 30 〜 90 日です。 |
| `~"hb-priority::3"` | 中 | 対応を望んでいますが、いつ対応できるかは不明です。期限は設定されていません。 |
| `~"hb-priority::4"` | 低 | いつ対応できるかは不明です。期限は設定されていません。 |

早期に対応するために、すべての Issue、特に優先度 3 と 4 の Issue への貢献を歓迎します。

### 深刻度 {#severity}

深刻度ラベルは、緊急性の判断と、~"Handbook::Operations" Issue がユーザーに及ぼす影響を明確に伝えることに役立ちます。

深刻度は以下の表のさまざまな要因に基づいて決定してください。
Issue が複数のカテゴリに該当する場合は、最善の判断を使用してください。

Issue の深刻度を決定したら、なぜその深刻度を選択したかを要約したメモを追加してください。これにより、将来のチームメンバーがあなたの根拠を理解し、Issue にどう対処するかを把握できます。

| `~"Handbook::Operations" ~"type::bug"` | `~"hb-severity::1"`: ブロッカー | `~"hb-severity::2"`: 高 | `~"hb-severity::3"`: 中 | `~"hb-severity::4"`: 低 |
|----------------|--------------------------|---------------------------|-------------------------|----------------------|
| 一般的なバグ | 回避策のない機能の障害、またはデータ損失。 | 受け入れがたく複雑な回避策のある機能の障害。 | 回避策のある機能の障害。 | 機能が使いにくい状態。 |
| ユーザーへの影響 | 利用可能な回避策なしで 20% 以上のユーザーに影響 | 20% 以上のユーザーに影響するが合理的な回避策が利用可能<br/><br/>**かつ/または**<br/><br/>回避策なしで 5% 〜 20% のユーザーに影響 | 合理的な回避策がある、または回避策が不要な場合で最大 20% のユーザーに影響。 | 典型的なユーザーのワークフローへの影響が最小限。回避策が利用可能、または不要。 |
| ユーザーエクスペリエンスの問題 | ユーザーがブロックされている、またはリスクのあるエラーを犯す可能性が高い（あるいはその両方）。 | 利用可能な回避策によってユーザーが大幅に遅延している。 | ユーザーは回避策を使用してタスクを自力で完了できるが、多少の遅延が生じる可能性がある。 | ユーザビリティが理想的でないか、小さな見た目の問題がある。 |

解決のタイムラインは[優先度](#priority)に基づきます。

### トリアージボット {#triage-bot}

実装情報については、[トリアージボットの開発ドキュメント](https://handbook.gitlab.com/docs/development/#triage-bot)をご覧ください。
