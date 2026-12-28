> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/cdn/permanent-cache

# Permanent Cache

The Bytescale CDN's permanent cache eliminates file reprocessing costs and delays.

<a id="benefits"></a>

## Benefits

The Bytescale CDN's permanent cache:

Eliminates file reprocessing on edge cache misses.

Reduces download latency.

Reduces processing costs.

<a id="how-it-works"></a>

## How it works

Bytescale's Permanent Cache is a [configurable cache](https://www.bytescale.com/docs/cdn/permanent-cache.md#configuration) that stores [transformed files](https://www.bytescale.com/docs/file-processing-apis.md) indefinitely, enabling faster subsequent responses by serving cached results instead of re-processing transformations.

By default, files that take longer than 500 milliseconds to process will be permanently cached.

When permanent caching is enabled:

**1**

Processed files will be automatically saved to Bytescale's permanent cache after generation.

**2**

Processed files will be served from the permanent cache or [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md) on all subsequent requests to the same URL.

**3**

Processed files will remain in the permanent cache until you [reset your cache](https://www.bytescale.com/dashboard/caching).

> You are not billed for processing time when a file is served from the permanent cache: you will only be billed for bandwidth usage.

> The download performance of a perma-cached file is identical to that of downloading a static asset (i.e. very fast).

Please note:

- Permanent caching adds ~100ms of latency to the initial response.
- This occurs once per URL: when both the permanent cache and [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md) are missed.

<a id="performance"></a>

## Performance

Example download performance of a [4000×2667 JPEG](https://cdn2.upcdn.io/W142hJk/image/example.jpg?w=4000) with [image processing](https://www.bytescale.com/docs/image-processing-api.md) applied:

| Bytescale (TTFB) | Alternative Solution (TTFB) | Edge Cache | Permanent Cache |
| --- | --- | --- | --- |
| 1207ms | 1815ms | Miss | Miss |
| 10ms | 28ms | Hit | Hit |
| 11ms | 31ms | Hit | Hit |
| 198ms | 1912ms | Miss | Hit |
| 12ms | 43ms | Hit | Hit |
| 11ms | 52ms | Hit | Hit |
| ... | ... | ... | ... |
| 11ms | 34ms | Hit | Hit |
| 188ms | 1851ms | Miss | Hit |
| 27ms | 36ms | Hit | Hit |
| 12ms | 67ms | Hit | Hit |
| 198ms | 1940ms | Miss | Hit |
| 15ms | 31ms | Hit | Hit |
| 21ms | 32ms | Hit | Hit |

The Bytescale CDN further reduces latency by routing edge cache misses to a master edge cache node. This additional optimization reduces edge cache misses by keeping traffic within the edge network where possible: requests are only forwarded to the central permanent cache when both the regional edge cache nodes and the master edge cache node don't have a copy of the requested file.

Using these techniques, Bytescale is able to ensure there is only **one file processing request per URL**.

> Without permanent caching or edge cache rerouting, alternative solutions will perform file reprocessing on regional edge cache misses. Depending on the structure of the CDN, this could result in **thousands of file processing requests per URL**.

<a id="measuring-performance"></a>

### Measuring performance

Time to First Byte (TTFB) is a key metric for measuring the performance of a file processing solution.

TTFB measures the end-to-end latency of a request, and includes DNS resolution, TLS handshakes, and file processing.

> We recommend using a TTFB tool like [SpeedVitals TTFB](https://speedvitals.com/ttfb-test?url=https://upcdn.io/W142hJk/image/example.jpg?w=400) when evaluating file processing solutions.

> Asia Pacific & Africa: get a performance boost for these regions by using Bytescale's [Extended Coverage](https://www.bytescale.com/docs/cdn/edge-cache.md) option.

<a id="measuring-hits-and-misses"></a>

### Measuring cache hits

The Bytescale CDN includes the following HTTP response headers to help users identify cache hits and misses:

```
HTTP/2 200
...
x-cache: Hit
x-cache-perma: Miss
x-cpu-on-cache-miss: 971
...
```

- `x-cache`: header values containing `Hit` indicate the response was served from the edge cache, else:
- `x-cache-perma`: header values containing `Hit` indicate the response was served from the permanent cache, else:
- The cache was missed (aka a "full cache miss").

If **both** headers contain `Miss` then the response is considered a "full cache miss", else it's considered a "cache hit".

File processing only occurs on a "full cache miss":

- The `x-cpu-on-cache-miss` header is present on all "full cache miss" responses and on some "cache hit" responses. The header indicates the processing time (in milliseconds) that was spent on the last "full cache miss". When this header is returned for "cache hit" responses, it should be ignored by clients, as no file processing will have occurred; the header is an echo from the last "full cache miss".
- The `x-cpu-on-cache-miss-adjusted` may also be present, and indicates the amount of CPU time that was consumed from your monthly CPU quota on the full cache miss. This value may be different from the `x-cpu-on-cache-miss` header value (which indicates the wall clock processing time). This header will only be present on certain transformation types, like video and audio transformations. If this header is not present, then the `x-cpu-on-cache-miss` header indicates the amount of time that was consumed from your monthly CPU quota. Similarly to `x-cpu-on-cache-miss` (above) this header should be ignored by clients for "cache hit" responses.

<a id="clear-cache"></a>

## Cache resets

To reset your cache, open [Caching](https://www.bytescale.com/dashboard/caching) in the Bytescale Dashboard, select **New Reset**, and choose the scope and cache layers to reset. Review the matching paths and any permanent cache files before confirming.

Use [ListPermanentCache](https://www.bytescale.com/docs/cache-api/ListPermanentCache.md) to preview a permanent cache reset using the same `pattern` you would pass to ResetCache. Use the URL-encoded CDN path without the account ID. Include the query string to target a specific transformation, such as `/image/launch.jpg?w=800`. For example, `/image/My%20Photos/*` matches the folder named `My Photos`. Use `%2520` for the literal text `%20`. Only a final asterisk is a wildcard. Use `/*` to list the entire account. The API returns each cache path, last modified time, and size in bytes, with a continuation token when more files match.

The permanent cache matches the stored transformation key. Delivery-only options, such as `download` and `cache-ttl`, do not narrow a permanent reset. If the query adds no transformation options, a trailing wildcard can also match other files with the same path prefix. Review the matching paths before resetting.

<a id="configuration"></a>

## Cache configuration

Bytescale's permanent cache can be configured via the [URL](https://www.bytescale.com/docs/cdn/permanent-cache.md#url-parameters) and also via your [account's settings](https://www.bytescale.com/docs/cdn/permanent-cache.md#account-settings) (to control default cache behavior).

<a id="account-settings"></a>

### Account settings

Your account's default cache behavior is [configured via the Bytescale Dashboard](https://www.bytescale.com/dashboard/caching) and determines:

- Edge cache TTL duration.

  - The maximum amount of time a file will stay in a regional edge cache node.
  - **Default:** 1 year.
- Permanent cache behavior.

  - The strategy used to determine when to permanently cache a processed file.
  - **Default:** permanently cache files that take > 500 milliseconds to process.

<a id="url-parameters"></a>

### Querystring parameters

You can override your account's default cache behavior via the URL for each request:

- `?v=123`

  - Forces an edge cache miss and permanent cache miss each time `123` is changed to a unique value.
- `?cache=false`

  - Forces an edge cache miss and permanent cache miss on each request.
- `?cache_ttl=31536000`

  - Specifies the maximum time to store the file in the edge cache.
- `?cache_perm=auto|false|true`

  - Specifies whether to permanently cache the processed file.
  - Permanent caching adds ~100ms of latency to the initial request. This latency is incurred once per URL: when both the permanent cache and edge cache are missed (i.e. when the URL is first requested).
  - If `auto` is used, the file will be permanently cached if it takes > 500 milliseconds to process.

> Your account's [default cache behavior](https://www.bytescale.com/docs/cdn/permanent-cache.md#account-settings) is used for `cache_ttl` and `cache_perm` when they are omitted from the querystring.
