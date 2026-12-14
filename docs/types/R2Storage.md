> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/R2Storage

# R2Storage

Storage layer used for storing files in [Cloudflare R2](https://www.bytescale.com/docs/storage/sources/cloudflare-r2.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

## Structure

```json
{
  "bucket": {
    "bucketName": String,
    "objectKeyPrefix": String
  },
  "cloudflareAccountId": String,
  "credentials": {
    "r2AccessKey": String,
    "r2SecretKey": String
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
  "cloudflareAccountId": "4137fa2e8211774677c5b708463dcb1a",
  "credentials": {
    "r2AccessKey": "AKIAIOSFODNN7EXAMPLE",
    "r2SecretKey": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
  },
  "type": "R2",
  "useAbsolutePaths": true
}
```

## Properties

### bucket.bucketName Required

S3-compatible bucket name.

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

### cloudflareAccountId Required

Cloudflare Account ID.

*Example:* `"4137fa2e8211774677c5b708463dcb1a"`

*Type:* String

*Min Length:* 1

*Max Length:* 64

### credentials.r2AccessKey Required

AWS Access Key.

*Example:* `"AKIAIOSFODNN7EXAMPLE"`

*Type:* String

*Min Length:* 16

*Max Length:* 128

### credentials.r2SecretKey Required

AWS Secret Access Key.

*Example:* `"wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"`

*Type:* String

*Min Length:* 30

*Max Length:* 128

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"R2"`

### useAbsolutePaths Required

If `true` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects with full `filePath` as key, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/R2Storage#bucket-objectKeyPrefix).

If `false` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects using a relative `filePath` in relation to folder's path, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/R2Storage#bucket-objectKeyPrefix).

*Type:* Boolean

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
