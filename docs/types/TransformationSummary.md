> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/TransformationSummary

# TransformationSummary

JSON response returned by certain [File Processing APIs](https://www.bytescale.com/docs/file-processing-apis.md).

Structure varies between [File Processing APIs](https://www.bytescale.com/docs/file-processing-apis.md) (please see the documentation of each individual [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md)).

<a id="syntax"></a>

## Structure

```json
Arbitrary JSON Object
```

<a id="example"></a>

## Example

```json
{
  "exampleArtifact": "/example-artifact.txt"
}
```

<a id="usages"></a>

## Used by

- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveResponse](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponse.md) > [ProcessFileAndSaveResponseSync](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseSync.md)
