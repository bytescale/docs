> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ListRecentJobsResponse

# ListRecentJobsResponse

Response body for [ListRecentJobs](https://www.bytescale.com/docs/job-api/ListRecentJobs.md).

<a id="syntax"></a>

## Structure

```json
{
  "items": JobSummary[]
}
```

<a id="example"></a>

## Example

```json
{
  "items": [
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
      "jobUrl": "https://api.bytescale.com/v2/accounts/{accountId}/jobs/ExampleJob/01ARZ3NDEKTSV4RRFFQ69G5FAV",
      "status": "Cancelled",
      "summary": {
        "deletions": [
          "/file/to/delete.jpg"
        ]
      }
    }
  ]
}
```

<a id="properties"></a>

## Properties

<a id="items"></a>

### items Required

Summary information about an asynchronous background job (for example, a folder deletion).

*Type:* [`JobSummary`](https://www.bytescale.com/docs/types/JobSummary.md)\[\]

<a id="usages"></a>

## Used by

- [ListRecentJobs](https://www.bytescale.com/docs/job-api/ListRecentJobs.md)
