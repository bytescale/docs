> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/upload-api/BasicUpload

# BasicUpload

Upload a file with a single HTTP request:

```
POST /v2/accounts/{accountId}/uploads/binary
```

**cURL request example:**

```bash
curl "https://api.bytescale.com/v2/accounts/{accountId}/uploads/binary" \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: text/plain" `# change to match the file's MIME type` \
     -d "Example Data"             `# to upload a file: --data-binary @file.jpg`
```

**JavaScript request example:**

```javascript
async function basicUpload(params) {  
  const baseUrl  = "https://api.bytescale.com";
  const path     = `/v2/accounts/${params.accountId}/uploads/binary`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const query    = entries(params.querystring ?? {})
                     .flatMap(([k,v]) => Array.isArray(v) ? v.map(v2 => [k,v2]) : [[k,v]])
                     .map(kv => kv.join("=")).join("&");
  const response = await fetch(`${baseUrl}${path}${query.length > 0 ? "?" : ""}${query}`, {
    method: "POST",
    body: params.requestBody,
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


basicUpload({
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
// querystring: {
//  fileName: "image.jpg",
//  fileNameFallback: "image.jpg",
//  fileNameVariablesEnabled: true,
//  filePath: "/uploads/image.jpg",
//  folderPath: "/uploads",
//  folderPathVariablesEnabled: true,
//  originalFileName: "example.jpg",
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
  "accountId": "YOUR_ACCOUNT_ID",
  "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4",
  "filePath": "/uploads/file.txt",
  "fileUrl": "https://upcdn.io/A623uY2/raw/uploads/file.txt"
}
```

## Request Body

The file's contents.

## Response Body

[See full details](https://www.bytescale.com/docs/types/BasicUploadResponse.md)

## URL Parameters Path

### accountId Required

Your account ID.

This is visible on the settings page:

[https://www.bytescale.com/dashboard/settings](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

## URL Parameters Querystring

### fileName Optional

The file name to upload the file with.

Must not contain `/`.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only allowed if [`filePath`](https://www.bytescale.com/docs/upload-api/BasicUpload#filePath) is not set.

*Example:* `"image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

### fileNameFallback Optional

The file name to use if [`fileName`](https://www.bytescale.com/docs/upload-api/BasicUpload#fileName) is already taken.

Must not contain `/`.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only allowed if [`fileName`](https://www.bytescale.com/docs/upload-api/BasicUpload#fileName) is set.

*Example:* `"image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

### fileNameVariablesEnabled Optional

If `true` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`fileName`](https://www.bytescale.com/docs/upload-api/BasicUpload#fileName) will be replaced. You can escape `{` characters with a `\`.

If `false` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`fileName`](https://www.bytescale.com/docs/upload-api/BasicUpload#fileName) will be taken literally.

*Default:* `true`

*Type:* Boolean

### filePath Optional

The path to upload the file to (including the file's name).

Must begin with `/` and should end with the file's name.

Does not support [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only include if both [`fileName`](https://www.bytescale.com/docs/upload-api/BasicUpload#fileName) and [`folderPath`](https://www.bytescale.com/docs/upload-api/BasicUpload#folderPath) are not set.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

### folderPath Optional

The path to upload the file to (excluding the file's name).

Must begin with `/` but should not end with `/`.

Supports [path variables](https://www.bytescale.com/docs/path-variables.md).

Conditional: only allowed if [`filePath`](https://www.bytescale.com/docs/upload-api/BasicUpload#filePath) is not set.

*Example:* `"/uploads"`

*Type:* String

*Min Length:* 0

*Max Length:* 512

### folderPathVariablesEnabled Optional

If `true` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`folderPath`](https://www.bytescale.com/docs/upload-api/BasicUpload#folderPath) will be replaced. You can escape `{` characters with a `\`.

If `false` then [path variables](https://www.bytescale.com/docs/path-variables.md) like `{UTC_DATE}` in the [`folderPath`](https://www.bytescale.com/docs/upload-api/BasicUpload#folderPath) will be taken literally.

*Default:* `true`

*Type:* Boolean

### originalFileName Optional

The file's original name on the user's device.

*Example:* `"example.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 255

### tag Optional

The tags you specify here determine which rules will be executed for the upload.

You create rules in the Bytescale Dashboard, and choose which tags trigger each rule.

Rules include: max file size checks, traffic limit checks, rate limit checks, etc.

This parameter can be set multiple times.

*Example:* `"example_tag"`

*Type:* String

## Request Headers

### Authorization Required

Add **one** of these `Authorization` header values to your request:

- Option 1: prefix `"Bearer "` to your API key. The result is your `Authorization` header value.

- Option 2: use `HTTP basic authorization` with `apikey` as your username and your API key as your password.

For advanced options, please see:

[https://www.bytescale.com/docs/auth](https://www.bytescale.com/docs/auth.md)

*Type:* String

### Content-Length Optional

The size of the file in bytes.

You must specify this header unless you're using chunked transfer encoding (i.e. `Transfer-Encoding: chunked`).

*Example:* `43182`

*Type:* Integer

*Minimum:* `0`

### Content-Type Optional

The MIME type of the file (or data).

*Example:* `"image/jpeg"`

*Type:* String

*Min Length:* 3

*Max Length:* 255

### X-Upload-Metadata Optional

Arbitrary JSON to store against the file as metadata.

You can retrieve this later via a [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) request.

Header value must be a complex JSON object, and not wrapped in quotes, e.g. `{ "hello": "world" }`

**Character encoding:** since HTTP header values must be US-ASCII, if your JSON contains any UTF-8 characters, you must first encode the entire JSON document as a MIME encoded-word (RFC 2047). If you're working in JavaScript, you can encode the document using `libmime.encodeWord(JSON.stringify(meta))`. Alternatively, you can upload files using another [Bytescale API](https://www.bytescale.com/docs/apis.md) operation or use the [Bytescale SDK](https://www.bytescale.com/docs/sdks.md).

*Type:* [`FileMetadata`](https://www.bytescale.com/docs/types/FileMetadata.md)
