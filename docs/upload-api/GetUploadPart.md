> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/upload-api/GetUploadPart

# GetUploadPart

Gets a remaining upload part for a [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

```
GET /v2/accounts/{accountId}/uploads/{uploadId}/parts/{uploadPartIndex}
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/uploads/{uploadId}/parts/{uploadPartIndex}" \
     -H "Authorization: Bearer YOUR_API_KEY"
```

**JavaScript request example:**

```javascript
async function getUploadPart(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/uploads/${params.uploadId}/parts/${params.uploadPartIndex}`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const response = await fetch(`${baseUrl}${path}`, {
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

getUploadPart({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  uploadId: "Kd759aLFxttm69kZ",
  uploadPartIndex: 7
}).then(
  response => console.log(`Success: ${JSON.stringify(response)}`),
  error => console.error(error)
);
```

Response (200)

```json
{
  "range": {
    "inclusiveEnd": 5242879,
    "inclusiveStart": 0
  },
  "uploadId": "Kd759aLFxttm69kZ",
  "uploadPartIndex": 7,
  "uploadUrl": "https://...long-url...x-id=PutObject"
}
```

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/UploadPart.md)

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

<a id="uploadId"></a>

### uploadId Required

The ID for the [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md).

*Example:* `"Kd759aLFxttm69kZ"`

*Type:* String

*Length:* 16

<a id="uploadPartIndex"></a>

### uploadPartIndex Required

Index of an uploadable file part.

Can be used as the [`uploadPartIndex`](https://www.bytescale.com/docs/upload-api/GetUploadPart.md#uploadPartIndex) parameter in the [GetUploadPart](https://www.bytescale.com/docs/upload-api/GetUploadPart.md) and [CompleteUploadPart](https://www.bytescale.com/docs/upload-api/CompleteUploadPart.md) operations.

*Example:* `7`

*Type:* Integer

*Minimum:* `0`

<a id="request-headers"></a>

## Request Headers

<a id="Authorization"></a>

### Authorization Required

Add **one** of these `Authorization` header values to your request:

- Option 1: prefix `"Bearer "` to your API key. The result is your `Authorization` header value.

- Option 2: use `HTTP basic authorization` with `apikey` as your username and your API key as your password.

For advanced options, please see:

[Authentication](https://www.bytescale.com/docs/auth.md)

*Type:* String
