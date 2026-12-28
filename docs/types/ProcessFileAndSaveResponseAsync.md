> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseAsync

# ProcessFileAndSaveResponseAsync

Response body for [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) operations where the [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) operation is asynchronous (e.g. a video transcoding job).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "async": Boolean,
  "created": Object,
  "error": {
    "code": String,
    "details": Object,
    "message": String,
    "timestamp": String
  },
  "jobDocs": String,
  "jobId": String,
  "jobType": String,
  "jobUrl": String,
  "lastUpdated": Object,
  "status": String,
  "summary": JsonObject
}
```

<a id="example"></a>

## Example

```json
{
  "async": true,
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessFileJob/01HA255YE6H6DEETJ5M6595ZDA",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01HA255YE6H6DEETJ5M6595ZDA",
  "jobType": "ProcessFileJob",
  "accountId": "W142hJk",
  "created": 1694437145030,
  "lastUpdated": 1694437145030,
  "status": "Running",
  "summary": {}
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

<a id="async"></a>

### async Required

True for asynchronous file processing operations (e.g. video transcoding).

For asynchronous operations, the response body will contain information about the background job that's processing the file, which can then be polled via the [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md) operation.

*Type:* Boolean

*Value:* `true`

<a id="created"></a>

### created Required

The time this job was created in epoch milliseconds (since midnight 1 January 1970, UTC).

<a id="error-code"></a>

### error.code Required

Machine-readable error code.

*Example:* `"error_code"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

<a id="error-details"></a>

### error.details Optional

Additional machine-readable details relating to the error.

<a id="error-message"></a>

### error.message Required

Human-readable error message.

*Example:* `"Error message."`

*Type:* String

*Min Length:* 1

<a id="error-timestamp"></a>

### error.timestamp Required

Time the error occurred (UTC ISO 8601).

*Example:* `"2024-11-14T15:19:29.471Z"`

*Type:* String

*Length:* 24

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

<a id="lastUpdated"></a>

### lastUpdated Required

The time this job was updated in epoch milliseconds (since midnight 1 January 1970, UTC).

<a id="status"></a>

### status Required

The job's status.

*Type:* String

*Allowed Values:* `"Cancelled"`, `"Cancelling"`, `"Created"`, `"Failed"`, `"Pending"`, `"Rollback"`, `"Running"`, `"Succeeded"`

<a id="summary"></a>

### summary Required

The [`summary`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseAsync.md#summary) and [`jobType`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseAsync.md#jobType) together define the work the job will perform / has performed.

For new async video and audio jobs, `progress` starts at 0, reflects MediaConvert's latest integer estimate

when available, and reaches 100 when the job succeeds.

`progressLastUpdated` gives the time `progress` was initialized or last changed, in Unix epoch milliseconds.

Repeated percentages leave `progressLastUpdated` at the time of the last change.

It covers media processing. Use the job status to determine when Bytescale has finished preparing the result.

[CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) and [CopyFolderBatch](https://www.bytescale.com/docs/folder-api/CopyFolderBatch.md) audits report completion, exact file counts, and how many examples were retained for

private dashboard inspection.

*Type:* [`JsonObject`](https://www.bytescale.com/docs/types/JsonObject.md)

<a id="usages"></a>

## Used by

- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveResponse](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponse.md)
