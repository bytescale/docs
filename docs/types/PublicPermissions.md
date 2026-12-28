> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PublicPermissions

# PublicPermissions

Permissions applied to anonymous users who attempt to download files from a folder.

Each folder can declare these permissions via its [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object.

<a id="syntax"></a>

## Structure

```json
{
  "permissions": PublicPermissionsGrants,
  "scope": String
}
```

<a id="example"></a>

## Example

```json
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
```

<a id="properties"></a>

## Properties

<a id="permissions"></a>

### permissions Required

Permissions applied to all files that match the [`scope`](https://www.bytescale.com/docs/types/PublicPermissions.md#scope).

*Type:* [`PublicPermissionsGrants`](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)

<a id="scope"></a>

### scope Required

Specifies the level in the file tree, relative to the path, that these permissions apply.

- `"This"`: Permissions apply to the current path only.

- `"Children"`: Permissions apply to the children (files and folders) of this path only.

- `"Grandchildren+"`: Permissions apply to the grandchildren (files and folders) of this path and their descendants only.

*Type:* String

*Allowed Values:* `"Children"`, `"Grandchildren+"`, `"This"`

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [PublicPermissionsInherited](https://www.bytescale.com/docs/types/PublicPermissionsInherited.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderPublicPermissions](https://www.bytescale.com/docs/types/PatchFolderPublicPermissions.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [PublicPermissionsInherited](https://www.bytescale.com/docs/types/PublicPermissionsInherited.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderPublicPermissions](https://www.bytescale.com/docs/types/PatchFolderPublicPermissions.md)
