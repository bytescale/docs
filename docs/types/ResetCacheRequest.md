> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/ResetCacheRequest

# ResetCacheRequest

Request body for [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md).

You can choose to reset the [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md), or [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md), or both caches.

**Warning:** Resetting the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) (by setting `resetPermanentCache: true`) may lead to a significant increase in processing time if numerous file transformations need to be re-performed upon their next request.

**Recommended:** Prevent cache resets by adding a `?v=<etag>` querystring parameter to your URLs. This ensures your URLs change when your files change, eliminating the need for cache resets. The `etag` field is returned by [GetFileDetails](https://www.bytescale.com/docs/file-api/GetFileDetails.md) and all upload operations, and can be saved to your database.

**Example patterns:**

- `"/raw/example.jpg"`

- `"/image/example.jpg?w=800"`

- `"/image/customers/abc*"` (all paths starting with `/image/customers/abc`)

To restrict a prefix to a folder, append `*` after the final slash of the folder path (e.g. `/image/customers/abc/`).

To reset the entire account, append `*` to `/`.

Use the URL-encoded path without the account ID, for example `/image/My%20Photos/photo.jpg?w=800`.

Keep the query string intact. Encode a literal question mark in a filename as `%3F`, a percent sign as `%25`, and an asterisk as `%2A`.

Only a final asterisk acts as a wildcard. Use `/image/My%20Photos/photo.jpg*` to include query variants and other paths starting with this name.

Edge resets do not support paths containing `~`. For a filename containing a literal asterisk, use an enclosing prefix when resetting the edge, or use `%2A` for a permanent-only path.

The [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) matches stored transformation keys. Delivery-only parameters such as `download` and `cache-ttl` do not narrow that scope. A prefix with no effective transformation query can also match sibling filenames.

## Structure

```json
{
  "pattern": String,
  "resetEdgeCache": Boolean,
  "resetPermanentCache": Boolean
}
```

## Example

```json
{
  "pattern": "/raw/example.jpg",
  "resetEdgeCache": true,
  "resetPermanentCache": true
}
```

## Properties

### pattern Required

URL-encoded CDN path including the delivery method and optional query string, without the account ID.

For example, `/image/My%20Photos/photo.jpg?w=800` selects a transformation. Encode a literal percent sign as `%25`.

Append `*` for a prefix match. For a folder, append it after the final slash. For the entire account, append it to `/`.

*Example:* `"/raw/example.jpg"`

*Type:* String

*Min Length:* 1

*Max Length:* 512

### resetEdgeCache Required

If `true` then resets the [edge cache](https://www.bytescale.com/docs/cdn/edge-cache.md) for the location(s) specified by [`pattern`](https://www.bytescale.com/docs/types/ResetCacheRequest#pattern).

*Type:* Boolean

### resetPermanentCache Required

If `true` then resets the [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) for the location(s) specified by [`pattern`](https://www.bytescale.com/docs/types/ResetCacheRequest#pattern).

*Type:* Boolean

## Used by

- [ResetCache](https://www.bytescale.com/docs/cache-api/ResetCache.md)
- [ResetCacheParams](https://www.bytescale.com/docs/types/ResetCacheParams.md)
