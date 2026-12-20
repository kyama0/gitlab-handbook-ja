---
title: "GitLab agent For Kubernetes がデプロイしたリソースの表示と管理"
status: implemented
creation-date: "2022-11-23"
authors: [ "@shinya.maeda" ]
coach: "@DylanGriffith"
approvers: [ "@nagyv-gitlab", "@cbalane", "@hustewart", "@hfyngvason" ]
owning-stage: "~devops::deploy"
participating-stages: [Environments]
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/gitlab_agent_deployments/
upstream_sha: ec55f130cc95389b6faf798cebffd864abdbb4c5
translated_at: "2026-04-27T08:55:32Z"
translator: claude
stale: false
lastmod: "2026-01-13T10:32:02+01:00"
---

{{< engineering/design-document-header >}}

## 概要

[GitLab Kubernetes Dashboard](https://gitlab.com/groups/gitlab-org/-/epics/2493) エピックの一環として、GitLab agent For Kubernetes によってデプロイされたリソースをユーザーが表示・管理できるようにすることが求められています。Environment の一覧ページや詳細ページといった GitLab UI から、ユーザーが対象リソースを直接操作できるようにします。

本ブループリントでは、両者の関連付けをどのように確立し、各ドメインモデルが互いにどう連携するかを説明します。

## 動機

### 目標

- 提案するアーキテクチャを [GitLab Kubernetes Dashboard](https://gitlab.com/groups/gitlab-org/-/epics/2493) で利用できること。
- 提案するアーキテクチャを [Organization レベルの Environment ダッシュボード](https://gitlab.com/gitlab-org/gitlab/-/issues/241506)で利用できること。
- クラスターのリソースとイベントを [GitLab Environment](https://docs.gitlab.com/ee/ci/environments/index.html) 単位で可視化できること（デプロイコミットによって直接または間接的に管理されるリソースにスコープを絞った Environment 別のビュー）。
- GitOps モードと [CI Access モード](https://docs.gitlab.com/ee/user/clusters/agent/ci_cd_workflow.html#authorize-the-agent)の両方をサポートすること。

### 対象外

- [GitLab Kubernetes Dashboard](https://gitlab.com/groups/gitlab-org/-/epics/2493) および [Organization レベルの Environment ダッシュボード](https://gitlab.com/gitlab-org/gitlab/-/issues/241506)の詳細設計。
- [保護 Environment](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)、[デプロイ承認](https://docs.gitlab.com/ee/ci/environments/deployment_approvals.html)、[デプロイの安全性](https://docs.gitlab.com/ee/ci/environments/deployment_safety.html)、[Environment のロールバック](https://docs.gitlab.com/ee/ci/environments/index.html#environment-rollback)など、GitLab CI/CD パイプラインに依存する Environment / デプロイ機能のサポート。これらの機能は CI Access モードではすでに利用可能ですが、GitOps モードでは利用できません。

## 提案

### 概要

- GitLab Environment と GitLab agent For Kubernetes は 1 対 1 の関係を持ちます。
- GitLab Environment は、接続された [agent](https://docs.gitlab.com/ee/user/clusters/agent/index.html) が生成したすべてのリソースを追跡します。これにはマニフェストファイルに記述されたリソースだけでなく、そこから派生して生成されたリソース（たとえば `Deployment` マニフェストによって作成された `Pod` など）も含まれます。
- GitLab Environment は `Deployment` => `ReplicaSet` => `Pod` のような依存関係グラフを描画します。これにより ArgoCD スタイルのリソースビューを提供します。
- GitLab Environment は、`Healthy`、`Progressing`、`Degraded` など各リソースの状態を集約した Resource Health ステータスを持ちます。

```mermaid
flowchart LR
  subgraph Kubernetes["Kubernetes"]
    subgraph ResourceGroupProduction["Production"]
      direction LR
      ResourceGroupProductionService(["Service"])
      ResourceGroupProductionDeployment(["Deployment"])
      ResourceGroupProductionPod1(["Pod1"])
      ResourceGroupProductionPod2(["Pod2"])
    end
    subgraph ResourceGroupStaging["Staging"]
      direction LR
      ResourceGroupStagingService(["Service"])
      ResourceGroupStagingDeployment(["Deployment"])
      ResourceGroupStagingPod1(["Pod1"])
      ResourceGroupStagingPod2(["Pod2"])
    end
  end

  subgraph GitLab
    subgraph Organization
      subgraph Project
        environment1["production environment"]
        environment2["staging environment"]
      end
    end
  end

  environment1 --- ResourceGroupProduction
  environment2 --- ResourceGroupStaging
  ResourceGroupProductionService -.- ResourceGroupProductionDeployment
  ResourceGroupProductionDeployment -.- ResourceGroupProductionPod1
  ResourceGroupProductionDeployment -.- ResourceGroupProductionPod2
  ResourceGroupStagingService -.- ResourceGroupStagingDeployment
  ResourceGroupStagingDeployment -.- ResourceGroupStagingPod1
  ResourceGroupStagingDeployment -.- ResourceGroupStagingPod2
```

### 既存のコンポーネントと関係性

- [GitLab プロジェクト](https://docs.gitlab.com/ee/user/project/working_with_projects.html)と GitLab Environment は 1 対多の関係を持ちます。
- GitLab プロジェクトと Agent は 1 対多の*直接的な*関係を持ちます。特定の agent を所有できるプロジェクトは 1 つだけです。
- GitOps モード
  - GitLab プロジェクトと Agent の間には、多対多の*間接的な*関係はまだ*ありません*。これは [Agent 設定プロジェクト外のマニフェストプロジェクト](https://gitlab.com/groups/gitlab-org/-/epics/7704)でサポートされる予定です。
- [CI Access モード](https://docs.gitlab.com/ee/user/clusters/agent/ci_cd_workflow.html#authorize-the-agent)
  - GitLab プロジェクトと Agent は多対多の*間接的な*関係を持ちます。agent を所有するプロジェクトは[他のプロジェクトとアクセス権を共有](https://docs.gitlab.com/ee/user/clusters/agent/ci_cd_workflow.html#authorize-the-agent-to-access-projects-in-your-groups)できます（注: 厳密にはジョブトークン認証を用いるため、プロジェクト内で実行中のジョブにのみクラスターへのアクセスが許可されます）。

### 解決すべき課題

- GitLab Environment が、外部キーとして GitLab agent For Kubernetes の ID を保持するようにする。
- GitLab Environment が、関連付けられたクラスター内のリソースをグループ化するためのパラメーター（`namespace`、`label`、および GitOps モード専用の `inventory-id` など）を受け取れるようにする。
- GitLab Environment が、標準のリソース種別とその他の[カスタムリソース](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/)の両方を含む関連リソースをすべて取得できるようにする。
- GitLab Environment が依存関係グラフを認識できるようにする。
- GitLab Environment が、関連リソースから Resource Health ステータスを算出できるようにする。

### 例

以下は、プッシュ型デプロイにおいて本アーキテクチャがどのように機能するかを示す例です。この機能は CI Access モードとして[こちら](https://docs.gitlab.com/ee/user/clusters/agent/ci_cd_workflow.html)にドキュメント化されています。

```mermaid
flowchart LR
  subgraph ProductionKubernetes["Production Kubernetes"]
    subgraph ResourceGroupProductionFrontend["Production"]
      direction LR
      ResourceGroupProductionFrontendService(["Service"])
      ResourceGroupProductionFrontendDeployment(["Deployment"])
      ResourceGroupProductionFrontendPod1(["Pod1"])
      ResourceGroupProductionFrontendPod2(["Pod2"])
    end
    subgraph ResourceGroupProductionBackend["Staging"]
      direction LR
      ResourceGroupProductionBackendService(["Service"])
      ResourceGroupProductionBackendDeployment(["Deployment"])
      ResourceGroupProductionBackendPod1(["Pod1"])
      ResourceGroupProductionBackendPod2(["Pod2"])
    end
    subgraph ResourceGroupProductionPrometheus["Monitoring"]
      direction LR
      ResourceGroupProductionPrometheusService(["Service"])
      ResourceGroupProductionPrometheusDeployment(["Deployment"])
      ResourceGroupProductionPrometheusPod1(["Pod1"])
      ResourceGroupProductionPrometheusPod2(["Pod2"])
    end
  end

  subgraph GitLab
    subgraph Organization
      subgraph OperationGroup
        subgraph AgentManagementProject
          AgentManagementAgentProduction["Production agent"]
          AgentManagementManifestFiles["Kubernetes Manifest Files"]
          AgentManagementEnvironmentProductionPrometheus["production prometheus environment"]
          AgentManagementPipelines["CI/CD pipelines"]
        end
      end
      subgraph DevelopmentGroup
        subgraph FrontendAppProject
          FrontendAppCode["VueJS"]
          FrontendDockerfile["Dockerfile"]
        end
        subgraph BackendAppProject
          BackendAppCode["Golang"]
          BackendDockerfile["Dockerfile"]
        end
        subgraph DeploymentProject
          DeploymentManifestFiles["Kubernetes Manifest Files"]
          DeploymentPipelines["CI/CD pipelines"]
          DeploymentEnvironmentProductionFrontend["production frontend environment"]
          DeploymentEnvironmentProductionBackend["production backend environment"]
        end
      end
    end
  end

  DeploymentEnvironmentProductionFrontend --- ResourceGroupProductionFrontend
  DeploymentEnvironmentProductionBackend --- ResourceGroupProductionBackend
  AgentManagementEnvironmentProductionPrometheus --- ResourceGroupProductionPrometheus
  ResourceGroupProductionFrontendService -.- ResourceGroupProductionFrontendDeployment
  ResourceGroupProductionFrontendDeployment -.- ResourceGroupProductionFrontendPod1
  ResourceGroupProductionFrontendDeployment -.- ResourceGroupProductionFrontendPod2
  ResourceGroupProductionBackendService -.- ResourceGroupProductionBackendDeployment
  ResourceGroupProductionBackendDeployment -.- ResourceGroupProductionBackendPod1
  ResourceGroupProductionBackendDeployment -.- ResourceGroupProductionBackendPod2
  ResourceGroupProductionPrometheusService -.- ResourceGroupProductionPrometheusDeployment
  ResourceGroupProductionPrometheusDeployment -.- ResourceGroupProductionPrometheusPod1
  ResourceGroupProductionPrometheusDeployment -.- ResourceGroupProductionPrometheusPod2
  AgentManagementAgentProduction -- Shared with --- DeploymentProject
  DeploymentPipelines -- "Deploy" --> ResourceGroupProductionFrontend
  DeploymentPipelines -- "Deploy" --> ResourceGroupProductionBackend
  AgentManagementPipelines -- "Deploy" --> ResourceGroupProductionPrometheus
```

### 詳細

#### マルチプロジェクトデプロイパイプライン

マイクロサービスプロジェクトの構成は、[マルチプロジェクトデプロイパイプライン](https://gitlab.com/groups/gitlab-org/-/epics/8483)によってさらに改善できます。

- デプロイ用プロジェクトを、上流のあらゆるアプリケーションプロジェクトおよび Environment に共通のデプロイエンジンとして機能させられます。
- アプリケーションプロジェクト内に Environment を作成できるため、開発者にとって Environment の可視性が高まります。
- デプロイ用プロジェクトを Operator グループ配下で管理できるため、職務分掌をより徹底できます。
- [CI/CD ジョブを制限するための RBAC](https://docs.gitlab.com/ee/user/clusters/agent/ci_cd_workflow.html#restrict-project-and-group-access-by-using-impersonation) をユーザーが個別に設定する必要がなくなります。
- とりわけ[動的 Environment](https://docs.gitlab.com/ee/ci/environments/index.html#create-a-dynamic-environment) において大きな効果を発揮します。

```mermaid
flowchart LR
  subgraph ProductionKubernetes["Production Kubernetes"]
    subgraph ResourceGroupProductionFrontend["Frontend"]
      direction LR
      ResourceGroupProductionFrontendService(["Service"])
      ResourceGroupProductionFrontendDeployment(["Deployment"])
      ResourceGroupProductionFrontendPod1(["Pod1"])
      ResourceGroupProductionFrontendPod2(["Pod2"])
    end
    subgraph ResourceGroupProductionBackend["Backend"]
      direction LR
      ResourceGroupProductionBackendService(["Service"])
      ResourceGroupProductionBackendDeployment(["Deployment"])
      ResourceGroupProductionBackendPod1(["Pod1"])
      ResourceGroupProductionBackendPod2(["Pod2"])
    end
    subgraph ResourceGroupProductionPrometheus["Monitoring"]
      direction LR
      ResourceGroupProductionPrometheusService(["Service"])
      ResourceGroupProductionPrometheusDeployment(["Deployment"])
      ResourceGroupProductionPrometheusPod1(["Pod1"])
      ResourceGroupProductionPrometheusPod2(["Pod2"])
    end
  end

  subgraph GitLab
    subgraph Organization
      subgraph OperationGroup
        subgraph DeploymentProject
          DeploymentAgentProduction["Production agent"]
          DeploymentManifestFiles["Kubernetes Manifest Files"]
          DeploymentEnvironmentProductionPrometheus["production prometheus environment"]
          DeploymentPipelines["CI/CD pipelines"]
        end
      end
      subgraph DevelopmentGroup
        subgraph FrontendAppProject
          FrontendDeploymentPipelines["CI/CD pipelines"]
          FrontendEnvironmentProduction["production environment"]
        end
        subgraph BackendAppProject
          BackendDeploymentPipelines["CI/CD pipelines"]
          BackendEnvironmentProduction["production environment"]
        end
      end
    end
  end

  FrontendEnvironmentProduction --- ResourceGroupProductionFrontend
  BackendEnvironmentProduction --- ResourceGroupProductionBackend
  DeploymentEnvironmentProductionPrometheus --- ResourceGroupProductionPrometheus
  ResourceGroupProductionFrontendService -.- ResourceGroupProductionFrontendDeployment
  ResourceGroupProductionFrontendDeployment -.- ResourceGroupProductionFrontendPod1
  ResourceGroupProductionFrontendDeployment -.- ResourceGroupProductionFrontendPod2
  ResourceGroupProductionBackendService -.- ResourceGroupProductionBackendDeployment
  ResourceGroupProductionBackendDeployment -.- ResourceGroupProductionBackendPod1
  ResourceGroupProductionBackendDeployment -.- ResourceGroupProductionBackendPod2
  ResourceGroupProductionPrometheusService -.- ResourceGroupProductionPrometheusDeployment
  ResourceGroupProductionPrometheusDeployment -.- ResourceGroupProductionPrometheusPod1
  ResourceGroupProductionPrometheusDeployment -.- ResourceGroupProductionPrometheusPod2
  FrontendDeploymentPipelines -- "Trigger downstream pipeline" --> DeploymentProject
  BackendDeploymentPipelines -- "Trigger downstream pipeline" --> DeploymentProject
  DeploymentPipelines -- "Deploy" --> ResourceGroupProductionFrontend
  DeploymentPipelines -- "Deploy" --> ResourceGroupProductionBackend
```

## 設計と実装の詳細

### Environment と Agent の関連付け

ユーザーは設定 UI から、GitLab Environment に GitLab agent For Kubernetes を明示的に設定できます。フロントエンドはこの関連付けられた agent を用いて、後述するユーザーアクセスの認証・認可を行います。

外部プロジェクト（Agent 管理プロジェクト）から共有された agent をサポートするため、DeclarativePolicy の `read_cluster_agent` 権限を調整する必要があります。

### `user_access` を通じたリソースの取得

ユーザーが Environment ページを開くと、GitLab フロントエンドは GraphQL 経由で Environment 情報を取得し、あわせて関連する agent ID と namespace も取得します。

GraphQL クエリの例は以下のとおりです。

```graphql
{
  project(fullPath: "group/project") {
    id
    environment(name: "<environment-name>") {
      slug
      kubernetesNamespace
      clusterAgent {
        id
        name
        project {
          name
        }
      }
    }
  }
}
```

GitLab フロントエンドは[ブラウザの Cookie](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/kubernetes_user_access.md#browser-cookie-on-gitlab-frontend) を用いてユーザーアクセスを認証・認可します。アクセスが拒否された場合、フロントエンドはエラーメッセージ `You don't have access to an agent that deployed to this environment. Please contact agent administrator if you are allowed in "user_access" in agent config file. See <troubleshooting-doc-link>`（この Environment にデプロイした agent へのアクセス権がありません。agent 設定ファイルの `"user_access"` で許可されているか agent 管理者に確認してください）を表示します。

agent へのアクセスが許可されると、GitLab フロントエンドは以下のパラメーターを指定して Kubernetes 内の特定のリソース種別（`Deployment`、`Pod` など）を取得します。

- `namespace` ... `#{environment.kubernetesNamespace}`

リソースが見つからない場合は、ユーザーが対象リソースに該当ラベルを付与していない可能性が高いと考えられます。この場合、フロントエンドは警告メッセージ `There are no resources found for the environment. Do resources have GitLab preserved labels? See <troubleshooting-doc-link>`（この Environment のリソースが見つかりません。リソースに GitLab の予約済みラベルが付与されているか確認してください）を表示します。

### 依存関係グラフ

- GitLab フロントエンドは [Owner References](https://kubernetes.io/docs/concepts/overview/working-with-objects/owners-dependents/) を使用してリソース間の依存関係を特定します。これは各リソースに `metadata.ownerReferences` フィールドとして埋め込まれています。
- Owner References を持たないリソースについては、[Well-Known Labels, Annotations and Taints](https://kubernetes.io/docs/reference/labels-annotations-taints/) を補完的に利用できます。たとえば、`EndpointSlice` には `metadata.ownerReferences` がありませんが、親となる `Service` リソースへの参照として `kubernetes.io/service-name` が付与されています。

### リソースの Health ステータス

- GitLab フロントエンドは、取得したリソースからステータスのサマリーを算出します。ArgoCD の [Resource Health](https://argo-cd.readthedocs.io/en/stable/operator-manual/health/) と同様に、`Healthy`、`Progressing`、`Degraded`、`Suspended` などのステータスで表します。算出ロジックは未定（TBD）です。
