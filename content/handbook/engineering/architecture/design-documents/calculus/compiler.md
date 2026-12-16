---
title: 'GitLab Calculus の数式コンパイラ'
description: GitLab Calculus の数式コンパイラの詳細設計。ビルドの種類、インターフェース、読み込むカタログデータ、型システムについて説明します。
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/calculus/compiler/
upstream_sha: 60db84426cd8c717ff0748c78a8b0da9058ab5f0
lastmod: 2026-12-16T16:10:49+01:00
translated_at: "2026-12-17T06:21:21+09:00"
translator: codex
stale: false
---

<!-- vale gitlab.FutureTense = NO -->

このページでは、[GitLab Calculus](_index.md)の数式コンパイラについて詳しく説明します。設計上の決定と形式の完全な仕様は ADR-001（作成予定）に記録します。

## 役割 {#role}

数式コンパイラは GLQL クレート（Rust）のモジュールです。文法、パーサー、汎用型チェッカー、コンパイル関数と展開関数、バージョン管理された AST 形式、カタログ形式、期待結果を収録したゴールデンテスト用コーパスを管理します。

コンパイラはデータ駆動型です。関数もアトムも組み込まず、実行時にカタログから読み込みます。そのため、新しいドメイン、アトム、関数を追加しても、コンパイラをリリースする必要はありません。コンパイラはストレージに依存せず、SQL を読み込むこともありません。

## ビルド {#builds}

1 つのコードベースから 3 種類の成果物をビルドします。

| ビルド | 成果物 | 使用する関数 | 用途 |
|---|---|---|---|
| ブラウザ | npm パッケージ `@gitlab/query-language-rust` 内の WASM | Load、Compile | ユーザーが GLQL エディタで入力している間にエラーと結果の型を表示します。 |
| Rails | ネイティブ Ruby gem `gitlab_query_language` | Load、Compile、Expand | `POST /api/v4/glql` で数式をすべて検証し、DIP に渡す実行用 AST を生成します。最終的な判定はサーバーが行います。 |
| CLI | CI 用バイナリ | Load | カタログを管理するリポジトリの CI でカタログを検証します。 |

