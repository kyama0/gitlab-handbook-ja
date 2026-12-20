---
title: Activation Engine
status: proposed
creation-date: "2025-11-18"
authors: [ "@jmontal", "@dstull" ]
coaches: [ ]
dris: [ "@jtucker_gl", "@ghosh-abhinaba", "@jmontal", "@dstull" ]
owning-stage: "~devops::growth"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/activation_engine/
upstream_sha: b4eeb07f0d5f46e2fc5f8572be1a2547261aed89
translated_at: "2026-04-26T03:00:00Z"
translator: claude
stale: false
lastmod: "2026-01-02T17:51:22+05:30"
---

{{< engineering/design-document-header >}}

## 概要

Activation Engine は、主要なマイルストーン（Setup、Aha、Habit）に沿ったユーザーの進捗を追跡し、その状態に応じてパーソナライズされた体験を提供することで、ユーザーのアクティベーションとエンゲージメントを高める基盤システムです。本設計ドキュメントでは、将来の拡張に向けた設計パターンを確立しつつアクティベーション実験の土台を整えるため、「ユーザーメトリクス完了追跡システム」を用いた初期実装アプローチの概要を示します。

初期実装では、新規ユーザーを対象としたアクティベーション実験を行えるよう、特定のユーザーアクションとマイルストーンの追跡に焦点を当てます。データベース駆動のアプローチを採用することで、Growth チームが外部データソースに依存せず迅速にイテレーションを回せるようにします。また、ユーザーのアクティベーション状態に応じたパーソナライズ体験を届けるため、複数の配信チャネル（バナー、通知、ページルーティング、スケジュール通知）を統合的に制御します。

## 用語集

- **CQRS（Command Query Responsibility Segregation）**: 読み取り操作と書き込み操作を別々のモデルに分離し、それぞれを独立して最適化・スケールできるようにするアーキテクチャパターン
- **DIP（Data Insights Platform）**: 複数のデータソースを横断する統一クエリインターフェースを提供する、GitLab の標準データアクセス層
- **MVC（Minimum Viable Change）**: 価値を提供でき、その後のイテレーションの起点となる最小限の変更
- **Snowplow**: アナリティクスイベントを収集・ルーティングする GitLab のイベントトラッキングパイプライン
- **ClickHouse**: 分析クエリと大量データの取り込みに最適化されたカラム指向データベース管理システム
- **Internal Events**: 複数の送信先（Snowplow、Redis カウンターなど）へイベントをルーティングする GitLab の統一イベントトラッキングシステム
- **Root Namespace**: GitLab の階層構造における最上位のネームスペース（トップレベルグループまたは個人ネームスペース）

## 動機

GitLab を効果的に操作・活用しようとする際、ユーザーは以下のような課題に直面しています。

- **情報過多**: 提示される情報や選択肢が多すぎて、自分にとって最も重要な操作に集中しにくい。
- **画一的な体験**: ロール、習熟度、利用パターンにかかわらず、すべてのユーザーに同じインターフェースと推奨内容が提示される。
- **機能の見つけにくさ**: 活用すれば大きな効果が得られるはずの有用な機能が埋もれており、見つけにくい。
- **非効率なワークフロー**: よく使う機能へたどり着くまでに手間がかかったり、効率化できるはずのワークフローを毎回手作業で繰り返したりしている。
- **オンボーディング時のつまずき**: 新規ユーザーが何から始めればよいかわからず、目的を素早く達成するのに苦労する。
- **機能定着のギャップ**: 生産性や成果の向上につながる関連機能の存在に気づけないまま利用がとどまる。

### 目標

1. **迅速な実験の実現**: 複雑なデータ基盤の整備を待つことなく、Growth チームがアクティベーション実験を素早く実施できるようにする。
2. **アクティベーションマイルストーンの追跡**: Setup、Aha、Habit の各段階における進捗を示す主要なユーザーアクションと完了状態を記録する。
3. **パーソナライズ体験の統合制御**: ユーザーのアクティベーション状態に基づき、適切な UI 要素、通知、ページルーティング、スケジュール通知を出し分けられるようにする。
4. **拡張可能なパターンの確立**: 将来、より高度なアクティベーション・エンゲージメント施策へと発展させられる基盤を構築する。
5. **パフォーマンスの維持**: トラッキングおよび配信処理がアプリケーションのパフォーマンスやユーザー体験に与える影響を最小限に抑える。

### 非目標

1. **監査イベントの動的フィルタリング**: 初期実装では、既存の監査イベントやその他のデータソースから動的にデータを取得することは行わない。
2. **Snowflake との連携**: リアルタイムのパーソナライゼーションを目的とした Snowflake などの分析用データウェアハウスとの統合は行わない。
3. **Self-Managed 環境のサポート（初期）**: 初版の対象は GitLab.com（SaaS）に限定し、Self-Managed インスタンスはサポートしない。
4. **包括的なユーザープロファイリング**: 汎用的なユーザープロファイリングシステムを構築するのではなく、具体的なアクションにつながるメトリクスに絞って扱う。
5. **機械学習によるレコメンデーション**: 初版には機械学習（ML）ベースのレコメンデーションエンジンは含めない。

## 提案

### 方針: ユーザーメトリクス完了状態の記録

Activation Engine においてユーザーメトリクスの完了状態を追跡するため、専用のデータベーステーブル設計を実装することを提案します。
これにより v1 向けのシンプルで確実な仕組みを提供しつつ、将来的に動的な監査イベントフィルタリングへ拡張する余地も残します。

#### 概要

Activation Engine は、事前定義されたメトリクスの完了状態を記録する専用データベーステーブルを用いて、特定のユーザーアクションやマイルストーンを追跡します。
このアプローチにより、Growth チームは以下のメリットを得られます。

- アクティベーション実験により早く着手できる
- Snowflake などの外部データソースへの依存を回避できる
- 追跡対象のメトリクスを自チームで柔軟に管理できる
- 実験結果をもとに素早く改善を重ねられる

