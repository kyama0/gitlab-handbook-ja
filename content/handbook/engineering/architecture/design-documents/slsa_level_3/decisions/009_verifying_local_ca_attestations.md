---
layout: handbook-page-toc
title: "ADR 009: LOCAL_CA 証明の検証"
description: "この ADR では、ユーザーと GitLab CLI が LOCAL_CA 証明を検証する方法を記録します。証明書とアイデンティティをチェックするコンポーネント、cosign のコマンド、検証に必要な GitLab 側の情報を説明します。"
upstream_path: "/handbook/engineering/architecture/design-documents/slsa_level_3/decisions/009_verifying_local_ca_attestations/"
upstream_sha: "d1c0795b9f10d417ebf64a2e51eeda386a252623"
translated_at: "2026-12-11T13:22:19+00:00"
lastmod: "2026-12-08T10:04:05+05:30"
translator: codex
stale: false
---

## 背景 {#context}

[ADR 007](/handbook/engineering/architecture/design-documents/slsa_level_3/decisions/007_attestations_private_dedicated_self_hosted/)では、公開 Sigstore インフラストラクチャを使用できない証明には、PostgreSQL に鍵を保存する認証局（CA）が署名することを決定しました。私たちはこれを `LOCAL_CA` 証明方式と呼びます。各プロジェクトに専用の CA があります。[ADR 008](/handbook/engineering/architecture/design-documents/slsa_level_3/decisions/008_signing_local_ca_attestations/)には署名方法を記録しています。証明ごとにプロジェクトの CA がリーフ証明書を発行し、その証明書を Sigstore バンドルに埋め込みます。

この ADR では、`LOCAL_CA` 証明を検証する方法と、証明書とアイデンティティをどのコンポーネントがチェックするかを記録します。ADR 007 では、`glab` で次の処理を行う予定でした。

1. Attestations API からリーフ証明書の公開鍵を取得します。
1. `cosign verify-blob-attestation --key` を実行して署名をチェックします。
1. 証明書が信頼できる CA によって発行されたことと、そのサブジェクトがリポジトリに一致することを、自身のコードでチェックします。

その後、ADR 008 で、アイデンティティの格納先を証明書の Common Name（CN）から URI 形式の Subject Alternative Name（SAN）に変更しました。cosign は URI SAN を標準で読み取れるため、Sigstore 証明の場合と同様に、これらのチェックをすべて cosign 自身で行えるようになりました。

## 検討した選択肢 {#options-considered}

### 選択肢 A：`glab` で証明書をチェックし、cosign に公開鍵を渡す {#option-a-check-the-certificate-in-glab-then-give-cosign-the-public-key}

`glab` は Go の X.509 API を使って、プロジェクトの CA に照らしてリーフ証明書を検証し、有効期間と鍵用途を確認し、URI SAN が期待するアイデンティティと一致するかをチェックします。次に、その証明書から公開鍵を抽出して `cosign verify-blob-attestation --key` を実行し、署名、アーティファクトのダイジェスト、述語の型をチェックします。

利点は次のとおりです。

- 当初の ADR 007 の設計に沿っています。
- 証明書に Fulcio の issuer 拡張が不要です。
- 証明書を埋め込まないため、バンドルが小さくなります。

欠点は次のとおりです。

- 証明書の検証と SAN の照合を `glab` のコードとして私たちが保守し、テストする必要があります。
- リーフ証明書をバンドルとは別に保存し、提供する必要があります。
- cosign コマンドだけでは証明書やアイデンティティをチェックできないため、`glab` を使わずに検証するユーザーには追加の手順が必要です。

### 選択肢 B：cosign で証明書とアイデンティティをチェックする {#option-b-let-cosign-check-the-certificate-and-identity}

署名側は、リーフ証明書をバンドルに埋め込みます。`glab` はプロジェクトの CA をトラストルートとして、期待するアイデンティティおよび発行者とともに cosign に渡します。cosign は証明書チェーン、アイデンティティ、署名、アーティファクトのダイジェスト、述語の型をチェックします。

利点は次のとおりです。

- cosign の証明書検証を再利用でき、独自の検証処理を追加する必要がありません。
- オフラインでも、cosign だけで検証を再現できます。
- `glab` がすでに Sigstore 証明を検証している方法と一致します。

