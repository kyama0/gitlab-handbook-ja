---
title: "管理文書の取り扱い手順"
description: "GitLab では、ポリシーと標準で何が求められるかを定め、それらを実行に移す手順に沿って統制活動を行います。"
controlled_document: true
upstream_path: /handbook/security/controlled-document-procedure/
upstream_sha: 52419353ea755a1ac823553385f8636ff2fcde17
lastmod: "2026-10-30T14:17:26-04:00"
translated_at: "2026-11-01T06:33:04+00:00"
translator: codex
stale: false
---

{{< label name="Visibility: Audit" color="#E24329" >}}

## 目的 {#purpose}

GitLab では、ポリシーと標準で何が求められるかを定め、それらを実行に移す手順に沿って統制活動を行います。

この手順の目的は、法律や規制上の要件を階層別に管理し、GitLab 全体で管理文書の作成と維持の方法を統一することです。

GitLab には 2 種類の文書があります。

1. 管理文書は、ポリシー、手順、標準、ガイドラインに関する文書で、変更管理の対象となります。規制の遵守、顧客の信頼の確保、セキュリティのベストプラクティスの実践のうち、1 つ以上を目的として維持します。変更を承認できるのは、[CODEOWNERS](https://docs.gitlab.com/user/project/codeowners/) ファイルで指定されたメンテナだけです。
1. 非管理文書は、厳密な変更管理が不要なその他すべての文書です。

GitLab では、誰でもいつでも MR を提出して管理文書を作成したり変更を提案したりできます。皆さんからの MR を歓迎し、積極的な参加をお勧めします。

## 適用範囲 {#scope}

この手順は、GitLab が法律、規制、契約上の要件を満たすために作成するすべての[管理文書](#list-of-controlled-documents)に適用されます。非管理文書は性質上、随時変更されるため、この手順の対象外です。

## 役割と責任 {#roles--responsibilities}

| 役割  | 責任 |
|-----------|-----------|
| Security Compliance Team | 統制の継続的な監視の一環として、セキュリティポリシーを実施・維持し、その実施に必要な標準と手順を監督します |
| Security Governance Team | 管理文書の年次レビューを実施します |
| Security Assurance Management (Code Owners) | この手順の変更を承認します |
| Control Owners | セキュリティポリシーと標準を実行に移すための手順を定め、実施します |

## 手順 {#procedure}

### 階層別の定義 {#definitions-by-hierarchy}

![管理文書のピラミッド](/images/security/security-assurance/CDPyramidv2.png)

- ポリシーは、GitLab の基本方針を示し、目標、目的、文化を定めるものです。通常、法律、規制、契約上の義務を果たすために策定します。組織単位（例：Security Compliance Team や Legal & Ethics Compliance Team）で一元管理することを前提としています。
- 標準は、正式なポリシーを実行に移すために、必ず取るべき行動や守るべきルールを具体的に定め、実施の指針を示すものです。技術図面で示す場合もあります。
- 手順は、特定のポリシーと、それを補う標準がある場合はその標準も実行に移すために、作業の進め方を順に詳しく示すものです。セキュリティ対策を業務プロセスに組み込む際に、そのプロセスや統制の責任者が手順を個別に管理します。

### 作成 {#creation}

管理文書には、少なくとも次の主要項目を含めることをお勧めします。

- 目的：その管理文書を導入する理由を簡潔に説明します。
- 適用範囲：管理文書を誰に、または何に適用するかを示します。
- 役割と責任：誰が何を担当するかを示します。責任者を記載する際は、個人名を避け、部門名または役割名を使うことをお勧めします。
- ポリシーの内容、標準、または手順：詳細を記載します。
- 例外：管理文書の例外をどのように追跡するかを定めます。
- 参考資料：手順書には、その手順の根拠となるポリシーまたは標準を明記することをお勧めします。手順書が他の 1 つ以上の手順や非管理文書に関連する場合もあります。

### 公開 {#publishing}

管理文書を新たに作成したり変更したりする場合は、公開前に、Code Owners ファイルに記載された担当部門の管理職またはその部門が正式に指名した代表者の承認を得る必要があります。

管理文書の大半は、社外からも閲覧できる[ハンドブック](/)に掲載します。ただし、[非公開データ](/handbook/security/policies_and_standards/data-classification-standard/)を含む場合は、社内の GitLab プロジェクトや社内限定のハンドブックページなど、*社内に限って* 閲覧できる方法で公開することをお勧めします。管理文書は社内の全チームメンバーが閲覧できるようにするのが望ましいです。

#### ハンドブックヘッダー {#handbook-header}

管理文書として分類するには、ハンドブックのフロントマターに[管理文書用の属性](http://handbook.gitlab.com/docs/frontmatter/)を設定する必要があります。この属性を設定すると、警告ヘッダーも表示されます。

監査向けの管理文書については、フロントマターの下に以下のラベルを追加してください。

```{{< label name="Visibility: Audit" color="#E24329" >}}```

監査向けでない管理文書については、フロントマターの下に以下のラベルを追加してください。

```{{< label name="Visibility: Non-Audit" color="#428BCA" >}}```

記入例は WebIDE でこのページを開いて確認できます。

### レビュー {#review}

管理文書は少なくとも年 1 回、レビューと承認を受ける必要があります。業務上の必要に応じて随時更新することもできます。変更をマージする前に、その管理文書のコードオーナーの承認を得る必要があります。

管理文書のレビュアーは、次の作業を行う必要があります。

1. 透明性を確保するため、説明欄を読めば「何を変更するのか」と「なぜ変更するのか」の両方がすぐにわかることを確認します。タイトルは変更内容が明確に伝わる簡潔なものが望ましいです。
1. チームメンバーへの告知（[Slack、社内ニュースレター](/handbook/people-group/employment-branding/people-communications/)）が予定されていることを確認し、[MR テンプレートの該当タスク](https://gitlab.com/gitlab-com/www-gitlab-com/-/blob/master/.gitlab/merge_request_templates/Default.md)にチェックを入れます。

#### 管理文書一覧 {#list-of-controlled-documents}

[現在の管理文書一覧](https://codeowners-analysis-6022f6.gitlab.io/)。

## 例外 {#exceptions}

管理文書の承認者は、その文書の例外を監査可能な形式で追跡し、承認する必要があります。例外の取り扱い手順は各文書で定めておくことをお勧めします。

規制やコンプライアンス、機密性、完全性、可用性などに関する情報セキュリティ要件を最も容易に満たす方法は、会社が全社的にサポートまたは推奨する業界標準を採用することです。GitLab は最小権限の原則に従っていますが、職務や会社のニーズによっては、全社的にサポートまたは推奨する業界の技術を利用できない場合があることも認識しています。こうした標準や推奨技術の適用に例外を設けることは推奨していません。ただし、次の条件をすべて満たす場合は例外を検討することがあります。管理文書の例外を正当化できる合理的な理由が業務上または研究上あること、代替技術を適切に導入・維持するためのリソースが十分にあること、本書と関連文書に示した手順に従い、他のポリシーや標準も守ることです。

チームメンバーが通常の業務手順に対する例外や、ポリシーで認められているその他の例外を必要とする場合、申請者は Security Assurance Department に[例外申請](https://gitlab.com/gitlab-com/gl-security/security-assurance/governance-and-field-security/governance/security-governance/-/issues/new?issuable_template=controlled_documents_exception_request)を提出する必要があります。申請には、少なくとも Issue テンプレートに示された項目をすべて含めてください。

例外申請の承認要件は Issue テンプレートに記載されています。申請者には、承認マトリクスで必要な承認者を確認し、該当者をタグ付けすることをお勧めします。

事業部門が決定に異議を申し立てる場合は、Legal のメールアドレス legal@gitlab.com に申し立てを送ります。Legal は、例外を認めた場合に会社が負うと想定されるリスクについて意見書を作成します。意見書は、最終判断を下す CEO と CFO に送付されます。

例外を承認する際は、必ず次の対応を行います。

- リスクにさらされる度合いや被害を減らすための代替統制を推奨します（たとえば、財務上重要なシステムの管理者権限を付与する場合、そのシステムでのユーザーの操作について監査ログの記録やレビューが必要になることがあります）。
- 関連する例外申請の Issue に承認を記録します。Issue の「Approvals」欄はすべてのセクションに記入する必要があります。

例外申請の提出後は、通常、次のように進みます。

- 申請者は、例外申請の種類に応じて、所属部門の責任者またはポリシー、標準、手順のいずれかのメンテナから承認を得ます。
- 申請者の所属部門が承認した後、該当する文書を管理するチームが例外申請をレビューします。
  - Security Compliance は、例外申請が現在のコンプライアンス対応や今後の対応計画に影響するかどうかを判断します。
  - Controlled Document Owner は申請をレビューし、適切な代替統制が文書化されていることを確認します。申請に伴うリスクの大きさを総合的に判断する際は、Security Compliance や他の SME の意見を考慮します。
- Controlled Document Owner は最終決定を文書化し、必要に応じて、例外に伴うリスクを軽減するために推奨する行動計画も記載します。
- 例外は中央の例外管理スペースに記録されます。
- 例外は有効期限が近づくとレビューされます。延長するには、新たに延長を申請し、承認を得る必要があります。

## 参考資料 {#references}

- [GCF コンプライアンスコントロール](/handbook/security/security-assurance/security-compliance/sec-controls/)
- [データ分類標準](/handbook/security/policies_and_standards/data-classification-standard/)
- [管理文書作業指示書](https://gitlab.com/gitlab-com/gl-security/security-assurance/governance-and-field-security/governance/controlled-documents-program/-/blob/main/runbooks/controlled_document_annual_review_work_instruction.md)
