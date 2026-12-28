> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/job-api/CancelJob

# CancelJob

Cancels an in-progress background job.

> Requires a `secret_*` API key.

```
DELETE /v2/accounts/{accountId}/jobs/{jobType}/{jobId}
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/jobs/{jobType}/{jobId}" \
     -X DELETE \
     -H "Authorization: Bearer YOUR_API_KEY"
```

**JavaScript request example:**

```javascript
async function cancelJob(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/jobs/${params.jobType}/${params.jobId}`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const response = await fetch(`${baseUrl}${path}`, {
    method: "DELETE",
    headers: Object.fromEntries(entries({
      "Authorization": `Bearer ${params.apiKey}`,
    }))
  });
  if (Math.floor(response.status / 100) !== 2) {
    const result = await response.json();
    throw new Error(`Bytescale API Error: ${JSON.stringify(result)}`);
  }
}

cancelJob({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  jobId: "01ARZ3NDEKTSV4RRFFQ69G5FAV",
  jobType: "AntivirusJob"
}).then(
  () => console.log("Success."),
  error => console.error(error)
);
```

Response (200)

```json
Empty response
```

<a id="request-body"></a>

## Request Body

None for this endpoint.

<a id="response-body"></a>

## Response Body

None for this endpoint.

<a id="path-params"></a>

## URL Path Parameters

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="jobId"></a>

### jobId Required

Job ID.

*Example:* `"01ARZ3NDEKTSV4RRFFQ69G5FAV"`

*Type:* String

*Length:* 26

<a id="jobType"></a>

### jobType Required

Job type.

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
