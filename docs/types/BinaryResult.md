> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/BinaryResult

# BinaryResult

Result from methods in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) that return files, such as [DownloadFile](https://www.bytescale.com/docs/file-api/DownloadFile.md) and [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md).

## Structure

```json
{
  "blob": Function,
  "json": Function,
  "stream": Function,
  "text": Function
}
```

## Properties

### blob Required

Function with no arguments that returns the data as a BLOB

*Type:* Function

### json Required

Function with no arguments that returns the data as deserialized JSON.

*Type:* Function

### stream Required

Function with no arguments that returns the data as a stream.

*Type:* Function

### text Required

Function with no arguments that returns the data as a string.

*Type:* Function
