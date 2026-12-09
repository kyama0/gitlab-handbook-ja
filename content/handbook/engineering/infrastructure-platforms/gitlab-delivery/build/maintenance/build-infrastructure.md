---
title: "Distribution チームのインフラとメンテナンス - ビルドインフラ"
description: "Distributionチームのビルドノードの詳細とメンテナンスタスク"
upstream_path: "/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/maintenance/build-infrastructure/"
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
translated_at: "2026-12-09T13:00:51+00:00"
translator: codex
stale: false
lastmod: "2026-12-03T19:04:26Z"
---

## 共通リンク

- [Build チームのハンドブック](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/)
- [Build チームのインフラとメンテナンス](/handbook/engineering/infrastructure-platforms/gitlab-delivery/build/maintenance/)

## ビルドインフラ

Distribution は GitLab CI を使用してGNU/Linuxパッケージ、Dockerイメージ、AWS AMI、
およびユーザーのマシンに GitLab をインストールするために使用できるその他のアーティファクトをビルドします。
これらのビルドプロセスの多くはより大きな計算能力とリソースを必要とするため、
Distribution はこれらのリソースを提供するための独自インフラを維持しています。

### ランナーマネージャーマシン

Distribution チームは2台のランナーマネージャーマシンを管理しています。1台は GitLab.com 用、
もう1台はdev.gitlab.org用です。ランナーマネージャーの設定は
[chef-repo](https://gitlab.com/search?search=distribution&project_id=26735010&group_id=1112072)プロジェクトで管理され、
これらの設定と共に使用されるシークレットは[Vault](https://vault.gitlab.net)で管理されています。

ランナーは`runners-manager-distribution-(com|dev)-(blue|green)-<count>`という命名規則を使用しています。

NOTE: これらのランナーマネージャーにはまだブルー/グリーンデプロイメントが設定されていませんが、
[Issue 1138](https://gitlab.com/gitlab-org/distribution/team-tasks/-/issues/1138)では
これらのランナーマネージャーマシンでの GitLab Runnerのアップグレードを容易にするためにブルー/グリーン
デプロイメントの使用について検討しています。現在は、`gitlab.com`と`dev.gitlab.org`それぞれに
単一の「`blue`」ランナーマネージャーのみが利用可能です。

### ビルドマシン

`com`と`dev`の両方のランナーは、`autoscale`設定で`docker-machine`エグゼキューターを使用して
同一のマシンをスピンアップします。スピンアップされる各タイプのマシンは以下のとおりです：

1. `distribution-(com|dev)-amd64-runner-gcp` - このランナーはGCP上に100GB SSDを備えた
   `n1-highcpu-32`マシンをスピンアップし、`amd64`アーキテクチャ向けの`omnibus-gitlab`
   GNU/Linuxパッケージのビルドに使用されます。

1. `distribution-(com|dev)-arm64-runner-gcp` - このランナーはGCP上に100GB SSDを備えた
   `t2a-standard-8`マシンをスピンアップし、`arm64`アーキテクチャ向けの`omnibus-gitlab`
   GNU/Linuxパッケージのビルドに使用されます。

1. `distribution-(com|dev)-arm64-runner-aws` - このランナーはAWS上に100GB SSDを備えた
   `m6g.2xlarge`マシンをスピンアップし、`armv7`アーキテクチャ（Raspberry Pi）向けの
   `omnibus-gitlab` GNU/Linuxパッケージのビルドに使用されます。GCPのT2Aマシンは
   [32ビット命令セットをサポートしていない](https://cloud.google.com/compute/docs/general-purpose-machines#t2a_limitations)ため使用できませんが、
   AWSのGravitonはこれをサポートしているためです。

### メンテナンスタスク

**前提条件：**

- ノードへのアクセス権。
  - SSHアクセスは、[Chef Repo](https://gitlab.com/gitlab-com/gl-infra/chef-repo)に公開SSHキーと`build`グループアクセスを追加することで付与されます。この[アカウント例](https://gitlab.com/gitlab-com/gl-infra/chef-repo/-/blob/17825ae3faefcbe9b6d80117d63cd1c17186fc51/data_bags/users/balasankarc.json)を参照してください。
- [Chef Vault](https://vault.gitlab.net/)内の特定フォルダーへのアクセス権。
- [ops chef repo](https://gitlab.com/gitlab-com/gl-infra/chef-repo)のmasterへのマージ権限。
  これは通常チームメンバーには付与されていません。そのため MR を作成後、アクセス権を持つ人物
  （主に Infrastructure チームのメンバー）にレビューとマージを依頼してください。chef リポジトリの承認ルールはそのオーナーが定めます。このリポジトリへの変更は、[変更管理プロセス](/handbook/engineering/infrastructure-platforms/change-management/)の対象になる場合があります。

#### GitLab CI ランナーのバージョン変更

*Distribution チームのメンバー誰でも実行可能：*

   1. ランナーのバージョンを更新するchef repoへの新しいマージリクエストを作成します。

   1. 必須チェックに合格したことを確認します。Runner のバージョン更新は中リスクで、レビュアーが 1 人必要です。chef リポジトリ独自の承認ルールにも従ってください。

   1. 変更をchef repoにマージします。

   1. ノードにログインし、以下を実行します。

      ```sh
      sudo /root/runner_upgrade.sh
      ```

      これによりアップグレードが実行されます。chef-clientサービスを停止し、ランナーを停止して
      マシンをクリーンアップし、chef-clientを実行して新しいバージョンを取得し、
      最後に GitLab Runnerを再起動します。
