> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/sources/cloudinary

# Cloudinary Support

Serve, transform and copy the files in your Cloudinary account through Bytescale, without changing anything in Cloudinary.

<a id="benefits"></a>

## Benefits

Serve your Cloudinary files through Bytescale URLs from the first day.

Transform and optimize them with Bytescale's processing APIs.

Copy them into Bytescale, with a check that every file was copied.

The folder only reads. Bytescale never uploads to, changes or deletes anything in your Cloudinary account, and deleting the folder removes only its settings in Bytescale.

<a id="file-paths"></a>

## File paths

A file's path in the folder is its Cloudinary public ID, followed by its format: `/cloudinary/products/launch.jpg` is the asset with the public ID `products/launch`. A raw file's public ID already ends in its extension, so it is used as it is.

The one folder serves your images, video, audio and raw files: Bytescale finds each file under its Cloudinary resource type. Each read fetches the stored original from Cloudinary's CDN, and Bytescale applies any transformation itself.

<a id="limitations"></a>

## Limitations

- Uploading, changing and deleting files are not supported: the folder only reads.
- Only files with the public `upload` delivery type are read. Files with the `private`, `authenticated` or `fetch` delivery type are not, and a copy of the folder lists each one.
- Listing the folder uses Cloudinary's Search API, which counts against your Cloudinary Admin API rate limit. A file Cloudinary has only just received may not be listed until Cloudinary has indexed it.
- The folder cannot contain folders with settings of their own.

<a id="get-started"></a>

## Instructions

<a id="api-key"></a>

### Step 1: Create an API key for Bytescale

1. Sign in to the [Cloudinary Console »](https://console.cloudinary.com)
2. Open **Settings**, then **API Keys**, and generate a new API key for Bytescale.
3. Copy the key's **API Key** and **API Secret**, and note your **Cloud Name**, shown at the top of the same page.

Bytescale uses the key to list your assets, and never to change them. If your account lets you choose the key's role, a role that can view and download assets is enough. Use a separate key for Bytescale, so that you can revoke it once your migration is complete.

<a id="configuration"></a>

### Step 2: Create the folder

1. Create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard), such as `/cloudinary`.
2. Edit the folder's settings, and click on "Storage Settings".
3. Change "Storage Type" to "Cloudinary".
4. Follow the instructions on the form that appears, and click on "Save Changes".

<a id="final-step"></a>

### Step 3: Access a file through a Bytescale URL

The following URL:

`https://upcdn.io/<account_id>/image/cloudinary/launch.jpg?w=800`

returns the image Cloudinary has as:

`https://res.cloudinary.com/<cloud_name>/image/upload/launch.jpg`

resized by Bytescale.

<a id="fallback"></a>

## Serve your URLs from a folder of your own

To move off Cloudinary, point your URLs at a folder on Bytescale's built-in storage or a bucket of your own, such as `/assets`, and set its fallback folder to `/cloudinary`. The folder serves each file it has, and reads any other file from Cloudinary, so your URLs keep working while your files are copied. See [Fallback Folders](https://www.bytescale.com/docs/storage/fallback-folders.md).

<a id="copying"></a>

## Copy the files into Bytescale

Copy every file in the folder with the [CopyFolder](https://www.bytescale.com/docs/folder-api/CopyFolder.md) operation. The copy only reads from Cloudinary: nothing in your Cloudinary account is moved, changed or deleted.

```bash
curl "https://api.bytescale.com/v2/accounts/<account_id>/folders/copy" \
  -H "Authorization: Bearer <api_key>" \
  -H "Content-Type: application/json" \
  -d '{"source":"/cloudinary","destination":"/assets","recursive":true,"copyFiles":true,"copyOverriddenStorage":true,"copyVirtualFolders":false,"onConflict":"Skip"}'
```

- A copy from this folder must be recursive, copy files, include overridden storage, and leave out folder settings, as above. Bytescale refuses any other copy from it, so that a copy cannot leave files out.
- `onConflict: "Skip"` leaves each file already at the destination as it is, so you can run the copy again at any time.
- When the copy has finished, Bytescale lists your Cloudinary files again and checks that each one is in the destination. If any file was not copied, the job fails and its summary reports how many files were checked and how many were missing. Follow the job with [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md).

<a id="migrating"></a>

## Migrating from Cloudinary

For the whole move, from translating your URLs to closing your Cloudinary account, see [Migrate from Cloudinary](https://www.bytescale.com/docs/migrations/cloudinary.md).
