> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileResponse

# CopyFileResponse

Response body for [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md).

<a id="syntax"></a>

## Structure

```json
{
  "status": Object
}
```

<a id="example"></a>

## Example

```json
{
  "status": "Copied"
}
```

<a id="properties"></a>

## Properties

<a id="status"></a>

### status Required

The result of the [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md) operation.

`Skipped` means a file already existed at the destination and `onConflict` was `Skip`.

Please note a `404 Not Found` status code will be returned if the source file cannot be found.

<a id="usages"></a>

## Used by

- [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md)
