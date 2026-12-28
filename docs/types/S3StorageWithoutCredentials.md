> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/S3StorageWithoutCredentials

# S3StorageWithoutCredentials

The same data structure as [`S3Storage`](https://www.bytescale.com/docs/types/S3Storage.md), but with all AWS credentials removed.

<a id="syntax"></a>

## Structure

```json
{
  "bucket": {
    "bucketName": String,
    "bucketRegion": String,
    "objectKeyPrefix": String
  },
  "fallback": String,
  "type": String,
  "useAbsolutePaths": Boolean,
  "useTransferAcceleration": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "bucket": {
    "bucketName": "my-bucket",
    "bucketRegion": "us-east-1",
    "objectKeyPrefix": "an/example/key"
  },
  "fallback": "/cloudinary",
  "type": "S3",
  "useAbsolutePaths": true,
  "useTransferAcceleration": true
}
```

<a id="properties"></a>

## Properties

<a id="bucket-bucketName"></a>

### bucket.bucketName Required

S3-compatible bucket name.

*Example:* `"my-bucket"`

*Type:* String

*Min Length:* 1

*Max Length:* 61

<a id="bucket-bucketRegion"></a>

### bucket.bucketRegion Required

AWS Region.

*Example:* `"us-east-1"`

*Type:* String

*Allowed Values:* `"af-south-1"`, `"ap-east-1"`, `"ap-northeast-1"`, `"ap-northeast-2"`, `"ap-northeast-3"`, `"ap-south-1"`, `"ap-south-2"`, `"ap-southeast-1"`, `"ap-southeast-2"`, `"ap-southeast-3"`, `"ap-southeast-4"`, `"ca-central-1"`, `"ca-west-1"`, `"eu-central-1"`, `"eu-central-2"`, `"eu-north-1"`, `"eu-south-1"`, `"eu-south-2"`, `"eu-west-1"`, `"eu-west-2"`, `"eu-west-3"`, `"il-central-1"`, `"me-central-1"`, `"me-south-1"`, `"sa-east-1"`, `"us-east-1"`, `"us-east-2"`, `"us-west-1"`, `"us-west-2"`

*Min Length:* 1

*Max Length:* 20

<a id="bucket-objectKeyPrefix"></a>

### bucket.objectKeyPrefix Required

[AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) Object Key.

*Example:* `"an/example/key"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

<a id="fallback"></a>

### fallback Optional

Folder to read a file from when it is missing from this folder's storage.

The file is read from the same path relative to the [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md): with `/images` falling back to `/cloudinary`, a request for `/images/a/b.jpg` that this folder does not have is served from `/cloudinary/a/b.jpg`. Uploads, copies and deletes act on this folder's own storage only, so a file deleted from this folder is served from the [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md) again until the fallback is removed.

The [fallback folder](https://www.bytescale.com/docs/storage/fallback-folders.md) must not have a fallback of its own, and must not be this folder, one of its ancestors or one of its descendants.

Only account admins signed in to the Bytescale Dashboard can set, change or remove this field.

*Example:* `"/cloudinary"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="type"></a>

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"S3"`

<a id="useAbsolutePaths"></a>

### useAbsolutePaths Required

If `true` then writes S3 objects with full `filePath` as key, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/S3StorageWithoutCredentials.md#bucket-objectKeyPrefix).

If `false` then writes S3 objects using a relative `filePath` in relation to folder's path, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/S3StorageWithoutCredentials.md#bucket-objectKeyPrefix).

*Type:* Boolean

<a id="useTransferAcceleration"></a>

### useTransferAcceleration Required

Enables S3 transfer acceleration, providing improved file upload speeds for larger files.

Note: this setting must also be enabled on the S3 bucket.

*Type:* Boolean

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
