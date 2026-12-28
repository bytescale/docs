> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/R2StorageWithoutCredentials

# R2StorageWithoutCredentials

The same data structure as [`R2Storage`](https://www.bytescale.com/docs/types/R2Storage.md), but with all Cloudflare credentials removed.

<a id="syntax"></a>

## Structure

```json
{
  "bucket": {
    "bucketName": String,
    "objectKeyPrefix": String
  },
  "cloudflareAccountId": String,
  "fallback": String,
  "type": String,
  "useAbsolutePaths": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "bucket": {
    "bucketName": "my-bucket",
    "objectKeyPrefix": "an/example/key"
  },
  "cloudflareAccountId": "4137fa2e8211774677c5b708463dcb1a",
  "fallback": "/cloudinary",
  "type": "R2",
  "useAbsolutePaths": true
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

<a id="bucket-objectKeyPrefix"></a>

### bucket.objectKeyPrefix Required

[AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) Object Key.

*Example:* `"an/example/key"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

<a id="cloudflareAccountId"></a>

### cloudflareAccountId Required

Cloudflare Account ID.

*Example:* `"4137fa2e8211774677c5b708463dcb1a"`

*Type:* String

*Min Length:* 1

*Max Length:* 64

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

*Value:* `"R2"`

<a id="useAbsolutePaths"></a>

### useAbsolutePaths Required

If `true` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects with full `filePath` as key, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/R2StorageWithoutCredentials.md#bucket-objectKeyPrefix).

If `false` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects using a relative `filePath` in relation to folder's path, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/R2StorageWithoutCredentials.md#bucket-objectKeyPrefix).

*Type:* Boolean

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
