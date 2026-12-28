> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/DownloadFileParams

# DownloadFileParams

Parameter object passed to the [DownloadFile](https://www.bytescale.com/docs/file-api/DownloadFile.md) method in the [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

<a id="syntax"></a>

## Structure

```json
{
  "accountId": String,
  "cache": Boolean,
  "cache-ttl": Number,
  "cache-ttl-404": Number,
  "download-name": String,
  "enc": String,
  "exp": Object,
  "filePath": String,
  "meta-*": String,
  "path": String,
  "sig": String,
  "version": String
}
```

<a id="example"></a>

## Example

```json
{
  "accountId": "YOUR_ACCOUNT_ID",
  "cache": true,
  "cache-ttl": 31536000,
  "cache-ttl-404": 31536000,
  "download-name": "holiday photo",
  "enc": "1.BMCyGyFk.6Kfhg5wI8t9AOaY1.tP2Q5uCTvhtefYNPjP7_wxv2mcWI65vLv4",
  "exp": 1748005508,
  "filePath": "/uploads/image.jpg",
  "meta-*": "user-id-123",
  "path": "/example/image.jpg",
  "sig": "1.W2Sxdk7S.tbORdGfI3afWZAy79r6ivu7O6FnHei_bNZSB9MANIbU",
  "version": "1"
}
```

<a id="properties"></a>

## Properties

<a id="accountId"></a>

### accountId Required

Your account ID.

This is visible on the settings page:

[Bytescale Dashboard](https://www.bytescale.com/dashboard/settings)

*Example:* `"A623uY2"`

*Type:* String

*Length:* 7

<a id="cache"></a>

### cache Optional

Specifies whether to cache the raw file in the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md).

*Default:* `true`

*Type:* Boolean

<a id="cache-ttl"></a>

### cache-ttl Optional

Specifies the maximum amount of time, in seconds, the file will be cached on the user's device and in the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md)'s [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md).

*Default:* Please refer to your account's default cache settings in the Bytescale Dashboard.

*Type:* Number

<a id="cache-ttl-404"></a>

### cache-ttl-404 Optional

Specifies the maximum amount of time, in seconds, that 404 responses will be cached in the [Bytescale CDN](https://www.bytescale.com/docs/cdn.md)'s [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md).

*Default:* Please refer to your account's default cache settings in the Bytescale Dashboard.

*Type:* Number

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

<a id="filePath"></a>

### filePath Required

Absolute path to a file. Begins with a `/`.

*Example:* `"/uploads/image.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

<a id="meta-*"></a>

### meta-\* Optional

Attaches custom metadata to the URL without affecting CDN cacheability or generating unique transformations.

To include metadata, add query string parameters that begin with `meta-`.

Example: `?meta-user=123&meta-product=abc`

When the URL is processed, all [`meta-*`](https://www.bytescale.com/docs/types/DownloadFileParams.md#meta-*) parameters are automatically stripped before transformation or caching occurs. This ensures that variations in metadata do not result in new transformations.

*Example:* `"user-id-123"`

*Type:* String

<a id="path"></a>

### path Optional

Allows you to optionally specify the file path of the requested file via the query string instead of the URL path. When provided, the [`path`](https://www.bytescale.com/docs/types/DownloadFileParams.md#path) query string parameter takes precedence and overrides any file path included in the URL path.

This is especially useful with [Encrypted URLs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md), which only encrypt the query string portion of the URL. By placing the file path in the query string using the [`path`](https://www.bytescale.com/docs/types/DownloadFileParams.md#path) parameter, you ensure the location of the file is hidden and protected from tampering.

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

Downloads the latest version of your file (if you have overwritten it) when added to the URL with a unique value.

The value of the [`version`](https://www.bytescale.com/docs/types/DownloadFileParams.md#version) parameter can be anything, e.g. an incremental number, a timestamp, etc.

You only need to provide and update this value if/when you overwrite your file.

*Example:* `"1"`

*Type:* String
