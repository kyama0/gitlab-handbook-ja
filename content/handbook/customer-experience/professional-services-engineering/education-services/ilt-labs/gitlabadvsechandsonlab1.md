---
title: "GitLab Advanced Security ハンズオンラボ：カスタムセキュリティルールセット"
description: "SAST とシークレット検出のルールセットを設定する方法を学ぶハンズオンガイドです。"
upstream_path: /handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandsonlab1/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
lastmod: "2026-12-11T09:24:39-05:00"
translated_at: "2026-12-12T08:40:11+09:00"
translator: codex
stale: false
---

> 所要時間の目安：15 分

## タスク A：プロジェクト構成のセットアップ {#task-a-setup-the-project-structure}

GitLab では、カスタムルールセットを作成して SAST とシークレット検出の機能を拡張できます。このラボでは、カスタムルールセットを作成してプロジェクトに適用する手順を学びます。

まず、ラボ環境に新しいプロジェクトを作成します。

1. **Create a project** を選択します。

1. **Create blank project** を選択します。

1. プロジェクト名に **Advanced Security Demo** と入力します。

1. 他のオプションはすべてデフォルトのままにして、**Create project** を選択します。

1. プロジェクト内で **+ > New file** を選択して、新しいファイルを作成します。

1. ファイルに `reporting.js` という名前を付け、次のコードをファイルにコピーします。

```js
app.post('/query', async (req, res) => {
  try {
    const { table, fields, where } = req.body;

    const result = await pool.query("SELECT " + fields + " FROM " + table + " WHERE " + where)

    res.json({
      success: true,
      data: result.rows,
      rowCount: result.rowCount,
      query: "SELECT " + fields + " FROM " + table + " WHERE " + where
    });

  } catch (error) {
    console.error('Database query error:', error.message);
    
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});
```

1. 変更をコミットします。

1. **+ > New file** を選択して新しいファイルを作成し、`.gitlab-ci.yml` という名前を付けます。

1. 次のコードをコピーして、標準の SAST スキャナーを導入します。

```yaml
stages:
    - test

include:
  - component: gitlab.com/components/sast/sast@~latest

```

1. 変更をコミットし、パイプラインが正常に実行されることを確認します。

## タスク B：カスタムルールの追加 {#task-b-adding-custom-rules}

カスタム設定は、プロジェクトの `.gitlab/sast-ruleset.toml` ファイルに作成します。

1. コードリポジトリに戻ります。

1. **+ > New Directory** を選択します。

1. ディレクトリに `.gitlab` という名前を付け、**Commit to the current main branch** を選択し、**Commit changes** を選択します。

1. .gitlab ディレクトリに移動します。

1. .gitlab ディレクトリ内に新しいファイルを作成し、`sast-ruleset.toml` という名前を付けます。`sast-ruleset.toml` ファイル内で新しい semgrep.passthrough を作成し、カスタムルールを含む .yml ファイルを参照させます。

1. `sast-ruleset.toml` ファイルに次のコードを入力します。

```toml
[semgrep]
  description = "Rule for capturing default use of the pool.query method"

  [[semgrep.passthrough]]
    type = "file"
    value = "pool-query.yml"
```

1. **Commit changes** を選択します。

次に、新しいカスタムルールを含む `pool-query.yml` ファイルを作成します。パススルーの設定では、このファイルをディレクトリのルートに配置するよう定義しました。

1. コードリポジトリに戻ります。

1. **+ > New file** を選択して新しいファイルを作成します。

1. ファイルに `pool-query.yml` という名前を付けます。

1. このファイルに次の内容を追加します。

```yml
rules:
- id: improper-sql-field-validation
  pattern: |
    const $X = await pool.query(...)
  message: |
    Incorrect usage of pool.query, please use sendQueryValidateFields instead to ensure secure SQL queries
  severity: ERROR
  languages:
  - js
```

## タスク C：脆弱性への対処 {#task-c-handling-the-vulnerability}

1. 新しいルールへの変更を実装したら、SAST パイプラインが完了するまで待ちます。

1. パイプラインが完了したら、**Secure > Vulnerability report** を選択します。

1. `Semgrep Finding: improper-sql-field-validation` というタイトルで、重大度が Critical の脆弱性が表示されます。ルールの定義で指定した識別子が使用されています。脆弱性をクリックします。説明もルールで指定したものと一致することを確認できます。

1. 脆弱性を修正しましょう。コードリポジトリに戻ります。

1. `reporting.js` ファイルを選択します。

1. **Edit > Edit single file** を選択します。

1. 次の行を

`const result = await pool.query("SELECT " + fields + " FROM " + table + " WHERE " + where)`

こちらの行に置き換えます。

`const result = await sendQueryValidateFields(fields, table, where)`

コードは次のようになります。

```js
app.post('/query', async (req, res) => {
  try {
    const { table, fields, where } = req.body;

    const result = await sendQueryValidateFields(fields, table, where)

    res.json({
      success: true,
      data: result.rows,
      rowCount: result.rowCount
    });

  } catch (error) {
    console.error('Database query error:', error.message);
    
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});
```

1. **Commit changes** を選択します。

1. main ブランチが選択されていることを確認し、**Commit changes** を選択します。

1. パイプラインが完了したら、**Secure > Vulnerability report** に移動します。プロジェクトで脆弱性が検出されなくなったことを確認できます。

## ラボガイド完了 {#lab-guide-complete}

これでこのラボの演習は完了です。他の[コースのラボガイド](/handbook/customer-experience/professional-services-engineering/education-services/ilt-labs/gitlabadvsechandson)も参照できます。

## 改善の提案 {#suggestions}

ラボの変更を提案する場合は、マージリクエストを提出してください。
