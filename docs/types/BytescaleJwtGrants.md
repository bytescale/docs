> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtGrants

# BytescaleJwtGrants

Permissions to grant to the user for a given file/folder path.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "read": BytescaleJwtGrantsRead,
  "write": BytescaleJwtGrantsWrite
}
```

<a id="example"></a>

## Example

```json
{
  "read": {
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
  },
  "write": {
    "file": {
      "createFile": true,
      "deleteFile": true,
      "overwriteFile": true
    },
    "folder": {
      "createVirtualFolder": true,
      "deleteVirtualFolder": true,
      "setFolderDescription": true,
      "setFolderPublicPermissions": true,
      "setFolderStorageLayer": true
    }
  }
}
```

<a id="properties"></a>

## Properties

<a id="read"></a>

### read Optional

Read-based permissions to grant to the user for a given file/folder path.

*Type:* [`BytescaleJwtGrantsRead`](https://www.bytescale.com/docs/types/BytescaleJwtGrantsRead.md)

<a id="write"></a>

### write Optional

Write-based permissions to grant to the user for a given file/folder path.

*Type:* [`BytescaleJwtGrantsWrite`](https://www.bytescale.com/docs/types/BytescaleJwtGrantsWrite.md)

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md)
