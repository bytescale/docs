> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/upload-api/FormDataUpload

# FormDataUpload

Upload multiple files with a single HTTP request, using multipart form data:

```
POST /v2/accounts/{accountId}/uploads/form_data
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/uploads/form_data" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -F file=@launch.jpg # File must exist locally. Always include the '@'.
```

**JavaScript request example:**

```javascript
async function formDataUpload(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/uploads/form_data`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const query    = entries(params.querystring ?? {})
                     .flatMap(([k,v]) => Array.isArray(v) ? v.map(v2 => [k,v2]) : [[k,v]])
                     .map(kv => kv.join("=")).join("&");
  const formData = new FormData();
  formData.append("file", params.requestBody, params.originalFileName)
  const response = await fetch(`${baseUrl}${path}${query.length > 0 ? "?" : ""}${query}`, {
    method: "POST",
    body: formData,
    headers: Object.fromEntries(entries({
      "Authorization": `Bearer ${params.apiKey}`,
      "X-Upload-Metadata": JSON.stringify(params.metadata)
    }))
  });
  const result = await response.json();
  if (Math.floor(response.status / 100) !== 2)
    throw new Error(`Bytescale API Error: ${JSON.stringify(result)}`);
  return result;
}

formDataUpload({
  accountId: "YOUR_ACCOUNT_ID",
  apiKey: "YOUR_API_KEY",
  requestBody: new Blob( // Or: pass a 'file' object from an input element.
    [ "Example Data" ],
    { type: "text/plain" }
  ),
// - Optional -
// metadata: {
//  myCustomField1: true,
//  myCustomField2: {
//    hello: "world"
//  },
//  anotherCustomField: 42
//},
// originalFileName: "launch.jpg",
// querystring: {
//  fileName: "image.jpg",
//  fileNameFallback: "image.jpg",
//  fileNameVariablesEnabled: true,
//  filePath: "/uploads/image.jpg",
//  folderPath: "/uploads",
//  folderPathVariablesEnabled: true,
//  tag: ["example_tag"]
//}
}).then(
  response => console.log(`Success: ${JSON.stringify(response)}`),
  error => console.error(error)
);
```

Response (200)

```json
{
  "errors": [
    {
      "error": {
        "code": "error_code",
        "message": "Error message.",
        "timestamp": "2024-11-14T15:19:29.471Z"
      },
      "formDataFieldName": "file"
    }
  ],
  "files": [
    {
      "accountId": "YOUR_ACCOUNT_ID",
      "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
      "filePath": "/uploads/file.txt",
      "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/file.txt",
      "formDataFieldName": "file"
    }
  ]
}
```

<a id="request-body"></a>

## Request Body

Multipart form data containing the files to upload.

Each multipart form data part must include:

- The file's contents.
- The file's MIME type.
- The file's name (optional).

<a id="response-body"></a>

## Response Body

[See full details](https://www.bytescale.com/docs/types/FormDataUploadResponse.md)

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

<a id="fileName"></a>

### fileName Optional

The file name to upload the file with.

Must not contain `/`.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only allowed if [`filePath`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#filePath) is not set.

*Example:* `"image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

<a id="fileNameFallback"></a>

### fileNameFallback Optional

The file name to use if [`fileName`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#fileName) is already taken.

Must not contain `/`.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only allowed if [`fileName`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#fileName) is set.

*Example:* `"image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

<a id="fileNameVariablesEnabled"></a>

### fileNameVariablesEnabled Optional

If `true` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`fileName`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#fileName) will be replaced. You can escape `{` characters with a `\`.

If `false` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`fileName`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#fileName) will be taken literally.

*Default:* `true`

*Type:* Boolean

<a id="filePath"></a>

### filePath Optional

The path to upload the file to (including the file's name).

Must begin with `/` and should end with the file's name.

Does not support [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only include if both [`fileName`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#fileName) and [`folderPath`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#folderPath) are not set.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

<a id="folderPath"></a>

### folderPath Optional

The path to upload the file to (excluding the file's name).

Must begin with `/` but should not end with `/`.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only allowed if [`filePath`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#filePath) is not set.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

<a id="folderPathVariablesEnabled"></a>

### folderPathVariablesEnabled Optional

If `true` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`folderPath`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#folderPath) will be replaced. You can escape `{` characters with a `\`.

If `false` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`folderPath`](https://www.bytescale.com/docs/upload-api/FormDataUpload.md#folderPath) will be taken literally.

*Default:* `true`

*Type:* Boolean

<a id="tag"></a>

### tag Optional

The tags you specify here determine which rules will be executed for the upload.

You create rules in the Bytescale Dashboard, and choose which tags trigger each rule.

Rules include: max file size checks, traffic limit checks, rate limit checks, etc.

This parameter can be set multiple times.

*Example:* `"example_tag"`

*Type:* String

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

This endpoints requires a multipart form data body.

*Type:* String

*Value:* `"multipart/form-data"`

<a id="X-Upload-Metadata"></a>

### X-Upload-Metadata Optional

Arbitrary JSON to store against the file as metadata.

You can retrieve this later via a [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) request.

Header value must be a complex JSON object, and not wrapped in quotes, e.g. `{ "hello": "world" }`

**Character encoding:** since HTTP header values must be US-ASCII, if your JSON contains any UTF-8 characters, you must first encode the entire JSON document as a MIME encoded-word (RFC 2047). If you're working in JavaScript, you can encode the document using `libmime.encodeWord(JSON.stringify(meta))`. Alternatively, you can upload files using another [Bytescale API](https://www.bytescale.com/docs/apis.md) operation or use the [Bytescale SDK](https://www.bytescale.com/docs/sdks.md).

*Type:* [`FileMetadata`](https://www.bytescale.com/docs/types/FileMetadata.md)
