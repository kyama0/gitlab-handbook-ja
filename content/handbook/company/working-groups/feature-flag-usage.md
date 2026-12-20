---
title: "フィーチャーフラグ使用ワーキンググループ"
description: "フィーチャーフラグ使用ワーキンググループは、GitLab の開発におけるフィーチャーフラグの使用に関するグローバルなポリシーとプロセスを確立することを目的としています"
upstream_path: "/handbook/company/working-groups/feature-flag-usage/"
upstream_sha: "b4eeb07f0d5f46e2fc5f8572be1a2547261aed89"
translated_at: "2026-04-25T00:00:00Z"
translator: "claude"
stale: false
lastmod: "2025-07-02T12:41:38-07:00"
---

## 属性

| プロパティ     | 値                                                                                                                  |
|:-------------|:-----------------------------------------------------------------------------------------------------------------------|
| 作成日 | 2020 年 12 月 3 日 |
| 終了日     | 2021 年 7 月 28 日 |
| Slack        | [#wg_feature-flag-usage](https://gitlab.slack.com/archives/C01GACLFVT3)（社内からのみアクセス可能） |
| Google Doc   | [ワーキンググループアジェンダ](https://docs.google.com/document/d/1Q_GyFSMep0SXGxnNW_PgrX2Xzq6EOOx7ZFbtyR_9DvY/edit#)（社内からのみアクセス可能）  |

### チャーター

このワーキンググループは、GitLab の開発におけるフィーチャーフラグの運用改善に向けた取り組みを取りまとめます。社内でのフィーチャーフラグの使い方については、非同期の議論が各所で現在も進行しています。こうした議論を集約・調整し、GitLab 全体で統一されたフィーチャーフラグのポリシーとプロセスを策定することが目標です。ポリシーを統一することで、社内のステークホルダー、コミュニティメンバー、そして顧客が、GitLab の各機能の利用可否を一貫して把握できるようになります。

### スコープと定義

このグループでは、エンジニアによるフィーチャーフラグの運用がすべてのステークホルダーのニーズを満たすよう、できる限り無駄のないプロセスとポリシーを策定します。フィーチャーフラグのステークホルダーとは主に、GitLab.com や特定バージョンのセルフマネージド GitLab インスタンスで各機能が現在どの状態にあるかを把握したい人々を指します。

#### 定義

- **フィーチャーフラグ** - これは必ずしも[フィーチャーフラグ機能](https://docs.gitlab.com/ee/operations/feature_flags.html)を指すのではなく、[GitLab の開発においてフィーチャーフラグを使用する方法](https://docs.gitlab.com/ee/development/feature_flags/index.html)を指します。

### 終了基準 {#exit-criteria}

1. ✅ フィーチャーフラグの[アーキテクチャーブループリント](https://docs.gitlab.com/ee/architecture/blueprints/feature_flags_development/)の達成
1. ✅ [GitLab.org](https://gitlab.com/groups/gitlab-org/-/issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=WorkingGroup%3A%3AFeatureFlagUsage) および [GitLab.com](https://gitlab.com/groups/gitlab-com/-/issues?scope=all&utf8=%E2%9C%93&state=opened&label_name[]=WorkingGroup%3A%3AFeatureFlagUsage) 上のワーキンググループスコープラベルが付いたすべての Issue の完了
1. ✅ GitLab エンジニア向けの[フィーチャーフラグトレーニング](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/80476d9861756b3a9c8a062267288f36ff6156ca/.gitlab/issue_templates/feature-flag-training.md)および[フィーチャーフラグ監視トレーニング](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/80476d9861756b3a9c8a062267288f36ff6156ca/.gitlab/issue_templates/monitoring-training.md)の改良と割り当て
1. ✅ [GitLab 開発におけるフィーチャーフラグドキュメント](https://docs.gitlab.com/ee/development/feature_flags/)の監査・改良・周知
1. ✅ GitLab の開発で運用されているフィーチャーフラグプロセスの現状に[各ファンクショナルリードが満足している](https://gitlab.com/gitlab-org/gitlab/-/issues/336142)こと
1. ✅ フィーチャーフラグのライフサイクルを監視し、適切なタイミングで対応できるよう、長期的なフィーチャーフラグ管理を支援するデータの提供

### 進行中の作業

- [現在のフィーチャーフラグライフサイクルの把握](/handbook/product-development/how-we-work/product-development-flow/feature-flag-lifecycle/)

## 役割と責任

ファンクショナルリードの責任：

- 各部門/サブ部門の個々のステークホルダーのニーズを代表すること
- 各部門/サブ部門から特定の提案に対するフィードバックを収集・統合すること
- ワーキンググループの成果（あれば）を伝達し、各部門/サブ部門からの質問に回答すること

ファンクショナルリードは、導入されるポリシーの影響を受けうる IC（個人コントリビューター）が担うのが理想ですが、上記のように部門やサブ部門を代表できる方であればどなたでも歓迎します。

以下の表のステークホルダー部門は[アーキテクチャーブループリント](https://docs.gitlab.com/ee/architecture/blueprints/feature_flags_development/)で特定されたものであり、参考として記載しています：エンジニア、エンジニアリングマネージャー、エンジニアリングディレクター、プロダクトマネージャー、テクニカルライター、デリバリーエンジニア、SRE。

| ワーキンググループの役割 | 人物 | ステークホルダー部門 | 役職 |
|:---------------------------------------|:-------|:------|:------|
| エグゼクティブスポンサー                      | Christopher Lefelhocz |  | VP of Development           |
| ファシリテーター                            | Ricky Wiens | Engineering Manager | Backend Engineering Manager, Verify:Testing        |
| ファンクショナルリード                | Kamil Trzciński | Engineer | Distinguished Engineer, Ops and Enablement     |
| ファンクショナルリード                | Kenny Johnston | Product Manager | Senior Director of Product Management, Ops |
| ファンクショナルリード                | James Heimbuck | Product Manager | Senior Product Manager, Verify:Pipeline Execution          |
| メンバー                                 | Grzegorz Bizon | Engineer | Staff Backend Engineer, Verify                  |
| メンバー                                 | Craig Gomes | Engineering Manager | Backend Engineering Manager, Memory and Database   |
| メンバー                                 | Michelle Gill | Engineering Manager | Engineering Manager, Create:Source Code          |
| メンバー                                 | Doug Stull | Engineer | Senior Fullstack Engineer, Growth:Expansion         |
| メンバー                                 | Andrew Fontaine | Engineer | Senior Frontend Engineer, Release              |
| メンバー                                 | Rémy Coutable | Engineer | Staff Backend Engineer, Engineering Productivity |
| メンバー                                 | Marin Jankovski | Delivery Engineer | Senior Engineering Manager, Infrastructure, Delivery & Scalability |
| メンバー                                 | Marcia Ramos | Technical Writing | Senior Technical Writer, Create, Development Guidelines |
