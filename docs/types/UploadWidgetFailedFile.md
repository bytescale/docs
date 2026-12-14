> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/UploadWidgetFailedFile

# UploadWidgetFailedFile

Represents a file that failed to upload, either due to client-side validation, server-side validation, or other network failures.

## Structure

```json
{
  "error": Object,
  "file": Object
}
```

## Properties

### error Required

Error object for the failed upload.

For client-side validation errors, this will be an instance of `UploadWidgetValidationError` from the `@bytescale/upload-widget` module.

For [Bytescale API](https://www.bytescale.com/docs/apis.md) errors, which includes errors resulting from server-side validation rules (which you can configure in the Bytescale Dashboard under the Rules page), this will be an instance of `BytescaleApiError` from the `@bytescale/sdk` module.

For general network errors, this will be a generic JavaScript error object.

### file Required

File object from the DOM (i.e. from the input's onchange event).

## Used by

- [UploadWidgetOnUpdateEvent](https://www.bytescale.com/docs/types/UploadWidgetOnUpdateEvent.md)
