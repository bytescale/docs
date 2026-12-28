> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/job-api/ListRecentJobs

# ListRecentJobs

Lists the most recently created jobs for each specified job type. Returns up to 100 cache reset jobs and up to 10 jobs of each other type.

> Requires a `secret_*` API key.

```
GET /v2/accounts/{accountId}/jobs
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/jobs?jobType=AntivirusJob" \
     -H "Authorization: Bearer YOUR_API_KEY"
```

**JavaScript request example:**

```javascript
async function listRecentJobs(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/jobs`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const query    = entries(params.querystring ?? {})
                     .flatMap(([k,v]) => Array.isArray(v) ? v.map(v2 => [k,v2]) : [[k,v]])
                     .map(kv => kv.join("=")).join("&");
  const response = await fetch(`${baseUrl}${path}${query.length > 0 ? "?" : ""}${query}`, {
    method: "GET",
    headers: Object.fromEntries(entries({
      "Authorization": `Bearer ${params.apiKey}`,
    }))
  });
  const result = await response.json();
  if (Math.floor(response.status / 100) !== 2)
    throw new Error(`Bytescale API Error: ${JSON.stringify(result)}`);
  return result;
}

listRecentJobs({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  querystring: {
    jobType: ["AntivirusJob"]
  }
}).then(
  response => console.log(`Success: ${JSON.stringify(response)}`),
  error => console.error(error)
);
```

Response (200)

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

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/ListRecentJobsResponse.md)

<a id="path-params"></a>

## URL Parameters Path

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="querystring-params"></a>

## URL Parameters Querystring

<a id="jobType"></a>

### jobType Required

Job type.

This parameter can be set multiple times.

*Type:* String

*Allowed Values:* `"AntivirusJob"`, `"CopyFileBatchJob"`, `"CopyFolderBatchJob"`, `"DeleteFileBatchJob"`, `"DeleteFolderBatchJob"`, `"ProcessAudioJob"`, `"ProcessImageJob"`, `"ProcessVideoJob"`, `"ResetCacheJob"`

<a id="request-headers"></a>

## Request Headers

<a id="Authorization"></a>

### Authorization Required

Add **one** of these `Authorization` header values to your request:

- Option 1: prefix `"Bearer "` to your API key. The result is your `Authorization` header value.

- Option 2: use `HTTP basic authorization` with `apikey` as your username and your API key as your password.

For advanced options, please see:

[Authentication](https://www.bytescale.com/docs/auth.md)

**Note:** this endpoint requires a `secret_*` API key.

*Type:* String
