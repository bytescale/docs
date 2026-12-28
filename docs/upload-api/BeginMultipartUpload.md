> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/upload-api/BeginMultipartUpload

# BeginMultipartUpload

Begins a new [multipart file upload](https://www.bytescale.com/docs/multipart-file-uploads.md) process.

```
POST /v2/accounts/{accountId}/uploads
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/uploads" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d @- << EOF
     {
       "metadata": {
         "myCustomField1": true,
         "myCustomField2": {
           "hello": "world"
         },
         "anotherCustomField": 42
       },
       "mime": "text/plain",
       "originalFileName": "example.txt",
       "path": {
         "fileName": "example-{UNIQUE_DIGITS_4}{ORIGINAL_FILE_EXT}",
         "folderPath": "/uploads"
       },
       "protocol": "1.1",
       "size": 43182,
       "tags": [
         "example_tag"
       ]
     }
EOF
```

**JavaScript request example:**

```javascript
async function beginMultipartUpload(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/uploads`;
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

beginMultipartUpload({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  requestBody: {
    size: 43182,
//  - Optional -
//  metadata: {
//    myCustomField1: true,
//    myCustomField2: {
//      hello: "world"
//    },
//    anotherCustomField: 42
//  },
//  mime: "text/plain",
//  originalFileName: "example.txt",
//  path: {
//    fileName: "example-{UNIQUE_DIGITS_4}{ORIGINAL_FILE_EXT}",
//    folderPath: "/uploads"
//  },
//  protocol: "1.1",
//  tags: ["example_tag"]
  }
}).then(
  response => console.log(`Success: ${JSON.stringify(response)}`),
  error => console.error(error)
);
```

Response (200)

```json
{
  "file": {
    "accountId": "YOUR_ACCOUNT_ID",
    "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
    "filePath": "/uploads/image.jpg",
    "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/image.jpg",
    "metadata": {
      "myCustomField1": true,
      "myCustomField2": {
        "hello": "world"
      },
      "anotherCustomField": 42
    },
    "mime": "image/jpeg",
    "originalFileName": "example.jpg",
    "size": 43182,
    "tags": [
      "example_tag"
    ]
  },
  "uploadId": "Kd759aLFxttm69kZ",
  "uploadParts": {
    "count": 12,
    "first": {
      "range": {
        "inclusiveEnd": 5242879,
        "inclusiveStart": 0
      },
      "uploadId": "Kd759aLFxttm69kZ",
      "uploadPartIndex": 7,
      "uploadUrl": "https://...long-url...x-id=PutObject"
    }
  }
}
```

<a id="request-body"></a>

## Request Body

[See full details](https://www.bytescale.com/docs/types/BeginMultipartUploadRequest.md)

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/BeginMultipartUploadResponse.md)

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

*Type:* String

<a id="Content-Type"></a>

### Content-Type Required

This endpoints requires a JSON request body.

*Type:* String

*Value:* `"application/json"`
