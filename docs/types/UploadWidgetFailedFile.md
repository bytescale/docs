> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetFailedFile

# UploadWidgetFailedFile

Represents a file that failed to upload, either due to client-side validation, server-side validation, or other network failures.

<a id="syntax"></a>

## Structure

```json
{
  "error": Object,
  "file": Object
}
```

<a id="properties"></a>

## Properties

<a id="error"></a>

### error Required

Error object for the failed upload.

For client-side validation errors, this will be an instance of `UploadWidgetValidationError` from the `@bytescale/upload-widget` module.

For [Bytescale API](https://www.bytescale.com/docs/apis.md) errors, which includes errors resulting from server-side validation rules (which you can configure in the Bytescale Dashboard under the Rules page), this will be an instance of `BytescaleApiError` from the `@bytescale/sdk` module.

For general network errors, this will be a generic JavaScript error object.

<a id="file"></a>

### file Required

File object from the DOM (i.e. from the input's onchange event).

<a id="usages"></a>

## Used by

- [UploadWidgetOnUpdateEvent](https://www.bytescale.com/docs/types/UploadWidgetOnUpdateEvent.md)
