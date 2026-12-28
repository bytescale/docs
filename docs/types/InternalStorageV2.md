> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/InternalStorageV2

# InternalStorageV2

Default storage layer used for files uploaded via the [Bytescale API](https://www.bytescale.com/docs/apis.md) V2 (latest version).

This is a read/write storage layer.

<a id="syntax"></a>

## Structure

```json
{
  "fallback": String,
  "mount": String,
  "type": String
}
```

<a id="example"></a>

## Example

```json
{
  "fallback": "/cloudinary",
  "mount": "/uploads",
  "type": "InternalStorageV2"
}
```

<a id="properties"></a>

## Properties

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

<a id="mount"></a>

### mount Optional

In undefined, mounts the current folder path, else mounts the specified folder path.

**Advanced feature:** this field is intended to be used to restore access to files that have been uploaded to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md), but are now shadowed due to the containing folder now using external storage.

Only account admins signed in to the Bytescale Dashboard can set, change or remove this field.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="type"></a>

### type Required

The type of this storage layer.

*Type:* String

*Value:* `"InternalStorageV2"`

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md) > [StorageLayerSummary](https://www.bytescale.com/docs/types/StorageLayerSummary.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md) > [StorageLayerUpdate](https://www.bytescale.com/docs/types/StorageLayerUpdate.md)
