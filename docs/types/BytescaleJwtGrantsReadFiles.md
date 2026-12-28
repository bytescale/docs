> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtGrantsReadFiles

# BytescaleJwtGrantsReadFiles

Read-based permissions to grant to the user for a given file path.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "downloadFile": String[],
  "getFileDetails": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "downloadFile": [
    "*"
  ],
  "getFileDetails": true
}
```

<a id="properties"></a>

## Properties

<a id="downloadFile"></a>

### downloadFile Optional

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

<a id="getFileDetails"></a>

### getFileDetails Optional

Grants access to the [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) endpoint for files at this path.

*Type:* Boolean

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md) > [BytescaleJwtGrants](https://www.bytescale.com/docs/types/BytescaleJwtGrants.md) > [BytescaleJwtGrantsRead](https://www.bytescale.com/docs/types/BytescaleJwtGrantsRead.md)
