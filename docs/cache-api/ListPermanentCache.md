> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/cache-api/ListPermanentCache

# ListPermanentCache

Lists files stored in the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md).

The [`pattern`](https://www.bytescale.com/docs/types/ListPermanentCacheRequest.md#pattern) matches the same files as a [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) reset with [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md).

Use an encoded CDN path like `/image/My%20Photos/photo.jpg?w=800`. Append `*` to `/image/My%20Photos/` for that folder or to `/` for the entire account.

Only a final asterisk acts as a wildcard. Use `%20` for a space and `%2520` for the literal text `%20`.

Each item includes its account-relative cache path, last modified time, and size in bytes. Query values

are hidden in displayed paths. The original pattern still matches the exact cache entries.

> Requires a `secret_*` API key with permission to list the account root and all descendant folders.

```
POST /v2/accounts/{accountId}/cache/permanent/list
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/cache/permanent/list" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d @- << EOF
     {
       "nextPageToken": "string",
       "pageSize": 2,
       "pattern": "/raw/example.jpg"
     }
EOF
```

**JavaScript request example:**

```javascript
async function listPermanentCache(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/cache/permanent/list`;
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

listPermanentCache({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  requestBody: {
    pattern: "/raw/example.jpg",
//  - Optional -
//  nextPageToken: "string",
//  pageSize: 2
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
      "id": "string",
      "lastModified": 2,
      "path": "string",
      "size": 2
    }
  ],
  "nextPageToken": "string"
}
```

<a id="request-body"></a>

## Request Body

[See full details](https://www.bytescale.com/docs/types/ListPermanentCacheRequest.md)

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/ListPermanentCacheResponse.md)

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
