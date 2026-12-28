> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/file-api/ProcessFileAndSave

# ProcessFileAndSave

To process files and save the transformed results back to your Bytescale account (as opposed to downloading the results):

1. Create a file transformation URL (see [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md) docs).
2. Test the file transformation URL (with `GET`).
3. Add `/save` to the URL (after your account ID).
4. Submit a `POST` request to the URL (with the request body described below).

> **Tip:** the [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md) operation is easier to use than the [ProcessFileAndSave](https://www.bytescale.com/docs/file-api/ProcessFileAndSave.md) operation as it uses `GET` instead of `POST` requests. Bytescale's [permanent caching](https://www.bytescale.com/docs/cdn/permanent-cache.md) ensures files transformed via the [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md) operation are only transformed once, no matter how many times they are requested. This means the [ProcessFile](https://www.bytescale.com/docs/file-api/ProcessFile.md) operation is a viable and simpler solution for most use cases.

```
POST https://upcdn.io/{accountId}/save/{transformation}/{filePath}{?params}
```

**cURL request example:**

```bash
curl "https://upcdn.io/{accountId}/save/{transformation}/{filePath}{?params}" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d @- << EOF
     {
       "destination": "/destination/image.jpg"
     }
EOF
```

**JavaScript request example:**

```javascript
async function processFileAndSave(params) {  
  const baseUrl  = "https://upcdn.io";
  const path     = `/${params.accountId}/save/${params.transformation}${params.filePath}${params.?params}`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const query    = entries(params.querystring ?? {})
                     .flatMap(([k,v]) => Array.isArray(v) ? v.map(v2 => [k,v2]) : [[k,v]])
                     .map(kv => kv.join("=")).join("&");
  const response = await fetch(`${baseUrl}${path}${query.length > 0 ? "?" : ""}${query}`, {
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

processFileAndSave({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  filePath: "/uploads/image.jpg",
  requestBody: {
//  - Optional -
//  destination: "/destination/image.jpg"
  },
  transformation: "image",
// - Optional -
// querystring: {
//  <transformation-params>: [{

//  }]
//}
}).then(
  response => console.log(`Success: ${JSON.stringify(response)}`),
  error => console.error(error)
);
```

Response (200)

```json
{
  "async": false,
  "accountId": "A623uY2",
  "filePath": "/my-processed-image.jpg",
  "fileUrl": "https://upcdn.io/A623uY2/raw/my-processed-image.jpg"
}
```

<a id="request-body"></a>

## Request Body

[See full details](https://www.bytescale.com/docs/types/ProcessFileAndSaveRequest.md)

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/ProcessFileAndSaveResponse.md)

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

<a id="filePath"></a>

### filePath Required

Absolute path to a file. Begins with a `/`.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="transformation"></a>

### transformation Required

The name of the [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) (e.g. `image`, `video`, `audio`) or transformation preset (created in the Bytescale Dashboard) to use when processing the file.

*Example:* `"image"`

*Type:* String

*Min Length:* 1

*Max Length:* 100

<a id="querystring-params"></a>

## URL Parameters Querystring

<a id="&lt;transformation-params&gt;"></a>

### \<transformation-params> Optional

Each [File Processing API](https://www.bytescale.com/docs/file-processing-apis.md) requires additional query string parameters to specify the desired transformation behavior.

For details, refer to the relevant documentation:

- [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

- [Video Processing API](https://www.bytescale.com/docs/video-processing-api.md)

- [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md)

- [Archive Processing API](https://www.bytescale.com/docs/archive-processing-api.md)

- [Antivirus API](https://www.bytescale.com/docs/antivirus-api.md)

*Type:* [`TransformationParams`](https://www.bytescale.com/docs/types/TransformationParams.md)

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

<a id="Content-Type"></a>

### Content-Type Required

This endpoints requires a JSON request body.

*Type:* String

*Value:* `"application/json"`
