---
title: 基礎を理解する
upstream_path: /handbook/engineering/development/sec/oncall/understanding-the-basics/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:22:54+00:00"
translator: codex
stale: false
lastmod: "2026-12-04T10:17:32+13:00"
---

## Tier 2 オンコールとは何か？

インシデント対応を病院のトリアージシステムのように考えてみてください：

Tier 1（SRE と SIRT）は、プラットフォームとインフラのアラートの一次対応者です。各チームが自分たちのサービスのオンコールを担当するため、Tier 2 でサービスのオーナーが対応に加わります。Tier 1 は、実際に何が故障していて、どの程度深刻なのかを判断します。

Tier 2（SME スペシャリスト）は、問題が特定のドメインやサービスの深い知識を必要とするときに呼び出される専門家です。あなたは特定のシステムのコード、アーキテクチャ、特性を内側から知っています。

Tier 1 があなたのチームのサービスで複雑な問題に直面したら、あなたにエスカレーションします。その問題の解決を任されている専門家があなたです。

## これは私たちの組織にどのように位置づけられますか？

私たちのインシデント対応には複数のレイヤーがあり、適切な問題を適切なタイミングで適切な人が対処できるようにします：

```mermaid
graph TD
    A["🚨 Alert Triggered"] --> B["Tier 1 On-Call<br/>First Responders"]
    B --> C{"Requires Domain<br/>Expertise?"}
    C -->|No| D["✅ Tier 1 Resolves"]
    D --> E["📝 Document & Close"]
    C -->|Yes| F["📞 Escalate to Tier 2"]
    F --> G["Tier 2 SME<br/>Sec Specialist<br/>YOU"]
    G --> H["🔍 Investigate &<br/>Apply Deep Knowledge"]
    H --> I{"Complex<br/>Escalation?"}
    I -->|No| J["✅ Tier 2 Resolves"]
    I -->|Yes| K["📞 Escalate to<br/>Management"]
    J --> L["📝 Document & Close"]
    K --> L
    
    style A fill:#ff6b6b
    style B fill:#4ecdc4
    style G fill:#ffe66d
    style D fill:#95e1d3
    style J fill:#95e1d3
    style E fill:#c7f0d8
    style L fill:#c7f0d8
    style K fill:#f38181
```

## Tier 2 オンコールは実際に何を伴いますか？

オンコールを担当するときは、自分のタイムゾーンに合わせた 8 時間のシフト中に連絡が取れる状態を保ち、重大な問題で呼び出されたら 15 分以内に応答します。自チームのサービスで起きた問題を調査・解決し、インシデント中は進捗と次のアクションを伝えます。他の人が学べるよう何が起きたかを記録し、シフト終了時には次のオンコールエンジニアに引き継ぎます。

すべてを知っていたり、あらゆる問題をその場で修正できたりする必要はありません。問題が起きたときに連絡が取れ、主体的に調査に取り組めることが期待されています。他チームのサービスで起きる問題を、1 人のエンジニアがすべて詳しく調査し、デバッグできるとは限りません。それで問題ありません。できる限り対応したうえで、そのチームの Slack で相談するか、二次対応にエスカレーションし、そのチームのメンバーを探すのを手伝ってもらってください。

## なぜ Tier 2 オンコールがあるのか？

このプログラムには、領域固有のセキュリティ問題に専門家がすぐ対応できるようにしてプラットフォームを安定させること、問題のたびに全員を呼び出さずに負荷を分散すること、本番環境の問題への責任と経験を通じてエンジニアを育成すること、障害の内容と修正方法を記録して組織に知識を蓄積すること、という目的があります。これはサービスのオーナーシップを反映しています。サービスを構築するチームが、最初のコミットから本番環境までそのサービスを運用します。

## 誰が関与していますか？

Tier 2 オンコールプログラムには、自チームのサービスを担当する Tier 2 エンジニアとしてのあなたとチームメンバー、スケジュールとエスカレーション経路を管理するローテーションリーダー、一次対応者としてあなたを呼び出す Tier 1 オンコール、複雑なインシデントで調整を担う IMOC、支援とエスカレーション対応を行うマネジメントが関わります。

### 関連ページ

- [初めてのシフト](/handbook/engineering/development/sec/oncall/your-first-shift) — 最初のオンコールローテーションの準備をする
- [コミュニケーションと文化](/handbook/engineering/development/sec/oncall/communication-and-culture) — インシデント中のコミュニケーション方法を学ぶ
- [オンコールのプロセスとポリシー](/handbook/engineering/infrastructure-platforms/incident-management/on-call/) — Tier 2 固有の責任について学ぶ
