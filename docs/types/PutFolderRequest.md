> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PutFolderRequest

# PutFolderRequest

Request body for [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md).

<a id="syntax"></a>

## Structure

```json
{
  "allowUnnamedFolder": Boolean,
  "createOnly": Boolean,
  "folderPath": String,
  "folderSettings": PatchFolderSettings
}
```

<a id="example"></a>

## Example

```json
{
  "folderPath": "/uploads"
}
```

<a id="properties"></a>

## Properties

<a id="allowUnnamedFolder"></a>

### allowUnnamedFolder Optional

You must specify `true` if the [`folderPath`](https://www.bytescale.com/docs/types/PutFolderRequest.md#folderPath) ends with a `/`.

This prevents the accidental creation of folders that produce file paths with double forward-slashes in them.

*Default:* `false`

*Type:* Boolean

<a id="createOnly"></a>

### createOnly Optional

Return a conflict if the folder already exists. This option also requires permission to list the destination

folder's children so the request can check for storage entries. Default: false.

*Type:* Boolean

<a id="folderPath"></a>

### folderPath Required

Absolute path to a folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="folderSettings"></a>

### folderSettings Optional

Specifies the folder settings to use when creating or updating a folder.

*Type:* [`PatchFolderSettings`](https://www.bytescale.com/docs/types/PatchFolderSettings.md)

<a id="usages"></a>

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md)
