> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DeleteFileBatchRequest

# DeleteFileBatchRequest

Request body for [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md).

<a id="syntax"></a>

## Structure

```json
{
  "files": String[]
}
```

<a id="example"></a>

## Example

```json
{
  "files": [
    "/uploads/image.jpg"
  ]
}
```

<a id="properties"></a>

## Properties

<a id="files"></a>

### files Required

Absolute path to a file. Begins with a `/`.

*Example:* `["/uploads/image.jpg"]`

*Type:* String\[\]

*Min Items:* 1

*Max Items:* 1000

<a id="usages"></a>

## Used by

- [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md)
- [DeleteFileBatchParams](https://www.bytescale.com/docs/types/DeleteFileBatchParams.md)
