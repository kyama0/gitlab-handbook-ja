---
title: "Build チームでの Renovate の利用方法"
description: "Build チームが利用する外部 GitLab プロジェクト、それらからの MR を処理する方法、Renovate のメンテナンスと新しい依存関係の追加に役立つ資料を紹介します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/maintenance/renovate/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:42:01+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T19:05:38Z"
---

## 共通リンク

* [Renovate](https://www.mend.io/renovate)
* [Renovate ドキュメント](https://docs.renovatebot.com)

## はじめに

私たちは Renovate を使って外部リポジトリを監視し、アップグレードがリリースされると、対応するプロジェクトにマージリクエストを作成します。

現在これを使用しているプロジェクトは以下のとおりです：

* [omnibus-gitlab](https://gitlab.com/gitlab-org/omnibus-gitlab)
  * [オープン中のマージリクエスト](https://gitlab.com/gitlab-org/omnibus-gitlab/-/issues/8557)
* [CNG イメージ](https://gitlab.com/gitlab-org/build/CNG)
  * [オープン中のマージリクエスト](https://gitlab.com/gitlab-org/build/CNG/-/issues/1927)
* [charts/gitlab](https://gitlab.com/gitlab-org/charts/gitlab)
  * [オープン中のマージリクエスト](https://gitlab.com/gitlab-org/charts/gitlab/-/issues/5629)
* [cloud-native/gitlab-operator](https://gitlab.com/gitlab-org/cloud-native/gitlab-operator)
  * [オープン中のマージリクエスト](https://gitlab.com/gitlab-org/cloud-native/gitlab-operator/-/issues/1688)

リポジトリのすべての依存関係は[Renovate ボットのリポジトリ](https://gitlab.com/gitlab-org/frontend/renovate-gitlab-bot/-/tree/main/renovate/distribution)で定義されています。

## マージリクエストの処理

プロジェクトにマージリクエストが作成されると、チームの[リスクに応じたマージリクエストのワークフロー](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/merge_requests/#workflow)に従って分類します。

* パッチバージョンとマイナーバージョンの更新は低リスクです。GitLab Duo のレビューで指摘された事項に対処し、必須チェックに合格すると、自動的にマージします。
  SOX の対象プロジェクトには、引き続き既存の承認要件が適用されます。
* メジャーバージョンの更新、認証や暗号処理を担うコンポーネントの更新、または同梱のデータベースの更新には、レビュアーが 1 人必要です。
* 高リスクの更新には、独立した 2 人目のレビュアーが必要です。セキュリティ修正は常に高リスクです。

マージリクエストに適時に対応する責任は、Build チーム全員にあります。チームメンバーは、対応可能なマージリクエストに取り組む際に、他の担当者を外して自分を担当者に設定します。アップグレードの対象となるマイルストーンを決め、ソフトウェアの新しいバージョンが想定どおりに動作するかを確認してください。問題がなければ、変更履歴に項目を追加し、リスク区分に従ってマージします。

チームメンバーはエージェントを使って、変更履歴の項目を下書きし、依存関係の更新でパイプラインが失敗した原因を調べ、アップグレードでビルドが失敗した場合は互換性を保つための修正案を作成します。マージリクエストを次の段階に進める前に、エージェントに指示を出したチームメンバーがその出力をレビューします。

### omnibus-gitlab

マージリクエストのパイプラインから別のパイプラインを起動し、そこでパッケージをビルドして、そのパッケージに対して gitlab-qa を実行します。ソフトウェアによっては手動テストが必要な場合があります。問題がないことを確認したら、変更履歴に項目を追加し、リスク区分に従ってマージリクエストをマージします。

### CNG

パイプラインは必要なソフトウェアを使用して新しいイメージセットをビルドします。Helm チャートのインスタンスを起動し、そのインスタンスに対してテストを実施します。完了したら、リスク区分に従って MR をマージします。

### charts/gitlab

パイプラインでチャートのレビューアプリ版をインストールし、そのレビューアプリに対して仕様テストと QA テストの両方を実行します。ソフトウェアによっては手動テストが必要な場合があります。問題がないことを確認したら、変更履歴に項目を追加し、リスク区分に従ってマージリクエストをマージします。

## Renovate のデバッグ

Renovate をデバッグするには、MR パイプラインによって生成されたログとアーティファクトを確認します。
この[マージリクエスト](https://gitlab.com/gitlab-org/frontend/renovate-gitlab-bot/-/merge_requests/863#note_1949448556)に例があります。

## Renovate のローカルデバッグ

パイプラインは実行に時間がかかるため、より速いフィードバックを得るために Renovate をローカルでデバッグすると便利です。

ローカルでテストする方法を説明した[スニペット](https://gitlab.com/-/snippets/3761950)があります。

## 追加情報

* [Build: Renovate GitLab Bot 101](https://gitlab.com/gitlab-org/distribution/distributions-101/-/tree/main/GitLab%20Renovate%20Bot?ref_type=heads)に追加情報があります。
* 新しい依存関係を追加するための具体的な手順は[Renovate GitLab ドキュメント](https://gitlab.com/gitlab-org/frontend/renovate-gitlab-bot/-/blob/main/docs/setting-up-a-new-project.md)にあります。
