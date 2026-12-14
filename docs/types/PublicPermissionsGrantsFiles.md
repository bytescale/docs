> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PublicPermissionsGrantsFiles

# PublicPermissionsGrantsFiles

Permissions applied to anonymous users who attempt to download files from a folder.

The [`downloadFile`](https://www.bytescale.com/docs/types/PublicPermissionsGrantsFiles#downloadFile) field declares which transformations, if any, the folder's files can be downloaded though.

Each folder can declare these permissions via its [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object.

## Structure

```json
{
  "downloadFile": String[]
}
```

## Example

```json
{
  "downloadFile": [
    "*"
  ]
}
```

## Properties

### downloadFile Required

An array of transformation URL slug patterns.

This array specifies which transformation slugs can be used when downloading files from this location.

- Use `"*"` to allow all file downloads.

- Use `"raw"` to allow raw/original file downloads.

- Use a `*` suffix to allow transformation prefixes. For example: `"thumbnail-*"` will allow `thumbnail-sm` and `thumbnail-lg`.

- Use any other value to allow specific transformations. For example: `"thumbnail"` will allow `thumbnail` downloads only.

- Use an empty array to indicate no file downloads are allowed.

*Example:* `["*"]`

*Type:* String\[\]

*Min Items:* 0

*Max Items:* 10

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [PublicPermissionsInherited](https://www.bytescale.com/docs/types/PublicPermissionsInherited.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderPublicPermissions](https://www.bytescale.com/docs/types/PatchFolderPublicPermissions.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [PublicPermissionsInherited](https://www.bytescale.com/docs/types/PublicPermissionsInherited.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderPublicPermissions](https://www.bytescale.com/docs/types/PatchFolderPublicPermissions.md) > [PublicPermissions](https://www.bytescale.com/docs/types/PublicPermissions.md) > [PublicPermissionsGrants](https://www.bytescale.com/docs/types/PublicPermissionsGrants.md)
