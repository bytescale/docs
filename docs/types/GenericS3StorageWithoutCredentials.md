> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials

# GenericS3StorageWithoutCredentials

The same data structure as [`GenericS3Storage`](https://www.bytescale.com/docs/types/GenericS3Storage.md), but with all AWS credentials removed.

## Structure

```json
{
  "bucket": {
    "bucketEndpoint": String,
    "bucketName": String,
    "bucketRegion": String,
    "forcePathStyle": Boolean,
    "objectKeyPrefix": String,
    "unsupportedOperations": String[]
  },
  "type": String,
  "useAbsolutePaths": Boolean
}
```

## Example

```json
{
  "bucket": {
    "bucketEndpoint": "https://example.com/foo",
    "bucketName": "my-bucket",
    "bucketRegion": "auto",
    "forcePathStyle": true,
    "objectKeyPrefix": "an/example/key",
    "unsupportedOperations": [
      "DeleteObjects"
    ]
  },
  "type": "GenericS3",
  "useAbsolutePaths": true
}
```

## Properties

### bucket.bucketEndpoint Required

URL for an http(s) resource.

*Example:* `"https://example.com/foo"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### bucket.bucketName Required

S3-compatible bucket name.

*Example:* `"my-bucket"`

*Type:* String

*Min Length:* 1

*Max Length:* 61

### bucket.bucketRegion Required

[Generic S3](https://www.bytescale.com/docs/storage/sources/generic-s3.md) Region.

*Example:* `"auto"`

*Type:* String

*Min Length:* 1

*Max Length:* 50

### bucket.forcePathStyle Required

Controls how URLs are constructed when making HTTP requests to the S3-compatible API hosted at [`bucketEndpoint`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials#bucket-bucketEndpoint).

- If `true` then [`bucketName`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials#bucket-bucketName) will be added to the URL path.

- If `false` then [`bucketName`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials#bucket-bucketName) will be added as a subdomain of [`bucketEndpoint`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials#bucket-bucketEndpoint), assuming [`bucketName`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials#bucket-bucketName) does not contain '.' and is DNS-compatible, else it will be added to the URL path.

*Type:* Boolean

### bucket.objectKeyPrefix Required

[AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) Object Key.

*Example:* `"an/example/key"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

### bucket.unsupportedOperations Required

*Type:* String\[\]

*Value:* `"DeleteObjects"`

### type Required

*Type:* String

*Value:* `"GenericS3"`

### useAbsolutePaths Required

*Type:* Boolean

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
