> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileResponse

# CopyFileResponse

Response body for [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md).

## Structure

```json
{
  "status": String
}
```

## Example

```json
{
  "status": "Copied"
}
```

## Properties

### status Required

The result of the [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md) operation.

Please note a `404 Not Found` status code will be returned if the source file cannot be found.

*Type:* String

*Value:* `"Copied"`

## Used by

- [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md)
