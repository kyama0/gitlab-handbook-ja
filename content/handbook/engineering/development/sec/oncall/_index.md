---
title: "Sec Tier 2 オンコール"
description: "Security Platform および Security Governance ステージの Tier 2 オンコールプログラムの概要。"
upstream_path: /handbook/engineering/development/sec/oncall/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:22:54+00:00"
translator: codex
stale: false
lastmod: "2026-12-04T11:31:42+13:00"
---

Sec Tier 2 オンコールプログラムへようこそ！ このドキュメントでは、私たちのサービスのオンコールを担当するうえで知っておくべきことを説明します。対象となる Security Platform と Security Governance の両ステージは、1 つのローテーションを共有しています。

## Tier 2 オンコールとは？

[Tier 2 オンコール](/handbook/engineering/development/sec/oncall/understanding-the-basics)は、GitLab におけるインシデント対応の第 2 段階です。私たちのサービスに重大な問題が発生し、一次対応者（SRE/SIRT）だけでは解決できない場合、Tier 2 エンジニアが専門家として、Security Platform と Security Governance の領域に固有の問題に対応します。

Act 2 では、チームはリリースしたサービスについて、最初のコミットから本番運用まで、オンコールも含めて責任を持ちます。現在、このローテーションに参加するチームは Tier 2 オンコールを通じてその責任を果たしています。SRE と SIRT は引き続きプラットフォームとインフラのインシデントの一次対応を担当し、SRE の重点はインフラ、自動化、各チームへの支援に移っていきます。

## はじめに

プログラムが初めてですか？[最初のシフト](/handbook/engineering/development/sec/oncall/your-first-shift)から、Tier 2 オンコールの意味とインシデント対応構造での位置付けを学んでください。最初のオンコールローテーションに備えるために必要なすべての準備をご案内します。

## プログラム管理

ローテーションの仕組みを理解することが不可欠です。チームメンバーが[システムに追加・削除・追跡される方法](/handbook/engineering/development/sec/oncall/coverage-and-scheduling)を学んでください。シフトはチーム全体で公平に分配されており、スケジュールを簡単に確認できます。また、適切なカバレッジを確保するために [PTO、オーバーライド、祝日を管理](/handbook/engineering/development/sec/oncall/time-off-and-holidays)するための明確なプロセスがあります。

## シフト中

実際にオンコールを担当する際は、呼び出しを受けたときの対応とエスカレーションの仕組みを理解しておく必要があります。オンコールプラットフォームの Incident.io には、固有の技術的なセットアップ要件と利用ガイドラインがあります。対応手順はランブックやプレイブックを参照します。対応を途切れさせないため、[次のエンジニアに適切に引き継ぐ方法](/handbook/engineering/development/sec/oncall/handoff-and-continuity)も確認してください。ランブックとプレイブックはエンジニアと AI エージェントの双方が作業の背景を理解するために使います。具体的な内容にして最新の状態を保ち、対象サービスへのリンクを記載してください。

## ツールとドキュメント

オンコールで効果的に機能するために特定の[ツール](/handbook/engineering/development/sec/oncall/tools-and-access)へのアクセスが必要です。監視とダッシュボードは、問題が発生したときの調査に不可欠です。迅速にスピードアップするための包括的なオンボーディングと学習リソースを提供しています。

## 統合と調整

Tier 2 オンコールは IMOC や他のプログラムを含む他のオンコールローテーションと統合されています。[コミュニケーションとカルチャー](/handbook/engineering/development/sec/oncall/communication-and-culture)、および[ローテーションへの参加と離脱](/handbook/engineering/development/sec/oncall/joining-and-leaving-rotation)を重視しています。

## 追跡と改善

私たちは、目指す成果を把握し、[達成状況](/handbook/engineering/development/sec/oncall/measuring-success)を測るためにパフォーマンス指標を追跡しています。フィードバックや改善の提案を積極的に求めていますので、プログラムでの経験をぜひ共有してください。各チームは、担当するサービスのエラーバジェットを管理します。バジェットを使い切ったサービスでは、信頼性が回復するまで機能開発を一時停止します。

ご質問があれば、[ローテーションリーダー](/handbook/engineering/development/sec/oncall/rotation-leader)に聞いてください。皆さんの成功をサポートするために存在しています！

### 関連ページ

- [最初のシフト](/handbook/engineering/development/sec/oncall/your-first-shift) — 新しいオンコールエンジニアとして始める
- [カバレッジとスケジューリング](/handbook/engineering/development/sec/oncall/coverage-and-scheduling) — オンコールスケジュールを確認する
- [ツールとアクセス](/handbook/engineering/development/sec/oncall/tools-and-access) — 必要なツールとアクセスをセットアップする
