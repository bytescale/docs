> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/GenericS3Storage

# GenericS3Storage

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
  "credentials": {
    "accessKey": String,
    "secretKey": String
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
  "credentials": {
    "accessKey": "AKIAIOSFODNN7EXAMPLE",
    "secretKey": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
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

Controls how URLs are constructed when making HTTP requests to the S3-compatible API hosted at [`bucketEndpoint`](https://www.bytescale.com/docs/types/GenericS3Storage#bucket-bucketEndpoint).

- If `true` then [`bucketName`](https://www.bytescale.com/docs/types/GenericS3Storage#bucket-bucketName) will be added to the URL path.

- If `false` then [`bucketName`](https://www.bytescale.com/docs/types/GenericS3Storage#bucket-bucketName) will be added as a subdomain of [`bucketEndpoint`](https://www.bytescale.com/docs/types/GenericS3Storage#bucket-bucketEndpoint), assuming [`bucketName`](https://www.bytescale.com/docs/types/GenericS3Storage#bucket-bucketName) does not contain '.' and is DNS-compatible, else it will be added to the URL path.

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

### credentials.accessKey Required

AWS Access Key.

*Example:* `"AKIAIOSFODNN7EXAMPLE"`

*Type:* String

*Min Length:* 16

*Max Length:* 128

### credentials.secretKey Required

AWS Secret Access Key.

*Example:* `"wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"`

*Type:* String

*Min Length:* 30

*Max Length:* 128

### type Required

*Type:* String

*Value:* `"GenericS3"`

### useAbsolutePaths Required

*Type:* Boolean

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