欠点は次のとおりです。

- CA を Sigstore のトラストルート形式で渡す必要があります。
- リーフ証明書を埋め込むため、バンドルが大きくなります。

どちらか一方の方式自体がより安全なわけではありません。いずれの方式でも、期待するアイデンティティと信頼する CA を、信頼できる情報源から取得する必要があります。

## 決定 {#decision}

**私たちは選択肢 B を採用し、証明書、アイデンティティ、署名は cosign でチェックすることにしました。** `glab` が行うのは、これらのチェックに必要な入力、つまりプロジェクトの CA 証明書から構築したトラストルート、期待するアイデンティティ、期待する発行者を cosign に渡すことだけです。以下でそれぞれを説明します。

この方式では、Sigstore 証明に対して cosign がすでに行っているチェックを再利用でき、`glab` に独自のチェックを追加せずに済みます。また、オフラインでも、誰でも cosign だけで `glab` の検証を再現できます。

2026 年 12 月時点の状況は次のとおりです。

- 署名側は実装済みで、`slsa_provenance_statement` フィーチャーフラグで制御します。GitLab 19.6 はリーフ証明書をバンドルに埋め込み、Attestations API は署名方式と CA 証明書を返します。
- 以下の cosign コマンドは動作します。cosign v3.1.3 と v3.1.6 でテストしました。
- `glab` での `LOCAL_CA` のサポートは開発中です。

### 検証コマンド {#verification-command}

バンドル、アーティファクト、プロジェクトの CA 証明書（`ca.crt.pem`）がある場合は、次のように検証します。

```shell
cosign trusted-root create \
  --fulcio 'url=https://gitlab.example.com,certificate-chain=ca.crt.pem' \
  --no-default-fulcio --no-default-rekor --no-default-ctfe --no-default-tsa \
  --out trusted-root.json

cosign verify-blob-attestation \
  --bundle attestation.bundle \
  --trusted-root trusted-root.json \
  --type slsaprovenance1 \
  --certificate-identity 'https://gitlab.example.com/my-group/my-project//.gitlab-ci.yml@refs/heads/main' \
  --certificate-oidc-issuer 'https://gitlab.example.com' \
  --insecure-ignore-tlog \
  --insecure-ignore-sct \
  -- artifact.txt
```