#### ユーザージャーニーフロー

![ユーザーフロー図](/images/engineering/architecture/design-documents/personalization_engine/user_flow_diagram.png)

### メトリクス駆動のパーソナライゼーションフロー

Activation Engine は、ユーザーのアクティベーションとエンゲージメントを高める継続的なフィードバックループとして動作します。

#### 1. ユーザーのアクティベーション状態の追跡

ユーザーのアクティベーション状態はメトリクスとしてデータベースに保存され、主要なマイルストーンの達成状況を記録します。

- **Setup メトリクス**: アカウントおよびプロジェクトの初期セットアップを完了した状態
- **Aha メトリクス**: GitLab の中核的な価値を体験した状態（初回のコードプッシュ、パイプライン成功、MR のマージなど）
- **Habit メトリクス**: 継続的な利用とプラットフォーム機能の定着が見られる状態

これらのメトリクスは明確に区分されたアクティベーション段階を表し、パーソナライゼーション判定の基準となります。

#### 2. アクティベーション判定ロジック

エンジンはユーザーメトリクスを評価し、パーソナライズ体験を提示すべき状態にあるかを判定します。

- **メトリクス評価**: 前提となるメトリクスが完了しているかを確認する（例: Aha モーメントに到達済みか？）
- **段階の適合性判定**: 特定の体験を提示するのに適したアクティベーション段階にユーザーがいるかを判定する
- **対象ユーザーのフィルタリング**: 実験固有のルールを適用し、パーソナライズ体験を提示するかどうかを決定する

この判定ロジックにより、各ユーザーにとって適切かつタイムリーな体験を提示できます。

#### 3. パーソナライズされた UX の提示

アクティベーション状態に基づき、複数の配信チャネルを通じてパーソナライズ体験を提供します。

- **ページルーティング**: アクティベーション段階に応じた関連機能やオンボーディングフローへユーザーを誘導する
- **通知**: アクティベーションの次のステップを促すターゲット通知を送信する
- **バナー／アラート**: 現在の段階に適した機能やアクションを紹介する文脈に沿った UI 要素を表示する
- **スケジュール通知**: 特定のアクティベーション段階にあるユーザーへ計画的に通知を配信する

#### 4. 配信タイミング

パーソナライズ体験は、相互に補完し合う 2 つのタイミングで配信します。

- **オンデマンド配信**: ユーザーがプロダクトを操作したタイミングで即座にトリガーする（例: 特定の機能画面を開いた際にバナーを表示する）
- **スケジュール配信**: あらかじめ定めたスケジュールに沿って配信する（例: サインアップから 7 日経過しても Aha に到達していないユーザーへ再アクティベーションメールを送信する）

#### 5. エンゲージメントと完了の追跡

パーソナライズ体験に対するユーザーの反応や行動を追跡します。

- **完了メトリクス**: パーソナライゼーションで促したアクションをユーザーが完了したことを記録する（例: 「バナー閲覧後に初回の MR をマージした」）
- **エンゲージメントメトリクス**: ナッジに対するユーザーの反応を計測する（例: バナーを閉じた、メールを開封した、通知をクリックした）
- **状態の更新**: 完了したアクションに基づいてユーザーのアクティベーションメトリクスを更新し、判定ループへフィードバックする

#### 6. 継続的な改善ループ

記録されたメトリクスを継続的な最適化に活かします。

- **エンゲージメント分析**: どの配信チャネルやメッセージがユーザーに響いているかを把握する
- **イテレーション**: 計測結果とエンゲージメント傾向をもとにパーソナライゼーション施策を改善する

#### 利点

- **実験開始までの期間短縮**: Growth チームがパーソナライゼーション実験に素早く着手できる
- **実績あるパターン**: ユーザー中心のオンボーディング体験で提案された実装パターンや、現行のネームスペース単位のオンボーディング進捗管理と同じアプローチを踏襲できる
- **予測可能なパフォーマンス**: データベースへ直接アクセスするため、パフォーマンス特性を見通しやすい
- **高い柔軟性**: 実験の展開に合わせて新しいメトリクスを容易に追加できる

#### トレードオフ

- **動的データ連携ではない**: 監査イベントや Snowflake といった既存データソースから自動取得する仕組みではない
- **対象スコープの限定**: 初期段階では主に新規ユーザーに対象が絞られる見込みである
- **保守コスト**: 既存のイベントストリームをそのまま使うのではなく、個別のトラッキングロジックを保守する必要がある
- **データの重複**: 記録するデータの一部が、システム内の他箇所にある情報と重複する可能性がある

## オーナーシップとスコープ

**v1 のオーナーシップ:** Activation Engine は、GitLab.com 上でのアクティベーション実験を目的として Growth チームが所有・運用します。

**意思決定:** Activation Engine の目標（Setup → Aha → Habit の各モーメント）に基づき、追跡するメトリクスと提示する体験を Growth チームが決定します。

**実装:** メトリクスの追跡処理とパーソナライズ UI 要素の双方を Growth エンジニアが実装します。
v1 の段階では、他チーム向けのセルフサービス基盤としては提供しません。

**将来の展望:** 他のプロダクトチームから自領域のアクティベーションやエンゲージメント施策に Activation Engine を活用したいという要望があれば、コントリビューション手順を整備した共通プラットフォームへの拡張を検討します。
当面は Growth チームのアクティベーション実験にスコープを絞ります。

**アクティベーション体験の具体例（v1）:**

- 初回のマージリクエスト完了（Aha モーメント）を促すコンテキストに応じたプロンプト表示
- ユーザーのマイルストーン達成状況に応じて表示・非表示が切り替わるオンボーディングツールチップ
- すでに完了した操作を踏まえてエンプティステート（空状態）に表示するパーソナライズされた案内
- アクティベーション段階（Setup / Aha / Habit）に応じた関連機能の紹介
- Aha モーメントに未到達のユーザーに対する再アクティベーション通知
- アクティベーションの次のステップを促す通知

