> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/url-translator

# URL Translator

Turn image URLs from Cloudinary, Filestack and 27 others into Bytescale URLs.

<a id="supported-services"></a>

## Supported services

The translator reads the transformation URLs of 29 services. The most widely used are listed first:

- [Cloudinary](https://www.bytescale.com/docs/migrations/cloudinary.md)
- Next.js
- Shopify
- Cloudflare
- Jetpack
- Imgix
- ImageKit
- Akamai
- Fastly
- Contentful
- Netlify
- Nuxt IPX
- Astro
- [Uploadcare](https://www.bytescale.com/docs/migrations/uploadcare.md)
- [Filestack](https://www.bytescale.com/docs/migrations/filestack.md)
- Supabase
- Bunny
- Adobe Scene7
- Storyblok
- imgproxy
- Thumbor
- AWS Image Handler
- Gumlet
- Sirv
- Cloudimage
- ImageEngine
- TwicPics
- Optimole
- KeyCDN

The linked services have a migration guide, which covers the whole move: your URLs, your files and your uploads.

<a id="what-the-results-mean"></a>

## What the results mean

Each part of a URL is translated on its own, and the URL gets the lowest match among its parts:

- **Exact:** the Bytescale URL does the same thing.
- **Closest match:** Bytescale currently has no exact equivalent, or a value needs checking. The note beside the part says what differs.
- **Not supported:** the part was left out of the Bytescale URL. The note says why.

The Bytescale URLs have `YOUR_ACCOUNT_ID` where your account ID goes. If you are signed in, they have your account ID instead. A translated URL returns your file once Bytescale can read it, which is the next step of each migration guide.

A few URLs could be from more than one service: their address has the shape more than one service uses. The translator does not guess. It asks which service they are from, then shows that service's translation.

<a id="translating-a-web-page"></a>

## Translating a web page

When you enter the address of a web page, Bytescale requests the page once and looks through its HTML for the URLs of the supported services: in images and their `srcset`, video posters, CSS backgrounds, links and the page's embedded data. It reads up to 100 URLs for a page.

The page's URLs are grouped by the pattern they follow: the same service and the same kinds of transformation, such as one image at several widths. Each group shows one of its URLs before and after, with the parts that change marked and its notes once, and lists all of its URLs when you open it. URLs whose transformations all translate exactly are one line for each service. Copy the results to get every URL and its translation.

The page's scripts are not run. If a page adds its images with JavaScript after it loads, enter the URLs of the images instead. Only the page you enter is read: links to other pages are not followed, and no image is downloaded.

If a page has images but none of them is delivered by a supported service, there is nothing to translate. The translator says how many images the page has and where they come from, and offers to check how Bytescale would optimize them.

<a id="translating-urls-from-a-script"></a>

## Translating URLs from a script

The translator is also an API that needs no API key. Send a URL to `POST https://api.bytescale.com/v2/migrations/translate` as the `url` field of a JSON body, and the response has the Bytescale URL and what each part became, for each service that can read the URL. Each migration guide shows a request, a response and a script for a list of URLs:

- [Translate Cloudinary URLs with the API](https://www.bytescale.com/docs/migrations/cloudinary.md#translate-api)
- [Translate Filestack URLs with the API](https://www.bytescale.com/docs/migrations/filestack.md#translate-api)
- [Translate Uploadcare URLs with the API](https://www.bytescale.com/docs/migrations/uploadcare.md#translate-api)
