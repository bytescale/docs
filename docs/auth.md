> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/auth

# Authentication

Bytescale supports multiple ways to authenticate your HTTP requests with the Bytescale API and CDN.

> **Easy Guide:**
>
> - **Option 1:** Use the `apiKey` field in the [Bytescale SDK](https://www.bytescale.com/docs/sdks.md) or [Upload Widget](https://www.bytescale.com/docs/upload-widget.md). **Optional:** To grant permissions at runtime, you will also need to use the [`AuthManager`](https://www.bytescale.com/docs/sdks/javascript.md#AuthManager) in your client-side code and [issue JWTs](https://www.bytescale.com/docs/auth/generating-jwts.md) from your back-end code, or use [Secure URLs](https://www.bytescale.com/docs/secure-urls.md).
> - **Option 2:** Use one of Bytescale's [HTTP Header Authentication Methods](https://www.bytescale.com/docs/auth.md#api-key-bearer) or [Secure URLs](https://www.bytescale.com/docs/secure-urls.md).

<a id="methods"></a>

## Authentication Methods

The remainder of this page is intended for non-SDK users, or those interested in how Bytescale API/CDN authentication works.

The following table shows the **maximum level of access** supported by each authentication method; the **actual level of access** is configurable in the [API key permissions](https://www.bytescale.com/docs/auth/api-keys.md) and [JWT permissions](https://www.bytescale.com/docs/auth/generating-jwts.md).

This table scrolls horizontally.

| Authentication Method | Where To Use | When To Use | Download (Public Files) | Transform (Public Files) | Download (Private Files) | Transform (Private Files) | Upload File | Copy File | List Folder | Delete File | Delete Folder | Create Folder | Copy Folder | Job Management |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [No Authentication](https://www.bytescale.com/docs/auth.md#none) | anywhere | To download public files. | Yes | Yes | No | No | No | No | No | No | No | No | No | No |
| [Secret API Key (Bearer or Basic Auth)](https://www.bytescale.com/docs/auth.md#api-key-bearer) | backend code | To perform any operation. | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| [Public API Key (Bearer or Basic Auth)](https://www.bytescale.com/docs/auth.md#api-key-bearer) | frontend code | To upload files. | Yes | Yes | Yes | Yes | Yes | Yes | No | No | No | No | No | No |
| [Public API Key with JWT (Bearer Auth)](https://www.bytescale.com/docs/auth.md#jwt-with-api-key) | frontend code | To download private files, manage files, and upload files. | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | No |
| [JWT (Bearer Auth)](https://www.bytescale.com/docs/auth.md#jwt) | frontend code | To download private files and manage files. | Yes | Yes | Yes | Yes | No | No | Yes | Yes | Yes | Yes | No | No |
| [JWT (Cookie Auth)](https://www.bytescale.com/docs/auth.md#jwt-cookie) | frontend code | To download private files (with regular URLs). | Yes | Yes | Yes | Yes | No | No | No | No | No | No | No | No |
| [Secure URLs](https://www.bytescale.com/docs/auth.md#secure-urls) | anywhere | To download private files (with signed or encrypted URLs). | Yes | Yes | Yes | Yes | No | No | No | No | No | No | No | No |

---

<a id="none"></a>

### 1 No Authentication

Bytescale CDN requests (i.e. file download and file transformation requests) don't require authentication by default.

You can change this behavior in the Bytescale Dashboard by making your folder(s) private.

![Privately accessible file](https://assets.bytescale.com/website/c00a31704d3830ca6b63fdcc544016d3.webp)

To download a private file, you will need to use one of the authentication methods documented on this page.

All Bytescale API operations (e.g. file uploads, file deletions, etc.) require authentication.

---

<a id="api-key-bearer"></a>

### 2 API Key Authentication (HTTP Bearer)

The easiest way to authenticate your requests is with HTTP Bearer Authentication, which looks like this:

```
Authorization: Bearer YOUR_API_KEY
```

With an SDK:

- Set the `apiKey` configuration field in the [Bytescale Upload Widget](https://www.bytescale.com/docs/upload-widget.md) or [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

Without an SDK:

- Add an `Authorization` header to your HTTP request.
- Use your API key prefixed with `"Bearer "` as the header value (see above).

---

<a id="api-key-basic"></a>

### 3 API Key Authentication (HTTP Basic)

You can also use HTTP Basic Authentication, which is functionally equivalent to [HTTP Bearer Authentication](https://www.bytescale.com/docs/auth.md#api-key-bearer), but follows a different syntax:

```
Authorization: Basic YXBpa2V5OllPVVJfQVBJX0tFWQ==
```

With an SDK:

- Set the `apiKey` configuration field in the [Bytescale Upload Widget](https://www.bytescale.com/docs/upload-widget.md) or [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md).

Without an SDK:

- Configure your HTTP client to use "Basic HTTP Authentication".
- Set your username to: `apikey` (the literal string)
- Set your password to: your API key.

  > Your HTTP client will join the username and password with a `:` character, base-64 encode the string, and then prepend `"Basic "` to create the header. We recommend using [HTTP Bearer Authentication](https://www.bytescale.com/docs/auth.md#api-key-bearer) when manually creating headers, since it's easier to use.

---

<a id="jwt-with-api-key"></a>

### 4 API Key + JWT Authentication

You can optionally add a JWT to your API key to grant additional permissions to your users at runtime.

This allows users of your frontend code to gain permissions that exceed that of a public API key.

```
Authorization: Bearer YOUR_API_KEY
Authorization-Token: eyJhbGciOiJIUzI1NiIsIn.eyJzdWIiOiIxMjM0NTY3ODkwIiwiaWF0Ijo.L8i6g3PfcHlioHCCPURC9pmXT7gdJ
```

With an SDK:

Use the [Bytescale JavaScript SDK `AuthManager` »](https://www.bytescale.com/docs/sdks/javascript.md#AuthManager)

> The Bytescale JavaScript SDK `AuthManager` internally uses a combination of [JWT Cookies](https://www.bytescale.com/docs/auth.md#jwt-cookie) and [JWT Bearer Authentication](https://www.bytescale.com/docs/auth.md#jwt-with-api-key) to authenticate client-side requests to the Bytescale API and Bytescale CDN using your API key and JWT.

Without an SDK:

- Create a JWT (see: [Generating JWTs](https://www.bytescale.com/docs/auth/generating-jwts.md)).
- Add your JWT to the `Authorization-Token` header. (Do not prefix with `Bearer`.)
- Add your public API key to the `Authorization` header. (Use [HTTP Bearer](https://www.bytescale.com/docs/auth.md#api-key-bearer) or [HTTP Basic](https://www.bytescale.com/docs/auth.md#api-key-basic) authentication.)

  > Only public API keys can be used with JWTs.
  >
  > Secret API keys are not intended to be used with JWTs; if you use a secret API key with a JWT, the JWT will be ignored.

---

<a id="jwt"></a>

### 5 JWT Authentication (HTTP Bearer)

You can use a JWT without an API key for certain request types (see the [Authentication Methods](https://www.bytescale.com/docs/auth.md#methods) table above):

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsIn.eyJzdWIiOiIxMjM0NTY3ODkwIiwiaWF0Ijo.L8i6g3PfcHlioHCCPURC9pmXT7gdJ
```

With an SDK:

Use the [Bytescale JavaScript SDK `AuthManager` »](https://www.bytescale.com/docs/sdks/javascript.md#AuthManager)

> The Bytescale JavaScript SDK `AuthManager` internally uses a combination of [JWT Cookies](https://www.bytescale.com/docs/auth.md#jwt-cookie) and [JWT Bearer Authentication](https://www.bytescale.com/docs/auth.md#jwt-with-api-key) to authenticate client-side requests to the Bytescale API and Bytescale CDN using your API key and JWT.

Without an SDK:

- Create a JWT (see: [Generating JWTs](https://www.bytescale.com/docs/auth/generating-jwts.md)).
- Add an `Authorization` header to your HTTP request.
- Use your JWT prefixed with `"Bearer "` as the header value (see the example above).

---

<a id="jwt-cookie"></a>

### 6 JWT Authentication (HTTP Cookies)

You can use JWT cookies to allow users on your site to view private files in their browser — e.g. via an `<img>` element — without requiring you to change file URLs. You can also grant permissions to your users at runtime on a user-by-user basis.

Cookies require the use of the Bytescale JavaScript SDK.

```
Cookie: access-token-abc1234=eyJhbGciOiJIUzI1NiIsIn.eyJzdWIiOiIxMjM0NTY3ODkwIiwiaWF0Ijo.L8i6g3PfcHlioHCCPURC9pmXT7gdJ
```

With an SDK:

Use the [Bytescale JavaScript SDK `AuthManager` »](https://www.bytescale.com/docs/sdks/javascript.md#AuthManager)

> The Bytescale JavaScript SDK `AuthManager` internally uses a combination of [JWT Cookies](https://www.bytescale.com/docs/auth.md#jwt-cookie) and [JWT Bearer Authentication](https://www.bytescale.com/docs/auth.md#jwt-with-api-key) to authenticate client-side requests to the Bytescale API and Bytescale CDN using your API key and JWT.

---

<a id="secure-urls"></a>

### 7 Secure URLs

Bytescale also offers [Secure URLs](https://www.bytescale.com/docs/secure-urls.md) as a way to access private files using secure query string parameters instead of HTTP headers.

Learn more about how this feature works:

[Signed URLs Read the docs](https://www.bytescale.com/docs/secure-urls/signed-urls.md)

[Encrypted URLs Read the docs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md)

[Expiring URLs Read the docs](https://www.bytescale.com/docs/secure-urls/expiring-urls.md)

> See also: [Benefits of Secure URLs vs HTTP Headers](https://www.bytescale.com/docs/secure-urls.md#benefits)
