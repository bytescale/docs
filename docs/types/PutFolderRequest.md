> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PutFolderRequest

# PutFolderRequest

Request body for [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md).

## Structure

```json
{
  "allowUnnamedFolder": Boolean,
  "createOnly": Boolean,
  "folderPath": String,
  "folderSettings": PatchFolderSettings
}
```

## Example

```json
{
  "folderPath": "/uploads"
}
```

## Properties

### allowUnnamedFolder Optional

You must specify `true` if the [`folderPath`](https://www.bytescale.com/docs/types/PutFolderRequest#folderPath) ends with a `/`.

This prevents the accidental creation of folders that produce file paths with double forward-slashes in them.

*Default:* `false`

*Type:* Boolean

### createOnly Optional

Return a conflict if the folder already exists. This option also requires permission to list the destination

folder's children so the request can check for storage entries. Default: false.

*Type:* Boolean

### folderPath Required

Absolute path to a folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### folderSettings Optional

Specifies the folder settings to use when creating or updating a folder.

*Type:* [`PatchFolderSettings`](https://www.bytescale.com/docs/types/PatchFolderSettings.md)

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md)
