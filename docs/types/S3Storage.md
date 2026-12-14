> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/S3Storage

# S3Storage

Storage layer used for storing files in custom S3 buckets, as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

## Structure

```json
{
  "bucket": {
    "bucketName": String,
    "bucketRegion": String,
    "objectKeyPrefix": String
  },
  "credentials": {
    "awsAccessKey": String,
    "awsSecretKey": String
  },
  "type": String,
  "useAbsolutePaths": Boolean,
  "useTransferAcceleration": Boolean
}
```

## Example

```json
{
  "bucket": {
    "bucketName": "my-bucket",
    "bucketRegion": "us-east-1",
    "objectKeyPrefix": "an/example/key"
  },
  "credentials": {
    "awsAccessKey": "AKIAIOSFODNN7EXAMPLE",
    "awsSecretKey": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
  },
  "type": "S3",
  "useAbsolutePaths": true,
  "useTransferAcceleration": true
}
```

## Properties

### bucket.bucketName Required

S3-compatible bucket name.

*Example:* `"my-bucket"`

*Type:* String

*Min Length:* 1

*Max Length:* 61

### bucket.bucketRegion Required

AWS Region.

*Example:* `"us-east-1"`

*Type:* String

*Allowed Values:* `"af-south-1"`, `"ap-east-1"`, `"ap-northeast-1"`, `"ap-northeast-2"`, `"ap-northeast-3"`, `"ap-south-1"`, `"ap-south-2"`, `"ap-southeast-1"`, `"ap-southeast-2"`, `"ap-southeast-3"`, `"ap-southeast-4"`, `"ca-central-1"`, `"ca-west-1"`, `"eu-central-1"`, `"eu-central-2"`, `"eu-north-1"`, `"eu-south-1"`, `"eu-south-2"`, `"eu-west-1"`, `"eu-west-2"`, `"eu-west-3"`, `"il-central-1"`, `"me-central-1"`, `"me-south-1"`, `"sa-east-1"`, `"us-east-1"`, `"us-east-2"`, `"us-west-1"`, `"us-west-2"`

*Min Length:* 1

*Max Length:* 20

### bucket.objectKeyPrefix Required

[AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) Object Key.

*Example:* `"an/example/key"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

### credentials.awsAccessKey Required

AWS Access Key.

*Example:* `"AKIAIOSFODNN7EXAMPLE"`

*Type:* String

*Min Length:* 16

*Max Length:* 128

### credentials.awsSecretKey Required

AWS Secret Access Key.

*Example:* `"wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"`

*Type:* String

*Min Length:* 30

*Max Length:* 128

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"S3"`

### useAbsolutePaths Required

If `true` then writes S3 objects with full `filePath` as key, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/S3Storage#bucket-objectKeyPrefix).

If `false` then writes S3 objects using a relative `filePath` in relation to folder's path, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/S3Storage#bucket-objectKeyPrefix).

*Type:* Boolean

### useTransferAcceleration Required

Enables S3 transfer acceleration, providing improved file upload speeds for larger files.

Note: this setting must also be enabled on the S3 bucket.

*Type:* Boolean

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
