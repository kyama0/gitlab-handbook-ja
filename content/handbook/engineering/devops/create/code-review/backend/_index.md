---
title: "Create:Code Review BE チーム"
description: Create:Code Review BE チームは、Create ステージの Code Review グループに含まれるプロダクトカテゴリーのバックエンド側面のすべてを担当しています。
upstream_path: /handbook/engineering/devops/create/code-review/backend/
upstream_sha: "01f835f06db20910292a19bbc4a918173612b28d"
translated_at: "2026-12-15T06:08:50+09:00"
translator: claude
stale: false
lastmod: "2026-12-14T18:04:39Z"
---

## 共通リンク {#common-links}

- GitLab チームハンドル: [`@code-review-be`](https://gitlab.com/code-review-be)
- Slack チャンネル: [`#g_create_code-review`](https://gitlab.enterprise.slack.com/archives/C01EMBKS5DW)
- Slack ハンドル: `@code_review_be`
- Issue トラッカー: [`create-stage/code-review-be`](https://gitlab.com/gitlab-com/create-stage/code-review-be)

## よく監視している Issue リスト {#commonly-monitored-issue-lists}

- [プランニング Issue](https://gitlab.com/gitlab-org/create-stage/-/issues/?sort=due_date&state=opened&label_name%5B%5D=group%3A%3Acode%20review&label_name%5B%5D=Planning%20Issue)
- [OKR](https://gitlab.com/gitlab-com/gitlab-OKRs/-/issues/?sort=title_asc&state=opened&label_name%5B%5D=devops%3A%3Acreate&label_name%5B%5D=group%3A%3Acode%20review&label_name%5B%5D=backend)
- [リリースボード](https://gitlab.com/groups/gitlab-org/-/boards/2159734)
- [ワークフローボード](https://gitlab.com/groups/gitlab-org/-/boards/2365724)（`milestone` フィルターを忘れずに追加してください）
- [信頼性](https://gitlab.com/gitlab-org/gitlab/-/boards/4227439?not[label_name][]=type%3A%3Afeature&label_name[]=group%3A%3Acode%20review)
- [セキュリティ](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=due_date&state=opened&label_name%5B%5D=security&label_name%5B%5D=group%3A%3Acode%20review&amp;not%5Blabel_name%5D%5B%5D=type%3A%3Afeature)
- [InfraDev Issue](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=due_date&state=opened&label_name%5B%5D=infradev&label_name%5B%5D=group%3A%3Acode%20review&amp;not%5Blabel_name%5D%5B%5D=type%3A%3Afeature&amp;not%5Blabel_name%5D%5B%5D=severity%3A%3A4)

## 私たちの働き方 {#how-we-work}

### 私たちのチームと協働する {#working-with-our-team}

注目度の高いいくつかの機能 — マージリクエストページ、承認ルールなど — の管理者として、私たちは多くの問い合わせや、それらの機能・依存機能に関する支援や情報提供のリクエストを受け取ります。私たちは Issue や Slack での問い合わせを歓迎し、コラボレーションと結果の観点から迅速な応答に努めますが、同時に効率性の価値ともバランスを取らなければなりません。

私たちの目標は、入ってくるリクエストに 2 営業日以内に応答することですが、チームメンバーの状況、経験、ワークロードによっては、それより早く応答することが多々あります。

GitLab で Code Review BE チームに連絡するには、`@code-review-be` ハンドルを利用できます。

### 何に取り組むか {#what-to-work-on}

取り組むべきことの主な情報源は、現在のイテレーションサイクルの [Code Review Release ボード](https://gitlab.com/groups/gitlab-org/-/boards/2159734?milestone_title=Started)で、
このサイクルにスケジュール済みの Deliverable と Stretch の Issue がすべてリストされています。

リストは Product Manager と Engineering Manager が、チームや他のステークホルダーからのインプットを踏まえて[マイルストーンの計画プロセス](/handbook/engineering/ai/ai-coding/code-review/#how-we-work)に従って作成します。
イテレーションサイクルは、その月の第 3 木曜日の前の月曜日に始まり、リリース予定の GitLab バージョンによって識別されます。

[Code Review backend _アサインメント_ Issue ボード](https://gitlab.com/groups/gitlab-org/-/boards/2142016?milestone_title=Started)もあります。これも同じ Deliverable と Stretch の Issue を表示しますが、アサイン先別にグループ化されており、左端のリストは現在どのバックエンドエンジニアにもアサインされていない Issue を表示します。

#### まず何に取り組むか {#what-to-work-on-first}

Deliverable は最優先と位置づけられ、月の第 3 木曜日の前の金曜日に終わるイテレーションサイクル内に完了することが期待されます。これは、[月次リリース](/handbook/engineering/releases/)に間に合わせるためです。

これらの最優先 Issue はマイルストーン開始時かそれ以前にエンジニアにアサインされ、エンジニアはそのサイクル内に最善を尽くして完了させ、成功を妨げる事態が生じた場合は Engineering Manager に知らせる責任があります。
自分にアサインされた Issue は [Code Review backend アサインメント Issue ボード](https://gitlab.com/groups/gitlab-org/-/boards/2142016?milestone_title=Started)で確認できます。

1 ヶ月の間にはさまざまなことが起こり、Deliverable がサイクルの終わりまでに実際には完了しないという結果になることがあります。これは通常、Engineering Manager がその Issue のウェイトの見積もりに楽観的すぎたか、エンジニアの他の責任が想定より時間を要した、ということを示すものですが、それでも Engineering Manager にとってサプライズであってはなりません。

この潜在的な結末が早く予測・共有されるほど、Deliverable のスコープを縮める、まだ着手されていない Deliverable をより時間のあるエンジニアにバトンタッチするなど、それを防ぐためにできることを探る時間が増えます。
それでも回避できず Deliverable がサイクルを跨いでしまう場合は、単に次のサイクルに移して仕上げ、エンジニアと Engineering Manager は振り返りを通じて学ぶ機会とします。

一般に、Deliverable はその月の作業時間の約 75% を占めることが期待されます。残りの 25% は、コードレビュー、コミュニティのマージリクエストへのコーチング、Slack で人を助ける、Issue でディスカッションに参加するなどのその他の責務、加えてその月の途中で発生してすぐに対応すべき Issue（リグレッション、セキュリティ Issue、お客様の Issue など）に充てられます。

#### 次に何に取り組むか {#what-to-work-on-next}

Deliverable とその他の活動を終えてもまだ余裕がある場合は、残り時間を Stretch Issue に充てることができます。Stretch Issue も同じ Issue ボードにあります。

これらは優先度が低めの Issue で、イテレーションサイクル内に完了することは _求められていません_。_次の_ サイクルの Deliverable となる予定なので、事前に進められればボーナスとなります。

Stretch Issue は通常、人に直接アサインされません。ただし、明らかに最適な担当者がいる場合（最近誰かが行った作業に関連する技術的負債やバグ、あるいは以前に始めたが終わらせる機会がなかった Issue など）は例外です。

Stretch Issue がまだ自分にアサインされていない場合は、[Code Review Release ボードを絞り込んで](https://gitlab.com/groups/gitlab-org/-/boards/2159734?&assignee_id=None&milestone_title=Started)新しいものをピックアップできます。

すぐに着手できない事情（質問が未回答、要件が不明瞭など）がある場合は、その Issue を一旦スキップして別の Issue を検討して構いません。ただし、次に取り組むエンジニアがより良い状態で見つけられるように、自分が調べたことや疑問を Issue に書き残してください。

Stretch Issue を取り上げる代わりに、プロダクトや会社全体に大きなプラスのインパクトを与えると信じる別のことに余裕時間を使うことを選んでも構いません。
一般ガイドラインにあるとおり、「インスピレーションは儚いものだと認識しているので、比較的短い時間で大きな成果を生み出せそうなことに熱中している場合は、それに取り組んで構いません」。

私たちはメンバーが Manager of One であることを期待し、硬直よりも責任を選ぶため、
Issue ボードに無いことに取り組むときに許可を求める必要はありません。ただし、他の責務も忘れずに、Issue が存在し、それが自分にアサインされていることを確認し、[#g_create_code-review](https://gitlab.slack.com/archives/g_create_code-review)で共有することを検討してください。

## エンジニアリングオンボーディング {#engineering-onboarding}

オンボーディングを開始するには、[バックエンドエンジニア向けの Code Review オンボーディングテンプレート](https://gitlab.com/gitlab-com/create-stage/code-review-be/-/issues/new?description_template=onboarding)を使って Issue を作成してください。
