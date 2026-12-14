> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/JobSummary

# JobSummary

Summary information about an asynchronous background job (for example, a folder deletion).

## Structure

```json
{
  "accountId": String,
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
  "accountId": "YOUR_ACCOUNT_ID",
  "error": {
    "code": "error_code",
    "message": "Error message.",
    "timestamp": "2024-11-14T15:19:29.471Z"
  },
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01ARZ3NDEKTSV4RRFFQ69G5FAV",
  "jobType": "ExampleJob",
  "jobUrl": "https://api.bytescale.com/v2/accounts/ACCOUNT_ID/jobs/ExampleJob/01ARZ3NDEKTSV4RRFFQ69G5FAV",
  "status": "Cancelled",
  "summary": {
    "deletions": [
      "/file/to/delete.jpg"
    ]
  }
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

The [`summary`](https://www.bytescale.com/docs/types/JobSummary#summary) and [`jobType`](https://www.bytescale.com/docs/types/JobSummary#jobType) together define the work the job will perform / has performed.

For new async video and audio jobs, `progress` starts at 0, reflects MediaConvert's latest integer estimate

when available, and reaches 100 when the job succeeds.

`progressLastUpdated` gives the time `progress` was initialized or last changed, in Unix epoch milliseconds.

Repeated percentages leave `progressLastUpdated` at the time of the last change.

It covers media processing. Use the job status to determine when Bytescale has finished preparing the result.

*Type:* [`JsonObject`](https://www.bytescale.com/docs/types/JsonObject.md)

## Used by

- [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md)
- [ListRecentJobs](https://www.bytescale.com/docs/job-api/ListRecentJobs.md) > [ListRecentJobsResponse](https://www.bytescale.com/docs/types/ListRecentJobsResponse.md)
