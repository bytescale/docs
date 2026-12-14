> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions

# BytescaleJwtPathPermissions

Specifies which paths the user has access to, and the level of access the user has to those paths.

## Structure

```json
{
  "match": PathPattern,
  "permissions": BytescaleJwtGrants
}
```

## Example

```json
{
  "match": {
    "path": "/users/user-xyz",
    "scope": "Children"
  },
  "permissions": {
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
}
```

## Properties

### match Required

Describes which file(s) and/or folder(s) to apply the permissions to.

*Type:* [`PathPattern`](https://www.bytescale.com/docs/types/PathPattern.md)

### permissions Optional

The permissions granted to the user when accessing the file(s) and/or folder(s) matched by the [`match`](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions#match) clause.

*Type:* [`BytescaleJwtGrants`](https://www.bytescale.com/docs/types/BytescaleJwtGrants.md)

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md)
