> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/FilePathDefinition

# FilePathDefinition

The path to upload the file to.

This type must be one of the following types:

---

<a id="DynamicFilePath"></a>

## DynamicFilePath

An object containing a `fileName` and/or `folderPath` field.

The `folderPath` may be relative or absolute; paths are relative to the API key's default folder (configured per API key in the Bytescale Dashboard).

If a field is omitted, the API key's default values will be used for that field. These are configured per API key via the Bytescale Dashboard.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

*Type:* [`DynamicFilePath`](https://www.bytescale.com/docs/types/DynamicFilePath.md)

---

<a id="String"></a>

## String

Absolute or relative path to a location in your Bytescale account's storage.

Relative paths are relative to the API key's default folder (configured per API key in the Bytescale Dashboard).

Does not support path traversals (e.g. `..`).

Does not support [path variables](https://www.bytescale.com/docs/path-variables.md).

<a id="String-example"></a>

### Example

```json
"/uploads/image.jpg"
```

---

<a id="usages"></a>

## Used by

- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) > [BeginMultipartUploadRequest](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md)
- [BeginMultipartUploadParams](https://www.bytescale.com/docs/types/BeginMultipartUploadParams.md) > [BeginMultipartUploadRequest](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md)
- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md)
- [ProcessFileAndSaveParams](https://www.bytescale.com/docs/types/ProcessFileAndSaveParams.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md)
- [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md) > [UploadFromUrlRequest](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md)
- [UploadFromUrlParams](https://www.bytescale.com/docs/types/UploadFromUrlParams.md) > [UploadFromUrlRequest](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md)
- [UploadManagerParams](https://www.bytescale.com/docs/types/UploadManagerParams.md)
- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md)
