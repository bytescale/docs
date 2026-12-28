> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest

# ProcessFileAndSaveRequest

Request body for [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md).

<a id="syntax"></a>

## Structure

```json
{
  "destination": FilePathDefinition,
  "extendedParams": TransformationParams,
  "metadata": ProcessedFileMetadata,
  "tags": ProcessedFileTags
}
```

<a id="example"></a>

## Example

```json
{
  "destination": "/destination/image.jpg"
}
```

<a id="properties"></a>

## Properties

<a id="destination"></a>

### destination Optional

The path to save the processed file(s) to.

See also: [Path Variables](https://www.bytescale.com/docs/path-variables.md)

*Type:* [`FilePathDefinition`](https://www.bytescale.com/docs/types/FilePathDefinition.md)

<a id="extendedParams"></a>

### extendedParams Optional

The [`extendedParams`](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md#extendedParams) field allows developers to specify [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) parameters up to a size of 400KB. This contrasts with the use of querystring parameters (i.e. the `transformationParams` field in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md)) in several ways:

- Bytescale URLs are limited to a total length of 1000 bytes, which restricts the amount of data that can be sent via querystring.

- The [`extendedParams`](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md#extendedParams) field has a significantly larger capacity, accommodating up to 400KB of data.

- When both [`extendedParams`](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md#extendedParams) and querystring parameters are used together, they are combined. Querystring parameters are parsed first, followed by [`extendedParams`](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md#extendedParams).

- The [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md) operation only supports querystring parameters. In contrast, [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) is compatible with both querystring parameters and the [`extendedParams`](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md#extendedParams) field.

*Type:* [`TransformationParams`](https://www.bytescale.com/docs/types/TransformationParams.md)

<a id="metadata"></a>

### metadata Optional

Arbitrary JSON to store against the processed file(s) as metadata.

*Type:* [`ProcessedFileMetadata`](https://www.bytescale.com/docs/types/ProcessedFileMetadata.md)

<a id="tags"></a>

### tags Optional

File tags to store against the processed file(s).

*Type:* [`ProcessedFileTags`](https://www.bytescale.com/docs/types/ProcessedFileTags.md)

<a id="usages"></a>

## Used by

- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md)
- [ProcessFileAndSaveParams](https://www.bytescale.com/docs/types/ProcessFileAndSaveParams.md)
