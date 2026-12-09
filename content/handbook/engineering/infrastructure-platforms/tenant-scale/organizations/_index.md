---
title: Organizations チーム
description: "Organizations チームに関する情報"
upstream_path: "/handbook/engineering/infrastructure-platforms/tenant-scale/organizations/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-07T23:02:17+05:30"
translated_at: "2026-12-09T12:59:14+00:00"
translator: codex
stale: false
---

## 概要 {#about}

Organizations チームの主な焦点は、[Cells](/handbook/engineering/architecture/design-documents/cells/) の文脈におけるデータシャーディングと分離に必要な Organization エンティティを開発することです。チームはまた、私たちのプロダクト内のグループ、プロジェクト、ユーザープロファイルのサポートも提供します。

### 連絡先 {#contact}

私たちに連絡を取るには、関連する
プロジェクト（通常は [GitLab](https://gitlab.com/gitlab-org/gitlab/-/issues/?sort=created_date&state=opened&first_page_size=100)）に Issue を作成し、
`~"group::organizations"` ラベルと、その他の適切なラベルを追加するのが最善です。

緊急の項目については、Slack チャンネル（内部）をお気軽にご利用ください。 [#g_organizations](https://gitlab.slack.com/archives/g_organizations)。

### ビジョン {#vision}

チームは、新しいトップレベルエンティティとして Organizations を実装することで、GitLab のより拡張性が高く統合されたアーキテクチャの開発に取り組んでいます。

Organizations は論理的なコンテナとして機能し、[セルラーアーキテクチャ](/handbook/engineering/architecture/design-documents/cells/) 全体への分散を可能にしながら、Self-Managed と SaaS の GitLab インスタンス間の機能ギャップを埋めます。
新しい Organizations エンティティは複数のトップレベルグループの傘として機能し、企業がグループをまたいでコンテンツを集約し、組織全体のロールを実装し、他の Organizations からコンテンツを分離できるようにします。

同時に、チームはいくつかの重要な課題に取り組むことでグループとプロジェクトの改善を目指しています。多様な企業構造に対応するためのより柔軟な階層の作成、グループ内のプロジェクトのネストに関する混乱の軽減、プロダクト全体での発見性の向上、削除と復旧プロセスの標準化、アーカイブ機能と可視性の改善などです。
これらの改善は総合的に、企業がビジネス構造を表現し権限を管理するための、より直感的で柔軟なシステムの実現に向けて機能します。

### ゴール {#goals}

Organizations グループのエグゼクティブサマリーのゴールには、以下が含まれます。

- GitLab.com の日次アクティブユーザーの成長を支える
- 特定のデータストアでの問題がすべてのユーザーに影響を及ぼさないようにする
- Self-Managed のユースケースの複雑さを最小化または排除する

### リリースステージ {#release-stages}

Organizations は単一の機能ではなく、機能領域です。私たちはそれを、
定義された一連のフィーチャーフラグステージを通じて協調された機能領域としてリリースします。作業が
Experimental から Beta、Limited Availability、GA、Stable へとどのように進むかについては、
[リリースステージ](release-stages.md)を参照してください。

### チームメンバー {#team-members}

以下の人々は Organizations グループの常設メンバーです。

{{% team-by-manager-slug manager="mandrewsgl" team="Organizations" %}}

### 安定したカウンターパート {#stable-counterparts}

他の機能チームの以下のメンバーは、私たちの安定したカウンターパートです。

{{% engineering/stable-counterparts manager="glopezfernandez" role="Tenant Scale|Principal Engineer, Data Stores|Senior Distinguished Engineer, Ops and Core Platform" %}}

### Organization ロールアウトカウンターパート {#organization-rollout-counterparts}

以下の人々は、私たちの Organizations のロールアウトを支援しています。

{{< group-by-slugs atevans>}}

## プロジェクト {#projects}

私たちはさまざまな大規模プロジェクトに取り組んでおり、各プロジェクトには [Directly Responsible Individual (DRI)](/handbook/people-group/directly-responsible-individuals/) がいます。
DRI の役割には、プロジェクトに必要な作業範囲の定義を支援し、目標を明確にすることが含まれます。
また、3 〜 6 ヶ月先を見据えて、潜在的な障害やリスクを特定する責任も担います。
その作業はその領域に限定されず、必要に応じて他の領域でも作業します。

**グループとプロジェクト**

| プロジェクト | DRI | チーム |
| ------ | --- | ---- |
| [状態管理イテレーション 4： レガシーな状態チェックを新システムに置き換える](https://gitlab.com/groups/gitlab-org/-/work_items/17958) | Aakriti, Abdul | Shubham |
| [Explore > プロジェクトを Vue に移行](https://gitlab.com/groups/gitlab-org/-/epics/13786) | Peter | Shane |
| [Explore > グループを vue_shared/components/groups_list に移行](https://gitlab.com/groups/gitlab-org/-/epics/13791) | Peter | Shane |
| [プロジェクトアーカイブ機能をグループアーカイブと互換性を持たせる](https://gitlab.com/groups/gitlab-org/-/epics/19690) | Shubham, Abdul | Shane |
| [削除エクスペリエンスの標準化](https://gitlab.com/groups/gitlab-org/-/work_items/18618) | Peter | |

**Organizations**

| プロジェクト | DRI | チーム |
| ------ | --- | ---- |
| [Organization 管理エリアの作成](https://gitlab.com/groups/gitlab-org/-/epics/19424) | Drew | Peter, Jason |
| [コホート A グループを Organization に移管](https://gitlab.com/groups/gitlab-org/-/epics/19841) | Drew | Tim |
| [Rails で最小限の Organization データ分離を強制する](https://gitlab.com/groups/gitlab-org/-/epics/19414) | TBD | Rutger, Alex |

プロジェクトは 1 つまたは複数のエピックで構成されます。
プロジェクトの一部である各エピックには、実装フェーズ中にエンジニアリングから DRI が割り当てられます。
私たちは、チームの[エピック進捗ダッシュボード](https://gitlab.com/groups/gitlab-org/-/epic_boards/2071697?label_name%5B%5D=group%3A%3Aorganizations)で進捗を追跡しています。
エピックのステータスは、以下のようにさまざまなチームメンバーによって更新されます。

1. チームメンバーがプロジェクトの新しいエピックを作成し、説明にエピックの目標と利点を定義します。
1. デザインが必要な場合、Product Manager はエピックに `workflow::ready for design` のマークを付けます。テーブルマイグレーションやパーティショニングのようなバックエンドのみの項目には、このステップは不要です。
1. デザインが完了しエピックに追加されたら、必要に応じてエピックに `workflow::refinement` のマークを付け、実装 Issue に分解します。
1. すべての初期実装 Issue が定義されたら、エンジニアは `workflow::ready for development` ラベルを追加します。
1. 最初の Issue に着手したときに、エピックにエンジニアリング DRI を割り当てます。この時点で、DRI はエピックのステータスを `workflow::in dev` に変更します。
1. 開発フェーズの開始後に作成された新しい Issue は、私たちの[バックログ整理](#backlog-refinement)プロセスを通じて対処する必要があります。
1. 整理が必要な Issue には今後のマイルストーンが割り当てられるようにし、整理スクリプトに取り込まれるようにする必要があります。
1. エピック内の最後のオープン Issue がクローズされたら、そのエピックを週次のグランドレビューでレビュー対象としてフラグを立てるべきかどうかを検討します。立てる場合は、エピックにコメントを追加して、次のグランドレビューでエピックをクローズすべきであることを EM に知らせます。立てない場合は、エピックをクローズします。

## ミーティング {#meetings}

Act 2 では、EM、直属の IC、パートナーの PM とデザイナーが、互いの時差を 3 時間以内に収める体制に移行しています。新規採用にはすでに適用し、既存チームでは FY28 Q2 までを移行期間として、無理のない範囲で進めます。体制が整うにつれて、これらの中核メンバーは同期ミーティングをより活用します。チーム全体や継続的に連携する他部門の担当者とは、引き続き非同期で協働します。全員が毎回出席できるとは限らないため、ミーティングは録画し、書面でも要点を共有します（[アジェンダ](https://docs.google.com/document/d/1Z90O_U3mrUoRkmeb5ZqtoM351ASoRTnuFiuou4IMY_k/edit?tab=t.0#heading=h.cbjs5jlz67tt)）。

現在、以下の定期ミーティングがスケジュールされています。

### 毎週水曜 - Organizations Team Sync {#weekly-wednesday---organizations-team-sync}

Product Manager（PM）は、顧客との対話やプロトタイプから得た知見を踏まえ、[プロダクトの優先順位付けプロセス](/handbook/product/product-processes/#prioritization)に従って、優先順位を付けたプロダクト目標と候補の Issue を提示します。
Engineering Manager（EM）はマイルストーンのデリバリー管理を担います。チームや他のステークホルダーの意見を取り入れ、目標をもとに Issue の一覧を確定し、作業の順序を決め、リリースまで進捗を追跡します。
イテレーションサイクルは月の第 2 金曜日まで続き、翌週の月曜日から新たに開始します。
各マイルストーンは、リリース予定の GitLab バージョンによって識別されます。

### マイルストーンプランニング {#milestone-planning}

マイルストーンを開始する前に、グループは[プランニング Issue](https://gitlab.com/gitlab-org/tenant-scale-group/group-tasks/-/issues/?label_name%5B%5D=Planning%20Issue) を使用して調整します。
私たちは次のプロセスに従います。

- PM が、そのマイルストーンで優先する目標と候補の Issue を提示します。
- チームメンバーが、マイルストーンに関連すると考える Issue についてコメントします。
- EM が PM とチームの意見を取り入れ、そのマイルストーンの Issue の一覧を確定します。
- チーム全体が、マイルストーン開始前に並べられた項目をレビューします。

### 何に取り組むか {#what-to-work-on}

取り組むべき事項の主な情報源は[プランニングボード](https://gitlab.com/groups/gitlab-org/-/boards/7487616?label_name[]=group%3A%3Aorganizations&milestone_title=Started)で、
現在のサイクルにスケジュールされたすべての Issue が一覧表示されます。
自分自身を Issue にアサインすると、その Issue に取り組んでいることを示すことになります。

未回答の質問や不明確な要件など、すぐに Issue に着手するのを妨げるものがある場合は、
所見と質問を Issue に記載しておけば、その Issue をスキップできます。
これは、次にその Issue を引き継ぐエンジニアの助けになります。

通常、Issue は人に直接アサインされません。ただし、ある人が
明らかにその Issue に取り組むための最も多くの知識やコンテキストを持っている場合は例外です。
とはいえ、私たちはエンジニアが特定のプロジェクトやエピックに対するオーナーシップの感覚を持ち、
会社により大きなインパクトを与えることを奨励しています。

### エージェントを使った開発 {#agentic-development}

エンジニアはコードを手作業で編集する代わりに、エージェントを使ってコードを書き、テストし、改善します。時間のかかるタスクも、ひとまとまりで任せた方が早く完了する場合は、エージェントに委任します。
EM はチームへの導入に責任を持ちます。EM の評価では、その導入状況、EM 自身がエージェントを使って作成した MR、チームのデリバリーの速度と品質を考慮します。

### プロダクトソリューショニングワークフロー {#product-solutioning-workflow}

私たちは GitLab の[プロダクト開発ワークフロー](../../../../../../content/handbook/product-development/how-we-work/product-development-flow/_index.md)の
ガイドラインに従います。現在のマイルストーンにおけるすべての Issue のステータスの概要を把握するには、
[開発ワークフローボード](https://gitlab.com/groups/gitlab-org/-/boards/2594854)を確認してください。

このプロセスは主に次のように進みます。

- `workflow::ready for design` は、Issue がデザイン作業を開始する準備ができていることを示します
- `workflow::design` は、デザイナーが Issue に積極的に取り組んでいることを示します
- `workflow::planning breakdown` は、デザインが完了し、実装のためにサブ Issue に分解する準備ができていることを示します。デザインプロセス中のコンテキストと決定を保持するため、可能な場合は、デザイン Issue をエピックに昇格させて再利用し、実装 Issue を追加します。そうすることで、エピックをデザインの SSOT として使用でき、すべての議論が 1 か所にまとまり、元のデザイン Issue と対応する実装 Issue の間に不整合が生じることがなくなります。
- `workflow::refinement` は、Issue がエンジニアリングによる整理が必要であることを示します。このステップでは、実装ガイドとウェイトを Issue に追加する必要があります。
- `workflow::ready for development` は、項目がエンジニアリングによって取り組まれる準備ができていることを示します

### 開発ワークフロー {#development-workflow}

私たちは GitLab の[エンジニアリングワークフロー](/handbook/engineering/workflow/)の
ガイドラインに従います。現在のマイルストーンにおけるすべての Issue のステータスの概要を把握するには、
[開発ワークフローボード](https://gitlab.com/groups/gitlab-org/-/boards/2594854)を確認してください。

アサインされた Issue のオーナーとして、エンジニアは Issue の
ワークフローラベルを最新の状態に保つことが求められます。エンジニアが Issue に着手するときは、
出発点として `workflow::in dev` ラベルを付け、
[開発を通じて Issue を更新](/handbook/engineering/workflow/#updating-workflow-labels-throughout-development)し続けます。
Issue をクローズする前に、`workflow::complete` ラベルを追加することが重要です。これは、完了した項目が
毎月のリリースポストの改善とバグの概要に表示されるための要件の 1 つだからです。
このプロセスは主に次の図のように進みます。

``` mermaid
graph LR

  classDef workflowLabel fill:#428BCA,color:#fff;

  A(workflow::in dev):::workflowLabel
  B(workflow::in review):::workflowLabel
  C(workflow::verification):::workflowLabel
  F(workflow::complete):::workflowLabel

  A -- Push an MR --> B
  B -- Merged --> C
  C --> D{Works on production?}
  D -- YES --> F
  F --> CLOSE
  D -- NO --> E[New MR]
  E --> A
```

私たち自身の領域を超えてコードベースへの変更を伴う新しい MR を作成する場合は、CODEOWNERS や同様の自動化がトリガーされない場合でも、影響を受けるチームに積極的に連絡を取るべきです。

- たとえコードレビューのためではなく可視性のためだけであっても、私たちの変更について知らせるべき適切な人を見つけるために追加の努力をすべきです。
- オーナーシップが不確かな場合（例：CODEOWNERS などがオーナーを特定しない場合）、エンジニアは明示的にこれをフラグとして示し、関与できる DRI の特定について助けを求めるべきです。
- 何のオーナーが誰なのか不明確な場合は、次のアプローチを検討してください。
  - オープンなチームチャンネルで質問する
  - EM/PM をタグ付けして調査してもらう
  - コードベースの履歴をレビューして最近のコントリビューターを特定する
  - 関連するドキュメントでオーナーシップ情報を確認する

### エピックボード {#epic-boards}

私たちは進行中のイニシアチブを以下のエピックボードで追跡しています。

- [Group::Organizations エピック進捗](https://gitlab.com/groups/gitlab-org/-/epic_boards/2071697?label_name%5B%5D=group%3A%3Aorganizations)

### Issue ボード {#issue-boards}

私たちは作業を以下の Issue ボードで追跡しています。

- [Group::Organizations マイルストーンの優先順位付け](https://gitlab.com/groups/gitlab-org/-/boards/5548886?label_name[]=group%3A%3Aorganizations)
- [Group::Organizations 機能横断的な優先順位付け](https://gitlab.com/groups/gitlab-org/-/boards/4424394?label_name[]=group%3A%3Aorganizations)
- [Group::Organizations 計画](https://gitlab.com/groups/gitlab-org/-/boards/7487616?label_name[]=group%3A%3Aorganizations)
- [Group::Organizations 検証](https://gitlab.com/groups/gitlab-org/-/boards/7487708?not[label_name][]=workflow%3A%3Ain%20dev&not[label_name][]=workflow%3A%3Ain%20review&label_name[]=group%3A%3Aorganizations)
- [Group::Organizations 開発ワークフロー](https://gitlab.com/groups/gitlab-org/-/boards/2594854?label_name[]=group%3A%3Aorganizations)
- [Group::Organizations バグ](https://gitlab.com/groups/gitlab-org/-/boards/7487700?label_name[]=type%3A%3Abug&label_name[]=group%3A%3Aorganizations)
- [Group::Organizations リリース投稿](https://gitlab.com/groups/gitlab-org/-/boards/7487687?label_name[]=group%3A%3Aorganizations&label_name[]=type%3A%3Afeature)
- [Group::Organizations マイルストーン](https://gitlab.com/groups/gitlab-org/-/boards/5549104?label_name[]=group%3A%3Aorganizations)
- [Group::Organizations チームメンバー](https://gitlab.com/groups/gitlab-org/-/boards/5549106?label_name[]=group%3A%3Aorganizations)
- [Group::Organizations 重要](https://gitlab.com/groups/gitlab-org/-/boards/1438588?label_name[]=group%3A%3Aorganizations)
- [Group::Organizations コミュニティコントリビューション](https://gitlab.com/groups/gitlab-org/-/boards/7487739?label_name[]=Community%20contribution&label_name[]=group%3A%3Aorganizations)
- [Groups and Projects サブチーム開発](https://gitlab.com/groups/gitlab-org/-/boards/11102006?label_name[]=Category%3AGroups%20%26%20Projects&label_name[]=group%3A%3Aorganizations&milestone_title=Started)

### 追跡ダッシュボード {#tracking-dashboards}

Issue ボードとエピックボードに加えて、私たちは以下のような専用ダッシュボードでも主要なイニシアチブの進捗を追跡しています。

- [スキーマのマイグレーション](https://cells-progress-tracker-gitlab-org-tenant-scale-g-f4ad96bf01d25f.gitlab.io/schema_migration)
- [シャーディングキーのマイグレーション](https://cells-progress-tracker-gitlab-org-tenant-scale-g-f4ad96bf01d25f.gitlab.io/sharding_keys)

これらのダッシュボードは [Cells Progress Tracker](https://gitlab.com/gitlab-org/tenant-scale-group/cells-progress-tracker) プロジェクトの一部です。
チームはまた、[Epic Dashboards](https://gitlab.com/gitlab-org/tenant-scale-group/epic-dashboard) を、他のチームが独自のエピックベースの追跡ダッシュボードを作成するために使用できるプロジェクトとしてスピンオフしました。

### キャパシティプランニング {#capacity-planning}

私たちはキャパシティプランニングにシンプルな Issue ウェイトシステムを使用し、各マイルストーンに対して
管理可能な量の作業を確保します。私たちは、チームのスループットと、Time Off by Deel から得られる
各エンジニアの今後の稼働可能状況の両方を、[Google Apps Script](https://script.google.com/home/projects/1cH4Hrv03Kf_dlqPyxPdoyxWcV_x2d2u2PKNnGP_YwNjGifjcD4c29GKJ/edit) を使って考慮します。
[エージェントを使った開発](#agentic-development)により、エンジニアが Issue を完了するまでの時間は変わります。ウェイトには、手作業での実装にかかる労力だけでなく、課題をエージェントに委任し、その作業に方向性を示し、結果をレビューする際の複雑さも反映してください。

ウェイトは集計して使用することを意図しており、ある人にとって一定の時間がかかるものが、
Issue に関する知識のレベルに応じて、別の人にとっては異なる場合があります。私たちは正確であるよう
努めるべきですが、それらが見積もりであることは理解しておきます。ウェイトが正確でない場合や、Issue が
当初想定していたよりも難しくなった場合は、ウェイトを変更してください。なぜウェイトを変更したのかを
示すコメントを残し、EM と PM をタグ付けして、私たちが範囲をよりよく理解し、
改善を続けられるようにしてください。

#### ウェイト {#weights}

Issue にウェイトを付けるには、以下の重要な要素を考慮してください。

- 作業量：コードベースへの変更の想定サイズ。
- 複雑さ：
  - 問題の理解：問題がどれだけよく理解されているか。
  - 問題解決の難しさ：遭遇すると予想される難易度のレベル。

開発作業を見積もる際は、Issue に適切なウェイトを割り当ててください。

| ウェイト | 説明 | 例 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1：些細 | 可能な限り最もシンプルな変更。副作用がないと確信できます。複雑さは無視できる程度です。 | ドキュメントの更新、単純なリグレッション、すでに調査・議論済みで数行のコードで修正できるその他のバグ、または対処方法が正確にわかっているがまだ時間が取れていない技術的負債。 |
| 2：小 | すべての要件を理解しているシンプルな変更（最小限のコード変更）。小さな不確実性は存在しますが、解決策に確信があります。 | 既存データを公開する新しい API エンドポイントのようなシンプルな機能、または調査がすべて完了している通常のバグやパフォーマンス問題。 |
| 3：中 | より大きなコードのフットプリントを伴う変更（例：多数の異なるファイルや、影響を受けるテスト）。私たちが対処する必要のある不確実性があります。 | バックエンドとフロントエンドのコンポーネントを伴う可能性のある通常の機能、またはほとんどのバグやパフォーマンス問題。 |
| 5：大 | コードベースの複数の領域に影響を与える、より複雑な変更。リファクタリングも伴う可能性があります。要件が十分に理解されておらず、複数の重要なギャップがあると感じられます。マージリクエストを開始する前に、この Issue をより小さな単位に分解する必要があります。 | バックエンドとフロントエンドのコンポーネントを伴う大規模な機能、または初期調査は行われたものの、まだ再現・理解されていないバグやパフォーマンス問題。 |

ウェイトが 5 以上のものは、可能であれば分解すべきです。

### バックログ整理 {#backlog-refinement}

エンジニアリングチームは毎週、今後の Issue をレビューするためにバックログ整理プロセスを
完了します。この取り組みのゴールは、すべての Issue にウェイトを付けることで、各マイルストーンを
より正確に計画でき、また知識共有も改善できるようにすることです。

バックログ整理プロセスに加えて、エンジニアはこのバックログ整理プロセスに従わずに
任意の Issue を見積もることもできます。

#### ステップ 1： 整理する Issue の特定 {#step-1-identifying-issues-for-refinement}

チームは `workflow::refinement` ラベルを使用して、整理が必要な Issue を特定します。
バックログ整理プロセスの良い候補となる Issue（ウェイトなし、
要件が不明確など）がある場合は、このラベルを使用してください。私たちは
週あたり最大 5 件の Issue を整理します。

[整理 Issue](https://gitlab.com/gitlab-org/tenant-scale-group/group-tasks/-/blob/main/scripts/refinement) は毎週の初めに自動生成されます。
スクリプトは私たちの[ステージプロジェクト](https://gitlab.com/gitlab-org/tenant-scale-group/group-tasks)で調整できます。

#### ステップ 2： Issue の整理 {#step-2-refining-issues}

週を通じて、チームの各エンジニアはバックログ整理のために選ばれた Issue のリストを確認します。[現在のバックログ整理 Issue](https://gitlab.com/gitlab-org/tenant-scale-group/group-tasks/-/issues/?label_name%5B%5D=workflow%3A%3Arefinement)。

各 Issue について、チームメンバーは Issue をレビューし、以下を提供します。

- 見積もりウェイト
- 必要に応じた Issue の分解
- 実装ガイド

Issue を整理する際は、以下を考慮してください。

- 会話は元の Issue 上で続けるか、コンテキストを保持するために関連する議論へのリンクを Issue に記載する
- より多くの情報が集まるにつれて、Issue の説明、実装計画、ラベルを更新する
- 効率のため、エンジニアは完了済みとマークされたすでに整理された Issue の整理をスキップできる
- 修正が明確で簡単な場合、エンジニアは Issue を自分自身にアサインし、ウェイト 1 を付け、修正をプッシュし、Issue をクローズできる

#### ステップ 3： 整理の確定 {#step-3-finalizing-refinement}

エンジニアがインプットを提供する機会を得た後、EM または PM が以下を行います。

- ウェイトを割り当てる
- 懸念がある場合は安定したカウンターパートに知らせる
- `workflow::refinement` ラベルを削除する
- `workflow::ready for development` ラベルを追加する

議論されずウェイトが付けられなかった Issue については、エンジニアと協力して、
PM や UX からより多くの情報を得る必要があるかどうかを確認します。

### レトロスペクティブ {#retrospectives}

私たちはスケジュールされた「マイルストーンごと」のレトロスペクティブを開催し、アドホックな「プロジェクトごと」の
レトロスペクティブを開催することもできます。

#### マイルストーンごと {#per-milestone}

私たちには[マイルストーンレトロスペクティブ Issue](https://gitlab.com/gl-retrospectives/enablement-section/tenant-scale/-/issues) があります。
これらには EM、PM、エンジニア、UX、そしてすべての安定したカウンターパートが含まれます。
すべてのマイルストーンへの参加が強く奨励されています。詳細については、毎月 26 日に
現在進行中のマイルストーンについて作成される[グループレトロスペクティブ](/handbook/engineering/careers/management/group-retrospectives/)を参照してください。

#### プロジェクトごと {#per-project}

ある Issue、機能、またはその他の種類のプロジェクトが、
特に有用な学習体験になった場合、私たちはそこから学ぶために同期または
非同期のレトロスペクティブを開催することがあります。取り組んでいる何かが
レトロスペクティブに値すると思う場合は、

1. なぜレトロスペクティブを開催したいのかを説明する [Issue を作成](https://gitlab.com/gitlab-org/tenant-scale-group/group-tasks/-/issues)し、これを同期にすべきか非同期にすべきかを示します。
1. EM と、関与すべきその他の人（PM やカウンターパートなど）を含めます。
1. 該当する場合は同期ミーティングを調整します。レトロスペクティブからのすべてのフィードバックを、今後の参照のために Issue に追加します。

## エラーバジェット {#error-budgets}

GitLab は[エラーバジェット](/handbook/engineering/error-budgets/)を使用して、私たちの機能の
可用性とパフォーマンスを測定します。各エンジニアリンググループには独自の
バジェット消費があります。Tenant Scale グループの現在の 28 日間の消費は、
この [Grafana ダッシュボード](https://dashboards.gitlab.net/d/product-tenant_scale_error_budget/product3a-error-budgets-tenant-scale?orgId=1&from=now-28d&to=now%2Fm&timezone=utc&var-PROMETHEUS_DS=mimir-gitlab-gprd&var-environment=gprd&var-stage=main)で確認できます。

99.79% のエラーバジェット例外が[承認](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/16897)されました。可用性の目標を引き下げることで、グループは長期的なスケーラビリティの改善を優先できます。エラーバジェットを使い切った場合は、バジェットが回復するまで機能開発を止め、信頼性とスケーラビリティの改善に人員を振り向けます。

## ダッシュボード {#dashboards}

私たちのグループメトリクスは、以下に挙げる Tableau ビューで確認できます。

- [主要エンジニアリングメトリクス](https://10az.online.tableau.com/#/site/gitlab/workbooks/2251271/views)
- [マージリクエストメトリクス](https://10az.online.tableau.com/#/site/gitlab/workbooks/2104461/views)
- [不安定なテストの Issue](https://10az.online.tableau.com/#/site/gitlab/workbooks/2283052/views)
- [低速な RSpec テストの Issue](https://10az.online.tableau.com/#/site/gitlab/workbooks/2354045/views)
