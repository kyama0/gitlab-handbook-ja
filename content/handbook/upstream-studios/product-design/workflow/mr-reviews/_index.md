---
title: マージリクエストレビュー
description: "Product Designers がマージリクエスト（MR）をレビューする際のガイドライン。UX レビューまたは Product Design MR レビューとも呼ばれます。"
upstream_path: /handbook/upstream-studios/product-design/workflow/mr-reviews/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T17:01:26+09:00"
translator: codex
stale: false
lastmod: "2026-12-03T12:46:55-06:00"
---

## 要件 {#requirements}

私たちはリスクに応じてレビューを行います。人によるレビューの要件は、変更のリスクによって決まります。

- **低リスクの変更**は、GitLab Duo のレビュー指摘に対応し、必須の自動チェックにすべて合格すると、自動的にマージされます。
- **中リスクの変更**には人によるレビューが 1 件必要です。変更を書いたエージェントに指示を出したエンジニアがレビューしてもかまいません。
- **高リスクの変更**には、独立した 2 人目のレビュアーが必要です。データベーススキーマの変更や、認証、請求、シークレット、顧客データ、公開 API の契約への重大な変更などが該当します。

SOX コンプライアンスの適用範囲にある変更では、引き続き所定の承認が必要です。Pajamas への各区分の適用については、Design System のレビュープロセスにある[リスクに応じたレビュー](/handbook/upstream-studios/design-expression/design-system/design-review/#risk-based-review)を参照してください。

自分のステージグループの MR を把握し、UX に影響し得る点をエンジニアと共有してください。一見 UX に関係なさそうな MR も含めて、どの MR をレビューするかは自分で判断します。

### デザイナーが MR を作成する {#designers-author-mrs}

Product Designer はレビューに加えて MR の作成も行います。期待されることについては、[実装と出荷](/handbook/upstream-studios/product-design/workflow/#build-and-ship)を参照してください。

MR を作成する際は次の点を守ってください。

- レビューしやすく、安全に出荷できるよう、変更を小さくまとめます。
- 説明、テスト方法、関連する Issue へのリンク、*変更前*と*変更後*のスクリーンショットまたは動画を含めます。
- 準備完了とする前に、[動作環境で変更をプレビュー](/handbook/upstream-studios/product-design/workflow/mr-reviews/preview-mr)し、[デザインと UI の変更に関するチェックリスト](https://docs.gitlab.com/development/contributing/design/#checklist)で確認します。
- [コードレビューガイドライン](https://docs.gitlab.com/development/code_review/)に従い、レビュー、承認、マージまで進めます。

### メリット {#benefits}

MR を作成する場合もレビューする場合も、対象のプロダクト領域と変更内容をよく知っておくことで、デザイナーは次のことができます。

- ローカルテストのための仕様を効率的にセットアップする。
- 変更の根拠と背景を理解する。
- 実行可能なフィードバックを提供する。
- コードを本番にマージする前にエッジケースやバグを特定する。

アイデア出しから本番までのプロダクト開発ライフサイクル全体を通じてエンジニアリングの同僚と緊密にコラボレーションすることで、プロダクトのリレーションシップを強化し、ウォーターフォール型のプロセスを回避します。

## MR レビューの割り当て方法 {#how-to-assign-mr-reviews}

### ステージグループの MR {#stage-group-mrs}

ステージグループの MR にデザインレビューが必要な場合は、デザインの DRI がレビューします。[GitLab Roulette](https://gitlab-org.gitlab.io/gitlab-roulette/)が適任のデザイナーを提案します。ステージグループにデザイナーがいない場合は、キャパシティの制約から MR レビューに対応できません。

### コミュニティコントリビューション {#community-contributions}

コミュニティから提出された MR でデザインレビューが必要なものは、影響を受けるグループのデザイン DRI に割り当てます。そのグループにデザイナーがいない場合は、[代替レビュアー](https://gitlab.com/gitlab-org/ruby/gems/gitlab-dangerfiles/-/blob/master/lib/danger/plugins/roulette.rb?ref_type=heads#L130)がレビューします。

## 作業量と応答時間 {#workload-and-response-times}

レビューを依頼した人はその対応を待っているため、依頼されたレビューは[必ず取り組むべき優先事項](/handbook/upstream-studios/product-design/workflow/capacity-management/#priorities)の 1 つです。[レビュー応答のサービスレベル目標](/handbook/engineering/workflow/code-review/#review-response-slo)に従って応答してください。

他の作業を中断せずに済むよう、MR をレビューする時間を毎日確保してください（たとえば 1 日 30 分または 1 時間）。対応が難しい場合は、MR の作成者と[期待値を調整](/handbook/engineering/workflow/code-review/#managing-expectation)し、今後の休暇も考慮してキャパシティを見直してください。必要であれば、マネージャーと協力して MR を再割り当てしてください。

### MR レビュー作業量のモニタリング {#monitoring-mr-review-workload}

MR で過負荷になっている場合は、すぐにマネージャーに知らせてください。チーム内の別のデザイナーや、#ux_coworking Slack チャンネルで支援を依頼してください。Product Design Managers は、これらの発生をエスカレートしてモニタリングし、より広範な傾向を示しているかどうかを判断する必要があります。

[GitLab Review Workload Dashboard](https://gitlab-org.gitlab.io/gitlab-roulette/?sortKey=stats.avg30&order=-1&hourFormat24=true&visible=reviewer%7CUX)と[Product Design MR レビューボリューム](/handbook/upstream-studios/performance-indicators/)を使用して MR レビューの分配状況をモニタリングしてください。

## レビュー {#reviewing}

レビューを依頼されたら、[コードレビューガイドライン](https://docs.gitlab.com/development/code_review/)をすべて読み、それに従ってください。例外は以下で説明します。ユーザー体験に注目し、自動化でカバーできている項目の確認は必須の自動チェックに任せてください。

### MR を理解する {#understand-the-mr}

MR の説明に以下が含まれていることを確認してください。

- 変更内容に関する徹底的な説明。
- 変更内容のテスト方法。
- 関連 Issue へのリンク。
- *変更前* と *変更後* のスクリーンショット／動画（適切な場合）。

`~"UX"` ラベル付きでデザイン DRI や提案されたデザインがない MR の場合、変更に関する可能な限り多くの背景情報を集めてください。影響を受けるプロダクトエリアが不明な場合は、他のデザイナーやデザインマネージャーを巻き込んでください。

### MR をプレビューする {#preview-the-mr}

常に [MR をライブ環境でプレビュー](/handbook/upstream-studios/product-design/workflow/mr-reviews/preview-mr)してください。スクリーンショットや動画は役立ちますが、すべて（ホバー状態、小さな画面、アクセシビリティ）を示してはくれません。

プレビューに関するヘルプが必要な場合は、[ヘルプセクション](/handbook/upstream-studios/product-design/workflow/mr-reviews/preview-mr/#help)を参照してください。

#### 特定のレビュー要件 {#specific-review-requirements}

一部の MR には追加のセットアップが必要です。

- **SaaS 専用機能**: GDK を SaaS バージョンで実行します。[GDK で SaaS をシミュレートする](https://docs.gitlab.com/development/ee_features/#simulate-a-saas-instance)。
- **有料機能**: GitLab_Team_Member_License_Request テンプレートを使用して、[アクセスリクエスト](https://gitlab.com/gitlab-com/team-member-epics/access-requests/-/issues/new)でライセンスをリクエストしてください。[ライセンスをインスタンスに追加する](https://docs.gitlab.com/administration/license_file/#add-your-license-file-during-installation)。
  - CE と EE エディションを切り替えることもできます： [CE インスタンスをシミュレートする方法](https://docs.gitlab.com/development/ee_features/#simulate-a-ce-instance-when-unlicensed)。
- **パイプライン関連機能と Runner 機能**: パイプラインを実行するために runner を作成または有効化します。[GDK で runner を作成](https://gitlab-org.gitlab.io/gitlab-development-kit/howto/runner/)してください。
- **コンプライアンス**: ストリームの送信先 URL を使用して[監査イベントストリーミング](https://docs.gitlab.com/administration/audit_event_streaming/)をテストするには、[Pipedream](https://pipedream.com/)で一時的な宛先を生成してください。
- **Fulfillment**: CustomersDot の MR のレビューは Fulfillment の Product Designer のみが担当します。
  - [CustomersDot をローカルでセットアップする](https://gitlab.com/gitlab-org/customers-gitlab-com/-/tree/main#setup)。実用的でない場合は、MR の説明にあるスクリーンショットや動画をレビューするか、エンジニアとデモの調整を行ってください。複雑な変更の場合は、変更をフィーチャーフラグの背後に保持し、マージ後にステージングでレビューしてください。
- **Geo**: 2 つの **GDK** を Geo のプライマリサイトとセカンダリサイトとしてインストールおよび設定します。
  - [簡単なインストール](https://gitlab-org.gitlab.io/gitlab-development-kit/howto/geo/)。
  - [動画](https://youtu.be/R58mgwDwjM8)と[スライド資料](https://docs.google.com/presentation/d/1azikV27LO68xobgJ7v399H1ppnLCmtB_kEKl_IMNI0Q/edit#slide=id.g123a13deda8_0_405)。
- **Pipeline Execution**: コンピュート分数と共有 runner の使用に関連する機能については、過去のコンピュート分数の使用データをプロジェクトに投入してください。7 分以内にセットアップできます。
    <details>
    <summary>コンピュート分数使用データを投入する</summary>

    {{< youtube "ym-fU1U-anE" >}}

    MR でブランチをチェックアウトし、`bin/rails console` を使用して rails console を開いてください。

    **1. コンピュート分数を編集する**

    ``` ruby
    ApplicationSetting.current.update(shared_runners_minutes: 400)
    project = Project.find(20)
    root_namespace = project.root_namespace
    namespace_usage = Ci::Minutes::NamespaceMonthlyUsage.find_or_create_current(namespace_id: root_namespace.id)
    Ci::Minutes::NamespaceMonthlyUsage.update_counters(namespace_usage, amount_used: 100, shared_runners_duration: 100)
    project_usage = Ci::Minutes::ProjectMonthlyUsage.find_or_create_current(project_id: project)
    Ci::Minutes::ProjectMonthlyUsage.update_counters(project_usage, amount_used: 100, shared_runners_duration: 100)
    ```

    `:wq` と入力してログ行を終了します。rails console を終了しないでください。

    **2. ヘルパーメソッドを追加する**

    ```ruby
    def increase_ci_usage(project:, date:, amount_used:, shared_runners_duration:)
    date = date.utc.beginning_of_month
    project_usage = Ci::Minutes::ProjectMonthlyUsage.where(date: date).safe_find_or_create_by(project_id: project.id)
    Ci::Minutes::ProjectMonthlyUsage.update_counters(project_usage, amount_used: amount_used, shared_runners_duration: shared_runners_duration)
    root_namespace = project.root_namespace
    namespace_usage = Ci::Minutes::NamespaceMonthlyUsage.where(date: date).safe_find_or_create_by(namespace_id: root_namespace.id)
    Ci::Minutes::NamespaceMonthlyUsage.update_counters(namespace_usage, amount_used: amount_used, shared_runners_duration: shared_runners_duration)
    end
    ```

    **3. ヘルパーメソッドを使用する**

    ```ruby
    increase_ci_usage(project: project, date: 1.month.ago, amount_used: 10, shared_runners_duration: 20)
    ```

    使用量クォータページに変更後のデータが反映されるようになります。

    </details>
- **Secure**:
  - プロジェクトの脆弱性を生成するには、`gitlab/qa` ディレクトリから `GITLAB_QA_ACCESS_TOKEN=XXXXXXXXXX GITLAB_URL="https://gitlab.com" bundle exec rake vulnerabilities:setup\[<Project_Id>,<Vulnerability_Count>\] --trace` を実行してください。スクリプト内のプレースホルダをローカルのアクセストークン、プロジェクト ID、希望する脆弱性の数に置き換えてください。例： `GITLAB_QA_ACCESS_TOKEN=asdfASDF1234- GITLAB_URL="http://localhost:3000/" bundle exec rake vulnerabilities:setup\[25,10] --trace`
  - [これらの手順](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/89526#note_992018561)に従って、マージリクエストに脆弱性を投入してください。
- **Service Desk**: `incoming_email`、`service_desk_email`、MailRoom をセットアップしてください。[GDK セットアップ手順](https://gitlab-org.gitlab.io/gitlab-development-kit/howto/service_desk_mail_room/)。[動画ウォークスルー](https://youtu.be/SdqBOK43MlI)。
- **Value Stream Analytics**: [セットアップとシードデータの手順](https://gitlab.com/-/snippets/2169951/raw/main/blocks.md)。多くの VSA 機能には EE ライセンスが必要なため、[開発者ライセンスをリクエスト](/handbook/engineering/workflow/developer-onboarding/#working-on-gitlab-ee-developer-licenses)してください。

**環境セットアップに苦戦している場合**は、[デザイン DRI](/handbook/product/categories/#devops-stages)に支援を依頼してください。

### MR をレビューする {#review-the-mr}

- **チェックリストを使用する**
  - [デザインと UI 変更のチェックリスト](https://docs.gitlab.com/development/contributing/design/#checklist)に従って、すべての主要な側面がカバーされていることを確認してください。
  - 変更がフィーチャーフラグの背後に残り、ステージングで完全なレビューが計画されている場合、完全なレビュー前にマージすることを検討できます。これは計画外の問題につながる可能性があるため、慎重に行ってください。
- **UX 要件を遵守する**
  - Issue で指定された UX 要件を遵守してください。
  - [フォローアップチェックリスト](https://docs.gitlab.com/development/contributing/design/#follow-ups)を使用して、追加の更新や不足要素について Issue を作成してください。
- **レビューのベストプラクティス**:
  - [全員向け](https://docs.gitlab.com/development/code_review/#everyone)および[レビュアー向け](https://docs.gitlab.com/development/code_review/#reviewing-a-merge-request)のベストプラクティスを参照してください。
  - レビューをチーム内の信頼と関係性を築くための対話として扱ってください。
- **コメントについて**:
  - 各トピックを個別のコメントスレッドに分けることで、個別の議論と解決を促進してください。関連するコード行にスレッドを作成してください。
  - 提案に対応または解決するために作成者に求められることを明確に伝えてください。
  - 意図を伝えるために [Conventional Comment フォーマット](https://conventionalcomments.org/#format)を使用してください。
  - 必須ではない提案の場合は、マージリクエスト内で解決できることまたはフォローアップとして対応できることを示すために (non-blocking) としてマークしてください。
    - [Chrome/Firefox アドオン](https://gitlab.com/conventionalcomments/conventional-comments-button)を試して [Conventional Comment](https://conventionalcomments.org/)プレフィックスを適用してください。
- **視覚的フィードバック**:
  - コメントに注釈付きのスクリーンショットまたは画面録画を共有してください。これにより問題が明確になり、コミュニケーションがより効率的になります。
  - [CloudApp](https://zight.com/)、[Monosnap](https://monosnap.com/)、Mac のスクリーンショット（[キャプチャ方法](https://support.apple.com/en-ca/guide/mac-help/mh26782/mac)と[注釈の付け方](https://support.apple.com/guide/mac-help/mark-up-files-mchl1fd88863/mac)を参照）などの無料アプリを使用してください。
  - [Markdown テーブル](https://docs.gitlab.com/user/markdown/#tables)を使用して、実装と期待される結果の違いを強調してください。以下のテンプレートを使用してください。
      <details>
      <summary>差分テーブルテンプレート</summary>

      ```markdown
      | This MR     | Expected    |
      |-------------|-------------|
      | Image/video | Image/video |
      ```

      </details>
- **建設的なフィードバックを提供する**:
  - 作成者の価値ある貢献を認め、称賛してください。
  - 懸念事項がある場合は、以下を検討してください。
    - 元に戻すのではなく、イテレーションする。
    - 自分の背景を共有し、適応を求めることでコラボレーションのために教育する。
    - [プランニングチームメンバー](/handbook/product-development/how-we-work/roles-and-responsibilities/#its-a-team-effort)、デザインマネージャー、または他のデザイナーからのセカンドオピニオンを求める。
    - 懸念事項に対応するためにフォローアップ Issue を作成する。
    - 対応が必要な項目のリストを含む Issue を作成して、機能の完全リリースをブロックする（[例](https://gitlab.com/gitlab-org/gitlab/-/issues/398152)）。

### MR を引き渡す {#handoff-the-mr}

**レビュー後**:

- [自分をレビュアーとして残し](https://docs.gitlab.com/development/code_review/#dogfooding-the-reviewers-feature)、[まとめのコメント付きでレビューを提出](https://docs.gitlab.com/user/project/merge_requests/reviews/#submit-a-review)し、適切なレビューステータスを選択してください。例： 変更が必要な場合は `Request changes` を選択してください。
- Minimal Valuable Change（MVC）から逸脱する未解決の UX 上の懸念事項について、フォローアップ Issue を作成し、`Deferred UX` としてラベル付けしてください（[UX ラベル](/handbook/upstream-studios/operations/#ux-labels)に関する詳細）。

**作成者とのフォローアップ**:

- 自分の特定のグループ外の作業については、元の作成者と不明なドキュメントについて議論してください。これはカジュアルなレトロスペクティブで、同期または非同期のどちらでも構いません。

**承認**:

- MR がすべての要件を満たしていると確信したら、マージリクエストウィジェットの「Approve」ボタンをクリックして[承認](https://docs.gitlab.com/development/code_review/#getting-your-merge-request-reviewed-approved-and-merged)してください。
- 引き渡しについては、[レビュアーの責任](https://docs.gitlab.com/development/code_review/#the-responsibility-of-the-reviewer)ガイドラインに従ってください。

## 貢献の測定 {#measuring-contribution}

Product Designer は MR のレビューと作成の両方を通じて本番環境に貢献します。MR のレビュー件数や自分で作成した MR の件数を含め、どれか 1 つの指標だけでパフォーマンスの評価は決まりません。部門の取り組みをどのように把握しているかは、[Upstream Studios のパフォーマンス指標](/handbook/upstream-studios/performance-indicators/)を参照してください。
