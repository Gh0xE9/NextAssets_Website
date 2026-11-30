# AWS asset source

NextAssets can import EC2 instances and Elastic IPs from an AWS account into the Asset Center. It uses the official [AWS SDK for Go v2](https://github.com/aws/aws-sdk-go-v2) and only calls read-only APIs:

| API | Purpose |
| --- | --- |
| `ec2:DescribeRegions` | The Test connection button |
| `ec2:DescribeInstances` | Instances (public IPv4, public DNS, Name tag, state, type, VPC) |
| `ec2:DescribeAddresses` | Elastic IPs, including addresses that are not associated yet |

Importing does not scan anything. The AWS screenshots on this site were taken against a local moto mock on `http://127.0.0.1:4566`, not a real cloud account.

<Shot src="/images/en/ui/09-aws-settings.png" alt="AWS settings" caption="The AWS page in System Settings. Credentials are masked; the custom endpoint points at the local mock." />

## Minimal IAM policy

Create a dedicated IAM user for NextAssets (or an access key for a role you assume elsewhere) and attach only the policy below. These Describe actions do not support resource-level permissions, so `Resource` must be `*`.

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

Do not grant this user broader EC2 write access, IAM administration, or other account privileges.

## Configure in the UI

Path: System Settings → AWS.

| Setting | Notes |
| --- | --- |
| Access Key ID | Write-only; the API returns a masked value |
| Secret Access Key | Write-only; stored with AES-GCM when `SECRET_KEY` (the Lite deploy master key) is set |
| Regions to sync | Comma-separated, default `us-east-1` |
| Include private IPs | Import instances without a public IP using their private IP |
| Custom endpoint | Testing only (LocalStack / moto); `http` is accepted only for localhost |

Only the keys saved in settings are used. Environment variables and `~/.aws` files on the platform host are ignored. Without `SECRET_KEY`, the keys are stored in plaintext and the platform logs a warning at startup.

Click Test connection, optionally pick a project, then Sync now.

<Shot src="/images/en/ui/10-aws-assets.png" alt="Synced AWS assets" caption="Imported assets appear in the Asset Center, tagged aws, ec2 or eip, and the region." />

## What gets imported

- One asset per address. The asset hash uses the same `ip|domain` key as scan results, so a later scan of the same IP enriches the same asset instead of creating a duplicate.
- Tags: `aws`, `ec2` or `eip`, the region, and `private` for private-IP imports. Existing tags are kept.
- Status: running instances and associated Elastic IPs are online; stopped instances and unassociated Elastic IPs are offline.
- Terminated and shutting-down instances are skipped. An instance whose public IP is an Elastic IP appears once, as `ec2`, with the allocation ID attached.
- AWS metadata is stored under `aws` in the asset context; existing scan results in the context are preserved.

Importing is not authorization to scan. Only continue with scan tasks on addresses you own or are authorized to test.

## Tests

The `backend/biz/cloudaws` package has unit tests against a mocked EC2 client and against a local fake EC2 endpoint that exercises the real SDK client (SigV4 signing, query protocol, pagination). They use dummy credentials and never contact AWS:

```bash
cd backend && go test ./biz/cloudaws/
```

For an end-to-end check without an AWS account, run the open-source [moto](https://github.com/getmoto/moto) server on `127.0.0.1:4566`, seed it with dummy keys, and set `aws.endpoint` to `http://127.0.0.1:4566`.
