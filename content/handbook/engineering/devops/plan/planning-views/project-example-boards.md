---
title: "保存済みビューのボード: プロジェクト例"
upstream_path: /handbook/engineering/devops/plan/planning-views/project-example-boards/
upstream_sha: "2acb6a36f5913874b3efaee9e3cfab167323ea96"
translated_at: "2026-12-05T08:29:50+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T18:06:50Z"
---

## タイムライン {#timeline}

```mermaid
gantt
    title Lifecycle Boards
    dateFormat YYYY-MM-DD
    axisFormat %b %d

    section Milestones
    18.10                    :m1810, 2026-02-14, 2026-03-13
    18.11                    :m1811, 2026-03-14, 2026-04-10
    19.0                     :m190, 2026-04-11, 2026-05-15
    19.1                     :m191, 2026-05-16, 2026-06-12
    19.2                     :m192, 2026-06-13, 2026-07-10
    19.3                     :m193, 2026-07-11, 2026-08-14

    section Pre-work
    Requirements discovery   :discovery, 2026-02-14, 2026-04-18
    Groundwork            :prereqs, 2026-03-14, 2026-04-24

    section Active development
    Alpha                    :alpha, 2026-04-18, 2026-05-29
    Internal rollout         :crit, milestone, 2026-05-29, 0d
    GA                       :ga, 2026-05-29, 2026-07-10
    GitLab.com rollout       :crit, rollout, 2026-06-26, 2026-07-10

    section Feedback and clean-up
    Post-GA follow-ups       :followups, 2026-06-26, 2026-08-14
```

## ステージ {#stages}

私たちは、以下を実現するために、プロジェクトを期間の限られたステージに分割し、スコープを実行可能な最小限の変更に絞ります:

- 認知的負荷が減少します — エンジニアはより小さな変更、より小さな要件のセット、そしてより少ない Issue に取り組みます。
- プロジェクト管理が簡単になり、遅延を早期に発見できます — 小さなステージの方が追跡しやすく、遅れに気づきやすいです。
- バグやフィードバックをより早く表面化できます。

| ステージ | 成果 |
|-------|---------|
| **要件の洗い出し** | 後続ステージの対象範囲を決め、作業を Issue に分割し、プロジェクトを概算します。対象外の事項を明確にします。カスタマーゼロ（実際の業務フローを持つ実在の顧客）を名指しで特定し、支払いの意思があるデザインパートナーを確保します。 |
| **基盤作業** | 残りの開発を容易にするリファクタリングと適応。 |
| **アルファ版** | コアワークフローがドッグフーディングと内部テストに使用できるが、エッジが粗い場合がある。内部テストフィードバックへの対応を含む。 |
| **GA** | カスタマーゼロとデザインパートナーが検証し、ユーザーに安心して提供できる、ひとまとまりの最小限の体験です。アルファ版で得たユーザーのフィードバックに対応し、仕上がりが不十分な箇所を修正します。フィーチャーフラグのロールアウト期間（マイルストーンの締め切りの約 2 週間前）も含みます。 |
| **GA 後のフォローアップ** | 初回リリース後に延期された機能、ユーザーフィードバック、コードとテストのクリーンアップ。GA から 1 〜 2 マイルストーン以内に完了する必要があります。判断に迷う場合はスコープ外に入れてください。 |
| **スコープ外** | コミットなし。後で行われるか、再優先化されるか、クローズされる可能性があります。 |

## エピックの構成 {#epic-organization}

```plain
Lifecycle Boards (top-level epic)
├── Lifecycle Boards — Requirements discovery
│   ├── UX discussions (issue)
│   ├── Lifecycle Boards — Card (epic)
│   ├── Lifecycle Boards — Columns (epic)
│   └── ...
├── Lifecycle Boards — Groundwork
│   ├── Refactor work item listing page (epic)
│   ├── Load work items via REST API instead of GraphQL on listing pages (epic)
│   └── ...
├── Lifecycle Boards — Alpha
│   ├── Status columns (epic)
│   │   ├── Load available statuses (issue)
│   │   └── Load work items by column (issue)
│   ├── Card (epic)
│   ├── API changes (epic)
│   ├── Transform view preferences dropdown into drawer (epic)
│   ├── Card drag and drop (epic)
│   │   ├── Persist changes (issue)
│   │   └── Basic animation (issue)
│   └── ...
├── Lifecycle Boards — GA
│   ├── Internal testing feedback (issue)
│   ├── Card enhancements (epic)
│   ├── Feature flag rollout (epic)
│   ├── Card drag and drop (epic)
│   │   ├── Improved animation (issue)
│   │   └── Highlight available and unavailable columns (issue)
│   └── ...
├── Lifecycle Boards — Post-GA follow-ups
│   ├── User feedback (issue)
│   ├── Feature flag removal (epic)
│   ├── Old code cleanup (epic)
│   ├── Tests cleanup (epic)
│   └── ...
└── Lifecycle Boards — Out of scope
```
