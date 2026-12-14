> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFolderRequest

# DeleteFolderRequest

Request body for [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md).

You can use [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) to preview the operation using the `dryRun` parameter.

**External storage:** external files are only deleted when you directly delete a file or subfolder of a folder that has external storage configured. If you delete the folder itself, only the mapping is removed.

## Structure

```json
{
  "deleteFiles": Boolean,
  "deleteVirtualFolders": Boolean,
  "folderPath": String,
  "recursive": Boolean
}
```

## Example

```json
{
  "deleteFiles": true,
  "deleteVirtualFolders": true,
  "folderPath": "/uploads",
  "recursive": true
}
```

## Properties

### deleteFiles Optional

If `true` then deletes files.

*Default:* `true`

*Type:* Boolean

### deleteVirtualFolders Optional

If `true` then deletes virtual folders (virtual folders are folders created using the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) operation).

*Default:* `true`

*Type:* Boolean

### folderPath Required

The folder to delete.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### recursive Optional

If `true` then deletes files and folder settings that descend [`folderPath`](https://www.bytescale.com/docs/types/DeleteFolderRequest#folderPath).

If `false` then only deletes files that are direct children of [`folderPath`](https://www.bytescale.com/docs/types/DeleteFolderRequest#folderPath) and only deletes the folder settings of the current folder (if any). Does not delete the folder settings of any child or descendant folders.

*Default:* `true`

*Type:* Boolean

## Used by

- [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md)
- [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md) > [DeleteFolderBatchRequest](https://www.bytescale.com/docs/types/DeleteFolderBatchRequest.md)
- [DeleteFolderBatchParams](https://www.bytescale.com/docs/types/DeleteFolderBatchParams.md) > [DeleteFolderBatchRequest](https://www.bytescale.com/docs/types/DeleteFolderBatchRequest.md)
- [DeleteFolderParams](https://www.bytescale.com/docs/types/DeleteFolderParams.md)
