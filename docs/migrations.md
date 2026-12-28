> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations

# Migrations

Moving to Bytescale from another service? These guides show you how to rewrite your existing transformation URLs as Bytescale URLs, one parameter at a time.

Choose the service you are moving from:

[Cloudinary Read the guide](https://www.bytescale.com/docs/migrations/cloudinary.md)

[Filestack Read the guide](https://www.bytescale.com/docs/migrations/filestack.md)

[Uploadcare Read the guide](https://www.bytescale.com/docs/migrations/uploadcare.md)

To see how your own URLs translate first, use the [URL Translator](https://www.bytescale.com/docs/migrations/url-translator.md). It takes URLs from any of these services, or the address of a web page that uses them, and needs no account.

<a id="what-each-guide-covers"></a>

## What each guide covers

Every guide follows the same layout:

- **URL translator:** paste one of the service's URLs to get the Bytescale URL, with a note on how each part was translated, or check a list of URLs to see how many translate exactly. It is also an API that scripts and AI agents can call.
- **URL structure:** how the service's URLs are put together compared with Bytescale's, with a worked example.
- **Parameter mappings:** each of the service's transformation parameters next to its Bytescale equivalent, for images, video, audio, file archives and antivirus. The notes explain where the accepted values differ, such as units, ranges and defaults.
- **Differences:** the transformations that work differently on Bytescale, with the closest alternative where there is one.

Each guide also covers the rest of a migration: your existing files, your uploads and switching your app over. To find out where else Bytescale can read your files from, see [Storage Options](https://www.bytescale.com/docs/storage/sources.md). For the full list of Bytescale's transformation parameters, see the [File Processing APIs](https://www.bytescale.com/docs/file-processing-apis.md).
