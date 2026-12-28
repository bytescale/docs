> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/secure-urls/signed-urls

# Signed URLs

Share URLs to private files using immutable pre-authenticated URLs — no HTTP headers required.

<a id="overview"></a>

## Overview

A Signed URL is a standard Bytescale file URL with special query string parameters appended (`exp` and `sig`). These parameters make the URL tamper-proof, time-limited, and pre-authenticated using a specific API key, enabling secure access to [private files](https://www.bytescale.com/docs/auth.md#none) without the use of HTTP authentication headers. Signed URLs benefit from better cache performance than JWT-authenticated requests.

<a id="how-it-works"></a>

## How it works

A Signed URL includes the following query string parameters:

- `exp`: A UNIX timestamp (in seconds or milliseconds) defining when the URL should expire.
- `sig`: A HMAC-SHA-256 signature that authenticates the URL contents.

Example:

```
https://upcdn.io/W142hJk/image/uploads/launch.jpg?w=800&exp=1712345678&sig=1.sRta...
```

When a request is made, Bytescale will:

1. Parse the `exp` and `sig` parameters.
2. Check that the URL has not expired (using the expiration time inside `exp`).
3. Check that the URL has not been modified (using the cryptographic signature inside `sig`).
4. Apply the API key’s permissions at the time of the request.

<a id="implementation"></a>

## Implementation

To create a Signed URL:

1. Construct the full URL including any query string parameters (such as file transformation parameters).
2. Remove the URL scheme (e.g. `https://`).
3. Add an `exp` parameter specifying when the URL should expire (in Unix epoch seconds or milliseconds, or `exp=inf` for infinity).

   > This is a required parameter.
4. Generate an HMAC-SHA-256 signature of the full URL, excluding the URL scheme and `sig` parameter, using your API key’s "HMAC Key" as the HMAC secret. (You can find your API key's "HMAC Key" in the API key's settings in the Bytescale Dashboard.)

   > E.g. `hmac("upcdn.io/W142hJk/raw/launch.jpg?exp=1748204711", decodeBase64(apiKeyHmacKey))`
5. Append the `sig` parameter to the URL, with the value of `<sig-version>.<api-key-id>.<hmac-signature>`

   > The `<sig-version>` must always be `1`.
   >
   > The `<api-key-id>` is displayed under the "Secure URLs" tab in the API key's settings in the Bytescale Dashboard.
   >
   > The `<hmac-signature>` must be Base64Url encoded (not standard Base64).
   >
   > E.g. `"upcdn.io/W142hJk/raw/launch.jpg?exp=1748204711&sig=1.BMCyGyFk.6Kfhg5wI8t9AOaY1"`

<a id="javascript-implementation"></a>

### JavaScript Implementation

```javascript
// Credentials (from: Bytescale Dashboard > Security > API Keys > Edit > Secure URLs)
const apiKeyId      = "****dk7S";                 // ⬅️️ REPLACE with your API Key ID
const apiKeyHmacKey = "********************AA=="; // ⬅️️ REPLACE with your HMAC Key (from your API Key's settings page)
```

```javascript
/**
 * Converts a regular Bytescale File URL into a signed URL.
 *
 * @param fileUrl            E.g. "https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=600"
 *                           Must be a valid URL (i.e. must already be URL encoded)."
 * @param ttlSeconds         Specify in seconds how long (from now) the URL should remain valid (default: 10 minutes).
 *                           Specify 'null' for infinite expiration.
 * @param ttlIncrementSize   Rounds expiration to this interval to improve CDN caching (default: 60 seconds).
 * @returns                  Signed Bytescale File URL (with the signature in the 'sig' parameter).
 */
async function getSignedUrl(fileUrl, ttlSeconds = 600, ttlIncrementSize = 60) {
  if (!/^(https?:)?\/\//i.test(fileUrl)) {
    throw new Error("Invalid URL: must start with http://, https://, or //");
  }

  // 1. Create signing key (HMAC SHA-256)
  const signingKeyData = Buffer.from(apiKeyHmacKey, "base64");
  const signingKey = await crypto.subtle.importKey("raw", signingKeyData, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);

  // 2. Calculate rounded expiration time (the 'exp' parameter is mandatory for signed URLs)
  const now = Math.floor(Date.now() / 1000);
  const expiration = ttlSeconds === null ? "inf" : Math.ceil((now + ttlSeconds) / ttlIncrementSize) * ttlIncrementSize;
  const expirationParam = `exp=${expiration}`;
  const delimiter = fileUrl.includes("?") ? "&" : "?";
  const urlWithExpiration = `${fileUrl}${delimiter}${expirationParam}`;

  // 3. Prepare schemeless URL string (Bytescale signs without scheme for portability)
  const schemelessUrl = urlWithExpiration.slice(urlWithExpiration.indexOf("//") + 2);
  const dataToSign = new TextEncoder().encode(schemelessUrl);

  // 4. Create signature (HMAC)
  const signatureBuffer = await crypto.subtle.sign("HMAC", signingKey, dataToSign);
  const signatureBase64Url = Buffer.from(signatureBuffer).toString("base64url");

  // 5. Construct 'sig' parameter (format: version.apiKeyId.signature)
  const sigParam = `sig=1.${apiKeyId}.${signatureBase64Url}`;

  // 6. Return fully signed URL
  return `${urlWithExpiration}&${sigParam}`;
}

// Returns: "https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=600&exp=...&sig=..."
console.log(
  await getSignedUrl("https://upcdn.io/W142hJk/image/launch.jpg?w=800&h=600")
);
```

<a id="security-and-performance"></a>

## Security and performance

- Security:

  - Signed URLs are not encrypted; the path and query parameters remain visible (although they cannot be modified by the user).
  - Permissions are enforced at request time using the associated API key.
  - Revoking the API key immediately invalidates existing URLs (providing they have not already been served and cached).
  - Short expiration times help limit the impact of leaked URLs. See [Expiring URLs](https://www.bytescale.com/docs/secure-urls/expiring-urls.md).
  - [URL Metadata](https://www.bytescale.com/docs/secure-urls/url-metadata.md) can be added to the URL to help identify the source of leaked URLs.
- Performance:

  - Rounded expiration times help improve CDN cache hits by ensuring URLs for the same resource, generated at a similar time, are identical. This is achieved by aligning their expiration times. The JavaScript implementation above handles this using the `ttlIncrementSize` parameter.
  - All Signed URLs that reference the same transformed resource share the same [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) entry. In other words, the permanent cache does not vary based on the `sig` or `exp` parameters.

<a id="see-also"></a>

## See also

[Secure URLs Read the docs](https://www.bytescale.com/docs/secure-urls.md)

[Encrypted URLs Read the docs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md)

[Expiring URLs Read the docs](https://www.bytescale.com/docs/secure-urls/expiring-urls.md)

[URL Metadata Read the docs](https://www.bytescale.com/docs/secure-urls/url-metadata.md)
