> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/sources/filestack

# Filestack Support

Serve, transform and copy your Filestack files through Bytescale by their handles, without changing anything in Filestack.

<a id="benefits"></a>

## Benefits

Serve your Filestack files through Bytescale URLs from the first day.

Transform and optimize them with Bytescale's processing APIs.

Copy them into Bytescale, a handle at a time.

The folder only reads. Bytescale never uploads to, changes or deletes anything in your Filestack account, and deleting the folder removes only its settings in Bytescale.

<a id="file-paths"></a>

## File paths

A file's path in the folder is its Filestack handle: `/filestack/AbCdEf123456`. Anything after the handle is ignored.

Each read fetches the stored original from Filestack, and Bytescale applies any transformation itself. If your Filestack app has security turned on, give the folder your app secret: Bytescale then signs each read with a policy that allows reading that one file.

<a id="limitations"></a>

## Limitations

- Uploading, changing and deleting files are not supported: the folder only reads.
- Filestack cannot list an app's files, so the folder cannot be listed, and it cannot be copied with CopyFolder. Copy files by their handles instead (below).

<a id="get-started"></a>

## Instructions

<a id="configuration"></a>

### Step 1: Create the folder

1. Create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard), such as `/filestack`.
2. Edit the folder's settings, and click on "Storage Settings".
3. Change "Storage Type" to "Filestack".
4. Follow the instructions on the form that appears, and click on "Save Changes".

Enter your app secret only if your Filestack app has security turned on. You will find it in the Filestack dashboard, under **Security**.

<a id="final-step"></a>

### Step 2: Access a file through a Bytescale URL

The following URL:

`https://upcdn.io/<account_id>/image/filestack/<handle>?w=800`

returns the image Filestack has at:

`https://cdn.filestackcontent.com/<handle>`

resized by Bytescale.

<a id="fallback"></a>

## Serve your URLs from a folder of your own

To move off Filestack, point your URLs at a folder on Bytescale's built-in storage or a bucket of your own, such as `/assets`, and set its fallback folder to `/filestack`. The folder serves each file it has, and reads any other file from Filestack, so your URLs keep working while your files are copied. See [Fallback Folders](https://www.bytescale.com/docs/storage/fallback-folders.md).

<a id="copying"></a>

## Copy the files into Bytescale

Copy files by their handles, which your app has saved, with the [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) operation: up to 100 files a request, each from `/filestack/<handle>` to a path of your own, such as `/assets/<handle>`. The copy only reads from Filestack: nothing in your Filestack account is moved, changed or deleted.

Set `onConflict` to `"Skip"` to leave each file already at the destination as it is, so that you can send a handle again at any time.

<a id="migrating"></a>

## Migrating from Filestack

For the whole move, from translating your URLs to closing your Filestack account, see [Migrate from Filestack](https://www.bytescale.com/docs/migrations/filestack.md).
