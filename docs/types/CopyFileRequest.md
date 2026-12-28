> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/CopyFileRequest

# CopyFileRequest

Request body for [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md).

<a id="syntax"></a>

## Structure

```json
{
  "destination": String,
  "metadata": CopyFileMetadata,
  "onConflict": String,
  "source": String,
  "tags": CopyFileTags
}
```

<a id="example"></a>

## Example

```json
{
  "destination": "/destination/file.txt",
  "source": "/source/file.txt"
}
```

<a id="properties"></a>

## Properties

<a id="destination"></a>

### destination Required

Destination file path.

*Example:* `"/destination/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="metadata"></a>

### metadata Optional

Arbitrary JSON to store against the copied file(s) as metadata.

*Type:* [`CopyFileMetadata`](https://www.bytescale.com/docs/types/CopyFileMetadata.md)

<a id="onConflict"></a>

### onConflict Optional

What to do when a file already exists at the destination.

`Skip` leaves the existing file untouched, so the copy can run again without replacing files already copied, or

newer files uploaded since.

*Default:* `Overwrite`

*Type:* String

*Allowed Values:* `"Overwrite"`, `"Skip"`

<a id="source"></a>

### source Required

Source file path.

*Example:* `"/source/file.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="tags"></a>

### tags Optional

File tags to store against the copied file(s).

*Type:* [`CopyFileTags`](https://www.bytescale.com/docs/types/CopyFileTags.md)

<a id="usages"></a>

## Used by

- [CopyFile](https://www.bytescale.com/docs/file-api/CopyFile.md)
- [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md)
- [CopyFileBatchParams](https://www.bytescale.com/docs/types/CopyFileBatchParams.md) > [CopyFileBatchRequest](https://www.bytescale.com/docs/types/CopyFileBatchRequest.md)
- [CopyFileParams](https://www.bytescale.com/docs/types/CopyFileParams.md)
