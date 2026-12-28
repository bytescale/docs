> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BytescaleJwtTagPermissions

# BytescaleJwtTagPermissions

Specifies which tags the user can associate with their file uploads.

**All fields are optional.**

<a id="syntax"></a>

## Structure

```json
{
  "write": String[]
}
```

<a id="example"></a>

## Example

```json
{
  "write": [
    "*"
  ]
}
```

<a id="properties"></a>

## Properties

<a id="write"></a>

### write Optional

Specifies which tags the user can add to their uploads.

Supports wildcards `*`, wildcard suffixes `example*`, and absolute values `example`.

An empty array prevents the user from specifying any tags in their uploads.

*Example:* `["*"]`

*Type:* String\[\]

*Min Items:* 0

*Max Items:* 10

<a id="usages"></a>

## Used by

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md)
