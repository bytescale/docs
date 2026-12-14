> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PublicPermissionsInherited

# PublicPermissionsInherited

The public permissions inherited by the current path.

The [`folderPath`](https://www.bytescale.com/docs/types/PublicPermissionsInherited#folderPath) indicates which folder the permissions were inherited from.

## Structure

```json
{
  "folderPath": String,
  "value": PublicPermissions[]
}
```

## Example

```json
{
  "folderPath": "/uploads",
  "value": [
    {
      "permissions": {
        "file": {
          "downloadFile": [
            "*"
          ]
        }
      },
      "scope": "Children"
    }
  ]
}
```

## Properties

### folderPath Required

Absolute path to a folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### value Required

Permissions applied to anonymous users who attempt to download files from a folder.

Each folder can declare these permissions via its [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object.

*Type:* [`PublicPermissions`](https://www.bytescale.com/docs/types/PublicPermissions.md)\[\]

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md)
