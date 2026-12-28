> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/sdks/node-js

Section of: [Bytescale JavaScript SDK (Node.js)](https://www.bytescale.com/docs/sdks/node-js.md)

<a id="auth"></a>

## Authentication

The Bytescale JavaScript SDK requires a Bytescale API key, and optionally a JWT:

<a id="api-keys"></a>

### API keys

You must always provide a valid `apiKey` to the Bytescale JavaScript SDK.

With API key auth, the requester has access to the resources [configured in the API key's permissions](https://www.bytescale.com/docs/auth/api-keys.md).

- **Secret API keys:** can perform all API operations (see the [Bytescale JavaScript SDK](https://www.bytescale.com/docs/sdks/javascript.md)).
- **Public API keys:** allow uploads by default. You can configure download access in the API key's permissions. File overwrites, file deletes, and other destructive operations require a JWT that grants those permissions.

You must always use **public API keys** (e.g. `public_***`) in your client-side code.

<a id="jwts"></a>

### JWTs (Optional)

When using **public API keys** you can optionally pass a **JWT** to extend the requester's permissions beyond that of the API key. In addition, you can configure your API key to make it reject requests that aren't accompanied by a valid JWT. This prevents users from taking your API key and using it outside of your application.

JWTs are [issued by your application](https://www.bytescale.com/docs/auth/generating-jwts.md) and are verified by Bytescale using a public key certificate.

> To use JWTs, please use the [Bytescale JavaScript SDK `AuthManager` »](https://www.bytescale.com/docs/sdks/javascript.md#AuthManager)
