---
title: 'GitLab Secrets Manager ADR 020：ロールアウトごとに OpenBao のデプロイ戦略を選択する'
description: 'Helm がチャートをレンダリングするとき、OpenBao チャートは実行中の Pod とデプロイ先のバージョンを確認し、ローリングアップデートが安全だと判断できる場合にのみ RollingUpdate を使用します。'
owning-stage: "~devops::security platform"
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/secret_manager/decisions/020_openbao_deployment_strategy/
upstream_sha: 60db84426cd8c717ff0748c78a8b0da9058ab5f0
lastmod: 2026-12-16T11:40:22+01:00
translated_at: "2026-12-16T21:17:55+00:00"
translator: codex
stale: false
---

## 背景 {#context}

ADR-017 では、OpenBao のローリングアップデート時の削除順序を制御します。OpenBao が各 Pod に `controller.kubernetes.io/pod-deletion-cost` を設定することで、Kubernetes はスタンバイを先に、アクティブ Pod を最後に削除します。チャートのデフォルトは引き続き `Recreate` であり、管理者は安全だと判断したロールアウトで `RollingUpdate` を選択します。

`Recreate` では、OpenBao のバージョンを変えない設定変更やチャートのアップグレードでも、ロールアウトのたびにすべての Pod が停止します。管理者に毎回判断を委ねると、ミスが起こりやすくなります。一方、次のようにローリングアップデートが安全でない場合もあります。

- **ロールアウト時の削除順序を制御できない場合。** たとえば、削除コストを設定しない OpenBao ビルドを使用していると、実行中の Pod に削除コストがありません。また、ロールアウトが途中で止まった後は、実行中の Pod が複数の ReplicaSet にまたがる場合があります。削除コストが順序を決めるのは 1 つの ReplicaSet 内だけです。Kubernetes はアクティブ Pod も含めて最も古い ReplicaSet から先にスケールダウンします。
- **古いバージョンへのフェイルオーバーが危険な場合。** ローリングアップデート中は新旧のバージョンが並行して動作します。新しいバージョンが古いバージョンでは読み取れない形式にストレージを移行した後で、新しいバージョンの Pod から古いバージョンの Pod に切り替わると、OpenBao でパニックが発生したり、リクエストを処理できなかったり、データを誤って読み取ったりする可能性があります。
- **バージョンが不明な場合。** チャートが実行中のバージョンを特定できないか、デプロイ先のバージョンがまだ確認されていません。

