---
title: Plan:Portfolio Planning エンジニアリングチーム - 私たちの働き方
upstream_path: /handbook/engineering/devops/plan/portfolio-planning/how-we-work/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T08:29:50+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T17:09:16Z"
---

## イテレーション計画

各マイルストーンは 2 つの 2 週間イテレーションに分割されます。マイルストーンが 5 週間ある場合、マイルストーンの最初の週は GitLab の開発者エクスペリエンスを改善することに専念します。

[Plan:Portfolio Planning ボード](https://gitlab.com/groups/gitlab-org/-/boards/1569369)は、現在の作業の唯一の情報源です：

- **Ready for development** — 現在のイテレーションのみ
- **Planning breakdown** — 次のイテレーション

近い将来取り組む予定がない場合、Issue はこれらのカラムに残るべきではありません。ボードにはこれを強制する WIP 制限があります。Issue が Ready for development に入ってから 2 週間を超えたか、Planning breakdown に入ってから 4 週間を超えた時点で、すぐに着手する準備ができていなければ、"New" に戻します。

私たちは[計画用 Issue](https://gitlab.com/gitlab-org/plan-stage/product/-/issues/?sort=title_asc&state=opened&label_name%5B%5D=group%3A%3Aportfolio%20planning&first_page_size=100)を使って、イテレーション計画を調整・議論します。各プロジェクトには、それを分解しイテレーションを計画する責任のある [DRI](/handbook/people-group/directly-responsible-individuals/)が割り当てられます。

### 品質ローテーション

各イテレーションで、1 名のエンジニアが[品質ローテーション DRI](https://gitlab.com/groups/gitlab-org/plan-stage/product-planning/-/wikis/Home/Engineering/QualityRotation)を務めます。品質 DRI はエラーバジェット、Sentry アラート、受信エスカレーションを監視し、緊急のアイテムがない時には高重大度のメンテナンス Issue に取り組みます。完全な範囲とダッシュボードについては wiki ページを参照してください。

### 作業の流れを保つ

進行中の作業を減らし Issue を動かし続けるために、いくつかのメカニズムを使用します：

- ボードカラムの **WIP 制限** は、任意のワークフローステージのオーバーロードを防ぎます。
- **ヘルスステータスエスカレーション** — Issue が 1 つのカラムに長く留まりすぎている場合、[ヘルスステータスを自動的にエスカレーションします](https://gitlab.com/gitlab-org/quality/triage-ops/-/merge_requests/3993)。ワークフロー状態が変わるとヘルスステータスは[クリアされます](https://gitlab.com/gitlab-org/quality/triage-ops/-/merge_requests/3994)。Issue は `~"Untrack Health Status"` ラベルでオプトアウトできます。
- **レビューを優先する** — 完了に近い作業を優先します。自分が進めている作業よりもレビューを、新しい作業を始めることよりも進行中の作業を優先してください。[コードレビューガイドライン](https://docs.gitlab.com/development/code_review/)でマージリクエストの作成者以外によるレビューが必要とされる場合、複雑なレビューは可能な限りチーム内で行い、同じレビュアーに継続して依頼して、内容の把握にかかる時間を短くします。

## 作業の分解

デフォルトのワークアイテムタイプは **Issue** です。迷ったときは Issue を作成してください — 後でエピックまたはタスクに変換できます。

| タイプ | 対応するもの | タイムライン | 例 |
|------|---------------|----------|----------|
| **Issue** | 1 つのマージリクエスト、1 人、1 つのカテゴリー（FE または BE） | 1 週間未満 | "ボードカードコンポーネントを追加"、"保存ビュー API 用の `filter` クエリパラメーターを作成" |
| **エピック** | 複数の Issue をグループ化するスコープ化された成果物 | 1 週間から 3 マイルストーン | "保存ビューでの Boards Alpha"、"ワークアイテムカード" |
| **Task** | Issue 内のチェックリスト項目/リマインダー | — | "変更履歴を更新"、"ドキュメントを更新" |

より大きなプロジェクトでワークアイテムタイプをどう使うかについては、[プロジェクト例： Boards](../planning-views/project-example-boards.md)を参照してください。私たちはウェイトを使用しません。

各 Issue の責任者は 1 人です。担当者はエージェントとともに作業を進め、可能な場合は時間のかかるタスクを最初から最後までエージェントに任せながら、自ら方向性を示し、結果に責任を持ちます。

### 良い Issue とは

- 1 人のエンジニアが 1 週間以下で完了できるほど小さい。それより大きい場合は、エピックに昇格するか、[スパイク](#spikes-and-proof-of-concepts)を作成して分解することを検討します。
- Issue を初めて見るチームメンバーが始めるのに十分な Issue 固有の詳細（要件、決定、制約）を含む。
- 要件または受け入れ基準へのリンク — Figma デザイン、wiki ページ、エピックの説明、または設計ドキュメント。Issue にコンテンツをコピーする必要はありません。
- 部門横断的なニーズをメモする — 例： "FE + BE が必要"、"UI テキスト用に TW レビューが必要"。
- 他の Issue とのブロックおよび関連関係をマークします。

### スパイクと概念実証 {#spikes-and-proof-of-concepts}

オープンな質問が多すぎる、またはスコープが不明確な Issue には、[Plan - Spike テンプレート](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Plan%20-%20Spike.md)を使用してスパイクまたは PoC Issue を作成し、調査または試用実装にキャパシティを充てます。

目標は、エンジニアリング DRI、Product、UX の間で何を構築するか、それをどう構築するか、おおよそどのくらいの労力がかかるかについての共通理解です。これにより、プロジェクトを Issue に分解する、アルファバージョンの定義、または[設計ドキュメント](../_index.md#design-documents)につながる可能性があります。

## ミーティング

毎週月曜日にチームの同期ミーティングを開催します。進行中のプロジェクト、質問、作業を妨げている問題など、誰でも議題を持ち込めます。タイムゾーンに合わせて複数の回を設けている場合は、チームメンバーのタイムゾーンに合わせて開催時間を調整し、開催回数を減らし、最終的には 1 回にまとめる方針です。

各マイルストーンの最初の週には、このミーティングでレトロスペクティブを行います。すべての回で同じ振り返りボードを使います。

## ドキュメント

フィーチャーフラグの背後にある機能であっても、進めるにつれてドキュメントを書きます。本番環境にまだ準備できていない機能をマークするには、[フィーチャーフラグドキュメントガイドライン](https://docs.gitlab.com/ee/development/documentation/feature_flags.html)を使用します。これにより、マイルストーンの終わりにドキュメントの急ぎ作業を回避できます。
