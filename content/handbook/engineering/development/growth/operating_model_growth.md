---
title: Growth ステージのオペレーティングモデル
description: "Growth チームの運営リズム: 1 つのチーム、1 つのロードマップ、週次の報告サイクル。"
upstream_path: "/handbook/engineering/development/growth/operating_model_growth/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:56:04+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T16:23:17-05:00"
---

## オペレーティングリズム

Growth は 1 つのロードマップを持つ 1 つのチームであり、GitLab.com とセルフマネージド全体のセルフサービス（Web Direct）初回注文に注力します。ロードマップでは、それぞれの顧客の課題がどれだけ直接的に初回注文につながるかに基づいて優先順位を付けます。従来のグループ境界を維持する代わりに、Product Management、UX、Engineering のリソースを、アジャイルかんばん方式で最も優先順位の高い業務に柔軟に割り当てます。

## 週次カデンス

**水曜日 06:00 UTC**

トリアージボットは `~"workflow::in dev"`、`~"workflow::in review"`、`~"workflow::verification"` とマークされた Issue のステータス更新スレッドを自動的に作成します。

担当者はボットのコメントテンプレートを使用して更新を提供し、利用可能な場合はデモリンクを含めることが期待されます。すべてのデモは録画され、`[Date]: Theme/title` のプレフィックスを付けた限定公開動画として[Growth 週次デモプレイリスト](https://www.youtube.com/playlist?list=PL05JrBw4t0KrwPNlpnpqeXIlIjOy_ifFl)にチームの参照用としてアップロードされるべきです。

**木曜日 20:00 UTC（終業時）**

DRI: Product Manager（インプットを収集）、Engineering Manager と UX（更新とデモを提供）

1. 週のキーウィン、デモ、次の優先事項を `#s_growth` に投稿する
2. Growth の 12 ヶ月ロードマップのステータスを指定された社内ドキュメントで更新します。

**金曜日 20:00 UTC（終業時）**

EM が Growth 週次レポートを公開します。レポートでは主要なテーマと優先事項を伝え、チーム単位のスループット（MR レート）、MR のサイクルタイム、リバート、インシデントを取り上げます。これらは個人の目標値にはせず、品質とあわせてチームの状況を把握するために使います。

**金曜日 18:00 UTC（CXO ミーティング）**

1. Web Direct 初回注文の進捗ペース、PLG メトリクス、運営上の優先事項を含むエグゼクティブサマリーを準備します
2. CXO ミーティングが終了したら、CXO のフィードバックとアクションアイテムを `#s_growth` に投稿する
