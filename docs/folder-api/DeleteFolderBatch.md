> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/folder-api/DeleteFolderBatch

# DeleteFolderBatch

Deletes multiple folders asynchronously.

You can use [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) to preview the operation using the `dryRun` parameter.

**External storage:** external files are only deleted when you directly delete a file or subfolder of a folder that has external storage configured. If you delete the folder itself, only the mapping is removed.

**Fallbacks and mounts:** deleting a folder also removes its `fallback` or `mount`, if it has one. The files in the other folder are not deleted, but this folder no longer serves them. Only account admins can set these fields, but anyone with permission to delete the folder can remove them this way.

> Requires a `secret_*` API key. Alternatively, you can use a `public_*` API key and [JWT-based auth](https://www.bytescale.com/docs/auth.md).

```
DELETE /v2/accounts/{accountId}/folders/batch
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/folders/batch" \
     -X DELETE \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d @- << EOF
     {
       "folders": [
         {
           "deleteFiles": true,
           "deleteVirtualFolders": true,
           "folderPath": "/uploads",
           "recursive": true
         }
       ]
     }
EOF
```

**JavaScript request example:**

```javascript
async function deleteFolderBatch(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/folders/batch`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const response = await fetch(`${baseUrl}${path}`, {
    method: "DELETE",
    body: JSON.stringify(params.requestBody),
    headers: Object.fromEntries(entries({
      "Authorization": `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    }))
  });
  const result = await response.json();
  if (Math.floor(response.status / 100) !== 2)
    throw new Error(`Bytescale API Error: ${JSON.stringify(result)}`);
  return result;
}

deleteFolderBatch({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  requestBody: {
    folders: [{
      folderPath: "/uploads",
//    - Optional -
//    deleteFiles: true,
//    deleteVirtualFolders: true,
//    recursive: true
    }]
  }
}).then(
  response => console.log(`Success: ${JSON.stringify(response)}`),
  error => console.error(error)
);
```

Response (200)

```json
{
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01ARZ3NDEKTSV4RRFFQ69G5FAV",
  "jobType": "ExampleJob",
  "jobUrl": "https://api.bytescale.com/v2/accounts/{accountId}/jobs/ExampleJob/01ARZ3NDEKTSV4RRFFQ69G5FAV"
}
```

<a id="request-body"></a>

## Request Body

[See full details](https://www.bytescale.com/docs/types/DeleteFolderBatchRequest.md)

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/AsyncResponse.md)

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

<a id="Content-Type"></a>

### Content-Type Required

This endpoints requires a JSON request body.

*Type:* String

*Value:* `"application/json"`
