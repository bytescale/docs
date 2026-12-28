> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PublicPermissionsGrants

# PublicPermissionsGrants

Permissions applied to anonymous users who attempt to download files from a folder.

Each folder can declare these permissions via its [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object.

<a id="syntax"></a>

## Structure

```json
{
  "file": PublicPermissionsGrantsFiles
}
```

<a id="example"></a>

## Example

```json
{
  "file": {
    "downloadFile": [
      "*"
    ]
  }
}
```

<a id="properties"></a>

## Properties

<a id="file"></a>

### file Required

Permissions applied to anonymous users who attempt to download files from a folder.

*Type:* [`PublicPermissionsGrantsFiles`](https://www.bytescale.com/docs/types/PublicPermissionsGrantsFiles.md)

<a id="usages"></a>

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [PublicPermissionsInherited](https://www.bytescale.com/docs/types/PublicPermissionsInherited.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderPublicPermissions](https://www.bytescale.com/docs/types/PatchFolderPublicPermissions.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [PublicPermissionsInherited](https://www.bytescale.com/docs/types/PublicPermissionsInherited.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderPublicPermissions](https://www.bytescale.com/docs/types/PatchFolderPublicPermissions.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md)
