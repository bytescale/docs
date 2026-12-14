> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFileBatchRequest

# DeleteFileBatchRequest

Request body for [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md).

## Structure

```json
{
  "files": String[]
}
```

## Example

```json
{
  "files": [
    "/uploads/image.jpg"
  ]
}
```

## Properties

### files Required

Absolute path to a file. Begins with a `/`.

*Example:* `["/uploads/image.jpg"]`

*Type:* String\[\]

*Min Items:* 1

*Max Items:* 1000

## Used by

- [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md)
- [DeleteFileBatchParams](https://www.bytescale.com/docs/types/DeleteFileBatchParams.md)
