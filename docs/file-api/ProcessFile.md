> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/file-api/ProcessFile

# ProcessFile

To process files and download the transformed results:

1. Replace `raw` in your file URLs with one of:

   - `image` ([Image Processing API](https://www.bytescale.com/docs/image-processing-api.md))
   - `video` ([Video Processing API](https://www.bytescale.com/docs/video-processing-api.md))
   - `audio` ([Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md))
   - `archive` ([Archive Processing API](https://www.bytescale.com/docs/archive-processing-api.md))
   - `antivirus` ([Antivirus API](https://www.bytescale.com/docs/antivirus-api.md))
   - `<preset>` ([Create a transformation preset](https://www.bytescale.com/dashboard/transformations/create))
2. Add querystring parameters per the API docs above. (None required if using a preset.)

For example, given the original image:

```
https://upcdn.io/W142hJk/raw/launch.jpg
```

To process this image with the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md):

```
https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=600&fit=crop&tint=377DFF
```

> You must [authenticate](https://www.bytescale.com/docs/auth.md) your requests when downloading private files.
>
> Results are [edge-cached](https://www.bytescale.com/docs/cdn/edge-cache.md) and [perma-cached](https://www.bytescale.com/docs/cdn/permanent-cache.md) for near-instant subsequent requests.

To process files using code:

```
GET https://upcdn.io/{accountId}/{transformation}/{filePath}{?params}
```

**cURL request example:**

```bash
curl "https://upcdn.io/{accountId}/{transformation}/{filePath}{?params}" \
     -H "Authorization: Bearer YOUR_API_KEY"
```

**JavaScript request example:**

```javascript
async function processFile(params) {  
  const baseUrl  = "https://upcdn.io";
  const path     = `/${params.accountId}/${params.transformation}${params.filePath}${params.?params}`;
  const entries  = obj => Object.entries(obj).filter(([,val]) => (val ?? null) !== null);
  const query    = entries(params.querystring ?? {})
                     .flatMap(([k,v]) => Array.isArray(v) ? v.map(v2 => [k,v2]) : [[k,v]])
                     .map(kv => kv.join("=")).join("&");
  const response = await fetch(`${baseUrl}${path}${query.length > 0 ? "?" : ""}${query}`, {
    method: "GET",
    headers: Object.fromEntries(entries({
      "Authorization": params.apiKey === undefined ? undefined : `Bearer ${params.apiKey}`,
    }))
  });
  if (Math.floor(response.status / 100) !== 2) {
    const result = await response.json();
    throw new Error(`Bytescale API Error: ${JSON.stringify(result)}`);
  }
  return await response.blob();
}

processFile({
  accountId: "YOUR_ACCOUNT_ID",
  filePath: "/uploads/image.jpg",
  transformation: "image",
// - Optional -
// apiKey: "YOUR_API_KEY",
// querystring: {
//  <transformation-params>: [{

//  }],
//  artifact: "/example/video/part-a.ts",
//  cache: true,
//  cache-only: false,
//  cache-perm: "auto",
//  cache-ttl: 31536000,
//  cache-ttl-404: 31536000,
//  download: true,
//  download-name: "holiday photo",
//  enc: "1.BMCyGyFk.6Kfhg5wI8t9AOaY1.tP2Q5uCTvhtefYNPjP7_wxv2mcWI65vLv4",
//  exp: 1748005508,
//  meta-*: "user-id-123",
//  path: "/example/image.jpg",
//  sig: "1.W2Sxdk7S.tbORdGfI3afWZAy79r6ivu7O6FnHei_bNZSB9MANIbU",
//  version: "1"
//}
}).then(
  blob => {
    const objectUrl = window.URL.createObjectURL(blob);
    window.location.assign(objectUrl);
  },
  error => console.error(error)
);
```

Response (200)

```json
Binary response
```

<a id="response-body"></a>

## Response Body

The file's contents.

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

<a id="artifact"></a>

### artifact Optional

Some transformations output multiple files, called artifacts.

You can download each individual transformation artifact by specifying its path with this parameter

*Example:* `"/example/video/part-a.ts"`

*Type:* String

<a id="cache"></a>

### cache Optional

Specifies whether to cache the transformed result.

If set to `false` the transformation will be executed on every request.

**Recommendation:** instead of disabling the cache, a more performant solution is to use the [`version`](https://www.bytescale.com/docs/file-api/ProcessFile.md#version) or `v` parameter and to increment it each time you require an updated result.

*Default:* `true`

*Type:* Boolean

<a id="cache-only"></a>

### cache-only Optional

Only serve transformations from the cache; do not perform new transformations on cache miss.

If `true`, then if the transformation result does not exist in the cache, a 404 will be returned. No transformations will be performed.

If `false`, then if the transformation result does not exist in the cache, a new transformation will be performed to produce the result.

*Default:* `false`

*Type:* Boolean

<a id="cache-perm"></a>

### cache-perm Optional

Specifies whether to cache the transformed result in the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md) perma-cache.

Perma-caching works by storing your file permanently, or until a manual cache purge is performed.

When `cache=false` this parameter is automatically set to `false`.

When `cache-perm=auto` the perma-cache will only be used for files that take more than 500ms to process.

When the perma-cache is used, approximately 200ms of latency is added to the initial request. Thereafter, files will be served from the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md)'s [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md) or perma-cache, so will have minimal latency.

*Default:* Please refer to your account's default cache settings in the Bytescale Dashboard.

*Type:* String

*Allowed Values:* `"auto"`, `"false"`, `"true"`

<a id="cache-ttl"></a>

### cache-ttl Optional

Specifies the maximum amount of time, in seconds, the transformed result will be cached on the user's device and in the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md)'s [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md).

If the file is perma-cached, then the file will not be reprocessed on [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md) misses.

If the file is not perma-cached, then the file will be reprocessed on [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md) misses.

For more information on perma-caching, see: [`cache-perm`](https://www.bytescale.com/docs/file-api/ProcessFile.md#cache-perm)

*Default:* Please refer to your account's default cache settings in the Bytescale Dashboard.

*Type:* Number

<a id="cache-ttl-404"></a>

### cache-ttl-404 Optional

Specifies the maximum amount of time, in seconds, that 404 responses will be cached in the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md)'s [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md).

*Default:* Please refer to your account's default cache settings in the Bytescale Dashboard.

*Type:* Number

<a id="download"></a>

### download Optional

Forces the browser to display a download prompt for the file, instead of displaying the file in the browser.

When set to `true`, the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md) will add a `content-disposition: attachment` header to the HTTP response.

*Example:* `true`

*Type:* Boolean

<a id="download-name"></a>

### download-name Optional

Makes the browser download the file, and sets the file name it is saved with.

You do not need to add `download=true`. To keep the response's existing download behavior and ignore the name, set `download=false`.

You can leave out the file extension: the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md) adds the extension of the returned file, such as `.jpg`, unless the name already ends with it.

Characters that are not safe in a file name are removed or replaced with `_`, and names longer than 240 bytes are shortened.

**Default:** the name of the file.

Example: `?download-name=holiday%20photo` saves a JPEG image as `holiday photo.jpg`.

*Example:* `"holiday photo"`

*Type:* String

<a id="enc"></a>

### enc Optional

Carries the encrypted payload for an [Encrypted URL](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md): these are URLs where the query string portion of the URL has been encrypted using an API key. The query string cannot be read or modified without the API key used to encrypt the URL. When the request is received, Bytescale decrypts the query string and authorizes access using the current permissions of the API key.

This lets you securely grant access to private files via URLs (without requiring `Authorization` or `Cookie` headers).

See: [Encrypted URLs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md)

*Example:* `"1.BMCyGyFk.6Kfhg5wI8t9AOaY1.tP2Q5uCTvhtefYNPjP7_wxv2mcWI65vLv4"`

*Type:* String

<a id="exp"></a>

### exp Optional

Expires the URL at the given time.

Accepted values:

- An `integer` (in milliseconds or seconds since January 1, 1970, 00:00:00 UTC)

- The literal string `inf` to indicate that the URL should never expire (the default)

See: [Expiring URLs](https://www.bytescale.com/docs/secure-urls/expiring-urls.md)

<a id="meta-*"></a>

### meta-\* Optional

Attaches custom metadata to the URL without affecting CDN cacheability or generating unique transformations.

To include metadata, add query string parameters that begin with `meta-`.

Example: `?meta-user=123&meta-product=abc`

When the URL is processed, all [`meta-*`](https://www.bytescale.com/docs/file-api/ProcessFile.md#meta-*) parameters are automatically stripped before transformation or caching occurs. This ensures that variations in metadata do not result in new transformations.

*Example:* `"user-id-123"`

*Type:* String

<a id="path"></a>

### path Optional

Allows you to optionally specify the file path of the requested file via the query string instead of the URL path. When provided, the [`path`](https://www.bytescale.com/docs/file-api/ProcessFile.md#path) query string parameter takes precedence and overrides any file path included in the URL path.

This is especially useful with [Encrypted URLs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md), which only encrypt the query string portion of the URL. By placing the file path in the query string using the [`path`](https://www.bytescale.com/docs/file-api/ProcessFile.md#path) parameter, you ensure the location of the file is hidden and protected from tampering.

Must start with a "/".

*Example:* `"/example/image.jpg"`

*Type:* String

<a id="sig"></a>

### sig Optional

Carries the signature for a [Signed URL](https://www.bytescale.com/docs/secure-urls/signed-urls.md): these are URLs that have been signed using an API key. This signature ensures the URL cannot be modified. When the request is received, Bytescale verifies the signature and authorizes access using the current permissions of the API key.

This lets you securely grant access to private files via URLs (without requiring `Authorization` or `Cookie` headers).

See: [Signed URLs](https://www.bytescale.com/docs/secure-urls/signed-urls.md)

*Example:* `"1.W2Sxdk7S.tbORdGfI3afWZAy79r6ivu7O6FnHei_bNZSB9MANIbU"`

*Type:* String

<a id="version"></a>

### version Optional

Add this parameter and increment its value to force the file to be reprocessed.

The [Bytescale CDN](https://www.bytescale.com/docs/cdn.md) caches files based on the full URL (including the querystring), meaning this parameter is useful when dealing with changes made to transformation presets. By contrast, [File Processing APIs](https://www.bytescale.com/docs/file-processing-apis.md) (like the [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)) shouldn't ever require this parameter, since the URL/querystring naturally changes each time you adjust a parameter, causing a cache miss and the file to be reprocessed with the new querystring parameters.

The value of the [`version`](https://www.bytescale.com/docs/file-api/ProcessFile.md#version) parameter can be anything, e.g. an incremental number, a timestamp, etc.

You only need to provide and update this value if/when you make changes to a transformation preset's settings.

*Example:* `"1"`

*Type:* String

<a id="request-headers"></a>

## Request Headers

<a id="Authorization"></a>

### Authorization Optional

Add **one** of these `Authorization` header values to your request:

- Option 1: prefix `"Bearer "` to your API key. The result is your `Authorization` header value.

- Option 2: use `HTTP basic authorization` with `apikey` as your username and your API key as your password.

For advanced options, please see:

[Authentication](https://www.bytescale.com/docs/auth.md)

*Type:* String
