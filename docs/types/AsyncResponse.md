> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/AsyncResponse

# AsyncResponse

Response body from an API endpoint that performs work asynchronously (i.e. does not complete the work immediately).

<a id="syntax"></a>

## Structure

```json
{
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String
}
```

<a id="example"></a>

## Example

```json
{
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01ARZ3NDEKTSV4RRFFQ69G5FAV",
  "jobType": "ExampleJob",
  "jobUrl": "https://api.bytescale.com/v2/accounts/{accountId}/jobs/ExampleJob/01ARZ3NDEKTSV4RRFFQ69G5FAV"
}
```

<a id="properties"></a>

## Properties

<a id="jobDocs"></a>

### jobDocs Required

Link to the documentation that describes how to get a job's status from its job ID.

*Type:* String

*Value:* `"https://www.bytescale.com/docs/job-api/GetJob"`

<a id="jobId"></a>

### jobId Required

Unique ID for the job.

*Example:* `"01ARZ3NDEKTSV4RRFFQ69G5FAV"`

*Type:* String

*Length:* 26

<a id="jobType"></a>

### jobType Required

Type of the job.

*Example:* `"ExampleJob"`

*Type:* String

*Allowed Values:* `"AntivirusJob"`, `"CopyFileBatchJob"`, `"CopyFolderBatchJob"`, `"DeleteFileBatchJob"`, `"DeleteFolderBatchJob"`, `"ProcessAudioJob"`, `"ProcessImageJob"`, `"ProcessVideoJob"`, `"ResetCacheJob"`

<a id="jobUrl"></a>

### jobUrl Required

URL for the job's status.

You can `GET` this URL to retrieve the job's status.

You must authorize your `GET` request with a `secret_*` API key when accessing the URL.

*Example:* `"https://api.bytescale.com/v2/accounts/{accountId}/jobs/ExampleJob/01ARZ3NDEKTSV4RRFFQ69G5FAV"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="usages"></a>

## Used by

- [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md)
- [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md)
- [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md)
- [DeleteFileBatch](https://www.bytescale.com/docs/file-api/DeleteFileBatch.md)
- [DeleteFolder](https://www.bytescale.com/docs/folder-api/DeleteFolder.md)
- [DeleteFolderBatch](https://www.bytescale.com/docs/folder-api/DeleteFolderBatch.md)
- [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md)