## 設計と実装の詳細

![データモデル](/images/engineering/architecture/design-documents/personalization_engine/data_model_diagram.png)

### データベーススキーマ

#### Personalization metrics テーブル

ユーザー単位の追跡を基本モデルとしつつ、将来の集計機能に備えて任意のネームスペースコンテキストも保持できるよう、読み取り時に正規化・集約を行う単一テーブル設計を採用します。

```ruby
create_table :personalization_metrics do |t|
    t.bigint :user_id, null: false
    t.bigint :namespace_id, null: true
    t.integer :metric, null: false, limit: 2 # ActiveRecord enum
    t.timestamps_with_timezone null: false

    t.index [:user_id, :namespace_id, :metric], unique: true, name: 'unique_personalization_metric_user_id_namespace_id_and_metric'
    t.index [:namespace_id, :metric], name: 'index_personalization_metrics_on_namespace_id_and_metric'
end
```

`metric` カラムは `PersonalizationMetric` モデルで定義される ActiveRecord enum です。値の例は以下のとおりです。

- code_push_activity (0)
- pipeline_success (1)
- merge_request_completion (2)

`smallint` 型（`limit: 2`）により、最大 32,767 種類のメトリクスをサポートできます。

#### 主な設計判断

1. **ユーザー単位の追跡**: 現行設計どおり、ユーザー単位のメトリクスを主たる追跡単位として維持する
2. **任意のネームスペースコンテキスト**: アクションが発生したコンテキストを記録できるよう `namespace_id` を持たせ、将来のネームスペース単位のパーソナライゼーションに対応する
3. **読み取り時の正規化・集約**: データはユーザー単位で保存し、ネームスペース単位のパーソナライゼーションで参照する際にクエリ側で正規化・集約する
4. **メトリクス識別子**: 新しいメトリクスを柔軟に追加できるよう整数ベースの識別子を使用する
5. **一意制約**: ユーザー × ネームスペース × メトリクス単位でのデータ整合性を担保する
6. **複合インデックス**: ユーザー単位とネームスペース単位の双方の検索を効率的に処理できるようにする
7. **安全な並行書き込み**: メトリクスが同時に記録される際の競合状態（レースコンディション）を適切に処理するため、GitLab の確立されたパターン（[OrganizationUser](https://gitlab.com/gitlab-org/gitlab/blob/afe043ec9c9abc62feb949c7f10bd4f3dd079f9d/app/models/organizations/organization_user.rb#L46-46) と同様の方式）に沿った Upsert 操作を用いる

#### ネームスペース削除時の制約に関する考慮事項

ネームスペースが削除された際にもユーザーのメトリクスデータを保持するため、`namespace_id` 外部キーには `ON DELETE SET NULL` を設定します。
追跡の主対象はあくまでユーザーであるため、ネームスペース削除時には `namespace_id` を `NULL` に更新し、ユーザーのメトリクスレコード自体はそのまま残します。

**PostgreSQL における NULL の扱い**: PostgreSQL は一意制約において `NULL` 値を互いに異なる値（DISTINCT）として扱います（[参考記事](https://www.linkedin.com/pulse/postgresql-unique-constraint-null-values-mykhaylo-symulyk-fpkwf)）。そのため、`[:user_id, :namespace_id, :metric]` の一意制約下でも、`namespace_id` が `NULL` であれば同じ `user_id` と `metric` を持つ行が複数存在できます。
この挙動は本設計の要件とよく合致しています。

- 1 人のユーザーが異なるネームスペースで同じメトリクスをそれぞれ記録できる
- 複数のネームスペースが削除されて `namespace_id` が `NULL` になっても、一意制約違反が発生しない
- ネームスペースに紐づかないユーザー単位のメトリクスと、ネームスペース固有のメトリクスを共存させられる

**実装上の利点**: PostgreSQL 標準の `NULL` 処理がそのままデータモデルを支えるため、削除時に特別なトリガーやアプリケーション側での競合回避処理を用意する必要がありません。

#### トレードオフ

**クエリの複雑さと書き込みのシンプルさ**:

- **書き込みのシンプルさ**: ユーザー単位の記録に徹することで、書き込みパスを単純かつ高速に保てます。複雑な集約ロジックを介さず、シンプルな insert/upsert 操作だけでメトリクスを記録できます。
- **クエリの複雑さ**: ネームスペース単位のパーソナライゼーションを行う際は、クエリ実行時にユーザー単位のデータを集約する必要があります。読み取り時の計算コストは増えますが、集約方法や解釈を柔軟に変えられる利点があります。
- **スケーラビリティへの配慮**: 追跡メトリクス数やユーザー数の増加に伴い、将来的にはネームスペース単位のクエリに対してキャッシュやマテリアライズドビューによる最適化が必要になる場合があります。

#### イベント定義とメトリクスマッピングの整合性維持

`METRIC_MAPPINGS` ハッシュは、イベント定義 YAML ファイル（`config/events/push_code.yml` など）と `PersonalizationMetric` の enum 値とを紐づけます。両者の整合性を保つため、以下の仕組みを導入します。

**v1 での検証:**

- カスタムリンターにより、`METRIC_MAPPINGS` のキーがイベント YAML ファイルと一致していることを検証する
- マッピングに不整合がある場合は CI チェックを失敗させる
- 統合テストで「イベント発火 → メトリクス記録」の一連のフローを検証する

**同期を保つ対象:**

1. イベント YAML ファイル（`config/events/*.yml`） - トラッキングを発火させるイベントの定義
2. モデルの enum（`PersonalizationMetric`） - データベース上のメトリクス種別の定義
3. `METRIC_MAPPINGS` ハッシュ - イベント名とメトリクス種別の対応付け

**将来に向けた検討事項:**

- メトリクス数が大幅に増えた場合の YAML から enum への（または逆方向の）コード自動生成
- 他システムからこれらのメトリクスを参照する必要が生じた場合の共通定数ファイル化

### サービス層のアーキテクチャ

Personalization Engine では、関心の分離を明確にしたサービス指向アーキテクチャを採用し、将来ストレージバックエンドを差し替えられるよう抽象化レイヤーを設けます。

## Internal Events 統合 {#internal-events-integration}

### アナリティクスの Single Instrumentation Layer の活用

Personalization Engine は、AI 利用状況トラッキングの[実装方式](https://docs.gitlab.com/development/internal_analytics/instrumentation_layer/#additional-tracking-systems)と同様に、実績ある [Single Instrumentation Layer](https://docs.gitlab.com/development/internal_analytics/instrumentation_layer/) を用いて GitLab の既存の Internal Events システムと統合します。

#### アーキテクチャ概要

トラッキングのコアロジックには手を加えず、イベント定義の設定を通じてイベント追跡システムを拡張します。

1. **PersonalizationTracking モジュール:** Internal Events のルーターからイベントを受け取る専用トラッキングモジュール
2. **イベント設定:** パーソナライゼーション用のトラッキング対象であることを宣言する YAML ベースのイベント定義
3. **ストレージアダプター:** 複数のバックエンド（PostgreSQL および ClickHouse）に対応する抽象化レイヤー

#### 実装パターン

**トラッキングモジュールの例**
_lib/gitlab/tracking/personalization_tracking.rb_

```ruby
module Gitlab
    module Tracking
        module PersonalizationTracking
            class << self
                def track_event(event_name, **context)
                    storage_adapter.record_metric(event_name, context)
                end

                private

                def storage_adapter
                    if Feature.enabled?(:personalization_clickhouse_storage)
                        ClickHouseAdapter.new
                    else
                        PostgresAdapter.new
                    end
                end
            end

            class PostgresAdapter
                def record_metric(event_name, context)
                    user = context[:user]
                    namespace = context[:namespace]&.root_namespace || context[:project]&.root_namespace
                    metric_type = METRIC_MAPPINGS[event_name]

                    return unless user && metric_type

                    # Check if metric already exists to avoid unnecessary upsert
                    return if PersonalizationMetric.exists?(
                        user_id: user.id,
                        namespace_id: namespace&.id,
                        metric: metric_type
                    )

                    PersonalizationMetric.upsert(
                        {
                            user_id: user.id,
                            metric: metric_type,
                            namespace_id: namespace&.id
                        },
                        unique_by: [:user_id, :namespace_id, :metric]
                    )
                end

                METRIC_MAPPINGS = {
                    'push_code' => :code_push_activity,
                    'pipeline_succeeded' => :pipeline_success,
                    'merge_request_merged' => :merge_request_completion
                }.freeze
            end

            class ClickHouseAdapter
                def record_metric(event_name, context)
                    # Future implementation for ClickHouse/DIP
                end
            end
        end
    end
end
```

**イベント設定**
_config/events/push_code.yml_

```yml
action: push_code
category: source_code
internal_events: true
extra_trackers:
    - tracking_class: Gitlab::Tracking::PersonalizationTracking
      protected_properties: {}
```

#### イベントフロー

**アプリケーションコードからのイベント発火**
`Gitlab::InternalEvents.track_event('push_code', user: current_user, project: project)`

自動ルーティング:

1. Snowplow トラッキング
2. メトリクス定義が存在する場合は Redis カウンターを更新
3. `PersonalizationTracking.track_event`（`extra_trackers` 経由）
4. `personalization_metrics` テーブルへの記録

#### 利点

- 非侵襲的: Internal Events のコアロジックを変更する必要がない
- 実績あるパターン: [ee/lib/gitlab/tracking/ai_tracking.rb](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/ee/lib/gitlab/tracking/ai_tracking.rb#L7-7) と同じアーキテクチャを踏襲
- 宣言的な設定: [ee/config/events/code_suggestion_rejected_in_ide.yml](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/ee/config/events/code_suggestion_rejected_in_ide.yml#L1-1) と同様に YAML でイベントを設定可能
- 独立したテスト: パーソナライゼーション追跡を単体で切り離してテストできる
- フィーチャーフラグ制御: コード変更なしで有効／無効を容易に切り替えられる
- 将来への拡張性: ストレージアダプターパターンにより ClickHouse / DIP へシームレスに移行できる

#### 参考実装

- Core Internal Events: [lib/gitlab/internal_events.rb](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/lib/gitlab/internal_events.rb#L4-4) - イベントルーティングおよび `extra_trackers` の呼び出し
- Contribution Analytics: [lib/gitlab/tracking/contribution_analytics_tracking.rb](https://gitlab.com/gitlab-org/gitlab/blob/d39e4b11f287cc4e862f760c7f692e7429b025e4/lib/gitlab/tracking/contribution_analytics_tracking.rb#L5-5) - 類似のトラッキングパターン
- AI Tracking の例: [ee/lib/gitlab/tracking/ai_tracking.rb](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/ee/lib/gitlab/tracking/ai_tracking.rb#L7-7) - 類似のトラッキングパターン
- Event Schema: [db/docs/ai_code_suggestion_events.yml](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/db/docs/ai_code_suggestion_events.yml#L5-5) - 追跡対象イベントのドキュメントパターン
- Event Configuration: [ee/config/events/code_suggestion_rejected_in_ide.yml](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/ee/config/events/code_suggestion_rejected_in_ide.yml#L1-1) - YAML 設定の例

#### CQRS への移行パス

ストレージアダプターパターンを採用することで、将来的な CQRS への発展にも無理なく対応できます。

- 書き込みパス: `PostgresAdapter` → `ClickHouseAdapter` へ移行して大量イベントを取り込む（ClickHouse のアンチパターンを避けるため、バッチ書き込みまたは Snowplow パイプライン経由で取り込む）
- 読み取りパス: PostgreSQL への直接クエリ → 分析用の DIP クエリ API へ移行する
- 移行方法: フィーチャーフラグによって API を変更することなく段階的に移行を制御する
- 互換性: DIP の対応が進んでも呼び出し側には同一のインターフェースを維持する

**ClickHouse の書き込みパターンに関する注意:** ClickHouse に対して小規模な書き込みを高頻度で行うのは、非効率なデータマージを引き起こしてクエリ性能を劣化させるアンチパターンです。移行パスでは以下のいずれかの方法でこれを回避します。

- アプリケーション層で書き込みをバッチ化してから ClickHouse へ送信する
- バッチ処理を備えた Snowplow パイプラインをイベント取り込みに利用する
- DIP の取り込み API が利用可能になった段階でそれを活用する（最適な書き込みパターンが基盤側で処理される）

このアプローチにより、迅速な実験という本設計ドキュメントの目標を満たしつつ、将来の高度化にも耐え得る拡張性の高いパターンを確立できます。

#### ストレージの抽象化

将来別のストレージバックエンド（ClickHouse、[Data Insights Platform（DIP）](../data_insights_platform/)、その他のデータストアなど）へ移行しやすくするため、アダプターパターンなどによる抽象化を取り入れます。

- **ストレージインターフェース**: メトリクスの記録およびクエリ操作に対する明確なインターフェースを定義する
- **初期実装**: アプリケーションデータベースを使用する ActiveRecord ベースのアダプターを実装する
- **将来の柔軟性**: アプリケーションロジックを書き換えることなくストレージバックエンドを差し替えられるようにする
- **分離レイヤー**: ストレージの実装詳細をビジネスロジックや API の呼び出し元から隠蔽する

この抽象化により、MVC では ActiveRecord とローカルデータベースを用いたシンプルな構成でスタートしつつ、要件の進化に合わせて特化型のストレージ基盤へ移行する余地を確保できます。たとえば、[Data Insights Platform（DIP）](../data_insights_platform/)は複数のデータソースを横断する統一クエリインターフェースとして設計された GitLab の標準データアクセス層です。DIP が必要なバックエンド（ClickHouse など）に対応した段階で、呼び出し元への公開インターフェースを変えずに読み取り基盤を DIP へ移行できます。

#### メトリクスの記録

メトリクス記録サービスは以下の責務を担います。

- ユーザーメトリクスの完了状態の検証と記録
- 任意のネームスペースコンテキストを伴うユーザー単位メトリクスのサポート
- 取得可能な場合にアクション発生元のネームスペースを記録
- ストレージアダプターへの保存処理の委譲
- **最適化された upsert ロジック:** 不要なデータベース書き込みを最小限に抑えるため、upsert を実行する前に既存レコードの有無を確認する（[OrganizationUser のパターン](https://gitlab.com/gitlab-org/gitlab/blob/afe043ec9c9abc62feb949c7f10bd4f3dd079f9d/app/models/organizations/organization_user.rb#L46-46)を踏襲）

**記録箇所のガイドライン:**

データベースのパフォーマンスとリードレプリカの適切な利用を維持するため、メトリクスの記録はすでにデータベースへの書き込みが発生しているコンテキスト内に限定します。

- **状態を変更するリクエスト:** データを更新する PUT、POST、DELETE 操作
- **バックグラウンドジョブ:** 非同期イベントを処理する Sidekiq ワーカー

一方、以下の処理中にはメトリクスを**記録してはいけません**。

- **GET リクエスト:** プライマリデータベースへのセッション固定（スティッキネス）を発生させず、リードレプリカの活用を維持するため
- **読み取り専用の操作:** 本来データベースへの書き込みを伴わないあらゆる処理

これにより、メトリクス記録によってプライマリデータベースに不要な負荷がかかるのを防ぎます。

**v1 での実装:**

- リクエストサイクル内での同期記録（GitLab 13.8 以降安定稼働している `onboarding_progresses` テーブルと同様の方式）
- ルートネームスペース単位でのメトリクス記録（階層をたどる集約は不要）
- 既存のオンボーディング進捗トラッキングと同程度の負荷を見込む

**将来の発展:**

- 高頻度メトリクスに対する Redis／キューを用いた非同期処理化
- 書き込み量が PostgreSQL の適正処理範囲を超えた段階での分析用データベース（ClickHouse / DIP）への移行
- リアルタイムパーソナライゼーションに向けたイベント駆動アーキテクチャへの発展

#### メトリクスのクエリ

メトリクスクエリサービスは以下の機能を提供します。

- ユーザーが特定のメトリクスを完了しているかの判定
- 追跡対象メトリクス全体にわたるユーザーの進捗取得
- ネームスペース単位のアクティベーションクエリに向けた、ユーザー単位データの正規化および集約
- アクティベーション実験および UI カスタマイズ用クエリのサポート
- ストレージアダプターへの読み取り処理の委譲
- **アクティベーション判定ロジック**: ユーザーメトリクスを評価し、特定のパーソナライズ体験を提示する準備が整っているかを判定する

具体的には、以下のような問い合わせに対応します。

- 「このユーザーは Aha モーメントに到達しているか？」（高度な機能紹介を表示するかどうかの判断に使用）
- 「このユーザーの現在のアクティベーション段階はどこか？」（適切なオンボーディングフローへの誘導に使用）
- 「サインアップからどのくらい経過しているか？」（再アクティベーション施策のトリガー判定に使用）

ストレージを抽象化しておくことで、ビジネスロジックとは切り離してキャッシュ戦略やクエリ最適化を導入できます。
ネームスペース単位のクエリでは読み取り時にユーザー単位のメトリクスを集約するため、ネームスペース全体の進捗やエンゲージメント傾向を柔軟に解釈できます。

### 統合ポイント

メトリクス記録サービスは、特定のユーザーアクションが発生したタイミングで呼び出す必要があります。具体的な組み込み箇所と実装方式は、既存の GitLab パターンとパフォーマンス要件を踏まえて開発時に決定します。

### データアクセス

Activation Engine は、以下の用途に向けてメトリクスデータを参照可能にする必要があります。

- **UI のパーソナライゼーション**: フロントエンドコンポーネントがインターフェースを出し分けるために、ユーザーのメトリクス完了状態を取得する
- **アクティベーション判定ロジック**: バックエンドサービスが提示すべき体験を決定するために、ユーザーメトリクスを評価する

具体的なアクセスパターンや使用技術は、パフォーマンス要件と既存の GitLab パターンに基づいて実装時に決定します。

### パーソナライゼーションの配信チャネル

Activation Engine は複数の配信チャネルを通じてパーソナライズ体験を提供します。

#### ページルーティング

アクティベーション段階に応じて、関連機能やオンボーディングフローへユーザーを誘導します。

- 新規ユーザーを Setup 重視のオンボーディング画面へ誘導する
- Setup を完了したユーザーを、Aha 体験につながる機能紹介へ誘導する
- アクティベーション済みのユーザーを、より高度な機能やワークフローへ誘導する

#### 通知

アクティベーション段階の前進を後押しするターゲット通知を送信します。

- 現在の段階に関連する機能をユーザーに案内する
- 主要なアクティベーションマイルストーンの完了を促す
- 達成を祝福する（例: 「初回のマージリクエスト達成おめでとうございます！」）

#### バナーとアラート

現在の段階に適した機能やアクションを強調する、文脈に沿った UI 要素を表示します。

- エンプティステート（空状態）の画面に Setup ガイダンスを表示する
- 準備が整ったユーザーに Aha モーメントにつながる機能を目立たせて案内する
- アクティベーション済みのユーザーに高度な機能を紹介する

#### スケジュール通知

特定のアクティベーション段階にあるユーザーへ計画的に通知を配信します。

- 新規ユーザー向けのウェルカムシリーズ配信
- Aha モーメントに未到達のユーザー向けの再アクティベーション通知
- Habit 段階にあるユーザー向けの継続エンゲージメント通知

#### 配信タイミング

体験の配信には、相互に補完し合う 2 つのアプローチを用います。

- **オンデマンド配信**: ユーザーがプロダクトを操作した際にトリガーする（例: 機能画面を開いたときのバナー表示、特定の操作を行ったときの通知送信）
- **スケジュール配信**: あらかじめ定めたスケジュールに沿って配信する（例: サインアップ 7 日後に Aha 未到達のユーザーへ送る再アクティベーションメール、アクティブユーザー向けの週次ダイジェスト配信）

### エンゲージメント追跡とメトリクス

施策の効果を測定するため、パーソナライズ体験に対するユーザーの反応や行動を追跡します。

#### 完了メトリクス

パーソナライゼーションによって促されたアクションをユーザーが完了したタイミングを記録します。

- バナーを見た後に初回の MR をマージした
- 通知を受け取った後に初回のパイプラインを作成した
- スケジュール通知を受け取った後に Setup マイルストーンを完了した

#### エンゲージメントメトリクス

ナッジやパーソナライズ体験に対するユーザーの反応を測定します。

- バナーの表示回数（インプレッション）と閉じられた回数
- 通知の開封率とクリック率（CTR）
- スケジュール通知の開封率、クリック率、コンバージョン率
- パーソナライズ体験を受け取ったユーザー層における機能定着率

#### 状態の更新

完了したアクションに基づいてユーザーのアクティベーションメトリクスを更新し、判定ループへ還元します。

- ユーザーがアクションを完了した際にアクティベーション状態を更新する
- 更新された状態をもとに新たなパーソナライズ機会をトリガーする
- アクティベーションの各段階を継続的にステップアップできるようにする

### パフォーマンスに関する考慮事項

Activation Engine は GitLab のパフォーマンス基準を満たす必要があります。

- **メトリクスの記録**: ユーザーの画面操作をブロックしたり遅延させたりしないこと
- **メトリクスのクエリ**: レイテンシを悪化させることなくリアルタイムの UI パーソナライゼーションを支えられること
- **データベースへの影響**: プライマリデータベースへの負荷を最小限に抑えること
- **ユーザー数のスケーラビリティ**: ユーザー数の増加に対応できる設計とすること
- **メトリクスの拡張性**: MVC では新規メトリクスの追加にコード変更を伴うが、将来のイテレーションでより動的な追加方式を検討する

具体的な最適化手法（キャッシュ、インデックス設計、パーティショニングなど）は、実測されたパフォーマンス特性と実際の利用パターンに基づいて実装時に決定します。

### モニタリングと可観測性

安定した稼働を担保しスケーリング判断の材料とするため、包括的なモニタリング体制を整えます。

**運用メトリクス:**

- **システムの健全性:**
  - 記録サービスのエラー数と成功率
  - クエリサービスのエラー数と応答時間
  - データベースコネクションプールの使用率
  - バックグラウンドジョブの処理メトリクス

- **パフォーマンスメトリクス:**
  - メトリクス参照のクエリレイテンシ（p50、p95、p99）
  - 書き込みスループット: 1 日／1 時間あたりに作成されるメトリクスレコード数
  - 読み取りスループット: クエリの実行頻度とアクセスパターン
  - データベースクエリのパフォーマンスとスロークエリの追跡

- **ストレージメトリクス:**
  - テーブルサイズと増加率
  - インデックスの効率と利用状況

- **利用パターン:**
  - 追跡されているメトリクスの種類と記録頻度
  - ユーザーおよびネームスペースのカバレッジ
  - フィーチャーフラグの有効化状況

- **ビジネスインパクト:**
  - アクティベーション実験の効果（Setup、Aha、Habit の各完了率）
  - パーソナライズ体験に対するユーザーエンゲージメント（バナーの表示／非表示回数、通知への反応、スケジュール通知の各種指標）
  - A/B テスト結果とコンバージョン指標
  - 介入群（トリートメント群）と対照群（コントロール群）におけるアクティベーションメトリクスの向上幅
  - 配信方式別（オンデマンド配信とスケジュール配信）のエンゲージメント傾向

具体的なログ形式、アラートしきい値、モニタリングダッシュボードは実装時に定義します。

### キャパシティプランニング

**初期負荷の見積もり:**

データベーススキーマを適切に設計し、将来のバックエンド移行の目安を定めるため、既存のメトリクスを参考指標（プロキシ）として利用します。

- **書き込み量の参考指標:** `onboarding_progresses` テーブルを基準とする（類似のユーザーマイルストーン完了を同等の書き込みパターン・規模で記録しているため）
- **対象ユーザー層:** v1 では対象を新規ユーザー（GitLab.com 全ユーザーの一部）に絞ることで初期規模を限定する
- **メトリクスの種類数（カーディナリティ）:** ベースラインのストレージ要件を見極めるため、まずはユーザーあたり 3 〜 5 種類のメトリクス追跡から開始する
- **読み取りパターン:** パーソナライゼーション UI のクエリは分析用の大規模集計ではなく、ユーザー単位の参照（単一ユーザーのルックアップ）となる

**v1 で想定される特性:**

- 書き込みパス: ユーザーリクエストをブロックしないよう、バックグラウンドジョブを用いた非同期メトリクス記録も活用
- 読み取りパス: `user_id` とメトリクス種別によるシンプルなインデックス検索
- ストレージ容量: 「月間新規ユーザー数 × 追跡メトリクス数 × レコードサイズ」に基づく増加予測

**ベースラインの確立:**

- **期間:** 本番稼働開始から最初の 3 ヶ月間
- **進め方:** 初期見積もりと実際の利用パターンを比較モニタリングし、前提条件を検証してパフォーマンスのベースラインを確立する

**スケーリング判断の基準点:**

モニタリング指標に基づき、以下の状況に達した段階でスケーリング対策を実施します。

- **書き込み量**が PostgreSQL の適正処理範囲を継続的に上回る場合 → 非同期バッチ書き込み、または ClickHouse への移行を検討する
- **読み取りレイテンシ**が許容しきい値を超えて悪化した場合 → キャッシュ層またはリードレプリカの活用を導入する
- **ストレージ増加ペース**から容量上の懸念が見込まれる場合 → DIP への移行計画、またはパーティショニングの導入を進める
- **クエリの複雑化**がパフォーマンスに影響し始めた場合 → マテリアライズドビューまたは CQRS パターンの採用を検討する

初期見積もりに基づいて適切なスキーマを設計しつつ、ストレージアダプターパターンによって実測データに応じたバックエンド移行を行えるようにすることで、実際の需要拡大に合わせた段階的なスケールを実現します。

### 実装アプローチ

素早くイテレーションを回して学びを得られるよう、Activation Engine は段階的に実装します。

#### フェーズ 1: 基盤構築と初期実験

1. メトリクスの記録・クエリ機構を備えたデータベーステーブルおよびインデックスを作成する
2. [Internal Events 統合セクション](#internal-events-integration)で示したアクティベーション追跡を組み込めるよう Internal Events を拡張する
3. アクティベーションメトリクス（Setup、Aha、Habit）を実装する
4. アクティベーション判定ロジックを備えたメトリクスクエリサービスを構築する
5. 配信チャネル（バナー、ページルーティング、スケジュール通知）を実装する
6. パーソナライズ体験に対するエンゲージメント追跡を追加する
7. 初期のアクティベーション実験を実施する

#### フェーズ 2: 拡張とモジュール化

1. 共通のアクティベーションパターン向けに再利用可能なモジュラーコンポーネントを構築する
2. 今後のアクティベーション施策に向けたコンポーネントライブラリを整備する
3. 幅広いアクティベーション実験の展開を開始する

## 代替ソリューション

### 代替案 1: PoC コネクターによる Snowflake との直接連携

**概要**: ユーザーの行動データを取得するために Snowflake へ直接クエリを実行する。

**長所**:

- 網羅的な履歴データにアクセスできる
- 既存のアナリティクス基盤を活用できる
- 個別のトラッキング処理を保守する必要がない

**短所**:

- 「Snowflake は分析用途であり、アプリケーションの本番運用には使用しない」というアーキテクチャ原則に反する（標準のデータアクセスパターンについては [Data Insights Platform 設計](../data_insights_platform/)を参照）
- レイテンシが大きく、リアルタイムのアクティベーション判定に向かない
- データアクセスパターンが複雑になる
- コア機能が外部システムに依存してしまう
- 標準基盤（DIP）を経由しない構成になる
- **却下**: アーキテクチャ原則に適合しないため

### 代替案 2: DIP を拡張して Snowflake データにアクセスする

**概要**: Snowflake 接続をサポートするよう DIP を拡張し、データアクセス層として利用する。

**長所**:

- DIP を標準データアクセス層として定めるアーキテクチャ方針（[Data Insights Platform 設計](../data_insights_platform/)参照）に合致する
- データアクセス層を一元化できる
- 将来を見据えた構成になる

**短所**:

- 現在 DIP は Snowflake に対応していない
- FY26 の DIP ロードマップにも含まれていない
- 実現時期が Growth チームのスケジュール感と合わない
- アクティベーション実験の開始がブロックされる
- **却下**: スケジュールがビジネス上の要求と両立しないため

### 代替案 3: DIP を拡張し、Snowplow イベントを ClickHouse へ直接取り込む

**概要**: Snowplow パイプラインの送信先として ClickHouse を追加し、DIP 経由で参照できるようにする。

**長所**:

- DIP アーキテクチャに合致する
- 既存のイベントストリームを活用できる
- 大量データに対しても高いスケーラビリティを持つ

**短所**:

- オーナーシップが未確定のインフラ整備が必要になる
- 完了時期が不透明である（早くとも FY27Q1 見込み）
- Analytics チームのロードマップに依存する
- 直近のアクティベーション実験ニーズがブロックされる
- **見送り（延期）**: 将来のイテレーションでの採用候補として引き続き検討する

**ブロッカー**

- 現時点では [DIP の ClickHouse サポート対応](https://gitlab.com/groups/gitlab-org/architecture/gitlab-data-analytics/-/work_items/10)が完了していないことがブロッカーとなっている

## 将来の検討事項

### 拡張の方向性

本設計は、将来以下のような機能拡張を行うための土台となります。

1. **動的なメトリクス定義**: コード変更を伴わずに新しいメトリクスを定義できるようにする
2. **メトリクスの複合集約**: 複数の基本メトリクスを組み合わせた高度な集約をサポートする
3. **予測メトリクス**: 機械学習を用いてユーザーの行動やニーズを予測する
4. **リアルタイムストリーミング**: イベントストリーミング基盤と連携してリアルタイム更新を実現する

### CQRS パターンへの発展

ストレージ抽象化レイヤーを設けておくことで、将来的に Command Query Responsibility Segregation（[CQRS](https://martinfowler.com/bliki/CQRS.html)）パターンへ発展させることも可能です。

- **書き込みモデルと読み取りモデルの分離**: アダプターパターンにより、書き込み（コマンド）と読み取り（クエリ）で異なるストレージバックエンドを使い分けられる
- **書き込みの最適化**: 大量イベントの取り込みに強い ClickHouse へメトリクスを直接記録できる
- **読み取りの最適化**: 標準化されたクエリ層である DIP（Data Insights Platform）を読み取りインターフェースとして利用できる
- **非同期連携**: DIP がバックエンドとして ClickHouse をサポートした段階で、DIP のクエリ API 経由で ClickHouse 上のデータにアクセスできるようになる
- **独立したスケーリング**: 書き込みワークロードと読み取りワークロードを、それぞれのパフォーマンス特性に応じて独立してスケールできる

この構成により、大量のメトリクス記録を処理しながら、GitLab の標準データアクセスパターンを通じてアクティベーション判定用の高速かつ高度なクエリを実行できるようになります。

### DIP への移行

DIP が必要なデータソースに対応した段階では、以下の手順で移行を進められます。

1. 呼び出し元に対する公開 API インターフェースをそのまま維持する
2. バックエンドのクエリ先をローカルデータベースから DIP へと段階的に切り替える
3. フィーチャーフラグを用いてロールアウトを制御する
4. 本ユースケースに必要な機能が DIP 側で完全に整った段階で、ローカルトラッキングを廃止する

### Self-Managed 環境のサポート

将来のイテレーションでは、以下の対応も検討対象となります。

1. Self-Managed インスタンス向けのオプトイン方式によるメトリクス追跡
2. Self-Managed 環境における Activation Engine 機能の提供

## 参考資料

### 関連エピックと Issue

- [親エピック: Activation Engine](https://gitlab.com/groups/gitlab-org/-/epics/18239)
- [実装エピック](https://gitlab.com/groups/gitlab-org/-/epics/19831)
- [Drive Activation: Setup metric](https://gitlab.com/groups/gitlab-org/-/epics/19917)
- [Drive Activation: Aha metric](https://gitlab.com/groups/gitlab-org/-/epics/19918)
- [Drive Activation: Habit metric](https://gitlab.com/groups/gitlab-org/-/epics/19919)
- [初回 MR のマージをユーザーに促す施策](https://gitlab.com/groups/gitlab-org/-/epics/19912)
- [ユーザー中心のオンボーディング体験の構築](https://gitlab.com/groups/gitlab-org/-/epics/18068)
- [スパイク分析: Activation Data](https://gitlab.com/gitlab-org/gitlab/-/issues/568940)
- [DIP の ClickHouse サポート](https://gitlab.com/groups/gitlab-org/architecture/gitlab-data-analytics/-/work_items/10)

### 実装リファレンス

- [データベーススキーマ MR](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/213365)
- [OrganizationUser の Upsert パターン](https://gitlab.com/gitlab-org/gitlab/blob/afe043ec9c9abc62feb949c7f10bd4f3dd079f9d/app/models/organizations/organization_user.rb#L46-46)
- [Internal Events コア実装](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/lib/gitlab/internal_events.rb#L4-4)
- [AI Tracking の実装例](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/ee/lib/gitlab/tracking/ai_tracking.rb#L7-7)
- [Contribution Analytics Tracking](https://gitlab.com/gitlab-org/gitlab/blob/d39e4b11f287cc4e862f760c7f692e7429b025e4/lib/gitlab/tracking/contribution_analytics_tracking.rb#L5-5)
- [イベント設定の例](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/ee/config/events/code_suggestion_rejected_in_ide.yml#L1-1)
- [イベントスキーマのドキュメント](https://gitlab.com/gitlab-org/gitlab/blob/dabea7ad3f68f0ae1d0bac09191f4b82b30dc3a6/db/docs/ai_code_suggestion_events.yml#L5-5)

### 設計ドキュメント

- [Data Insights Platform 設計](../data_insights_platform/)
- [DIP クエリ API](../data_insights_platform_querying_api/)

### ドキュメント

- [Internal Analytics ドキュメント](https://docs.gitlab.com/ee/development/internal_analytics/)
- [Single Instrumentation Layer](https://docs.gitlab.com/development/internal_analytics/instrumentation_layer/)
- [Personalization Data Document](https://docs.google.com/document/d/136wSMfHG7yK-5iIJEKu9B6N-5weDaWy30dh1NnHPdUE/edit?tab=t.0#heading=h.qg4rq88euedq)
