> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CloudinaryStorage

# CloudinaryStorage

Storage layer that reads files from a [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) product environment.

This is a read-only storage layer: Bytescale never uploads to, changes or deletes anything in [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md). It lists the product environment's assets and reads their originals from [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md)'s CDN.

A file's path in the folder is its [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) public ID followed by its format, such as `/sample.jpg`. Raw files keep their public ID as it is, as it already ends in the file extension. Only assets with the public `upload` delivery type are read.

<a id="syntax"></a>

## Structure

```json
{
  "cloudinary": {
    "cloudName": String
  },
  "credentials": {
    "apiKey": String,
    "apiSecret": String
  },
  "type": String
}
```

<a id="example"></a>

## Example

```json
{
  "cloudinary": {
    "cloudName": "demo"
  },
  "credentials": {
    "apiKey": "123456789012345",
    "apiSecret": "a1B2c3D4e5F6g7H8i9J0k1L2m3N"
  },
  "type": "Cloudinary"
}
```

<a id="properties"></a>

## Properties

<a id="cloudinary-cloudName"></a>

### cloudinary.cloudName Required

[Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) cloud name, as shown on the [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) Console's Dashboard and in your [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) delivery URLs.

*Example:* `"demo"`

*Type:* String

*Min Length:* 1

*Max Length:* 128

<a id="credentials-apiKey"></a>

### credentials.apiKey Required

[Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) API key.

*Example:* `"123456789012345"`

*Type:* String

*Min Length:* 6

*Max Length:* 64

<a id="credentials-apiSecret"></a>

### credentials.apiSecret Required

[Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) API secret.

*Example:* `"a1B2c3D4e5F6g7H8i9J0k1L2m3N"`

*Type:* String

*Min Length:* 10

*Max Length:* 128

<a id="type"></a>

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"Cloudinary"`

<a id="usages"></a>

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
