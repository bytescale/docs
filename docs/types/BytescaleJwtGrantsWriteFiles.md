> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtGrantsWriteFiles

# BytescaleJwtGrantsWriteFiles

Write-based permissions to grant to the user for a given file path.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "createFile": Boolean,
  "deleteFile": Boolean,
  "overwriteFile": Boolean
}
```

<a id="properties"></a>

## Properties

<a id="createFile"></a>

### createFile Optional

Allows new files to be uploaded to this path.

*Type:* Boolean

<a id="deleteFile"></a>

### deleteFile Optional

Allows files to be deleted at this path.

*Type:* Boolean

<a id="overwriteFile"></a>

### overwriteFile Optional

Allows existing files to be overwritten at this path.

*Type:* Boolean

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md) > [BytescaleJwtGrants](https://www.bytescale.com/docs/types/BytescaleJwtGrants.md) > [BytescaleJwtGrantsWrite](https://www.bytescale.com/docs/types/BytescaleJwtGrantsWrite.md)
