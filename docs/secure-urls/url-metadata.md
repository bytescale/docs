> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/secure-urls/url-metadata

# URL Metadata

Attach custom tracking data to [Secure URLs](https://www.bytescale.com/docs/secure-urls.md) without reducing [permanent cache hits](https://www.bytescale.com/docs/cdn/permanent-cache.md).

<a id="overview"></a>

## Overview

Bytescale's URL Metadata feature allows you to add arbitrary `meta-*` query string parameters to any Bytescale URL. These parameters are removed by Bytescale before [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md) resolution, ensuring they don’t cause any additional file processing costs or delays.

This feature is useful for tracking and analytics, enabling you to include data like campaign IDs, user IDs, or session IDs, without affecting caching behavior.

<a id="how-it-works"></a>

## How it works

- Any query parameter that starts with `meta-` is treated as metadata.
- These parameters are not used in cache key computation — they are stripped out before Bytescale resolves the request in its [Permanent Cache](https://www.bytescale.com/docs/cdn/permanent-cache.md).
- When combined with [Signed URLs](https://www.bytescale.com/docs/secure-urls/signed-urls.md) or [Encrypted URLs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md), `meta-*` parameters become tamper-proof.

<a id="example"></a>

## Example

Original URL:

`https://upcdn.io/W142hJk/image/launch.jpg?meta-user-id=123&meta-campaign=abc&w=800`

Bytescale internally processes and caches the URL as:

`https://upcdn.io/W142hJk/image/launch.jpg?w=800`

This means different tracking data doesn't result in duplicate permanent cache entries or processing quota consumption.

<a id="see-also"></a>

## See also

[Signed URLs Read the docs](https://www.bytescale.com/docs/secure-urls/signed-urls.md)

[Encrypted URLs Read the docs](https://www.bytescale.com/docs/secure-urls/encrypted-urls.md)

[Expiring URLs Read the docs](https://www.bytescale.com/docs/secure-urls/expiring-urls.md)