どのビルドにも同じ関数が含まれます。表は各ビルドが実際に使う関数を示しています。型チェッカーも共通なので、判定結果とエラーはどのビルドでも同じです。DIP はコンパイラを実行せず、Rails から受け取った実行用 AST を信頼します。[設計文書](_index.md#responsibilities-of-rails-and-dip)を参照してください。

## インターフェース {#interface}

- **Load** はカタログファイルを受け取り、[アトムカタログ](#atom-catalog)で説明する検証を行います。戻り値は読み込み済みのカタログまたはエラーの一覧です。Rails は読み込んだカタログを `catalog_version` ごとにキャッシュします。
- **Compile** は数式のテキストと読み込み済みのカタログを受け取ります。結果の型とレベルを付けた型付き AST、またはエラーとその位置の一覧を返します。
- **Expand** は型付き AST と読み込み済みのカタログを受け取ります。名前付きメトリクスと派生アトムをそれぞれの数式に置き換え、アトム参照、型付きリテラル、関数呼び出しだけからなる実行用 AST を返します。Rails はこの実行用 AST を DIP に送るため、DIP が数式のテキストを解析することはありません。

## カタログ {#catalogs}

コンパイラは 2 つのカタログの契約、つまり各カタログの形式と、読み込み時に検証するルールを定義します。カタログの内容は DIP が管理します。どちらのカタログも DIP チームとの合意に基づいて DIP オントロジーの形式を拡張したものです。

### アトムカタログ {#atom-catalog}

アトムカタログは、数式から参照できるドメインと、各ドメインのアトム、派生アトム、名前付きメトリクスを定義します。各名称の型、単位、説明を示すことで、どのクライアントでも同じ名称を同じ意味で使えます。

- DIP オントロジーファイル内の 1 エントリが 1 つのドメインに対応します。コンパイラが読み込むのは論理部分、つまり `atoms` セクションと `metrics` セクションだけです。
- アトムには名前と[型システム](#type-system)の基本型があり、任意で `nullable` と `unit` を指定できます。`enum` 型のアトムは、各値の公開名を列挙します。
- 派生アトムは、他のアトムを使ったレベル L0 の数式を持つアトムです。イベントから機能への対応付けや、作成者が人間以外かどうかの判定といった計算値は、派生アトムにあたります。
- 名前付きメトリクスはレベル L1 以上の数式です。他の数式から名前で参照できます。
- Load は各派生アトムと名前付きメトリクスの数式をコンパイルします。数式にエラーがある場合、数式間の参照が循環する場合、または宣言された型と推論した型が異なる場合は、カタログを拒否します。CI では CLI ビルドがこの検証を実行するので、DIP が無効なカタログを配信することはありません。

ドメインの論理部分の例を示します。

```yaml
- domain: merge_requests
  name: Merge requests
  atoms:
    - name: created_at
      type: datetime
      description: Time the merge request was created.
    - name: merged_at
      type: datetime
      nullable: true
      description: Time the merge request was merged.
    - name: state
      type: enum
      values: [opened, closed, merged, locked]
      description: State of the merge request.
  metrics:
    - name: throughput_count
      type: integer
      formula: 'count(state = "merged")'
      description: Number of merged merge requests.
```

形式の完全な仕様は ADR-001（作成予定）で定義します。

### ケイパビリティカタログ {#capability-catalog}

ケイパビリティカタログは、数式で使える関数とそれぞれの型付けを定義します。このカタログは数式言語の許可リストとして機能し、どのシグネチャにも一致しない呼び出しは失敗します。

- シグネチャファイルには関数とその引数の型、結果の型、レベル、リテラル引数の検証ルールを記述します。
- 関数名と引数の型の組み合わせでシグネチャを識別します。AST と実行器も同じ組み合わせを使います。
- どのシグネチャもすべてのドメインで有効です。
- 関数を追加するにはシグネチャファイルを変更します。コンパイラのリリースは不要です。

`count` のシグネチャの例を示します。

```yaml
# capabilities.yml
format_version: 1
functions:
  count:
    description: Number of rows, or of rows that match a condition.
    signatures:
      - { args: [], returns: integer, levels: [aggregate] }
      - { args: [condition: bool], returns: integer, levels: [aggregate] }
```

形式の完全な仕様は ADR-001（作成予定）で定義します。

### 公開ビュー {#public-view}

各ドメインの論理部分とシグネチャを合わせたものが、カタログの公開ビューです。DIP はディスカバリ RPC で公開ビューを配信し、Rails はその内容をキャッシュして `GET /api/v4/glql/schema` で配信します。どのコンパイラビルドも公開ビューを読み込みます。公開ビューには派生アトムと名前付きメトリクスの数式も含まれるため、どのビルドでも Load の結果は同じになり、ユーザーやエージェントはメトリクスの計算方法を確認できます。公開ビューには `catalog_version` という番号があり、ビューを変更するたびに番号が増えます。

### 契約の対象外のデータ {#data-outside-the-contract}

カタログには DIP 実行器用のデータもあります。ドメインの物理部分と、SQL テンプレートを格納するストレージ別の方言ファイルです。コンパイラはこのデータを読み込まず、公開ビューにも含めません。詳細は[設計文書](_index.md#physical-part-and-dialect-files)を参照してください。

## 型システム {#type-system}

各 AST ノードは型 `{base, nullable, level, unit}` を持ちます。基本型は `integer`、`float`、`decimal`、`bool`、`string`、`enum`、`date`、`datetime`、`duration` です。コンパイラはシグネチャを使い、葉から上に向かって 1 回の走査で型を推論します。ルールは ADR-001（作成予定）で定義します。型には次の用途があります。

- **実行前の検証。** `avg(target_branch)` は実行前の検証で失敗し、ClickHouse の例外に代わって、原因がわかるエラーが返されます。
- **リテラルの検証。** シグネチャでは `literal<enum>` や `literal<duration>` などのリテラル引数を必須にでき、`checks` で値を制限できます。そのため、`state = "foo"` や `quantile(level=1.5, value=x)` を入力すると、入力中にサーバーと同じエラーが表示されます。
- **SQL の選択。** コンパイラは呼び出しごとにシグネチャを 1 つ選びます。AST ノードが保持するシグネチャの関数名と引数の型を使って、実行器は SQL テンプレートを見つけます。実行器がシグネチャを選び直すことはありません。たとえば数値同士の `-` と日時同士の `-` は別々のシグネチャで、テンプレートも異なります。
- **結果の型。** シリアル化、プレゼンター、エージェントが使います。たとえば整数を対象にした `sum` は、オーバーフローを避けるために浮動小数点数を返します。
- **NULL 許容性。** `NULL` はスカラー関数を通じて伝播します。`/` は常に NULL 許容です。空のグループでは `avg`、`min`、`max`、`quantile` の結果は `NULL`、`count` の結果は `0` です。
- **単位。** `duration` は単位を保持し、出力時に換算するので、数式内で単位が混在することはありません。

## AST {#ast}

- AST のバージョンは `formula_version` で管理し、リクエストに含めます。
- ノードには、アトム参照、メトリクス参照、型付きリテラル、関数呼び出しがあります。各ノードは推論した型を保持します。
- Expand がメトリクス参照と派生アトムを置き換えるので、実行用 AST にはどちらも残りません。
- 各呼び出しノードはシグネチャの関数名と引数の型を保持します。DIP 実行器はこの組み合わせで SQL テンプレートを検索し、対応するテンプレートがなければリクエストを拒否します。
- Rails 内で AST を Rust から Ruby に渡すときは JSON を使います。Rails と DIP の間では Protobuf メッセージを使います。どちらの形式も正規のスキーマはクレートが管理します。

形式と例は ADR-001（作成予定）に記載します。

## テスト {#testing}

- クレートには、数式と期待される AST、実行用 AST、型またはエラーの組を収録したゴールデンテスト用コーパスがあります。
- ブラウザ、Rails、CLI の各ビルドは CI で同じコーパスを使ってテストします。
- コンパイラ自体は数式を実行しないため、実行をテストするのは DIP だけです。DIP の契約テストでは、コーパスの実行用 AST をフィクスチャとして使います。[設計文書](_index.md#testing)を参照してください。
