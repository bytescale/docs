> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials

# GenericS3StorageWithoutCredentials

The same data structure as [`GenericS3Storage`](https://www.bytescale.com/docs/types/GenericS3Storage.md), but with all AWS credentials removed.

<a id="syntax"></a>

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
    "bucketEndpoint": "https://example.com/foo",
    "bucketName": "my-bucket",
    "bucketRegion": "auto",
    "forcePathStyle": true,
    "objectKeyPrefix": "an/example/key",
    "unsupportedOperations": [
      "DeleteObjects"
    ]
  },
  "fallback": "/cloudinary",
  "type": "GenericS3",
  "useAbsolutePaths": true
}
```

<a id="properties"></a>

## Properties

<a id="bucket-bucketEndpoint"></a>

### bucket.bucketEndpoint Required

URL for an http(s) resource.

*Example:* `"https://example.com/foo"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="bucket-bucketName"></a>

### bucket.bucketName Required

S3-compatible bucket name.

*Example:* `"my-bucket"`

*Type:* String

*Min Length:* 1

*Max Length:* 61

<a id="bucket-bucketRegion"></a>

### bucket.bucketRegion Required

[Generic S3](https://www.bytescale.com/docs/storage/sources/generic-s3.md) Region.

*Example:* `"auto"`

*Type:* String

*Min Length:* 1

*Max Length:* 50

<a id="bucket-forcePathStyle"></a>

### bucket.forcePathStyle Required

Controls how URLs are constructed when making HTTP requests to the S3-compatible API hosted at [`bucketEndpoint`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials.md#bucket-bucketEndpoint).

- If `true` then [`bucketName`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials.md#bucket-bucketName) will be added to the URL path.

- If `false` then [`bucketName`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials.md#bucket-bucketName) will be added as a subdomain of [`bucketEndpoint`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials.md#bucket-bucketEndpoint), assuming [`bucketName`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials.md#bucket-bucketName) does not contain '.' and is DNS-compatible, else it will be added to the URL path.

*Type:* Boolean

<a id="bucket-objectKeyPrefix"></a>

### bucket.objectKeyPrefix Required

[AWS S3](https://www.bytescale.com/docs/storage/sources/aws-s3.md) Object Key.

*Example:* `"an/example/key"`

*Type:* String

*Min Length:* 0

*Max Length:* 1024

<a id="bucket-unsupportedOperations"></a>

### bucket.unsupportedOperations Required

*Type:* String\[\]

*Value:* `"DeleteObjects"`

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

*Type:* String

*Value:* `"GenericS3"`

<a id="useAbsolutePaths"></a>

### useAbsolutePaths Required

*Type:* Boolean

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
