> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/fallback-folders

# Fallback Folders

A folder can read the files it does not have from another folder, its fallback folder. Point your URLs at a folder of your own, set its fallback to a folder that reads from your old storage, and your URLs keep working while you copy your files across.

<a id="how-it-works"></a>

## How it works

When a file is not in the folder's own storage, Bytescale reads it from the same path inside the fallback folder. With `/assets` falling back to `/cloudinary`, a request for `/assets/products/launch.jpg` that `/assets` does not have is served from `/cloudinary/products/launch.jpg`.

- Every read uses the fallback: downloads, every file processing API, file details, archives and antivirus scans.
- Uploads, copies and deletes act on the folder's own storage only. Nothing is ever written to the fallback folder.
- Listing the folder shows its own files only.
- A file deleted from the folder is served from the fallback folder again, until you remove the fallback.

<a id="setting-a-fallback"></a>

## Setting a fallback folder

1. In the [Bytescale Dashboard](https://www.bytescale.com/dashboard), edit the settings of the folder your URLs use, and click on "Storage Settings".
2. Enter the fallback folder's path, such as `/cloudinary`.
3. Click on "Save Changes".

- Only account admins signed in to the Bytescale Dashboard can set, change or remove a fallback folder. API keys cannot.
- A folder on built-in storage or a bucket of your own (AWS S3, S3-compatible storage, Cloudflare R2, DigitalOcean Spaces or Google Storage) can have a fallback folder.
- The fallback folder must not have a fallback folder of its own, and must not be the folder itself, a folder inside it, or a folder that contains it.

<a id="removing-a-fallback"></a>

## Knowing when to remove it

The folder's storage settings show how many requests have fallen back since the fallback was set, and when the last one was. Once your files are copied and every page uses Bytescale URLs, no request should fall back. When none has for a week, check your site's links and the old provider's usage report. Remove the fallback setting, then keep the source available for 48 hours in case you need to put it back. Once your pages still work without it, you can delete the source folder's Bytescale settings and close your old provider account.

<a id="moving-to-bytescale"></a>

## Moving to Bytescale

A fallback folder can be any folder, and is most useful with a folder that reads from [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md), [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) or [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md). For the whole move, see the [migration guides](https://www.bytescale.com/docs/migrations.md).
