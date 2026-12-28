> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtGrantsWrite

# BytescaleJwtGrantsWrite

Write-based permissions to grant to the user for a given file/folder path.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "file": BytescaleJwtGrantsWriteFiles,
  "folder": BytescaleJwtGrantsWriteFolders
}
```

<a id="properties"></a>

## Properties

<a id="file"></a>

### file Optional

Write-based permissions to grant to the user for a given file path.

*Type:* [`BytescaleJwtGrantsWriteFiles`](https://www.bytescale.com/docs/types/BytescaleJwtGrantsWriteFiles.md)

<a id="folder"></a>

### folder Optional

Write-based permissions to grant to the user for a given folder path.

*Type:* [`BytescaleJwtGrantsWriteFolders`](https://www.bytescale.com/docs/types/BytescaleJwtGrantsWriteFolders.md)

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md) > [BytescaleJwtGrants](https://www.bytescale.com/docs/types/BytescaleJwtGrants.md)
