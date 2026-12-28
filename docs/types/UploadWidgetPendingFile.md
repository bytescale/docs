> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetPendingFile

# UploadWidgetPendingFile

Represents a file in the [Bytescale Upload Widget](https://www.bytescale.com/docs/upload-widget.md) that hasn't finished uploading.

<a id="syntax"></a>

## Structure

```json
{
  "file": Object,
  "progress": Number,
  "status": String
}
```

<a id="example"></a>

## Example

```json
{
  "progress": 2,
  "status": "AwaitingUserInput"
}
```

<a id="properties"></a>

## Properties

<a id="file"></a>

### file Required

File object from the DOM (i.e. from the input's onchange event).

<a id="progress"></a>

### progress Required

Factor (0 to 1) indicating file upload progress.

*Type:* Number

<a id="status"></a>

### status Required

The status of a pending file:

- `Preprocessing` is emitted while the widget is preparing the file for upload, such as running `onPreUpload`.

- `Uploading` is emitted while file bytes are being uploaded.

- `AwaitingUserInput` is emitted after upload completes when the file still requires user action, such as image preview or cropping. After this completes, the file moves from the `pendingFiles` array to the `uploadedFiles` array in the `UploadWidgetOnUpdateEvent` event object.

*Type:* String

*Allowed Values:* `"AwaitingUserInput"`, `"Preprocessing"`, `"Uploading"`

<a id="usages"></a>

## Used by

- [UploadWidgetOnUpdateEvent](https://www.bytescale.com/docs/types/UploadWidgetOnUpdateEvent.md)
