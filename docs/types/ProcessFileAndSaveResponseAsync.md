> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseAsync

# ProcessFileAndSaveResponseAsync

Response body for [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) operations where the [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) operation is asynchronous (e.g. a video transcoding job).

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

## Properties

### accountId Required

Your account ID.

This is visible on the settings page:

[https://www.bytescale.com/dashboard/settings](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

### async Required

True for asynchronous file processing operations (e.g. video transcoding).

For asynchronous operations, the response body will contain information about the background job that's processing the file, which can then be polled via the [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md) operation.

*Type:* Boolean

*Value:* `true`

### created Required

The time this job was created in epoch milliseconds (since midnight 1 January 1970, UTC).

### error.code Required

Machine-readable error code.

*Example:* `"error_code"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### error.details Optional

Additional machine-readable details relating to the error.

### error.message Required

Human-readable error message.

*Example:* `"Error message."`

*Type:* String

*Min Length:* 1

### error.timestamp Required

Time the error occurred (UTC ISO 8601).

*Example:* `"2024-11-14T15:19:29.471Z"`

*Type:* String

*Length:* 24

### jobDocs Required

Link to the documentation that describes how to get a job's status from its job ID.

*Type:* String

*Value:* `"https://www.bytescale.com/docs/job-api/GetJob"`

### jobId Required

Unique ID for the job.

*Example:* `"01ARZ3NDEKTSV4RRFFQ69G5FAV"`

*Type:* String

*Length:* 26

### jobType Required

Type of the job.

*Example:* `"ExampleJob"`

*Type:* String

*Allowed Values:* `"AntivirusJob"`, `"CopyFileBatchJob"`, `"CopyFolderBatchJob"`, `"DeleteFileBatchJob"`, `"DeleteFolderBatchJob"`, `"ProcessAudioJob"`, `"ProcessImageJob"`, `"ProcessVideoJob"`, `"ResetCacheJob"`

### jobUrl Required

URL for the job's status.

You can `GET` this URL to retrieve the job's status.

You must authorize your `GET` request with a `secret_*` API key when accessing the URL.

*Example:* `"https://api.bytescale.com/v2/accounts/ACCOUNT_ID/jobs/ExampleJob/01ARZ3NDEKTSV4RRFFQ69G5FAV"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### lastUpdated Required

The time this job was updated in epoch milliseconds (since midnight 1 January 1970, UTC).

### status Required

The job's status.

*Type:* String

*Allowed Values:* `"Cancelled"`, `"Cancelling"`, `"Created"`, `"Failed"`, `"Pending"`, `"Rollback"`, `"Running"`, `"Succeeded"`

### summary Required

The [`summary`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseAsync#summary) and [`jobType`](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponseAsync#jobType) together define the work the job will perform / has performed.

For new async video and audio jobs, `progress` starts at 0, reflects MediaConvert's latest integer estimate

when available, and reaches 100 when the job succeeds.

`progressLastUpdated` gives the time `progress` was initialized or last changed, in Unix epoch milliseconds.

Repeated percentages leave `progressLastUpdated` at the time of the last change.

It covers media processing. Use the job status to determine when Bytescale has finished preparing the result.

*Type:* [`JsonObject`](https://www.bytescale.com/docs/types/JsonObject.md)

## Used by

- [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) > [ProcessFileAndSaveResponse](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponse.md)
