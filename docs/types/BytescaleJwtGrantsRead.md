> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtGrantsRead

# BytescaleJwtGrantsRead

Read-based permissions to grant to the user for a given file/folder path.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "file": BytescaleJwtGrantsReadFiles,
  "folder": BytescaleJwtGrantsReadFolders
}
```

<a id="example"></a>

## Example

```json
{
  "file": {
    "downloadFile": [
      "*"
    ],
    "getFileDetails": true
  },
  "folder": {
    "getFolderDescription": true,
    "getFolderPublicPermissions": true,
    "getFolderStorageLayer": true,
    "listFolderChildren": true
  }
}
```

<a id="properties"></a>

## Properties

<a id="file"></a>

### file Optional

Read-based permissions to grant to the user for a given file path.

*Type:* [`BytescaleJwtGrantsReadFiles`](https://www.bytescale.com/docs/types/BytescaleJwtGrantsReadFiles.md)

<a id="folder"></a>

### folder Optional

Read-based permissions to grant to the user for a given folder path.

*Type:* [`BytescaleJwtGrantsReadFolders`](https://www.bytescale.com/docs/types/BytescaleJwtGrantsReadFolders.md)

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md) > [BytescaleJwtGrants](https://www.bytescale.com/docs/types/BytescaleJwtGrants.md)
