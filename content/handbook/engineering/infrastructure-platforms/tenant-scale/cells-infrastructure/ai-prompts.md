---
title: "AI プロンプト"
description: "チームが使用する Duo やその他の AI ツール向けの有用なプロンプトライブラリ"
upstream_path: "/handbook/engineering/infrastructure-platforms/tenant-scale/cells-infrastructure/ai-prompts/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T12:59:14+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T23:02:17+05:30"
---

← [Cells Infrastructure チームに戻る](index.md)

このページには、私たちの[開発ワークフロー](index.md#development-workflow)とチームプロセスをサポートするために、ワークフローの各ステージ別に整理された AI プロンプトが掲載されています。

## Issue 管理 & プランニング

### Issue の準備状況確認

[Issue ステータスリファレンス](index.md#issue-status-reference)に従って、Issue が開発に向けて準備できているかを評価するためにこのプロンプトを使用します:

```markdown
Evaluate this issue based on the following checklist and provide recommendations

### Core Requirements
- [ ] **Context**: Team/section identified with labels?
- [ ] **Problem**: Clear current vs desired state?
- [ ] **Action**: Next steps with checkboxes or clear options?
- [ ] **Links**: Parent epic/initiative referenced?
- [ ] **Specifics**: Exact component/table/index/config names provided where known?

### Discussion Issues Must Have
- [ ] **Questions**: Specific items needing input listed?
- [ ] **Stakeholders**: Tagged with reason for involvement?
- [ ] **Timeline**: Decision or action timeline indicated?

### Labels Present
- [ ] Category label (e.g., `Category:Cell`)
- [ ] Team/group label (e.g., `group::cells infrastructure`)
- [ ] Type label (e.g., `type::maintenance`)

### Communication
- [ ] Resources/documentation linked?

## Score
- **Ready**: 80%+ checked
- **Needs work**: 50-79% checked
- **Not ready**: <50% checked
```

### Issue の更新

私たちの[開発ワークフロー](index.md#development-workflow)の一部として、週次の Issue 更新に使用するプロンプトです:

```markdown
Can you provide a status update for this issue by looking at issue discussion and MR progress to give a very concise summary of last 7 days activity. Include links.
```

### クローズ時の Issue サマリー

```markdown
Provide a concise summary to put in issue description upon close, include reference to any threads where research, discussion or data was referenced, create a summary table where appropriate
```

## 開発 & コードレビュー

### 手動テスト計画の作成

このプロンプトはマージリクエストのテスト計画を作成するのに役立ちます。通常、テストアプローチを指定するための改善が必要です:

```markdown
Create a manual testing plan for this merge request so I can run it myself.
```

特定のシナリオ向けの改善例:

```markdown
Create a manual testing plan using grpcurl for the new protofiles that are added.
```

### コードレビューと説明

コードレビュー中に変更を理解するためにこのプロンプトを使用します:

```markdown
Why are the changes in file X needed? What are they doing?
```

より包括的な分析のための代替プロンプト:

```markdown
explain what these changes are doing, why they are necessary, and what other possible alternatives to the current approach are.
```

### 実装をエージェントに委任する {#delegating-implementation}

時間のかかる実装タスクを、自分でコードを書く代わりにエージェントに丸ごと任せるには、次のプロンプトを使います。

```markdown
Implement <issue or MR link>: write the code, write or update tests, and open a merge
request. Run the relevant tests locally and fix any failures before handing back.
```

### ドキュメントの更新

マージリクエスト中に、ドキュメントの更新が必要かどうかを確認します:

```markdown
Should I update any documentation anywhere?
```

## チームレポーティング & コミュニケーション

### 週次 Epic サマリー

私たちの[チームミーティング](index.md#team-meetings)やグランドレビューの更新向けにステータスレポートを生成するためにこのプロンプトを使用します:

```markdown
Using this markdown template write a summary for cells infrastructure this week using the most recent epic updates in cells infrastructure. Include links.

2025-xx-xx Update for Grand Review
:issue-blocked: Help Needed / Blockers

None this week

:closed_book: To Be Closed

None this week

:star2: Highlights

None this week

```
