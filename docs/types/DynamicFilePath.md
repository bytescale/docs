> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DynamicFilePath

# DynamicFilePath

An object containing a [`fileName`](https://www.bytescale.com/docs/types/DynamicFilePath.md#fileName) and/or [`folderPath`](https://www.bytescale.com/docs/types/DynamicFilePath.md#folderPath) field.

The [`folderPath`](https://www.bytescale.com/docs/types/DynamicFilePath.md#folderPath) may be relative or absolute; paths are relative to the API key's default folder (configured per API key in the Bytescale Dashboard).

If a field is omitted, the API key's default values will be used for that field. These are configured per API key via the Bytescale Dashboard.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

<a id="syntax"></a>

## Structure

```json
{
  "fileName": String,
  "fileNameFallback": String,
  "fileNameVariablesEnabled": Boolean,
  "folderPath": String,
  "folderPathVariablesEnabled": Boolean
}
```

<a id="example"></a>

## Example

```json
{
  "fileName": "image.jpg",
  "fileNameFallback": "image.jpg",
  "fileNameVariablesEnabled": true,
  "folderPath": "/uploads",
  "folderPathVariablesEnabled": true
}
```

<a id="properties"></a>

## Properties

<a id="fileName"></a>

### fileName Optional

The file name to upload the file with.

Must not contain `/`.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

*Example:* `"image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

<a id="fileNameFallback"></a>

### fileNameFallback Optional

Fallback file name if the [`fileName`](https://www.bytescale.com/docs/types/DynamicFilePath.md#fileName) is already taken.

*Example:* `"image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

<a id="fileNameVariablesEnabled"></a>

### fileNameVariablesEnabled Optional

If `true` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`fileName`](https://www.bytescale.com/docs/types/DynamicFilePath.md#fileName) will be replaced. You can escape `{` characters with a `\`.

If `false` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`fileName`](https://www.bytescale.com/docs/types/DynamicFilePath.md#fileName) will be taken literally.

*Default:* `true`

*Type:* Boolean

<a id="folderPath"></a>

### folderPath Optional

Absolute or relative path to a folder in your Bytescale account's storage.

Relative paths are relative to the API key's default folder (configured per API key in the Bytescale Dashboard).

Should not end with `/`.

Does not support path traversals (e.g. `..`).

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

<a id="folderPathVariablesEnabled"></a>

### folderPathVariablesEnabled Optional

If `true` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`folderPath`](https://www.bytescale.com/docs/types/DynamicFilePath.md#folderPath) will be replaced. You can escape `{` characters with a `\`.

If `false` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`folderPath`](https://www.bytescale.com/docs/types/DynamicFilePath.md#folderPath) will be taken literally.

*Default:* `true`

*Type:* Boolean

<a id="usages"></a>

## Used by

- [BeginMultipartUpload](https://www.bytescale.com/docs/upload-api/BeginMultipartUpload.md) > [BeginMultipartUploadRequest](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
- [BeginMultipartUploadParams](https://www.bytescale.com/docs/types/BeginMultipartUploadParams.md) > [BeginMultipartUploadRequest](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
- [ProcessFileAndSaveParams](https://www.bytescale.com/docs/types/ProcessFileAndSaveParams.md) > [ProcessFileAndSaveRequest](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
- [UploadFromUrl](https://www.bytescale.com/docs/upload-api/UploadFromUrl.md) > [UploadFromUrlRequest](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
- [UploadFromUrlParams](https://www.bytescale.com/docs/types/UploadFromUrlParams.md) > [UploadFromUrlRequest](https://www.bytescale.com/docs/types/UploadFromUrlRequest.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
- [UploadManagerParams](https://www.bytescale.com/docs/types/UploadManagerParams.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
- [UploadWidgetConfig](https://www.bytescale.com/docs/types/UploadWidgetConfig.md) > [FilePathDefinition](https://www.bytescale.com/docs/types/FilePathDefinition.md)
