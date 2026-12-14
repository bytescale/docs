> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DigitalOceanStorage

# DigitalOceanStorage

Storage layer used for storing files in a [DigitalOcean Space](https://www.bytescale.com/docs/storage/sources/digitalocean-spaces.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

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
    "spacesAccessKey": String,
    "spacesSecretKey": String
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
    "bucketRegion": "nyc3",
    "objectKeyPrefix": "an/example/key"
  },
  "credentials": {
    "spacesAccessKey": "AKIAIOSFODNN7EXAMPLE",
    "spacesSecretKey": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
  },
  "type": "DigitalOceanSpace",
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

### bucket.bucketRegion Required

DigitalOcean Region.

*Example:* `"nyc3"`

*Type:* String

*Length:* 4

### bucket.objectKeyPrefix Required

[AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) Object Key.

*Example:* `"an/example/key"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

### credentials.spacesAccessKey Required

AWS Access Key.

*Example:* `"AKIAIOSFODNN7EXAMPLE"`

*Type:* String

*Min Length:* 16

*Max Length:* 128

### credentials.spacesSecretKey Required

AWS Secret Access Key.

*Example:* `"wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"`

*Type:* String

*Min Length:* 30

*Max Length:* 128

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"DigitalOceanSpace"`

### useAbsolutePaths Required

If `true` then writes S3 objects with full `filePath` as key, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/DigitalOceanStorage#bucket-objectKeyPrefix).

If `false` then writes S3 objects using a relative `filePath` in relation to folder's path, prefixed with the [`objectKeyPrefix`](https://www.bytescale.com/docs/types/DigitalOceanStorage#bucket-objectKeyPrefix).

*Type:* Boolean

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
