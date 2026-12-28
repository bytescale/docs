> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtGrantsWriteFolders

# BytescaleJwtGrantsWriteFolders

Write-based permissions to grant to the user for a given folder path.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "createVirtualFolder": Boolean,
  "deleteVirtualFolder": Boolean,
  "setFolderDescription": Boolean,
  "setFolderPublicPermissions": Boolean,
  "setFolderStorageLayer": Boolean
}
```

<a id="properties"></a>

## Properties

<a id="createVirtualFolder"></a>

### createVirtualFolder Optional

Grants access to the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) endpoint for folders at this path.

*Type:* Boolean

<a id="deleteVirtualFolder"></a>

### deleteVirtualFolder Optional

Grants access to the [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md) endpoint for folders at this path, where the path references a folder created by [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md).

*Type:* Boolean

<a id="setFolderDescription"></a>

### setFolderDescription Optional

Grants access to the `description` field on the [`PatchFolderSettings`](https://www.bytescale.com/docs/types/PatchFolderSettings.md) object used by the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) endpoint.

*Type:* Boolean

<a id="setFolderPublicPermissions"></a>

### setFolderPublicPermissions Optional

Grants access to the `publicPermissions` field on the [`PatchFolderSettings`](https://www.bytescale.com/docs/types/PatchFolderSettings.md) object used by the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) endpoint.

*Type:* Boolean

<a id="setFolderStorageLayer"></a>

### setFolderStorageLayer Optional

Grants access to the `storageLayer` field on the [`PatchFolderSettings`](https://www.bytescale.com/docs/types/PatchFolderSettings.md) object used by the [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) endpoint.

*Type:* Boolean

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md) > [BytescaleJwtGrants](https://www.bytescale.com/docs/types/BytescaleJwtGrants.md) > [BytescaleJwtGrantsWrite](https://www.bytescale.com/docs/types/BytescaleJwtGrantsWrite.md)