[gitlab-org/gitlab#595721](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721)と ADR-017 のレビューで選択肢を評価しました。

## 決定 {#decision}

チャートに `strategy.type: Auto` を追加し、デフォルトにします。`Auto` では、チャートが実行中の Pod と、これからデプロイする OpenBao のバージョンを確認します。ローリングアップデートが安全だと判断できる場合にのみ `RollingUpdate` を使用し、それ以外の場合は `Recreate` を使用します。

### 確認項目 {#checks}

対象バージョンとは、チャートがデプロイするバージョンです。`image.tag` が設定されていればその値を、なければ `appVersion` を使用します。チャートは `X.Y.Z` の部分を比較します。この部分を読み取れない場合は `Recreate` を使用します。

`helm install` の実行時やレプリカ数をゼロにした後など、実行中の Pod がない場合、チャートには確認対象がないため `Recreate` を使用します。

チャートは次の条件をすべて満たす場合に `RollingUpdate` を使用します。

1. 実行中のすべての Pod に `openbao-version` ラベルと `pod-deletion-cost` アノテーションがあること。
1. 実行中のすべての Pod が 1 つの ReplicaSet に属し、同じバージョンを報告していること。つまり、すべての Pod で `pod-template-hash` ラベルの値が一致し、`openbao-version` ラベルの値も一致していることです。そのバージョンを実行中のバージョンとします。誰かが同じタグで新しいイメージをプッシュした場合を除き、1 つの ReplicaSet の Pod は同じイメージを実行します。
1. 対象バージョンが `appVersion` 以下であること。この条件を満たさないのは、`image.tag` にそれより新しいバージョンを指定した場合だけです。拒否リストの対象は `appVersion` までです。
1. 対象バージョンが実行中のバージョン以上であること。
1. 実行中のバージョンより新しく、対象バージョン以下のバージョンが、いずれも拒否リストに含まれていないこと。

`image.tag` で `appVersion` より新しいバージョンを指定していない限り、バージョンが変わらないロールアウトはバージョンの確認条件を満たします。そのため、設定変更、チャートのアップグレード、`-gitlabN` の再ビルドではローリングアップデートになります。現在のバージョンが拒否リストにある場合も同様です。そのバージョンへの初回のアップグレード時に、クラスターのストレージ移行は完了しています。

拒否リストはチャートで管理します。古いバージョンでは読み取れない形式にストレージを移行するバージョンをこのリストに登録します。そのバージョンを飛ばしてアップグレードしても、そのバージョンの移行処理が実行されます。そのため、途中で飛ばすバージョンもすべて確認対象になります。チャートは、拒否リストにあるバージョンのうち、実行中のバージョンより新しく、対象バージョン以下のものがあるかを確認するため、すべてのリリースを列挙する必要はありません。

### 実行中の Pod の情報を取得する {#reading-the-running-pods}

チャートは [`lookup`](https://helm.sh/docs/chart_template_guide/functions_and_pipelines/#using-the-lookup-function)を使って、実行中の Pod から情報を取得します。Deployment に記録されているのは、最後に適用されたバージョンです。実行中のバージョンとは限りません。たとえば、A から B へのアップグレード中に、新しい Pod が準備完了にならず処理が止まった場合、リクエストを処理し続けるのは A の Pod です。そのため次回のアップグレード時には A と比較する必要があります。

OpenBao の [Kubernetes サービス登録](https://openbao.org/docs/configuration/service-registration/kubernetes/)は、起動時に各 Pod の `openbao-version` ラベルを設定します。実装上の注意点は次のとおりです。

- `lookup` ではラベルで絞り込めないため、チャートはリリースの名前空間の Pod を列挙し、この Deployment に属する Pod を抽出します。対象は Deployment のセレクターに一致するラベルと `pod-template-hash` ラベルを持つ Pod です。そのため、`helm test` の Pod は除外されます。また、終了処理中（`deletionTimestamp` がある場合）や終了済み（退避した Pod など、`Succeeded` または `Failed` の場合）の Pod も除外します。`Pending` の Pod は対象に残るため、途中で止まったロールアウトは引き続き確認条件を満たしません。
- サービス登録の前にクラッシュした Pod など、ラベルのない Pod は最初の条件を満たしません。その場合、チャートは `Recreate` を使用するため、途中で止まったロールアウトも解消できます。
- GitLab のタグ（例：`v2.6.2-gitlab1`）や GitLab ビルドの Pod の `openbao-version` ラベル（例：`2.6.2-v2.6.2-gitlab1`）は、セマンティックバージョニングではプレリリースとして解釈され、バージョン制約に一致しません。チャートは双方から `X.Y.Z` を抽出して比較します。
- チャートは `Recreate` を出力するとき、`rollingUpdate: null` も出力します。こうしないと、Helm がマージした後も稼働中のオブジェクトの `rollingUpdate` のデフォルト値が残り、API に拒否される場合があります。
- 新しいマニフェストの戦略は、そのマニフェストによって開始されるロールアウトに適用されます。

### Helm がレンダリングするときだけ確認する {#only-when-helm-renders}

確認が実行されるのは、`helm install` または `helm upgrade` で Helm がクラスターに接続してチャートをレンダリングするときだけです。

- `helm template`、Argo CD、クライアント側の `--dry-run` では、`lookup` は何も返しません。チャートは実行中の Pod を確認できないため、従来どおり `Recreate` を使用します。
- クラスターに問い合わせる場合、`lookup` が何も返さないのはリソースが見つからないときだけです。それ以外のエラーではレンダリングが失敗します。Helm ユーザーがリリースの名前空間で Pod の一覧を取得できない場合、`Recreate` には切り替わらず、`helm upgrade` が失敗します。Helm ユーザーにはその名前空間の Pod に対する `list` 権限が必要です。
- Helm を介さずに変更した場合は、Deployment に設定済みの戦略が使われます。`kubectl set image`、`kubectl edit`、`kubectl patch`、`kubectl rollout restart`、kustomize による変更もこれに含まれます。

### 戦略の明示的な指定 {#overrides}

ADR-017 と同様に、`strategy.type: Recreate` と `strategy.type: RollingUpdate` も引き続き指定できます。`RollingUpdate` は確認を省略するため、ダウングレードや拒否リストのバージョンへの更新でもローリングアップデートを実行します。ただし、削除コストが設定されていれば Kubernetes はそれに従います。この戦略を指定するユーザーが、自分でバージョンを確認する必要があります。Argo CD と `helm template | kubectl apply` でローリングアップデートを使用するには、この指定が必要です。

### ロールバック {#rollbacks}

`helm rollback` は、チャートを再レンダリングせず、以前のリリース用に保存されたマニフェストを再適用します。確認は実行されず、そのリリースで選択された戦略（多くの場合は `RollingUpdate`）が適用されます。そのため、B から A にロールバックすると、ローリングアップデートでダウングレードする場合があります。チャート側ではこれを防げません。ドキュメントでは、代わりに `helm upgrade` で以前のチャートバージョンに戻す方法を推奨します。この方法なら、再レンダリング時にチャートがダウングレードを検出して `Recreate` を使用します。

自動ロールバックでも同じ処理が行われます。`helm upgrade --atomic` を使用した場合や、Flux で `upgrade.remediation.retries` を設定した場合は、アップグレードに失敗するとロールバックします。A から B へのローリングアップデート中に、B がストレージを移行した後でアップグレードに失敗すると、ロールバックでもローリングアップデートによるダウングレードが実行されます。自動処理なので、代わりに `helm upgrade` を実行する人はいません。ドキュメントでは、このチャートの自動ロールバックを無効にすることを推奨します。有効にしておく場合は、すべてのリリースで `strategy.type: Recreate` を維持してください。ロールバックでは以前のリリースに保存された戦略が適用されるため、あらかじめ `Recreate` を設定しておく必要があります。

`Recreate` で回避できるのは、新旧のバージョンが並行して動作することだけです。新しいバージョンがすでに古いバージョンでは読み取れない形式にストレージを移行した場合、どの戦略でも古いバージョンの起動は安全ではありません。復旧にはバックアップからの復元が必要です。手順はランブックに記載します。

## 影響 {#consequences}

### 利点 {#benefits}

- 設定変更、チャートのアップグレード、ほとんどの OpenBao アップグレードでは、管理者が判断しなくてもデフォルトでローリングアップデートが実行されます。
- 既知のリスクがあるアップグレードや、チャートがバージョンを確認できないアップグレードでは、引き続き `Recreate` を使用します。
- `lookup` が使えないワークフローでは従来の動作が維持され、ユーザーが戦略を選択することもできます。

### トレードオフとリスク {#trade-offs-and-risks}

- **拒否リストの保守が必要です。** チャートの OpenBao をアップグレードする担当者は、リリースノートと変更内容を確認してストレージ移行の有無を調べる必要があります。誰も気づかなかった移行はリストに載りません。実行中の Pod の確認とダウングレードの検出によりリスクは軽減できますが、完全には解消できません。
- **確認が実行されるのは Helm がレンダリングするときだけです。** Argo CD や `helm template | kubectl apply` では、ユーザーが `RollingUpdate` を明示的に指定しない限り、常に `Recreate` になります。
- **`RollingUpdate` を強制すると安全性の確認が省略されます。** 指定するユーザーは、更新前後のバージョンの組み合わせを自分で確認する必要があります。
- **`helm rollback` は確認を省略します。** `helm upgrade --atomic` や Flux の自動ロールバックも同様です。ドキュメントでは、代わりに `helm upgrade` で以前のバージョンに戻すことと、自動ロールバックを無効にすることを推奨します。
- **Helm ユーザーには Pod に対する `list` 権限が必要です。** 権限がない場合、`Recreate` には切り替わらず、`helm upgrade` が失敗します。
- **ストレージ移行後のダウングレードは**どちらの戦略でも安全ではありません。
- **途中で止まったロールアウトには `Recreate` が適用されます。** ラベルのない Pod がある場合や、Pod が 2 つの ReplicaSet または 2 つのバージョンにまたがる場合、次のロールアウトは `Recreate` となり、ダウンタイムが発生します。

### 必要な変更 {#required-changes}

- OpenBao チャート：`strategy.type: Auto` をデフォルトにし、実行中の Pod と拒否リストの確認処理、およびその単体テストを追加します。
- ドキュメント：`Auto` の確認項目、`Recreate` に切り替わる条件、`RollingUpdate` を強制すると省略される確認、Pod の一覧取得に必要な権限、`helm upgrade` によるロールバック、自動ロールバックの無効化について説明します。
- ランブック：ストレージ移行後のダウングレードから復旧する方法を記載します。

## 検討した代替案 {#alternatives-considered}

### 常に `Recreate` を使用する {#always-recreate}

単純で安全ですが、ロールアウトのたびにすべての Pod が停止します。

### 管理者がロールアウトごとに戦略を選ぶ {#admins-choose-the-strategy-for-each-rollout}

ADR-017 で採用した方式です。明示的に指定する方法として残しますが、すべての管理者が毎回ロールアウトを確認する必要があり、判断を誤ると古いバージョンにフェイルオーバーする可能性があります。

### Helm フックでロールアウト前に確認する {#helm-hooks-that-check-before-the-rollout}

`helm template | kubectl apply` ではフックが実行されません（[openbao#13](https://gitlab.com/gitlab-org/cloud-native/charts/openbao/-/work_items/13)）。`lookup` にも同じ制約がありますが、安全側に倒せます。Helm がロールアウトを制御しない場合は、チャートが従来どおり `Recreate` に切り替えます。フックの確認結果を実行条件にすると、フックが実行されなかった場合に Pod が置き換わらず、OpenBao がアップグレードされないまま、そのことも報告されない可能性があります。

### Deployment からバージョンを読み取る {#read-the-version-from-the-deployment}

Deployment のアノテーションや、その Pod テンプレートのイメージタグに記録されるのは、最後に適用されたバージョンです。ロールアウトが途中で止まると、実行中のバージョンと一致しません。

### バージョンのしきい値で削除コストの有無を判定する {#check-a-version-threshold-for-the-deletion-cost}

実行中のバージョンを、削除コストの設定に初めて対応したビルドと比較する方法もあります。アノテーション自体を確認する方が単純で、アップストリームのビルドでこのオプションが無効な場合にも対応できます。

## 参考資料 {#references}

- 調査：[gitlab-org/gitlab#595721](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721)
- [議論：更新前後のバージョンの組み合わせに応じたデプロイ戦略](https://gitlab.com/gitlab-org/gitlab/-/work_items/595721#note_4198576186)
- [議論：ADR-017 のレビューにおけるフックと `lookup`](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/22013#note_4458991033)
- [Kubernetes：Pod の削除コスト](https://kubernetes.io/docs/reference/labels-annotations-taints/#pod-deletion-cost)
- [Helm：`lookup` 関数](https://helm.sh/docs/chart_template_guide/functions_and_pipelines/#using-the-lookup-function)
