---
title: コードレビューガイドライン
description: "GitLab でのマージリクエストのレビュー方法を説明します。リスクベースのレビュー、レビュアーとメンテナの役割、レビューの対応時間を扱います。"
upstream_path: "/handbook/engineering/workflow/code-review/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T12:57:13+00:00"
translator: codex
stale: false
lastmod: "2026-12-07T05:06:18-05:00"
---

## 概要 {#overview}

各マージリクエストは、[リスクベースのレビュー](#risk-based-review)に従って、リスクに応じたレビューを受けます。[コードレビューガイドライン](https://docs.gitlab.com/ee/development/code_review.html)を理解し、それに従ってください。

ガイドラインでは、あなたまたはコミュニティメンバーのマージリクエストを誰がレビュー、承認、マージする必要があるかに加え、チームメンバーが守るべき[レビュー応答 SLO](#review-response-slo)についても説明しています。

## リスクベースのレビュー {#risk-based-review}

私たちは、SOX やその他のコンプライアンス統制の対象外のコードについて、リスクベースのコードレビューへの移行を進めています。マージリクエストに必要なレビューは、変更のリスクに応じて決まります。

| リスク | 必要なレビュー |
| ---- | ------------- |
| 低 | 人間によるレビューは不要です。GitLab Duo の指摘に対応し、必須チェックをすべて通過すると、変更がマージされます。 |
| 中 | 人間のレビュアーが 1 人必要です。変更を書いたエージェントに指示を出したエンジニアも、そのレビュアーを務められるようにする方針です。[エージェントによるレビューの要件](#maintainer)が更新されるまでは、自分で書いた変更やエージェントに指示して書かせた変更を自分で承認することはできません。 |
| 高 | 独立した 2 人目の人間のレビュアーが必要です。高リスクの変更には、データベーススキーマの変更と、認証、認可、請求、シークレット、顧客データ、公開 API の契約に関する重大な変更が含まれます。 |

すべてのリスク区分で、次のチェックを通過する必要があります。

- パイプラインが成功していること。
- セキュリティスキャンで問題が見つからないこと。
- 変更行のテストカバレッジが 100% に近いこと。
- 新しい動作の機能テストが通っていること。

SOX やその他のコンプライアンス統制の対象となる変更には、所定のレビューと承認が引き続き必要です。[メンテナ](#maintainer)のセクションで常に人間の承認が必要とされている変更にも、引き続きその承認が必要です。

現在、[MR Risk Labeler](../architecture/non-linear-productivity/mr-risk-labeler.md)は `gitlab-org/gitlab` とその他の導入済みプロジェクトで、マージリクエストのリスクを低、中、高に分類しています。これらのプロジェクトでは、低リスクの変更はすでに人間のレビューを経ずにマージできます。安全性を示す実績が積み上がるにつれて、低リスクとして扱える変更の範囲と、この方式を導入するプロジェクトを増やしていきます。このページの別の箇所にある要件が上記のモデルと異なる場合、その要件が更新されるまでは、そこに記載されている要件が適用されます。

この変更の一環として、[コードオーナー](#code-owner-approvals)として変更を承認する資格を、すべてのエンジニアに広げています。また、[レビューのサイクルタイム](#review-turnaround-time)を 24 時間以内にすることを目指しています。

## バリュー {#values}

GitLab のすべてのレビュアーは、[レビュアーのバリュー](/handbook/engineering/workflow/reviewer-values/)を実践するよう努める必要があります。

## レビュアー {#reviewer}

GitLab のエンジニアは誰でも、同僚やコミュニティのコントリビューターが作成したマージリクエストのコードレビューに参加できます。積極的に参加してください。レビューの依頼を待っても構いませんし、オープンなマージリクエストの一覧から自分で選んでフィードバックや質問を書き込むのも大歓迎です。

マージリクエストをレビューしてくれる人は、[チームページ](/handbook/company/team/)または [GitLab エンジニアリングプロジェクト](/handbook/engineering/projects/)のリストから見つけられます。どちらも `data/team_members/person/*` 配下の YAML ファイルをもとに作成されています。

[Merge Request Coach](/job-description-library/expert/merge-request-coach/)になることで、コミュニティ貢献者がマージリクエストを準備するのを助けることもできます。

すべてのエンジニアがマージリクエストをレビューできますが、[リスクベースのレビュー](#risk-based-review)に従って人間の承認を経ずにマージされる低リスクの変更を除き、受け入れられるのはメンテナだけです。メンテナは、以下の要件に従って、承認のためのレビューを独立したレビューエージェントに委任できます。

### PTO 前に担当レビューを確認する {#managing-review-assignments-before-pto}

有給休暇（PTO）を取る前に、レビュアーには次の対応をお勧めします。

- PTO 前の最終勤務日に、自分が担当するすべての MR レビューを確認する
- [レビュー SLO](#review-response-slo)を守るため、次のいずれかを行う
  - PTO の期間と復帰予定を MR にコメントとして残す
  - 対応できる別のレビュアーにレビューを割り当て直す
- PTO の開始前にレビューを完了できない場合は、MR の作成者に直接通知する

こうすれば、不在中もマージリクエストの作業が滞らずに済みます。

## メンテナ {#maintainer}

メンテナは、コードレビューを専門とし、GitLab 製品とコードベースを熟知する GitLab のエンジニアです。1 つまたは複数の [GitLab エンジニアリングプロジェクト](/handbook/engineering/projects/)でマージリクエストを受け入れる権限を持っています。

メンテナは、マージリクエストのレビューと承認を独立したレビューエージェントに委任できます。レビューエージェントとは別の評価エージェント、決定論的なルール、またはその両方が、メンテナの承認したリスク基準に照らして各マージリクエストを評価し、判断とその根拠を記録する必要があります。委任に対する説明責任は引き続きメンテナが負います。

リスク基準を満たすだけでは、マージリクエストはエージェントによる承認の対象にはなりません。レビューエージェントがマージリクエストを承認する前に、適格性を判定する仕組みは次の点も確認する必要があります。

- 作成者とソースプロジェクトが信頼境界の要件を満たしていること。
- リポジトリとマージリクエストが、割り当てられたリスク階層に必要な統制を満たしていること。
- 必要な能力を持つ独立したレビューエージェントが、変更の影響を受けるすべてのドメインを網羅していること。

この仕組みは、マージリクエストの現在のコミットについて、これらの確認結果を記録する必要があります。いずれかの確認に失敗した場合、または根拠が不足している場合は、独立した立場の人が変更を承認する必要があります。新しいコミットが追加されると、適格性の判断は無効になります。

作成者は、自分の変更に使用される評価基準、評価設定、レビューエージェントの設定を管理してはいけません。作成者は独立したレビューを指揮してはいけません。自分で書いた変更や、エージェントに指示して書かせた変更を自分で承認することは、誰にも認められません。

人間によるレビューや承認に関する既存の要件は変わりません。次の変更には、人間の承認が必要です。

- SOX または FedRAMP の統制対象となる変更。
- 社外のコミュニティからの貢献。
- 法律、規制、契約により、明示的な人間の承認が求められる変更。

判断に迷う場合は人間の承認を必須とし、Compliance チームに相談してください。

自動評価でこれらの要件を覆してはいけません。

リスク基準を定義するには、次を使用してください。

- [Crawl-Walk-Run フレームワーク](/handbook/eta/ai/strategy/guiding-principles/#the-crawl-walk-run-framework)。
- [AI アクションの権限階層](/handbook/eta/ai/strategy/guiding-principles/#permission-tiers-for-ai-actions)。
- [影響に応じて精査の程度を合わせる](/handbook/engineering/infrastructure-platforms/ai_usage_principles/#match-scrutiny-to-impact)ためのガイダンス。

メンテナは、プロジェクト内で次の事項を文書化し、承認する必要があります。

- どの変更をエージェントによる承認の対象とするかを決めるリスク基準。
- 変更の評価に使用する評価エージェント、決定論的なルール、またはその組み合わせ。
- 独立したレビューエージェントとその設定。
- 説明責任を負うメンテナ。
- 人間の承認を受けずにマージされた変更を、人間がレビューする期限。

各評価では、使用した基準、ルール、エージェント設定のバージョンを記録する必要があります。

評価エージェントとレビューエージェントは、保護されたデフォルトブランチから指示を読み込む必要があります。評価基準、決定論的なルール、エージェントの指示と設定、CODEOWNERS、承認ルールの変更は、人間が承認する必要があります。

あるエージェントが変更を書き、別のエージェントがそれを承認した場合、説明責任を負うメンテナは、文書化された期限内にマージ済みの変更をレビューし、その結果を記録する必要があります。

どのプロジェクトでもメンテナを少なくとも 2 人置くことをお勧めします。ほとんどのプロジェクトでは 3 人以上が望ましいです。一部のプロジェクトには専門分野ごとに別のメンテナがいます。たとえば、[メインの GitLab コードベース](https://gitlab.com/gitlab-org/gitlab)では、フロントエンド、バックエンド、データベースに別々のメンテナがいます。

優れたエンジニアは優れたレビュアーでもあることが多いものの、コードレビューはそれ自体が独立したスキルです。経験や役職にかかわらず、誰もが同じようにそのスキルを磨く機会に恵まれてきたわけではありません。また、優れたメンテナであるためには、既存の製品とコードベースを熟知していることが特に重要です。深く理解していれば、見落としがちな不整合やエッジケース、他の機能との分かりにくい相互作用にも気付けます。

レビュアーやメンテナになると、所属グループの枠を越えて責任を担うことになります。十分に役割を果たせるよう、業務量を調整しましょう。負担はプロジェクトによって異なるため、一律の計算方法はありません。燃え尽きを防ぎ、チームの余力にどのような影響が出るかをマネージャーにも理解してもらうため、必ずマネージャーと話し合ってください。

コードベースと製品全体の品質を守るため、メンテナになれるのは、現任のメンテナと同等のレビュースキルがあると十分に実証できた人だけです。

通常のレビュアーと同様に、メンテナは[チームページ](/handbook/company/team/)または [GitLab エンジニアリングプロジェクト](/handbook/engineering/projects/)のリストで確認できます。

### Senior+ メンテナ {#senior-maintainers}

Senior+ エンジニアの職務にはメンテナの役割が含まれます。ただし、[合理的配慮の手続き](/handbook/people-policies/inc-usa/#reasonable-accommodation)に沿ってマネージャーまたは Team Member Relations と相談した場合は例外です。製品の一部と見なされる[エンジニアリングプロジェクト](/handbook/engineering/projects/)であれば、自ら貢献し、積極的にレビューしてきたプロジェクトをどれでも選べます。2022 年 8 月 1 日以降、メンテナになる時期の目安は次のとおりです。

| 対象 | メンテナになる時期の目安 |
| ----------- | --------- |
| Intermediate Engineers | メンテナになるかどうかは任意です。 |
| 在籍中の Senior+ Engineer | まだメンテナになっていない方には、チームの生産性と意欲を高めるため、トレイニープログラムの修了をお勧めします。修了時期の目安は設けていません。 |
| 新規採用の Senior+ | オンボーディング中にトレイニーメンテナになるよう依頼します。オンボーディングの完了から 12 ヶ月以内にメンテナになることを期待しています。 |
| Senior への昇進 | Senior に昇進するエンジニアには、昇進前にメンテナになっていることを期待しています。 |

[コードオーナー](#code-owner-approvals)として変更を承認する資格が[リスクベースのレビュー](#risk-based-review)のもとですべてのエンジニアに広がると、変更を承認する資格を得る主な手段は、メンテナになることではなくなります。それに合わせて、これらの期待事項、[メンテナになるためのプロセス](#how-to-become-a-project-maintainer)、[メンテナ比率](#maintainer-ratios)の目標を見直します。それまでは、ここに記載されている内容が適用されます。

### レビュアー／メンテナと知り合う {#meeting-the-reviewermaintainer}

コードをレビューする相手と顔見知りだと、やり取りが楽になります。コーヒーチャットなどの機会にレビュアーと知り合い、打ち解けておくと、その後のやり取りがスムーズになります。

### プロジェクトメンテナになる方法 {#how-to-become-a-project-maintainer}

**ここで説明するのは、特にバックエンド、フロントエンド、データベースのメンテナに適用する手順です。ドキュメントなど他の分野については、後述の個別の手順が適用される場合があります。**

メンテナを目指すなら、まずプロジェクトに貢献しましょう。トレイニーメンテナになる前に、機能開発や保守で少なくとも数件の貢献をしておくことをお勧めします。そのプロジェクトならではのドメインや設計を理解できるよう、十分に複雑な作業に取り組んでください。

#### メンテナになるための進捗確認とメンターによる支援 {#maintainership-check-ins-and-mentorship}

メンテナを目指すレビュアーは、1-on-1 などの機会にマネージャーやメンターと定期的に進捗を確認し、最近行った詳しいレビューを振り返りましょう。自分のレビューについて別の視点から意見をもらうために、[メンテナの中からメンターを探す](#reviewer-mentorship-program)こともお勧めします。「メンテナを任せられる根拠を示せれば、いつでもメンテナになれる」と考えてみてください。

[このテンプレート](https://gitlab.com/gitlab-com/www-gitlab-com/-/tree/master/.gitlab/issue_templates/trainee-maintainer.md)を使って **トレイニーメンテナ Issue** を作成し、後で推薦のマージリクエストに使う事例を蓄積しておくこともできます。

#### レビュアー向けのマージリクエストフィードバック {#merge-request-feedback-for-reviewers}

レビュアーはレビューを終えるたびに、そのマージリクエストをマージしてよいと判断した理由をコメントに書きましょう。メンテナはその理由を確認し、同意する場合は、マージの妨げにならない追加の指摘があっても、コメントに 👍 のリアクションを付けてください。最初のレビューで見落とされた、マージ前に解決すべき問題があれば、コメントで指摘してください。

#### メンテナへの推薦手順 {#maintainership-nomination-process}

マネージャーやメンターは、レビュアーをメンテナに追加するマージリクエストをいつでも作成できます。マージリクエストには、マネージャーやメンターが推薦の理由を記載してください。レビュアー本人がいつでも作成して構いません。記載内容や手順の参考になる[マージリクエストテンプレート](https://gitlab.com/gitlab-com/www-gitlab-com/-/tree/master/.gitlab/merge_request_templates)があります。

#### メンテナへの推薦の前提条件 {#pre-requisites-for-maintainership}

マージリクエストを作成する前に、作成者は次のことを確認しましょう。

1. レビュアーが最近レビューしたマージリクエストを数件選び、マージしてよいと判断した理由を確認する。
1. 少なくとも 2 人のメンテナに個別に連絡し、レビュアーについて非公開でフィードバックを求める。誰に聞くのがよいか、レビュアー本人から提案があるかもしれません。

#### メンテナへの推薦についてフィードバックを依頼する {#request-maintainership-feedback}

マージする前に、マネージャーやメンターは次の手順を踏みましょう。

1. 該当する専門分野のメンテナをメンションし、マネージャーやメンターに直接フィードバックを伝えるよう依頼する。特に、否定的なフィードバックはマージリクエストに書かず、マネージャーやメンターに非公開で伝えるよう強調してください。これは、否定的なフィードバックは 1 対 1 で伝えるというコラボレーションのバリューに沿った対応です。詳しくは[否定的なフィードバックの扱い方](#managing-negative-feedback)を参照してください。
1. マージリクエストを 1 週間オープンのままにし、メンテナがマネージャー／メンターにフィードバックを提供する時間を与える。
1. 既存のメンテナから少なくとも 2 件の承認を得る。

##### 否定的なフィードバックの扱い方 {#managing-negative-feedback}

**マネージャーやメンターが、レビュアーにメンテナを任せるのはまだ早いという意見を非公開で受け取った場合**

1. マネージャーやメンターは指摘された懸念点を確認し、マージリクエストをクローズするほど重大かどうかを判断します。
1. マネージャーやメンターは、レビュアーに改善すべき点があるとコメントして、マージリクエストをクローズすることもできます。フィードバックの内容は非公開のままにします。
1. マネージャーやメンターは、レビュアーと 1 対 1 で話し、フィードバックを直接伝えます。そうすれば、レビュアーは次にメンテナに推薦されるまでに指摘された点を改善できます。マネージャーやメンターはできるだけ早くフィードバックを求め、受け取るのが望ましいです。

メンテナを任せられるかどうかで意見が分かれた場合

現任のメンテナがトレイニーメンテナの準備状況や適性に疑問を示したときは、マネージャーやメンターはその懸念を理解するよう努めましょう。1 人の反対意見を理由に、すでに得た承認を覆すべきかどうかは、次の指針に沿って判断してください。

1. 他のバリューに沿って、メンテナは個人的な感情や偏見を理由に懸念を示すことを避けましょう。
1. メンテナの懸念は[メンテナの責任](https://docs.gitlab.com/ee/development/code_review.html#the-responsibility-of-the-maintainer)に即している必要があります。
1. メンテナの懸念には、次のような事実の裏付けがあることが望ましいです。
1. トレイニーメンテナが繰り返し[標準的な手順に沿った MR レビュー](https://docs.gitlab.com/ee/development/code_review.html#reviewing-a-merge-request)を怠っている、または
1. トレイニーメンテナが繰り返し[コード品質と基準](/handbook/engineering/development/principles/#code-quality-and-standards)を守る責任を果たしていない。トレーニング中に単発のミスが起こることは想定されています。

判断材料を増やすため、マネージャーは現任のメンテナ 2 人に個別に連絡し、非公開で意見を聞きましょう。その際、フィードバックに関する個人情報は共有しないでください。トレイニーメンテナの準備状況に最終的な責任を負い、メンテナの職責を任せるかどうかを決めるのはマネージャーです。

#### メンテナ就任の承認 {#maintainership-approval}

マージ後、マネージャーは次の対応を行いましょう。

1. [エンジニアリングコミュニケーションハンドブックの Slack セクション](/handbook/engineering/workflow/engineering-comms/#slack)にリストされている該当チャンネル、および `#backend_maintainers`/`#frontend_maintainers` および `#backend`/`#frontend` でこの変更を発表する。
1. **Engineering Week-in-Review ドキュメント** に最新情報を投稿する。議題は社内限定です。Google Drive で「Engineering Week-in-Review」を検索してください。

### 承認済みプロジェクトメンテナの追加ステップ {#additional-steps-for-approved-project-maintainers}

次のプロジェクトでメンテナを目指すレビュアーは、[プロジェクトメンテナになる方法](#how-to-become-a-project-maintainer)の手順に加え、プロジェクトごとに記載した作業を行ってください。

#### `gitlab-rails` のプロジェクトメンテナになる手順 {#project-maintainer-process-for--gitlab-rails}

- Backend Maintainers の場合は、`@gitlab-org/maintainers/rails-backend` にメンションしてください
  - Backend Maintainers は [Rails コアフレームワーク gem](https://docs.gitlab.com/development/feature_categorization/#rails-platform-feature-category)を担当します。
    gem のアップグレードに伴うアプリケーションの更新や、これらの gem に関連して GitLab の安定性と可用性を保つための作業が必要になることもあります。
- Frontend Maintainers の場合は、`@gitlab-org/maintainers/rails-frontend` にメンションしてください

#### `gitlab-database` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-database}

- [データベースレビュープロセス](https://docs.gitlab.com/ee/development/database_review.html)に慣れる。
- [マイグレーションヘルパー](https://gitlab.com/gitlab-org/gitlab/blob/master/lib/gitlab/database/migration_helpers.rb)に慣れ、既存のマイグレーションでの使い方を確認する。
- [データベースガイド](https://docs.gitlab.com/ee/development/database/index.html)のベストプラクティスに慣れる。
- [EXPLAIN プランの理解](https://docs.gitlab.com/ee/development/database/understanding_explain_plans.html)を読む。
- [`@gl-database`](https://gitlab.com/groups/gl-database/-/group_members)グループに追加してもらい、グループへの @ メンションに応答する（グループのいずれかのメンテナに連絡して追加してもらう）。グループメンションに対して gitlab.com で TODO を受け取ります。
- `AllFeaturesUser` 権限がまだない場合は、[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new)を作成し、[database lab/postgres.ai への `psql`/`AllFeaturesUser` アクセス](https://docs.gitlab.com/ee/development/database/database_lab.html#access-database-lab-engine)を申請する。

ヒント:

- `~"database::reviewed"` ラベルを自分で付けたレビューだけを表示するダッシュボードが必要な場合は、database group manager に依頼してください。

#### `gitlab-components` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-components}

[`gitlab-components`](https://gitlab.com/components)

- [CI/CD コンポーネントを作成するためのドキュメントとベストプラクティス](https://docs.gitlab.com/ee/ci/components/)をレビューする。
- [GitLab がメンテナンスするコンポーネントに関するドキュメント](https://docs.gitlab.com/ee/development/cicd/components/)に慣れる。
- 開発プロセスに慣れるため、1 つ以上のコンポーネントを開発する。
- 自分を CI/CD コンポーネントのメンテナに追加するマージリクエストを作成し、マネージャーに割り当てる。自分が開発した CI/CD コンポーネントの参照先を必ず記載してください。（[MR の例](https://gitlab.com/gitlab-com/www-gitlab-com/-/merge_requests/132498)を参照）
- MR で現任のメンテナ（`@gitlab-org/maintainers/ci-components`）をメンションし、レビューとフィードバックを依頼する。
- MR をマージするため、既存のメンテナから少なくとも 2 件の承認を得る。

承認後、MR をマージするメンテナは次の作業を行います。

- 新しく承認されたメンテナを CI コンポーネントメンテナグループ（`@gitlab-org/maintainers/ci-components`）に追加する。
- [`#ci_components_maintainers`](https://gitlab.slack.com/archives/C06AQBJETRR)で発表し、*Engineering Week-in-Review ドキュメント* に最新情報を投稿する。

#### `design.gitlab.com` または `gitlab-svgs` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-designgitlabcom-or-gitlab-svgs}

[`design.gitlab.com`](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com)または [`gitlab-svgs`](https://gitlab.com/gitlab-org/gitlab-svgs)

- [Pajamas におけるメンテナの役割](/handbook/upstream-studios/design-expression/design-system/design-review/#maintainer)を理解する。
- すべてのデザイナーは [`gitlab-design`](https://gitlab.com/gitlab-org/gitlab-design)プロジェクトのメンテナです。`gitlab` および `gitlab-ui` プロジェクトの UI（`.scss`）のメンテナになることに関心がある場合は、[エンジニアリングレビューワークフロー](/handbook/engineering/workflow/code-review)に従ってください。
- さまざまな種類の MR を十分な数だけレビューできるよう、自分で機会を確保してください。例えば、Slack の `#upstream-studios` や `#g_pajamas-design-system` チャンネルで、レビューを担当できる MR がないかチームに尋ねても構いません。トレーニングに必要な数の MR を担当できない場合は、自分で積極的に Pajamas の改善に取り組みましょう。製品全体を理解し、質の高い貢献ができることを示せるので、トレーニングも進めやすくなります。メンテナにも相談できます。
- レビューでは、レビュアーとメンテナの両方の責任を果たすことを目指しましょう。Design Maintainers は、使いやすさに影響する MR、既存のユーザー体験に改善を加える MR、デザインのガイドラインや標準、パターンを適用する MR を重点的にレビューしましょう。承認は、マージしてよいと判断したことを意味します。
- メンテナになった後も、自分の専門外のことは引き続きその分野に詳しい人を頼る必要があります。MR の説明欄には、メンテナにふさわしい成果を挙げた取り組みを強調し、今後も磨きたいスキルを記載して、この Issue へのリンクを追加してください（[例](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/merge_requests/2395)）。

#### `gitlab-quality` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-quality}

[`gitlab-quality`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/qa)

- メンテナになりたい Quality プロジェクトを次の中から選ぶ。
  - [`GitLab (/qa)`](https://gitlab.com/gitlab-org/gitlab/-/tree/master/qa)
  - [`GitLab-QA`](https://gitlab.com/gitlab-org/gitlab-qa)
  - [`GitLab Triage`](https://gitlab.com/gitlab-org/gitlab-triage/)
  - [`Triage Ops`](https://gitlab.com/gitlab-org/quality/triage-ops/)
  - [`GitLab CustomersDot (/qa)`](https://gitlab.com/gitlab-org/customers-gitlab-com/-/tree/staging/qa/)
  - [`GitLab Environment Toolkit (GET)`](https://gitlab.com/gitlab-org/gitlab-environment-toolkit)
  - [`GitLab Performance Tool (GPT)`](https://gitlab.com/gitlab-org/quality/performance)

#### `gitlab-secure-analyzers` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-secure-analyzers}

[`gitlab-secure-analyzers`](https://gitlab.com/gitlab-org/security-products/analyzers)

- [Secure Team の標準とスタイルガイドライン](https://docs.gitlab.com/ee/development/go_guide/#secure-team-standards-and-style-guidelines)を理解する。
- [Secure リリースプロセス](https://docs.gitlab.com/ee/development/sec/analyzer_development_guide.html#versioning-and-release-process)を理解する。
- [Secure QA プロセス](/handbook/engineering/development/sec/security-factory/qa_process/)を理解する。

#### `gitlab-elasticsearch-indexer` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-elasticsearch-indexer}

[`gitlab-elasticsearch-indexer`](https://gitlab.com/gitlab-org/gitlab-elasticsearch-indexer)

- [`golang` トレーニング](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/.gitlab/issue_templates/golang_training.md)を完了する。
- [GitLab Elasticsearch Indexer の開発とリリース](https://gitlab.com/gitlab-org/gitlab-elasticsearch-indexer/-/blob/main/PROCESS.md)プロセスをレビューする。
- `#g_global_search` Slack チャンネルに参加する。
- プロジェクトに慣れるため、Issue に取り組む。
- *任意:* [現任のメンテナ](https://gitlab.com/gitlab-org/gitlab-elasticsearch-indexer/-/project_members?with_inherited_permissions=exclude)に連絡し、[メンテナになるための支援](#how-to-become-a-project-maintainer)を依頼する。

#### `gitlab-advanced-search-migration` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-advanced-search-migration}

- [高度な検索マイグレーションレビュープロセス](https://docs.gitlab.com/ee/development/search/advanced_search_migration_review.html)に慣れる。
- [高度な検索マイグレーションヘルパー](https://docs.gitlab.com/development/search/advanced_search_migration_styleguide/#migration-helpers)の動作を理解し、既存のマイグレーションでの使い方を確認する。
- [高度な検索マイグレーションスタイルガイド](https://docs.gitlab.com/ee/development/search/advanced_search_migration_styleguide.html)を理解し、[既存のマイグレーション](https://gitlab.com/gitlab-org/gitlab/-/tree/master/ee/elastic/migrate)での適用例を確認する。
- `#g_global_search` Slack チャンネルに参加する。
- 任意で、現任のメンテナに連絡し、メンテナになるための支援を依頼する。

#### `customers-gitlab-com` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-customers-gitlab-com}

[`customers-gitlab-com`](https://gitlab.com/gitlab-org/customers-gitlab-com)

- [標準とスタイルガイドライン](https://docs.gitlab.com/ee/development/development_processes.html)を理解する。
- Fulfillment システムで使われている[ソフトウェアアーキテクチャ](https://gitlab.com/gitlab-org/customers-gitlab-com/-/tree/main/doc/architecture)を理解する。
- [CustomersDot ドキュメント](https://gitlab.com/gitlab-org/customers-gitlab-com/-/blob/main/doc/index.md)を読み通す。
- Issue に貢献し、プロジェクトに慣れる。
- レビューに参加し、ドメインの専門知識があり、レビュアーの責任を一貫して果たせることを示す。

#### `gitlab-secure-license-db` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-secure-license-db}

[`gitlab-secure-license-db`](https://gitlab.com/gitlab-org/security-products/license-db)

- [GitLab Go の標準とスタイルガイドライン](https://docs.gitlab.com/ee/development/go_guide/)に慣れる。
- Go の経験がない場合は、[Golang トレーニング Issue](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/.gitlab/issue_templates/golang_training.md)を完了する。
- [External License DB のアーキテクチャとリポジトリウォークスルー](https://www.youtube.com/watch?v=5b5QNJNwoJ8)を見る
- [LicenseDB のフルスタック開発ガイドライン](https://gitlab.com/gitlab-org/security-products/license-db/deployment/-/blob/main/docs/fullstack_development.md)をレビューする。
- コンポーネントに新しい変更をリリースして[デプロイする](https://gitlab.com/gitlab-org/security-products/license-db/deployment/-/merge_requests/162)方法を理解する。
- [スケジュールされたパイプライン](https://gitlab.com/gitlab-org/security-products/license-db/deployment/-/pipeline_schedules)が、デプロイメントプロジェクトでどう使われるかを理解する。
- `license-db` 名前空間内の特定のプロジェクトに対して、合計 3 件のマージリクエストを作成またはレビューする。メンテナの権限はプロジェクトごとに付与されます。

#### `gitlab-chart` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-chart}

[`gitlab-chart`](https://gitlab.com/gitlab-org/charts/gitlab)

- [Build のマージリクエストワークフロー](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/merge_requests/#workflow)に慣れる
- GitLab Helm チャートの[アーキテクチャ](https://docs.gitlab.com/charts/architecture/index.html)と[スタイルガイド](https://docs.gitlab.com/charts/development/style_guide.html)に慣れる。
- [GitLab Operator と GitLab Helm チャート](https://docs.gitlab.com/operator/developer/charts_dependency.html)の関係を理解する。
- Issue に貢献し、マージリクエストをレビューする。
- [GitLab Helm チャートが rspec を使ってどうテストされているか](https://docs.gitlab.com/charts/development/rspec.html)を理解する。

#### `gitlab-operator` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-gitlab-operator}

[`gitlab-operator`](https://gitlab.com/gitlab-org/cloud-native/gitlab-operator)

- [Build のマージリクエストワークフロー](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/merge_requests/#workflow)に慣れる
- [GitLab Go の標準とスタイルガイドライン](https://docs.gitlab.com/ee/development/go_guide/)に慣れる。
- [カスタムリソースとコントローラー](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/)の動作を理解する。
- 次のライブラリとツールに慣れる:
  - [operator-sdk](https://sdk.operatorframework.io/docs/overview/)
  - [controller-runtime](https://pkg.go.dev/sigs.k8s.io/controller-runtime)
  - [Operator Lifecycle Manager](https://olm.operatorframework.io/docs/)
  - [envtest](https://book.kubebuilder.io/reference/envtest.html)
- Issue に貢献し、マージリクエストをレビューする。
- [GitLab Operator と GitLab Helm チャート](https://docs.gitlab.com/operator/developer/charts_dependency.html)の関係を理解する。

#### `ai-gateway` のプロジェクトメンテナになる手順 {#project-maintainer-process-for-ai-gateway}

[`ai-gateway`](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist)

- [ソフトウェアアーキテクチャ](/handbook/engineering/architecture/design-documents/ai_gateway/)を理解する。
- [ローカル開発用に GitLab Duo をセットアップ](https://docs.gitlab.com/ee/development/ai_features/#instructions-for-setting-up-gitlab-duo-features-in-the-local-development-environment)する。
- [メンテナシップのドキュメント](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/blob/main/docs/maintainership.md)を読み、そこに記載された手順に従ってメンテナになる。

#### メンテナになるための学習 {#learning-to-be-a-maintainer}

マネージャーは、いつでも任意のレビュアーをメンテナに推薦できます。メンテナを目指すレビュアーは、レビューのたびに次の基本手順を踏みましょう。メンテナの視点を身につけ、メンテナからのフィードバックを学びに生かすためです。

マージリクエストを作成し、[チームメンバー情報の自分の項目](https://gitlab.com/gitlab-com/www-gitlab-com/-/tree/master/data/team_members/person)で `project-name: trainee_maintainer` とロールを記載します。MR をマネージャーに割り当て、マージを依頼します。

`gitlab` プロジェクトにはバックエンド、データベース、フロントエンドのレビュアーロールがなく、`ai-gateway` プロジェクトには `reviewer` ロールがありません。これらのプロジェクトでは、トレイニーメンテナのロールを追加し、`trainee_maintainer_since` に当日の日付を記入してください。記入例は[チームメンバーデータの README](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/team_members/person/README.md#trainee-maintainer-since)にあります。メンテナになるときは、同じマージリクエストでそのロールの日付を削除してください。対応するロールのない日付が残っていると、チームデータのリントチェックが失敗するためです。

レビューを終えたら、毎回、そのマージリクエストをマージしてよいと判断した理由をまとめましょう。

コメントの例

> いいですね！この MR で Issue は解決できると思います。コード変更の影響範囲が比較的限られているので、安全そうです。
>
> LGTM！この MR は良いイテレーションだと思います。フィーチャーフラグで制御しているので、リスクも低いです。

メンテナは、レビュアーの判断に同意する場合はコメントに 👍 を付けましょう。レビュアーが気付くべきだったと思う点を追加で指摘した場合は、マージ時にレビュアーをメンションし、コメントを知らせてください。

進捗を記録しておくと役立つと感じるレビュアーもいます。必須ではありませんが、実際に使われている方法をいくつか紹介します。

- 自分のレビューとメンテナからのフィードバックをすべて 1 つの Issue にまとめる。こうした Issue の管理に役立つツールもあります。
  - https://gitlab.com/nolith/review-tanuki
  - https://gitlab.com/caalberts/review-tanuki
  - https://gitlab.com/arturoherrero/trainee
  - https://gitlab.com/knejad/gitlab-career-development#mr-reviews
- メンテナからフィードバックを受け取ったすべての MR に絵文字でマークして、簡単に検索できるようにする。

#### メンテナになった後 {#after-becoming-a-maintainer}

メンテナになったら、次の手順で業務に必要な権限を申請してください。

- Slack の `#frontend_maintainers`、`#backend_maintainers` など、所属グループのメンテナ用チャンネルに参加する。
- メンテナ専用のミーティングがある場合は、同じグループのメンテナに招待してもらう。
- 所属する GitLab メンテナグループ（[frontend](https://gitlab.com/gitlab-org/maintainers/frontend)、[backend](https://gitlab.com/gitlab-org/maintainers/rails-backend)、または [database](https://gitlab.com/gitlab-org/maintainers/database)）へのアクセスを申請する。
- [Single Person Access Request](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new?issuable_template=Individual_Bulk_Access_Request) Issue テンプレートを使用して、メンテナとして活動するプロジェクトでメンテナ権限を申請する。Issue を作成したら、別のメンテナにこれらの権限を付与してもらうよう依頼する。

### レビュアーメンターシッププログラム {#reviewer-mentorship-program}

新しいメンテナの育成とオンボーディングは重要です。Engineering チームの拡大とともに MR が急増すると、メンテナ 1 人あたりのレビュー件数がすぐに対応しきれないほど増えてしまいます。

[最近の調査](https://gitlab.com/gitlab-com/www-gitlab-com/-/issues/8504)から、メンテナの育成が進まない主な要因として次の点が分かりました。

- レビュアー自身がメンテナになる準備がどの程度できていると考え、自信を持てているか
- 十分な件数の MR をレビューできるか
- コードベースの幅広い領域にわたる多様な MR をレビューできるか

#### プログラムの仕組み {#structure}

1. 参加は、メンテナとレビュアーの両方にとって任意です。
1. メンテナは、一度に最大 4 人のレビュアーを直接メンタリングできます。
1. メンター／レビュアーの割り当ては [maintainer_mentorship.yml](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/maintainer_mentorship.yml)ファイル内で調整されます。
1. 新しいレビュアーは、[maintainer_mentorship.yml](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/maintainer_mentorship.yml)で空きのある既存メンテナを探し、メンテナに直接連絡する必要があります。
1. 6 週間ごとに、メンテナは各レビュアーとチェックインします。これは非同期またはコーヒーチャットで行えます。
1. チェックインでは、MR をレビューし、質問に答え、疑問を解消し、プログラムの修了に向けてどこまで準備が進んだかを確認します。
1. メンターによる指導は最長 12 ヶ月です。レビュアーには、その期間内に修了の準備を整えることが期待されます。
1. レビュアーが修了したら、達成を祝い、新たな質問に答えるために、少なくともあと 1 回はチェックインの機会を設けましょう。
1. 新しい受講者を受け入れられるように、修了したレビュアーを [maintainer_mentorship.yml](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/maintainer_mentorship.yml)ファイルから必ず削除してください。

#### 利点 {#benefits}

1. メンテナが指導力を磨き、伸ばせます。
1. レビュアーが苦手な分野のスキルを磨く機会を定期的に得られます。
1. レビュアーとメンテナのつながりが強まります。
1. メンテナから直接指導を受けることで、GitLab のコードベースに責任を持つための実力と自信が育つはずです。

##### レビュアー／メンテナの役割を離れる {#transitioning-away-from-being-a-reviewermaintainer}

マネージャーと相談した結果、レビュアーやメンテナの役割を離れたいと考えたり、離れる必要が生じたりすることがあります。どんな事情であれ、まったく問題ありません！責任や業務量は変わり、プロジェクトも進化します。だからこそ、その時々で最も重要なことに時間を使いましょう。役割の変更を正式に反映し、[reviewer roulette](https://docs.gitlab.com/ee/development/code_review.html#reviewer-roulette)の対象から外れるには、次の手順を踏んでください。

1. YAML ファイルを更新する方法については [Team Member Database](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/doc/team_database.md)ドキュメントを参照してください。
1. 新しい MR を作成し、MR をマネージャーにアサインします。

##### レビュアー／メンテナへの復帰 {#returning-to-become-a-reviewermaintainer}

レビュアーやメンテナの役割をしばらく離れた後、復帰を希望することもあるでしょう。正式に申請するには、[プロジェクトメンテナになる方法](#how-to-become-a-project-maintainer)を参照し、進捗を追跡する Issue とマージリクエストを作成してください。経緯が分かるよう、以前の追跡用 Issue とマージリクエストも参照してください。通常は手続きを短縮できるので、新しいマージリクエストはマネージャーに割り当て、すぐにレビューを依頼しましょう。

### 小規模プロジェクトでメンテナになる手順 {#maintainership-process-for-smaller-projects}

**特定のグループに属するプロジェクトや、社内のコントリビューターが 10 人未満のプロジェクトで、メンテナになる手順を定めて文書化するために使える汎用テンプレートです。**

メンテナが不足しているプロジェクトでは、次のガイドラインをメンテナの育成に活用できます。

- すべてのチームメンバーは [Engineering Development の役割](/job-description-library/engineering/development/)を参照し、レビュアーまたはメンテナになるべきです。
- [プロジェクトメンテナになる方法](#how-to-become-a-project-maintainer)の下に、そのプロジェクトでメンテナになるための手順を追加する。[軽量テンプレート](#maintainer-process-template)が提供されています。
- MR レビュアーを特定するために、プロジェクト内で [`simple_roulette`](https://gitlab.com/gitlab-org/ruby/gems/gitlab-dangerfiles/-/tree/master#simple_roulette)を使用して Danger Review を有効にする。
- メンテナ候補になるために必要なマージリクエストのレビュー件数を減らす。
- プロジェクトでの作業も、メンテナになるための実績に含める。
- 手続きを早く進めるため、メンテナにメンターを務めてもらうことを必須とする。
- 過去のレビューから練習用の MR をいくつか選ぶ。各 MR のコピーをクローズした状態で作成し、プロジェクトのメンテナになる手順にリンクを記載する。
- プロジェクト固有の開発ガイドラインがまだなければ、作成を検討する。
- プロジェクトメンテナになる方法を、プロジェクトの README に追加する。

#### 小規模プロジェクトでメンテナのオンボーディングを短縮する {#accelerated-maintainer-onboarding-for-smaller-projects}

メンテナが少ない小規模なプロジェクトでは、オンボーディングの短縮が役立ちます。小規模プロジェクトでは機能開発の機会や MR の数が限られるため、メインの GitLab プロジェクトでメンテナになる場合よりも手順を簡略化しています。各プロジェクトの事情に合わせて手順を変更できます。

オンボーディングは次の手順で進めます。

- メンテナになるための基準と、新しいメンテナのオンボーディング手順を決め、例えば次のように Issue に記載する。
  - 対象エンジニア: TypeScript で作業したいすべての人。
  - トレーニングは、録画したコード解説と対話形式のペア作業。
  - メンテナになるかどうかは、トレーニング後にコードベースの理解にどれだけ自信が持てるかを基に本人が判断。
- 1 つの機能を最初から最後までペアプログラミングで実装し、知識を共有する。現任のプロジェクトメンテナが複数回にわたりメンテナ候補とペアを組み、指導します。VS Code 拡張機能で試行した際には、4 週間にわたって 1 時間のセッションを 4 回開き、VS Code のコマンドの 1 つについて実装を変更しました。
- メンテナ候補とコード解説やペア作業の日程を調整する。コードベース全体を理解するために必要な時間と回数を決めます。
- 試行時には、メンテナ候補がそれぞれ X 件の MR をレビューする案も検討しましたが、プロジェクトに十分な数の MR がありませんでした。
- 手順を決めたら、メンテナ候補にフィードバックを求める。コード解説、ペア作業、その他の教材を別の形で組み合わせたいという希望があるかもしれません。

この手順でオンボーディングを進めると、コードベースとプロジェクトのビジネスロジックを十分に理解したメンテナを効率よく育成できます。実例は [GitLab VS Code Extension](https://gitlab.com/gitlab-org/gitlab-vscode-extension/-/issues/656)プロジェクトで見られます。

#### メンテナになる手順のテンプレート {#maintainer-process-template}

プロジェクトでメンテナになるための要件を定める際は、この簡易テンプレートをたたき台にしてください。

- プロジェクトのドメインとガイドラインに慣れるため、Issue に取り組む。
- メインの GitLab プロジェクトで使われていないプログラミング言語の場合は、プロジェクト固有の言語トレーニングを完了する（例: [golang トレーニング](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/.gitlab/issue_templates/golang_training.md)）。
- プロジェクト固有のリリースプロセス（存在する場合）をレビューする。
- `[project or team]` Slack チャンネルに参加する。
- マージリクエストを作成し、[チームメンバー情報の自分の項目](https://gitlab.com/gitlab-com/www-gitlab-com/-/tree/master/data/team_members/person)で `project-name: trainee_maintainer` とロールを記載する。MR をマネージャーに割り当て、マージを依頼します。開始日を `trainee_maintainer_since` に記入することもできます。[チームメンバーデータの README](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/team_members/person/README.md#trainee-maintainer-since)に記入例があります。
- *任意:* 練習用の MR があれば、模擬レビューを行う。
- *任意:* MR のピアレビューを行う。
- *任意:* 現任のメンテナに連絡し、[メンテナになるための支援](/handbook/engineering/workflow/code-review/#reviewer-mentorship-program)を依頼する。

### メンテナ比率 {#maintainer-ratios}

私たちは、フロントエンドとバックエンドの両方で、メンテナ 1 人あたりのエンジニア数を 6 人未満に保つことを目指しています。この目標はメンテナが主な承認者である間は適用され、コードオーナーとして変更を承認する資格がすべてのエンジニアに広がるのに合わせて見直します。比率は Engineer : Maintainer Ratio ダッシュボードで追跡しています。

https://10az.online.tableau.com/t/gitlab/views/DraftEngineerMaintainerRatio/EngineerMaintainerRatio_1

### 必要なメンテナ数 {#maintainer-demand}

必要なメンテナ数は、Maintainership Demand ダッシュボードで把握できます。月、プロジェクト、技術別に絞り込めます。

https://10az.online.tableau.com/#/site/gitlab/views/MaintainershipDemand/MaintainershipDemand?:iid=1

#### このダッシュボードについて {#about-this-dashboard}

指標の定義

- Incoming Merge Requests - 作成者を問わず、新たに作成されたマージリクエストの総数。
- Average Availability - メンテナがレビューを受け付けている時間の割合の平均。多忙、不在、休暇、対応件数の上限に達している期間は受付時間に含めません。
- Total Maintainers - `team.yml` で `maintainer` が指定されたエンジニアの数
- Available Maintainers - Total Maintainers × Average Availability
- Monthly Review Target - メンテナ 1 人がその月に担当すると想定されるレビュー件数に基づく目標。領域ごとに個別の目標を設定することも、Incoming Merge Requests に応じて共通の基準を適用することもできます。詳しくは[月間レビュー件数の目標](#monthly-review-targets)を参照してください。
- Target Maintainer Counts - メンテナ数の月別目標。その月の対象領域の Incoming Merge Requests、現在の Total Maintainers、Average Availability に基づいて毎月変わります。
- Minimum Maintainers Required - 新規マージリクエストに対応するのに最低限必要な、レビューを受け付けられるメンテナの人数。
- Maintainers Needed - レビューを受け付けられるメンテナが、最低必要人数にあと何人足りないかを示す数値。
- Technology Group - データベース、バックエンド、フロントエンド、CI Templates、Workhorse など、メンテナに特定の専門分野があるプロジェクト用

グラフの見方

- Available Maintainers VS Need - メンテナの目標人数、総数、レビューに対応できる人数の概要。
- Projects where maintainers are needed - 前月のデータから、レビューに対応できるメンテナを増やす必要があると予測される領域の一覧。
- Project/Area Maintainership Health - メンテナが最低必要人数に満たないプロジェクト（GitLab）または領域（バックエンド）の割合の推移。
- Unhealthy Core Areas of Maintainership Health - メンテナが最低必要人数に満たず、かつ月間の新規マージリクエストが 100 件を超えるプロジェクト（GitLab）または領域（バックエンド）の割合の推移。
- Part of Product Repos - Full Data - 上記のすべての指標をプロジェクト別、領域別、月別に示すグラフ。

#### 月間レビュー件数の目標 {#monthly-review-targets}

レビューに対応できるメンテナの数（前述）と、メンテナ 1 人が 1 ヶ月に無理なく担当できるレビュー件数から目標を算出します。一部の領域では、[個別の分析 Issue](https://gitlab.com/groups/gitlab-com/-/epics/1817)で妥当な件数を決め、Sisense の「maintainer_custom_targets」スニペットに個別目標として設定しています。その他のプロジェクトには、新規マージリクエストの件数に応じた共通の目標を適用します。以下は分析 Issue に基づく最初のイテレーションでの数値です。分析では、レビュー需要の少ないプロジェクトほどメンテナが少なく、1 人あたりの月間レビュー件数が多くなりました。逆に、需要の多いプロジェクトほどメンテナが多く、1 人あたりの月間レビュー件数は少なくなりました。

- 標準の目標はメンテナ 1 人あたり月 5 件
- 対象領域の月間マージリクエスト数が 10 件を超える場合は、メンテナ 1 人あたり月 10 件
- 対象領域の月間マージリクエスト数が 500 件を超える場合は、メンテナ 1 人あたり月 40 件
- 対象領域の月間マージリクエスト数が 1000 件を超える場合は、メンテナ 1 人あたり月 16 件
- 対象領域の月間マージリクエスト数が 1500 件を超える場合は、メンテナ 1 人あたり月 20 件

Sisense の `maintainer_custom_targets` スニペットを使って、領域ごとに個別の目標を追加する手順は次のとおりです。

- Sisense で、Snippets > `maintainer_custom_targets` を開きます。
- プロジェクト名を条件に新しい `CASE/WHEN` 文を追加します。必要に応じて技術グループも条件に含めます。
- そのプロジェクトで無理なく担当できる件数を基に、1 人あたりの理想的な月間レビュー件数を設定します。

#### 注意点 {#caveats}

- **メンテナの総数が 0 と表示される場合があります** - メンテナの総数は reviewer roulette を使って算出しています。Sisense からプロジェクトのメンバー情報を参照できず、実際には活動していないメンテナやオーナーがいるプロジェクトも多いためです。メンテナがいるのに 0 と表示される原因として、表示されているプロジェクト名が reviewer roulette 用の `team.yml` に記載された名前と一致しない場合や、プロジェクトで reviewer roulette を使っていない場合が考えられます。いずれの場合も、プロジェクトで reviewer roulette を使えるように正しく設定する必要があります。また、`team.yml` はプロジェクトや領域の要件に合わせる必要があります。例えば、どのメンテナにもレビューを依頼できるプロジェクトでは、`team.yml` に `maintainer` と指定しましょう。専門分野ごとにレビューを分担する場合は、`team.yml` に `maintainer [SPECIALTY]` と指定する必要があります。マージリクエストにも専門分野に応じたラベルを付けましょう。

### メンテナとレビュアーの対応状況 {#maintainerreviewer-availability}

レビューの負担を適切に保ちながら MR を速やかにレビューできるよう、各タイムゾーンで十分な数のレビュアーとメンテナの確保を目指しています。対応状況は [Reviewer/Maintainer Availability and Capacity ダッシュボード](https://10az.online.tableau.com/#/site/gitlab/views/ReviewermaintainerAvailabilityandCapacity/Reviewermaintaineravailabilityandcapacity?:iid=1)で追跡しています。

https://10az.online.tableau.com/#/site/gitlab/workbooks/2286852/views

## ドメインエキスパート {#domain-experts}

私たちの[コードレビューガイドライン](https://docs.gitlab.com/ee/development/code_review.html)では、原則として、その分野の専門知識を持つチームメンバーにレビューを割り当てることにしています。

### ドメインエキスパートとは? {#what-makes-a-domain-expert}

現在、ドメインエキスパートの資格に厳密な基準は設けていません。担当業務から判断するか、本人の自己申告に任せるというシンプルな方法を取っています。

担当業務から判断する場合

- 特定のステージやグループ（Create: Source Code など）で働くチームメンバーは、アプリの担当領域のドメインエキスパートと見なされます。
- 検索など特定の機能に取り組むチームメンバーは、その機能のドメインエキスパートと見なされます。

自己申告する場合

- チームメンバーは、特定の機能（例: ファイルアップロード）についてドメインエキスパートとして自己申告できます。
- チームメンバーは、特定のテクノロジー（例: GraphQL）、プロダクト機能（例: ファイルアップロード）、またはコードベースの領域（例: CI）についてドメインエキスパートとして自己申告できます。

### ドメインエキスパートとして自己申告する方法 {#how-to-self-identify-as-a-domain-expert}

ドメインエキスパートと見なされるための唯一の要件は、特定のテクノロジー、プロダクト機能、またはコードベースの領域での十分な経験を持っていることです。この基準を満たすかどうかは、チームメンバー本人に委ねます。

1. [`data/domain_expertise.yml`](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/data/domain_expertise.yml)で新しい専門分野のキーを定義するか、既存のキーを使用します。
1. [YAML ファイル](https://gitlab.com/gitlab-com/www-gitlab-com/-/tree/master/data/team_members/person)の自分の項目に、新しい `domain_expertise` プロパティを追加し、自分の専門分野のキーをすべて列挙します。

例:

**domain_expertise.yml**

``` yaml
webpack:
  display_name: Webpack
  link: https://webpack.js.org/
frontend_architecture:
  display_name: Frontend Architecture
  link: https://docs.gitlab.com/ee/development/fe_guide/architecture.html
```

**your_handle.yml**

``` yaml
domain_expertise:
    - webpack
    - frontend_architecture
```

ドメインエキスパートとして自己申告するときは、すでにドメインエキスパートとして認められている人か、その分野の Engineering Manager に MR を割り当て、マージを依頼することをお勧めします。

### ドメインの専門知識を持つ人のリストはどこにありますか? {#where-can-i-find-a-list-of-people-with-domain-expertise}

チームメンバーの専門知識は[エンジニアリングプロジェクト](/handbook/engineering/projects/)ページで確認できます。

## レビュー対応時間 {#review-turnaround-time}

他の人が作業を再開できるようにすることは、常に最優先事項です。自分の他の作業や優先事項に影響が出る場合でも、レビュアーにはマージリクエストを速やかにレビューすることが期待されます。

そうすれば、マージリクエストに関わる全員が経緯をよく覚えているうちに素早く改善を重ねられ、コントリビューターの体験も大幅に向上します。

### レビュー応答 SLO {#review-response-slo}

レビューの準備が整ったコードにすぐにフィードバックを返せるよう、`Review-response` というサービスレベル目標（SLO）を設けています。
この SLO は GitLab のチームメンバーに適用されます。社外のコミュニティのコントリビューターには適用されません。

SLO は次のように定義します。

> レビュー応答 SLO = （レビュー結果を伝えた時刻） - （レビュアーに MR が割り当てられた時刻）

SLO の値は、マージリクエストの作成者によって異なります。

- GitLab のチームメンバーが作成した場合は `Review-response` SLO < 2 営業日

各プロジェクトが[リスクベースのレビュー](#risk-based-review)を導入していく中で、私たちはレビューのサイクルタイムを 24 時間以内にすることを目指しています。

`Review-response` SLO の期限内にマージリクエストをレビューできそうにない場合は、できるだけ早く、遅くとも最初にレビュー依頼を受けてから 36 時間以内に、コメントで作成者に知らせてください。作成者がすぐに作業を再開できるよう、期限内に対応できる別のレビュアーやメンテナを探すのを手伝いましょう。レビュアーから自分を外してください。

レビュアーは、他の絵文字を使って状況を伝えることもできます。各ステータスの詳細は、開発者ドキュメントの [コードレビュー](https://docs.gitlab.com/ee/development/code_review.html#reviewer-roulette)ページを参照してください。

GitLab.com のステータスで[不在を知らせている](/handbook/people-group/time-off-and-absence/time-off-types/)場合、作成者がその表示を確認し、自分で別のレビュアーを探すことが期待されます。

マージリクエストの作成者は、レビュー待ちで作業が止まっている時間が `Review-response` SLO を超えた場合、Slack でレビュアーにリマインドしたり、別のレビュアーを追加したりして構いません。

### 対応の見通しを伝える {#managing-expectation}

担当の MR を `Review-response` SLO の期限内にレビューできない場合は、対応が遅れることを MR のコメントで作成者に知らせましょう。可能であれば、いつフィードバックを返せそうかを伝えるか、別のレビュアーを探すのを手伝いましょう。

MR の作成者は、`Review-response` SLO の期限を過ぎてもレビューがなく、担当者とも連絡が取れない場合は、別のレビュアーかメンテナにレビューを割り当て直しましょう。

## コードオーナー承認 {#code-owner-approvals}

一部の GitLab プロジェクトでは、特定のファイルパスとタイプに対する承認を管理するために、GitLab の [CODEOWNERS ファイル機能](https://docs.gitlab.com/ee/user/project/codeowners/)を使用しています。

[リスクベースのレビュー](#risk-based-review)の一環として、コードオーナーとして変更を承認する資格を、すべてのエンジニアに広げています。

`gitlab-org/gitlab` プロジェクトでは、職務分掌のベストプラクティスに従うために、
[CODEOWNERS 承認](https://docs.gitlab.com/development/development_processes/#codeowners)と
[MR 承認設定](https://docs.gitlab.com/development/development_processes/#merge-request-approval-settings)
を組み合わせて使用しています。