最初のコマンドは署名時と同じ方法でトラストルートを構築します（[ADR 008](/handbook/engineering/architecture/design-documents/slsa_level_3/decisions/008_signing_local_ca_attestations/#certificate-chain-check-at-signing-time)）。2 つ目のコマンドは証明をチェックします。

| フラグ | 理由 |
|---|---|
| `--bundle` | 証明の Sigstore バンドルを指定します。リーフ証明書はこのバンドルに埋め込まれています。 |
| `--trusted-root` | 公開 Sigstore のトラストルートに代えて、プロジェクトの CA を信頼します。 |
| `--type slsaprovenance1` | SLSA 出所 v1 のみを受け入れます。 |
| `--certificate-identity` | リーフ証明書の URI SAN が一致すべきアイデンティティです。 |
| `--certificate-oidc-issuer` | リーフ証明書の issuer 拡張が一致すべきインスタンスの URL です。 |
| `--insecure-ignore-tlog`, `--insecure-ignore-sct` | `LOCAL_CA` バンドルが通過できない 2 種類の透明性ログのチェックを省略します。詳細は以下を参照してください。 |
| `-- artifact.txt` | 検証対象のアーティファクトです。そのダイジェストが出所に記載されている必要があります。`--` により、ファイル名がフラグとして解釈されるのを防ぎます。 |

Sigstore 証明の検証と比較すると、`LOCAL_CA` の検証では `--trusted-root`、`--insecure-ignore-tlog`、`--insecure-ignore-sct` を追加します。ほかのフラグは同じです。

検証に成功すれば、次のことを確認できます。

- リーフ証明書のチェーンがプロジェクトの CA につながっています。
- リーフ証明書の URI SAN が期待するアイデンティティに一致し、issuer 拡張がインスタンスの URL に一致します。
- リーフキーで、このアーティファクトのダイジェストに対する SLSA 出所 v1 に署名しています。

`LOCAL_CA` バンドルには Rekor のエントリも署名付き証明書タイムスタンプ（SCT）もないため、`--insecure-ignore-tlog` と `--insecure-ignore-sct` が必要です。ADR 007 では、この方式で Rekor を使用しないことにしました。また、証明書は Fulcio が発行したものではないため、証明書透明性ログには登録されません。この 2 つのフラグを指定しても、証明書チェーン、アイデンティティ、署名のチェックは有効です。信頼の根拠は、公開ログの代わりにトラストルートに含めたプロジェクトの CA です。したがって検証により確認できるのは、プロジェクトの CA が発行した証明書に対応する鍵で証明に署名したことです。署名が公開の場に記録されたことまでは確認できません。

cosign は `--insecure-ignore-tlog` を `--rekor-threshold=0` に置き換えつつあります。従来のフラグは cosign v3 で非推奨とし、v4 で削除する計画です（[cosign の Issue 5229](https://github.com/sigstore/cosign/issues/5229)）。この変更が行われた場合も、私たちが渡すフラグが変わるだけで、この決定は変わりません。

### CA 証明書ごとにトラストルートのエントリを 1 つ作成する {#one-trusted-root-entry-for-each-ca-certificate}

GitLab はプロジェクトごとに CA を 1 つ作成し、現在はまだローテーションしていません。それでも Attestations API が CA 証明書のリストを返すのは、ローテーションの導入後も以前の CA で署名した証明を検証できるようにするためです。検証側は、非アクティブと記されたものも含め、リストにあるすべての証明書を信頼します。

各 CA 証明書を別々のファイルに保存し、ファイルごとに `--fulcio` オプションを 1 つ指定します。

```shell
cosign trusted-root create \
  --fulcio 'url=https://gitlab.example.com,certificate-chain=ca-1.crt.pem' \
  --fulcio 'url=https://gitlab.example.com,certificate-chain=ca-2.crt.pem' \
  --no-default-fulcio --no-default-rekor --no-default-ctfe --no-default-tsa \
  --out trusted-root.json
```

証明書は 1 つのファイルにまとめません。cosign は、`certificate-chain` ファイルを単一のチェーンとして読み込み、最後の証明書をルート、ほかの証明書をその中間証明書と見なします。その場合、最後の CA 以外が発行したリーフ証明書はチェーンのチェックに失敗します。プロジェクトの各 CA は独立したルートであるため、それぞれに専用のエントリが必要です。トラストルート内のいずれかの CA が発行したリーフ証明書であれば、cosign は受け入れます。

### リーフ証明書の内容を確認する {#inspecting-the-leaf-certificate}

バンドル内のリーフ証明書に含まれるアイデンティティ、issuer 拡張、有効期間などを確認するには、次のようにバンドルから証明書をデコードします。

```shell
jq -r '.verificationMaterial.certificate.rawBytes' attestation.bundle \
  | base64 -d \
  | openssl x509 -inform DER -noout -text
```

### 署名を偽造できない理由 {#why-the-signature-cant-be-forged}

プロジェクトの CA の秘密鍵がなければ、攻撃者はその CA につながる証明書を発行できません。CA はプロジェクトごとに異なるため、たとえアイデンティティが一致していても、別のプロジェクト用に発行された証明書はチェーンのチェックに失敗します。

アイデンティティは、パイプラインの `ci_config_ref_uri` の先頭にインスタンスのプロトコルを付けたものです。これにより、プロジェクト、CI 設定ファイル、ref を特定します。

```plaintext
<instance URL>/<project path>//<CI configuration file>@<ref>
```

この値はジョブではなく GitLab が生成し、[CI/CD ID トークン](https://docs.gitlab.com/ci/secrets/id_token_authentication/)の `ci_config_ref_uri` クレームと同じ形式です。プロジェクトで独自の CI/CD 設定パスを使用している場合、アイデンティティにはそのパスが含まれます。検証側が完全なアイデンティティを渡した場合は、証明書にあるアイデンティティが完全に一致する証明だけを受け入れます。

この仕組みは CA の秘密鍵が漏えいしないことを前提としています。秘密鍵を読み取れる人は誰でも、そのプロジェクトに対して有効な証明書を発行できます。読み取りにはデータベースへのアクセス権とインスタンスの暗号化キーが必要です。これには、インスタンス管理者と、バックアップおよびそのシークレットの両方を持つ人が含まれます。オンライン検証では、CA 証明書とバンドルの両方を提供するインスタンスも信頼します。以前に取得した CA 証明書を固定しておけば、後からインスタンスが別の CA を提示しても検出できますが、CA の秘密鍵の盗難には対処できません。

### 検証のために GitLab から取得する情報 {#what-verifiers-need-from-gitlab}

オンラインで検証する際、`glab` は [Attestations API](https://docs.gitlab.com/api/attestations/) から次の 3 つの情報を取得します。

1. **各証明の署名方式。** `glab` は `sigstore` の場合は Sigstore の検証経路を、`local_ca` の場合は `LOCAL_CA` の検証経路を使用します。もう一方の経路にフォールバックすることはありません。
1. **プロジェクトの CA 証明書。** `glab` は API が返すすべての証明書を信頼し、それぞれに `--fulcio` エントリを 1 つ指定します。
1. **バンドル。**

`glab` は期待するアイデンティティと発行者を自ら決定します。これらの値を証明書から取得することはありません。

- 発行者はインスタンスの URL です。
- アイデンティティは、そのプロジェクトのいずれかのパイプラインです。`glab` はプロジェクトの URL をエスケープしたうえで、`--certificate-identity-regexp '^<project URL>//'` を渡します。`//` は GitLab がプロジェクトパスの直後に書き込む区切り文字なので、この正規表現はこのプロジェクトにだけ一致します。

オンラインでは、どちらの値もプロジェクトの `web_url` から取得します。特定の CI 設定ファイルと ref の組み合わせだけを受け入れたい場合は、上記の例のように cosign に `--certificate-identity` を指定して実行し、完全なアイデンティティを固定します。

### オフラインでの検証 {#offline-verification}

バンドル、アーティファクト、プロジェクトの CA 証明書があれば、GitLab にアクセスできなくても上記の 2 つのコマンドで検証できます。CA 証明書は信頼できる情報源から取得する必要があります。たとえば GitLab から事前に取得し、固定しておきます。

## 影響 {#consequences}

### 良い影響 {#positive}

- `glab` に X.509 の検証コードを用意する必要がありません。
- ユーザーは cosign だけで `glab` のチェックを再現できます。
- Sigstore と `LOCAL_CA` の検証手順は同じ形で、主な違いは cosign に渡すフラグです。
- 別のプロジェクトの CA が発行した証明書は、チェーンのチェックに失敗します。そのため、新しいプロジェクトが古いパスを再利用しても、旧プロジェクトの CA のコピーを固定した検証に合格する証明は生成できません。

### 悪い影響 {#negative}

- 検証側は、Sigstore 形式のトラストルートを構築するか、ダウンロードする必要があります。
- リーフ証明書を埋め込むため、バンドルが大きくなります。
- cosign は現在時刻に照らしてリーフ証明書をチェックするため、有効期限が過ぎると検証に失敗します。
- 証明には署名時点のプロジェクトパスが記載されます。プロジェクトの名前を変更したり移管したりすると、`glab` は新しいパスからアイデンティティを構築するため、以前の証明を拒否します。以前の証明を検証するには、古いパスを含むアイデンティティを指定して cosign を実行します。

## 参考資料 {#references}

- [ADR 007: プライベートリポジトリ、GitLab Dedicated、Self-Managed インスタンスの証明](/handbook/engineering/architecture/design-documents/slsa_level_3/decisions/007_attestations_private_dedicated_self_hosted/)
- [ADR 008: LOCAL_CA 証明への署名](/handbook/engineering/architecture/design-documents/slsa_level_3/decisions/008_signing_local_ca_attestations/)
- [Attestations API](https://docs.gitlab.com/api/attestations/)
- [cosign の証明書のアイデンティティに関するオプション](https://github.com/sigstore/cosign/blob/main/cmd/cosign/cli/options/certificate.go)
- [cosign trusted-root create](https://github.com/sigstore/cosign/blob/main/doc/cosign_trusted-root_create.md)
- [cosign verify-blob-attestation](https://github.com/sigstore/cosign/blob/main/doc/cosign_verify-blob-attestation.md)
- [Fulcio 証明書仕様](https://github.com/sigstore/fulcio/blob/main/docs/certificate-specification.md)
