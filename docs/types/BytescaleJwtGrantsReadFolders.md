> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtGrantsReadFolders

# BytescaleJwtGrantsReadFolders

Read-based permissions to grant to the user for a given folder path.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "getFolderDescription": Boolean,
  "getFolderPublicPermissions": Boolean,
  "getFolderStorageLayer": Boolean,
  "listFolderChildren": Boolean
}
```

<a id="properties"></a>

## Properties

<a id="getFolderDescription"></a>

### getFolderDescription Optional

Grants access to the `description` field on the [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object for folders at this path.

*Type:* Boolean

<a id="getFolderPublicPermissions"></a>

### getFolderPublicPermissions Optional

Grants access to the `publicPermissions` field on the [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object for folders at this path.

*Type:* Boolean

<a id="getFolderStorageLayer"></a>

### getFolderStorageLayer Optional

Grants access to the `storageLayer` field on the [`FolderSettings`](https://www.bytescale.com/docs/types/FolderSettings.md) object for folders at this path.

*Type:* Boolean

<a id="listFolderChildren"></a>

### listFolderChildren Optional

Grants access to the ListFolderChildren endpoint for folders at this path.

*Type:* Boolean

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md) > [BytescaleJwtGrants](https://www.bytescale.com/docs/types/BytescaleJwtGrants.md) > [BytescaleJwtGrantsRead](https://www.bytescale.com/docs/types/BytescaleJwtGrantsRead.md)
