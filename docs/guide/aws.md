# AWS 资产源

NextAssets 可以把 AWS 账户中的 EC2 实例和 Elastic IP 导入资产中心。它使用官方 [AWS SDK for Go v2](https://github.com/aws/aws-sdk-go-v2)，并且只调用只读接口：

| API | 用途 |
| --- | --- |
| `ec2:DescribeRegions` | 「测试连接」按钮 |
| `ec2:DescribeInstances` | 实例（公网 IPv4、公网 DNS、Name 标签、状态、类型、VPC） |
| `ec2:DescribeAddresses` | Elastic IP，包括尚未关联的地址 |

导入过程本身不会发起扫描。本站截图中的 AWS 数据来自本地 moto 模拟端点（`http://127.0.0.1:4566`），不是真实云账号。

<Shot src="/images/zh/ui/09-aws-settings.png" alt="AWS 设置" caption="系统设置中的 AWS 页。凭证已脱敏；自定义端点指向本机模拟服务。" />

## 最小 IAM 策略

请为 NextAssets 创建专用 IAM 用户（或在其他位置代入的角色访问密钥），只授予下面的策略。这些 Describe 操作不支持资源级权限，因此 `Resource` 必须为 `*`。

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "NextAssetsReadOnlyEC2",
      "Effect": "Allow",
      "Action": [
        "ec2:DescribeInstances",
        "ec2:DescribeAddresses",
        "ec2:DescribeRegions"
      ],
      "Resource": "*"
    }
  ]
}
```

不要把更宽的 EC2 写权限、IAM 管理权限或其他账户权限授予这个用户。

## 在界面中配置

路径：系统设置 → AWS。

| 设置 | 说明 |
| --- | --- |
| Access Key ID | 只写；接口回传脱敏值 |
| Secret Access Key | 只写；在设置了 `SECRET_KEY`（Lite 部署中的主密钥）时使用 AES-GCM 静态加密 |
| 要同步的区域 | 逗号分隔，默认 `us-east-1` |
| 包含私网 IP | 把没有公网 IP 的实例按私网 IP 导入 |
| 自定义端点 | 仅用于测试（LocalStack / moto）；`http` 只允许指向本机 |

只有保存在系统设置里的密钥会被使用；平台主机上的环境变量和 `~/.aws` 文件会被忽略。没有 `SECRET_KEY` 时，密钥会以明文存储，并在启动日志中给出警告。

填写后先点「测试连接」，可选择一个项目，再点「立即同步」。

<Shot src="/images/zh/ui/10-aws-assets.png" alt="已同步的 AWS 资产" caption="同步后的资产进入资产中心，带有 aws、ec2 或 eip 以及区域标签。" />

## 导入规则

- 每个地址对应一条资产。资产哈希使用与扫描结果相同的 `ip|domain` 键，因此随后对同一 IP 的扫描会丰富同一条资产，而不是再创建一条。
- 标签包括 `aws`、`ec2` 或 `eip`、区域，以及私网导入时的 `private`。已有标签会保留。
- 运行中的实例和已关联的 Elastic IP 视为在线；已停止的实例和未关联的 Elastic IP 视为离线。
- 已终止或正在关闭的实例会被跳过。若实例的公网 IP 本身就是 Elastic IP，则只作为一条 `ec2` 资产出现，并附带 allocation ID。
- AWS 元数据写在资产上下文的 `aws` 字段中，已有的扫描结果会保留。

导入不等于授权扫描。只有在你拥有或已获授权的地址上，才应继续发起扫描任务。

## 测试

后端的 `backend/biz/cloudaws` 包包含针对模拟 EC2 客户端的单元测试，以及一个走真实 SDK 客户端（SigV4、查询协议、分页）的本地伪 EC2 端点测试。这些测试使用占位凭证，不会访问 AWS：

```bash
cd backend && go test ./biz/cloudaws/
```

若要在没有 AWS 账户的情况下做端到端验证，可以在 `127.0.0.1:4566` 运行开源的 [moto](https://github.com/getmoto/moto) 服务，用占位密钥向其写入演示实例，并把 `aws.endpoint` 设为 `http://127.0.0.1:4566`。
