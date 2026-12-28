> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/PathPattern

# PathPattern

Describes which file(s) and/or folder(s) to apply the permissions to.

<a id="syntax"></a>

## Structure

```json
{
  "path": String,
  "scope": String
}
```

<a id="example"></a>

## Example

```json
{
  "path": "/users/user-xyz",
  "scope": "Children"
}
```

<a id="properties"></a>

## Properties

<a id="path"></a>

### path Required

Absolute path to a file or folder. Begins with a `/`. Should not end with a `/`.

*Example:* `"/users/user-xyz"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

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

- [BytescaleJwt](https://www.bytescale.com/docs/types/BytescaleJwt.md) > [BytescaleJwtAccess](https://www.bytescale.com/docs/types/BytescaleJwtAccess.md) > [BytescaleJwtPathPermissions](https://www.bytescale.com/docs/types/BytescaleJwtPathPermissions.md)
