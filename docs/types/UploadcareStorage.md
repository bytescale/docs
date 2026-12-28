> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadcareStorage

# UploadcareStorage

Storage layer that reads files from an [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) project.

This is a read-only storage layer: Bytescale never uploads to, changes or deletes anything in [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md). It lists the project's files and reads them from the project's CDN domain.

A file's path in the folder is its [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) UUID, for example the fictional path `/00000000-0000-4000-8000-000000000000`.

<a id="syntax"></a>

## Structure

```json
{
  "credentials": {
    "publicKey": String,
    "secretKey": String
  },
  "type": String,
  "uploadcare": {
    "cdnBaseUrl": String
  }
}
```

<a id="example"></a>

## Example

```json
{
  "credentials": {
    "publicKey": "demopublickey",
    "secretKey": "demoprivatekey"
  },
  "type": "Uploadcare",
  "uploadcare": {
    "cdnBaseUrl": "https://abc123xyz.ucarecd.net/"
  }
}
```

<a id="properties"></a>

## Properties

<a id="credentials-publicKey"></a>

### credentials.publicKey Required

[Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) public API key.

*Example:* `"demopublickey"`

*Type:* String

*Min Length:* 10

*Max Length:* 128

<a id="credentials-secretKey"></a>

### credentials.secretKey Required

[Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) secret API key.

*Example:* `"demoprivatekey"`

*Type:* String

*Min Length:* 10

*Max Length:* 128

<a id="type"></a>

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"Uploadcare"`

<a id="uploadcare-cdnBaseUrl"></a>

### uploadcare.cdnBaseUrl Required

The project's own CDN domain, as listed in the [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) dashboard's delivery settings, with a trailing `/`.

The shared `ucarecdn.com` domain is not accepted, as it serves every project's files.

*Example:* `"https://abc123xyz.ucarecd.net/"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="usages"></a>

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
