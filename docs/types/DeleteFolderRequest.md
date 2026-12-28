> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFolderRequest

# DeleteFolderRequest

Request body for [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md).

You can use [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) to preview the operation using the `dryRun` parameter.

**External storage:** external files are only deleted when you directly delete a file or subfolder of a folder that has external storage configured. If you delete the folder itself, only the mapping is removed.

**Fallbacks and mounts:** deleting a folder also removes its `fallback` or `mount`, if it has one. The files in the other folder are not deleted, but this folder no longer serves them. Only account admins can set these fields, but anyone with permission to delete the folder can remove them this way.

<a id="syntax"></a>

## Structure

```json
{
  "deleteFiles": Boolean,
  "deleteVirtualFolders": Boolean,
  "folderPath": String,
  "recursive": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "deleteFiles": true,
  "deleteVirtualFolders": true,
  "folderPath": "/uploads",
  "recursive": true
}
```

<a id="properties"></a>

## Properties

<a id="deleteFiles"></a>

### deleteFiles Optional

If `true` then deletes files.

*Default:* `true`

*Type:* Boolean

<a id="deleteVirtualFolders"></a>

### deleteVirtualFolders Optional

If `true` then deletes virtual folders (virtual folders are folders created using the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) operation).

*Default:* `true`

*Type:* Boolean

<a id="folderPath"></a>

### folderPath Required

The folder to delete.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="recursive"></a>

### recursive Optional

If `true` then deletes files and folder settings that descend [`folderPath`](https://www.bytescale.com/docs/types/DeleteFolderRequest.md#folderPath).

If `false` then only deletes files that are direct children of [`folderPath`](https://www.bytescale.com/docs/types/DeleteFolderRequest.md#folderPath) and only deletes the folder settings of the current folder (if any). Does not delete the folder settings of any child or descendant folders.

*Default:* `true`

*Type:* Boolean

<a id="usages"></a>

## Used by

- [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md)
- [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md) > [DeleteFolderBatchRequest](https://www.bytescale.com/docs/types/DeleteFolderBatchRequest.md)
- [DeleteFolderBatchParams](https://www.bytescale.com/docs/types/DeleteFolderBatchParams.md) > [DeleteFolderBatchRequest](https://www.bytescale.com/docs/types/DeleteFolderBatchRequest.md)
- [DeleteFolderParams](https://www.bytescale.com/docs/types/DeleteFolderParams.md)
