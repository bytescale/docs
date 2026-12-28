> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtAccess

# BytescaleJwtAccess

Permissions to grant to the user.

If the JWT is provided together with a public API key, then the permissions from the API key are merged with the JWT's permissions, taking the JWT's permissions where overlaps occur.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "pathPermissions": BytescaleJwtPathPermissions[],
  "tagPermissions": BytescaleJwtTagPermissions
}
```

<a id="example"></a>

## Example

```json
{
  "pathPermissions": [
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
  ],
  "tagPermissions": {
    "write": [
      "*"
    ]
  }
}
```

<a id="properties"></a>

## Properties

<a id="pathPermissions"></a>

### pathPermissions Optional

Specifies which paths the user has access to, and the level of access the user has to those paths.

*Type:* [`BytescaleJwtPathPermissions`](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md)\[\]

<a id="tagPermissions"></a>

### tagPermissions Optional

Specifies which tags the user can associate with their file uploads.

*Type:* [`BytescaleJwtTagPermissions`](https://www.bytescale.com/docs/types/BytescaleJwtTagPermissions.md)

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md)
