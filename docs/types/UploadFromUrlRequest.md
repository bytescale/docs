> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadFromUrlRequest

# UploadFromUrlRequest

Request body for [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md).

## Structure

```json
{
  "metadata": FileMetadata,
  "mime": String,
  "originalFileName": String,
  "path": FilePathDefinition,
  "tags": String[],
  "timeout": Integer,
  "url": String
}
```

## Example

```json
{
  "url": "https://assets.bytescale.com/example.jpg"
}
```

## Properties

### metadata Optional

Arbitrary JSON to store against the file as metadata.

You can retrieve this later via a [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) request.

*Type:* [`FileMetadata`](https://www.bytescale.com/docs/types/FileMetadata.md)

### mime Optional

The file's MIME type.

If unset, the MIME type of the [`url`](https://www.bytescale.com/docs/types/UploadFromUrlRequest#url) will be used.

*Example:* `"text/plain"`

*Type:* String

*Min Length:* 3

*Max Length:* 255

### originalFileName Optional

The file's original name on the user's device.

If unset, the content disposition of the [`url`](https://www.bytescale.com/docs/types/UploadFromUrlRequest#url) will be used, if any.

*Example:* `"example.txt"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### path Optional

The path to upload the file to.

*Type:* [`FilePathDefinition`](https://www.bytescale.com/docs/types/FilePathDefinition.md)

### tags Optional

The file tags to store against the file.

When you associate file tags with a file, Bytescale checks which rules match the tags (if any) and applies those rules to the upload request:

Rules can include max file size checks, traffic limit checks, rate limit checks, and so forth. These are configured in the Bytescale Dashboard.

*Example:* `["example_tag"]`

*Type:* String\[\]

### timeout Optional

The maximum time (in milliseconds) the entire operation is allowed to run before being aborted.

The default value is `30000` (30 seconds).

*Example:* `5000`

*Type:* Integer

*Maximum:* `30000`

### url Required

Source URL to upload.

*Example:* `"https://assets.bytescale.com/example.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 8192

## Used by

- [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md)
- [UploadFromUrlParams](https://www.bytescale.com/docs/types/UploadFromUrlParams.md)
