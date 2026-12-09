---
title: "Authorization グループ"
upstream_path: /handbook/engineering/development/sec/security-platform/authorization/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-04T11:39:43Z"
translated_at: "2026-12-09T13:09:35+00:00"
translator: codex
stale: false
---

Authorization グループは [Security Platform ステージ](/handbook/engineering/development/sec/security-platform/)の一部です。作業は `group::authorization` ラベルで追跡します。


## プランニング

[計画 Issue](https://gitlab.com/gitlab-org/software-supply-chain-security/authorization/team-tasks/-/issues?sort=created_date&state=opened&label_name%5B%5D=Planning%20Issue&first_page_size=50)は、現在の作業と次に取り組む作業を示す唯一の情報源です。[Issue ボード](https://gitlab.com/gitlab-org/gitlab/-/boards/9750781?milestone_title=Started&label_name[]=group%3A%3Aauthorization)では `workflow` の観点から作業を確認できます。Engineering Manager はデリバリー計画を担当し、一覧を継続的にトリアージします。何を作るのか、その理由は何かを Product Manager とともに検討します。

### ワークフロー {#workflow}

| ラベル | 定義 |
| ---   | ---        |
| `~workflow::ready for development` | エンジニアが取り掛かれる状態。`~priority::1` が最優先。 |
| `~workflow::scheduling` または `~workflow` ラベルなし | エンジニアは着手せず、Engineering Manager がトリアージします。近いうちに取り組む予定がなければ、~Backlog マイルストーンを割り当てます。 |
| `~workflow::refinement` | エンジニアリングによるさらなる調査が必要。リファインメント後、Issue にはウェイトが割り当てられ、workflow ラベルは `~workflow::scheduling` に更新されるべき。 |
| `~workflow::solution validation` | 作業開始前にプロダクトのインプットが必要。 |
| `~workflow::design` | 進行のためにデザインのインプットが必要、もしくは UX が積極的に作業中。 |

## 週次非同期 Issue アップデート {#weekly-async-issue-updates}

毎週末、各エンジニアは取り組んでいるエピック／Issue について、以下のテンプレートを使ってアサインされた Issue にコメントすることで簡単な非同期アップデートを提供することが期待されています。

```markdown

### Async issue update

* Current status:
<!--- Please provide a quick summary of the current status (one sentence) -->

* Shipping this milestone: <!-- Not confident | Slightly confident | Very confident -->

* Scope reduction opportunities: <!-- No | Yes, ... -->

/health_status <!-- on_track | needs_attention | at_risk -->
/label <!-- ~"workflow::In dev" | ~"workflow::In review" | ~"workflow::verification" |~"workflow::blocked" -->

<!-- Please apply a :triangular_flag_on_post: emoji to this comment. Fore more information see https://gitlab.com/jayswain/automated-reporting -->
```

これは、私たちのチームがコラボレーションにおいてより非同期になることを促進し、コミュニティや他のチームメンバーが現在私たちが積極的に取り組んでいる Issue の進捗を知ることができるようにするためです。

## グループメンバー

[Authorization グループ](https://gitlab.com/gitlab-org/software-supply-chain-security/authorization)は GitLab 上で `@gitlab-org/software-supply-chain-security/authorization` として `@` メンションできます。

以下のメンバーがグループの常任メンバーです。

{{< engineering/stable-counterparts role="Software Supply Chain Security:Authorization" >}}

## チーム Google ドライブ

Authorization グループ用のドキュメントは[こちら](https://drive.google.com/drive/folders/1XGKbOM46ujoZbv9HMWPtx1x2Mp4Ku3bg)に保存されています。

## チームミーティング

チーム内では同期で、他チームとは非同期で協働します。Engineering Manager、エンジニア、連携する Product Manager とデザイナーは、時差がおおむね 3 時間以内の地域で働き、リアルタイムで計画、ペア作業、意思決定を行います。新メンバーはこの時間帯から参加し、チーム全体もこの体制に移行しています。

チーム全体の勤務時間帯が揃うまでは、週次ミーティングを AMER/APAC と EMEA/AMER が参加しやすい時間帯で交互に開催します。火曜日の 20:00 UTC と水曜日の 14:30 UTC です。参加できなかった人が内容を確認できるよう、ミーティングを[録画](/handbook/tools-and-tips/zoom/)します。
関連する[録画](https://drive.google.com/drive/folders/1_QjpV0TCELapJW2sXzTOViUUWXQyVj3r)と[ドキュメント](https://docs.google.com/document/d/1NGfuCaCNtyaN1qQwARhSh9cCNZkCVG-VisdK5GyP_N4/edit?usp=sharing)

## PTO の計画

私たちは[休暇取得に関するエンジニアリングプロセス](/handbook/engineering/#taking-time-off)と [GitLab チームメンバーの休暇ガイド](/handbook/people-group/time-off-and-absence/time-off-types/)に従います。

## グループ共有カレンダー

[Authorization グループ共有カレンダー](https://calendar.google.com/calendar/embed?src=c_97507fb9234d07c2561c1b1ccc98cab1462bf0364214f2cc4917eee8a86b7cdd%40group.calendar.google.com&ctz=America%2FDetroit)は、PTO イベントがチームの全員に見えるようにするために使用されます。AuthZ エンジニアに関連するイベント（OOO など）を見るには、このカレンダーを購読してください。

### Time Off by Deel のエントリを共有カレンダーに同期する

以下は、Time Off by Deel にカレンダーを追加する手順です。

1. Slack を開く
1. Slack で "Time Off by Deel" アプリを開く
1. "Home" タブに移動する
1. "Your Events" ドロップダウンをクリックし、"Calendar Sync" を選択する
1. "Additional calendars to include?" の下で、"Add calendar" をクリックする
1. 次のカレンダー ID を追加する：`c_97507fb9234d07c2561c1b1ccc98cab1462bf0364214f2cc4917eee8a86b7cdd@group.calendar.google.com`

お疲れさまでした！🎉 これで PTO イベントが Authorization グループ共有カレンダーに同期されるようになります。🚀

## コラボレーション

### コードレビュー {#code-review}

私たちは Engineering 全体のリスクに基づくコードレビュープロセスに従います。このグループは[広範囲に影響する](/handbook/engineering/devops/#reducing-the-impact-of-far-reaching-work)アプリケーションコンポーネントを扱うため、多くの変更が高リスクです。

1. 権限、カスタムロール、ポリシーなど、認可の判断に関わる変更は高リスクです。最初のレビュアーに加え、独立した 2 人目のレビュアーが必要です。変更を書いたエージェントに指示したエンジニアは 1 人目を務められますが、2 人目にはなれません。2 人目には認可に詳しい人を優先します。
1. リスクが低い変更は標準の区分に従います。低リスクの変更は Duo のレビュー指摘に対応してチェックに合格すればマージでき、中リスクの変更は 1 人のレビュアーが必要です。
1. すべての変更で、パイプラインの成功、セキュリティスキャンで問題が検出されないこと、変更行のテストカバレッジが 100% に近いこと、新しい動作に対する機能テストが必要です。
1. カスタムロールやポリシーのコードなど、認可に関わるパスを `CODEOWNERS` に記載し、変更が認可に詳しいエンジニアに割り当てられるようにしています。どのエンジニアもコードオーナーを務められます。

### エンジニアリングリファインメント

#### 概要

エンジニアリングリファインメントは、すべてのチームメンバー間で整合性を作ることに関するものです。Issue が開発に移る準備ができていること、そして作業が提供されたときに全員の期待に合致することを確実にするためのものです。

リファインメントプロセスの目標は次のとおりです。

- ステークホルダーやドメインエキスパートと協業すること。`~group::authorization` はしばしば他のチームが所有する製品の部分に変更を加えているからです。
- 質問や懸念事項を提起する。
- 実装プランを概説する。これはバックエンドの変更がフロントエンド作業のブロック解除に必要な場合に特に重要です。
- Issue が作業可能な状態であることを確認する。
- 大きな Issue を小さなタスクに分割し、複数のエンジニアが分担したり、エージェントに委任したりできるようにします。
- Issue または個別のタスクにウェイトを割り当てる。

#### エージェントを使った開発 {#agentic-development}

私たちはエージェントを使ってコードを書き、テストし、改善します。時間のかかるタスクもひとまとまりで委任し、手作業での編集は例外とします。リファインメントでは、目標、受け入れ基準、動作を証明するテストを明確にし、エージェントに最初から最後まで任せられる Issue やタスクを作ります。Product と Design の担当者も開発に加わり、動作するコードでプロトタイプを作り、本番コードの変更にも貢献します。

#### リファインメントはどのように実施されるか

- 私たちは AMER/APAC と EMEA/AMER に優しい時間帯をローテーションする週次ミーティングを開催します。出席は任意です。カレンダーはチームメンバーが毎週リファインメントに取り組むためのリマインダーとして機能します。これらのミーティングは、エンジニアが直面している他の進行中の Issue について率直な議論を促進することもできます。
- これらのミーティングの目的は、[workflow::refinement](https://gitlab.com/groups/gitlab-org/-/issues/?sort=updated_desc&state=opened&label_name%5B%5D=group%3A%3Aauthorization&label_name%5B%5D=workflow%3A%3Arefinement&first_page_size=20) ラベルが割り当てられている Issue をリファインすることです。
- Issue にさらなる調査が必要な場合、エンジニアはミーティング外でより多くの調査を実施できます。その後のミーティングで、よりリファインされた Issue を見積もることができます。
- エンジニアが非同期でリファインメントを実施する場合、以下のステップに従い、調査結果（および提案がある場合はそれら）をまとめ、他のチームメンバーや関係するカウンターパートにメンションできます。
- オープンな議論の中で合意に達することが難しい、または明らかな誤解がある場合は、同期ミーティングのアジェンダとして追加できます。エンジニアは、専門知識のために役立つかもしれない人をオプションで含めることもできます。

#### ステップ

- Issue が完全に理解されていることを確認する。
- Issue の説明が完全であるかチェックする。
  - 必要なデザインがあるか？
  - 期待される機能性は明確に表現されているか？
  - 依存関係はあるか？ 他のチームや他の Issue に？
- Issue が完全でない場合：
  - `@NellyVahab`（PM）または `@jpr0c`（EM）にタグを付けて、項目が完全にグルーミングできないことを知らせる。PM または EM は Issue を完成させ、何が必要かを概説するのを支援できる。
- Issue をタスクに分解する。
  - Issue がフロントエンドとバックエンドの両方の作業を必要とする場合、異なるタスクを作成して作業を分割できる。これにより、異なるエンジニアが Issue で協業することができる。
  - 新しいまたは複雑な機能の場合、最初のイテレーションで提供できるものと、将来のイテレーションで提供できるものを指定する。
- 実装プランを概説する
  - Issue がフロントエンドとバックエンドの両方の作業を必要とする場合、Vue コンポーネントでの計算を最小限にするために API エンドポイントのリクエスト／レスポンス構造を定義する。
  - エージェントを使ってコードを調べ、実装計画の草案を作成します。
  - 実装プランを把握するためにさらなる調査が必要な場合、スパイク Issue を作成できる。スパイクからの調査結果が得られたら、Issue に戻ることができる。
- [T シャツサイジングアプローチ](/handbook/enterprise-data/how-we-work/planning/#t-shirt-sizing-approach)を使ってウェイトを割り当て、`~workflow::scheduling` ラベルを設定し、`@jpr0c` と `@NellyVahab` にタグを付ける。Issue がタスクに分解されている場合、各タスクにウェイトを割り当てることができる。
- 次のステップが明確になったら、Issue の説明を更新し、自分自身のアサインを解除する。

## リンクとリソース {#links}

- 私たちの Slack チャンネル
  - SSCS:Authorization [#g_sscs_authorization](https://gitlab.slack.com/archives/C0610LVCSAY)
