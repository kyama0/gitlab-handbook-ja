---
title: 週末の緊急事態 - セルフマネージドライセンスリクエスト
description: "セルフマネージドの週末ライセンス緊急事態に対するサポートプロセス"
category: GitLab Self-Managed licenses
upstream_path: /handbook/support/license-and-renewals/workflows/self-managed/license_for_weekend_emergencies/
upstream_sha: dbaf3e99a5cb5b1aa7bc08008557dfa33b9eaace
translated_at: "2026-12-20T09:51:20+09:00"
translator: claude
stale: false
lastmod: "2026-12-18T15:12:06-05:00"
---

## 概要

顧客が、期限切れのライセンスを直ちに置き換えるための新しいライセンスについて、緊急サポートリクエストを送信する場合があります。しかし、オンコールの Support Engineer は通常 CustomersDot へのアクセス権を持たず、手動でライセンスを生成できません。

このワークフローは、CustomersDot のアクセス有無にかかわらず Support の誰でも従えるステップを記述しており、**週末の**緊急事態をデエスカレーションするための短期間の Ultimate トライアルライセンスを生成できます。

**注意:** このワークフローは、顧客が以前に [Sales が生成した一時的な延長](/handbook/support/license-and-renewals/workflows/self-managed/trials/#sfdc-generated-trial-license-extensions)を受け取っている場合でも適用できます。

このワークフローは SaaS サブスクリプションの緊急事態を対象としません。詳細は [Customer Emergencies Workflow - SaaS License Emergencies](/handbook/support/workflows/customer_emergencies_workflows#saas-subscription-emergencies)を参照してください。

## 対象範囲

**有償**プランのセルフマネージド顧客で、ライセンス期間が現在の緊急事態の発生日から過去 3 日以内に終了したケースに対するライセンスリクエスト。

## 対象外

1. **有償**プランを持たない組織。
1. プロスペクト（見込み顧客）。

---

## ワークフロー

### Step 1: 顧客のサブスクリプションを確認する

1. 顧客に以下のスクリーンショットを依頼します。

    - Admin Area -> Overview -> Dashboard
    - Admin Area -> Subscription のサブスクリプションページ（古いバージョンでは License と表示される場合があります）
1. スクリーンショットをチケットに追加します。

### Step 2: トライアルライセンスを生成する {#step-2-generate-the-trial-license}

CustomersDot Admin Support Tool のワークフロー [Legacy license trials](../customersdot/support_tools.md#legacy-license-trials)を使用してください。

**Legacy license trials** ツールを使用して以下を行います。

- 緊急事態に応じた適切な**ユーザー数**、**プランコード**、**有効期限**でレガシートライアルライセンスを作成します。
- ライセンスのメール文面では 10 日間の Trial GitLab License と記載されるため、混乱を避けるために有効期限は現在から 10 日後に設定することをお勧めします。
- ライセンスをリクエスト元のメールアドレス（またはチケットで別途指定されたアドレス）に送信します。
- アクションを監査可能にするため、フォームに **Zendesk チケットリンク**を追加します。

すべての緊急セルフマネージドトライアルライセンスは、CustomersDot の "Legacy license trials" ワークフローに従う必要があります。
