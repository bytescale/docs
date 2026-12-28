> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/secure-urls/expiring-urls

# Expiring URLs

Use the `exp` query parameter to limit how long a URL remains valid.

<a id="overview"></a>

## Overview

The `exp` parameter defines a UNIX timestamp (in seconds or milliseconds) after which a URL will become invalid. This allows you to control how long access to a file is permitted, regardless of whether you're using [Signed URLs](https://www.bytescale.com/docs/secure-urls/signed-urls.md), [Encrypted URLs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md), or regular URLs.

Expiring URLs are especially useful for temporary download links or for revoking access to private files after a user's session has expired within your application.

<a id="usage"></a>

## Usage

The `exp` parameter can be used on its own with any Bytescale URL, or as part of a [Signed URL](https://www.bytescale.com/docs/secure-urls/signed-urls.md) or [Encrypted URL](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md).

- When used by itself, the `exp` parameter acts as a soft access control mechanism. Anyone who has the URL can use it until it expires, but also, it's easy for the user to remove the parameter and bypass the expiration, since the URL is not [signed](https://www.bytescale.com/docs/secure-urls/signed-urls.md) or [encrypted](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md).
- When used within a [Signed URL](https://www.bytescale.com/docs/secure-urls/signed-urls.md), the `exp` parameter is added to the query string before signing the URL, meaning the parameter cannot be modified by the user.
- When used within an [Encrypted URL](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md), the `exp` parameter is added to the query string before encrypting the URL, meaning the parameter cannot be modified or seen by the user.

> The `exp` parameter is **required** when using `sig` and `enc`.

<a id="format"></a>

## Format

The `exp` value can be provided as a UNIX timestamp in seconds or milliseconds, or as the literal string `inf` to specify an infinite expiry.

- E.g. `exp=1712345678` (Unix time in seconds)
- E.g. `exp=1712345678123` (Unix time in milliseconds)
- E.g. `exp=inf` (Infinite expiry)

<a id="how-to-use-it"></a>

## How to use it

- When using `sig`: add the `exp` parameter to the query string before generating the HMAC signature. It will be signed as part of the URL.
- When using `enc`: add the `exp` parameter to the query string before encrypting. The value will be encrypted and validated server-side after decryption.
- Our code examples for [Signed URLs](https://www.bytescale.com/docs/secure-urls/signed-urls.md) and [Encrypted URLs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md) already handle appending the `exp` parameter for you.

<a id="security-and-performance"></a>

## Security and performance

- Security:

  - Short expiration times reduce the attack window in case a URL is leaked or intercepted.
  - When using [Signed URLs](https://www.bytescale.com/docs/secure-urls/signed-urls.md), a tampered `exp` value will invalidate the signature.
  - When using [Encrypted URLs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md), the `exp` value is completely hidden and tamper-proof.
- Performance:

  - To increase cache hits, we recommend using `exp` values that are rounded to the nearest `N` seconds.
  - For example, if you round the `exp` parameter up to the nearest 30 seconds, then each unique file will only have 2 cache misses per minute as opposed to 60 cache misses per minute.

<a id="see-also"></a>

## See also

[Signed URLs Read the docs](https://www.bytescale.com/docs/secure-urls/signed-urls.md)

[Encrypted URLs Read the docs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md)

[URL Metadata Read the docs](https://www.bytescale.com/docs/secure-urls/url-metadata.md)
