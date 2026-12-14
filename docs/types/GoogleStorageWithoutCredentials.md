> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/GoogleStorageWithoutCredentials

# GoogleStorageWithoutCredentials

The same data structure as [`GoogleStorage`](https://www.bytescale.com/docs/types/GoogleStorage.md), but with all Google credentials removed.

## Structure

```json
{
  "bucket": {
    "bucketName": String,
    "objectKeyPrefix": String
  },
  "type": String,
  "useAbsolutePaths": Boolean
}
```

## Example

```json
{
  "bucket": {
    "bucketName": "my-bucket",
    "objectKeyPrefix": "an/example/key"
  },
  "type": "GoogleStorage",
  "useAbsolutePaths": true
}
```

## Properties

### bucket.bucketName Required

[Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) Bucket Name.

*Example:* `"my-bucket"`

*Type:* String

*Min Length:* 1

*Max Length:* 61

### bucket.objectKeyPrefix Required

[AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) Object Key.

*Example:* `"an/example/key"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"GoogleStorage"`

### useAbsolutePaths Required

If `true` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects with full `filePath` as key, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/GoogleStorageWithoutCredentials#bucket-objectKeyPrefix).

If `false` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects using a relative `filePath` in relation to folder's path, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/GoogleStorageWithoutCredentials#bucket-objectKeyPrefix).

*Type:* Boolean

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
