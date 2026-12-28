> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadedFile

# UploadedFile

Represents a file successfully uploaded by the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md) or the [Bytescale JavaScript SDK](https://www.bytescale.com/docs/sdks/javascript.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "etag": String | Null,
  "file": Object,
  "filePath": String,
  "fileUrl": String,
  "lastModified": Object,
  "metadata": FileMetadata,
  "mime": String,
  "originalFileName": String | Null,
  "size": Integer,
  "tags": String[]
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
  "filePath": "/uploads/image.jpg",
  "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
  "metadata": {
    "myCustomField1": true,
    "myCustomField2": {
      "hello": "world"
    },
    "anotherCustomField": 42
  },
  "mime": "image/jpeg",
  "originalFileName": "example.jpg",
  "size": 43182,
  "tags": [
    "example_tag"
  ]
}
```

<a id="properties"></a>

## Properties

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="etag"></a>

### etag Required

The file's ETag, short for "entity tag", reflects the file's version and changes whenever the file is modified.

*Example:* `"33a64df551425fcc55e4d42a148795d9f25f89d4"`

*Type:* String | Null

*Min Length:* 1

*Max Length:* 255

<a id="file"></a>

### file Required

File object from the DOM (i.e. from the input's onchange event).

<a id="filePath"></a>

### filePath Required

The file's path.

**We recommend you save this value to your database** (instead of the file's URL).

This value always begins with a `/`.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="fileUrl"></a>

### fileUrl Required

The file's raw URL (i.e. with no file transformations applied).

*Example:* `"https://upcdn.io/A623uY2/raw/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="lastModified"></a>

### lastModified Required

Time the file was uploaded or last overwritten. Epoch milliseconds (since midnight 1 January 1970, UTC).

<a id="metadata"></a>

### metadata Required

The file metadata specified in the original upload request as a JSON object.

*Type:* [`FileMetadata`](https://www.bytescale.com/docs/types/FileMetadata.md)

<a id="mime"></a>

### mime Required

File MIME type.

*Example:* `"image/jpeg"`

*Type:* String

*Min Length:* 3

*Max Length:* 255

<a id="originalFileName"></a>

### originalFileName Required

The file's original name on the user's device.

*Example:* `"example.jpg"`

*Type:* String | Null

*Min Length:* 1

*Max Length:* 255

<a id="size"></a>

### size Required

The size of the file in bytes.

*Example:* `43182`

*Type:* Integer

*Minimum:* `0`

<a id="tags"></a>

### tags Required

The tags you specify here determine which rules will be executed for the upload.

You create rules in the Bytescale Dashboard, and choose which tags trigger each rule.

Rules include: max file size checks, traffic limit checks, rate limit checks, etc.

*Example:* `["example_tag"]`

*Type:* String\[\]

<a id="usages"></a>

## Used by

- [UploadWidgetOnUpdateEvent](https://www.bytescale.com/docs/types/UploadWidgetOnUpdateEvent.md) > [UploadWidgetResult](https://www.bytescale.com/docs/types/UploadWidgetResult.md)
