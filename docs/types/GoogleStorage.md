> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/GoogleStorage

# GoogleStorage

Storage layer used for storing files in [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

## Structure

```json
{
  "bucket": {
    "bucketName": String,
    "objectKeyPrefix": String
  },
  "credentials": {
    "googleAccessKey": String,
    "googleSecretKey": String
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
  "credentials": {
    "googleAccessKey": "AKIAIOSFODNN7EXAMPLE",
    "googleSecretKey": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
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

### credentials.googleAccessKey Required

AWS Access Key.

*Example:* `"AKIAIOSFODNN7EXAMPLE"`

*Type:* String

*Min Length:* 16

*Max Length:* 128

### credentials.googleSecretKey Required

AWS Secret Access Key.

*Example:* `"wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"`

*Type:* String

*Min Length:* 30

*Max Length:* 128

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"GoogleStorage"`

### useAbsolutePaths Required

If `true` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects with full `filePath` as key, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/GoogleStorage#bucket-objectKeyPrefix).

If `false` then writes [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md) objects using a relative `filePath` in relation to folder's path, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/GoogleStorage#bucket-objectKeyPrefix).

*Type:* Boolean

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
