> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetResult

# UploadWidgetResult

The result returned by the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md).

**Note:** the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md) returns an **array** of these items.

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "editedFile": UploadedFile,
  "filePath": String,
  "fileUrl": String,
  "originalFile": UploadedFile
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "filePath": "/uploads/image.jpg",
  "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
  "originalFile": {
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

<a id="editedFile"></a>

### editedFile Optional

If the user **did not** upload a cropped image, then this field will be **undefined**.

If the user **did** upload a cropped image, then this field will refer to a JSON file containing the cropped image's dimensions.

You must view this file via an image transformation — e.g. `thumbnail` — for the JSON file to be rendered as an image. If you view this file using `raw` in the URL then you'll see the raw JSON file containing the crop dimensions.

*Type:* [`UploadedFile`](https://www.bytescale.com/docs/types/UploadedFile.md)

<a id="filePath"></a>

### filePath Required

The [`filePath`](https://www.bytescale.com/docs/types/UploadWidgetResult.md#filePath) of the [`editedFile`](https://www.bytescale.com/docs/types/UploadWidgetResult.md#editedFile) — if it exists — else the [`filePath`](https://www.bytescale.com/docs/types/UploadWidgetResult.md#filePath) of the [`originalFile`](https://www.bytescale.com/docs/types/UploadWidgetResult.md#originalFile).

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="fileUrl"></a>

### fileUrl Required

A browser-loadable URL for [`filePath`](https://www.bytescale.com/docs/types/UploadWidgetResult.md#filePath), using the most suitable transformation available from your Bytescale account, else uses `raw`.

*Example:* `"https://upcdn.io/A623uY2/raw/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="originalFile"></a>

### originalFile Required

The original file uploaded from the user's device.

*Type:* [`UploadedFile`](https://www.bytescale.com/docs/types/UploadedFile.md)

<a id="usages"></a>

## Used by

- [UploadWidgetOnUpdateEvent](https://www.bytescale.com/docs/types/UploadWidgetOnUpdateEvent.md)
