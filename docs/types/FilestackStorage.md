> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FilestackStorage

# FilestackStorage

Storage layer that reads files from [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md).

This is a read-only storage layer: Bytescale never uploads to, changes or deletes anything in [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md). [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md) has no API for listing an app's files, so this folder does not list its files: it reads each file by its handle.

A file's path in the folder is its [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md) handle, such as `/AbCdEfGhIjKlMnOpQrSt`.

<a id="syntax"></a>

## Structure

```json
{
  "credentials": {
    "appSecret": String
  },
  "type": String
}
```

<a id="example"></a>

## Example

```json
{
  "credentials": {
    "appSecret": "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  },
  "type": "Filestack"
}
```

<a id="properties"></a>

## Properties

<a id="credentials-appSecret"></a>

### credentials.appSecret Required

[Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md) app secret, used to sign read requests for apps with security turned on.

*Example:* `"ABCDEFGHIJKLMNOPQRSTUVWXYZ"`

*Type:* String

*Min Length:* 10

*Max Length:* 128

<a id="type"></a>

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"Filestack"`

<a id="usages"></a>

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
