> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/cache-api/ResetCache

# ResetCache

Resets the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md) cache for a specific path, path prefix, or for your entire account.

You can choose to reset the [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md), or [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md), or both caches.

**Warning:** Resetting the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) (by setting `resetPermanentCache: true`) may lead to a significant increase in processing time if numerous file transformations need to be re-performed upon their next request.

**Recommended:** Prevent cache resets by adding a `?v=<etag>` querystring parameter to your URLs. This ensures your URLs change when your files change, eliminating the need for cache resets. The `etag` field is returned by [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) and all upload operations, and can be saved to your database.

**Example patterns:**

- `"/raw/example.jpg"`

- `"/image/example.jpg?w=800"`

- `"/image/customers/abc*"` (all paths starting with `/image/customers/abc`)

To restrict a prefix to a folder, append `*` after the final slash of the folder path (e.g. `/image/customers/abc/`).

To reset the entire account, append `*` to `/`.

Use the URL-encoded path without the account ID, for example `/image/My%20Photos/photo.jpg?w=800`.

Keep the query string intact. Encode a literal question mark in a filename as `%3F`, a percent sign as `%25`, and an asterisk as `%2A`.

Only a final asterisk acts as a wildcard. Use `/image/My%20Photos/photo.jpg*` to include query variants and other paths starting with this name.

Edge resets do not support paths containing `~`. For a filename containing a literal asterisk, use an enclosing prefix when resetting the edge, or use `%2A` for a permanent-only path.

The [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) matches stored transformation keys. Delivery-only parameters such as `download` and `cache-ttl` do not narrow that scope. A prefix with no effective transformation query can also match sibling filenames.

```
POST /v2/accounts/{accountId}/cache/reset
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/cache/reset" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d @- << EOF
     {
       "pattern": "/raw/example.jpg",
       "resetEdgeCache": true,
       "resetPermanentCache": true
     }
EOF
```

**JavaScript request example:**

```javascript
async function resetCache(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/cache/reset`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const response = await fetch(`${baseUrl}${path}`, {
    method: "POST",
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


resetCache({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  requestBody: {
    pattern: "/raw/example.jpg",
    resetEdgeCache: true,
    resetPermanentCache: true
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
  "jobUrl": "https://api.bytescale.com/v2/accounts/ACCOUNT_ID/jobs/ExampleJob/01ARZ3NDEKTSV4RRFFQ69G5FAV"
}
```

## Request Body

[See full details](https://www.bytescale.com/docs/types/ResetCacheRequest.md)

## Response Body

[See full details](https://www.bytescale.com/docs/types/AsyncResponse.md)

## URL Path Parameters

### accountId Required

Your account ID.

This is visible on the settings page:

[https://www.bytescale.com/dashboard/settings](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

## Request Headers

### Authorization Required

Add **one** of these `Authorization` header values to your request:

- Option 1: prefix `"Bearer "` to your API key. The result is your `Authorization` header value.

- Option 2: use `HTTP basic authorization` with `apikey` as your username and your API key as your password.

For advanced options, please see:

[https://www.bytescale.com/docs/auth](https://www.bytescale.com/docs/auth.md)

*Type:* String

### Content-Type Required

This endpoints requires a JSON request body.

*Type:* String

*Value:* `"application/json"`
