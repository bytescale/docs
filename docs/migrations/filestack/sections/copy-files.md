> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="copy-files"></a>

## Step 4: Copy your files to Bytescale

Copy your files into Bytescale before you switch your app over, so that each page loads from Bytescale's storage as soon as you switch it. The copy only reads from Filestack: nothing in your Filestack account is moved, changed or deleted, and every Filestack URL keeps working.

Filestack cannot list your files, so the copy works from the handles your app has saved. Export them from your database and give the list to the Migrate page: Bytescale copies them in the background, 100 at a time. You can switch your app over while it runs.

<a id="copy-with-the-api"></a>

### Copy with the API instead

To copy from a script, send your handles to the [CopyFileBatch](https://www.bytescale.com/docs/file-api/CopyFileBatch.md) operation of the Bytescale API, up to 100 at a time. It is the request the Migrate page sends for each batch:

```bash
curl "https://api.bytescale.com/v2/accounts/<account_id>/files/copy/batch" \
  -H "Authorization: Bearer <api_key>" \
  -H "Content-Type: application/json" \
  -d '{"files":[{"source":"/filestack/<handle_1>","destination":"/assets/<handle_1>","onConflict":"Skip"},{"source":"/filestack/<handle_2>","destination":"/assets/<handle_2>","onConflict":"Skip"}]}'
```

`onConflict: "Skip"` leaves each file already in `/assets` as it is, such as a file your app has uploaded since, so you can send a handle again at any time.

Each request starts a copy in the background: follow it with [GetJob](https://www.bytescale.com/docs/job-api/GetJob.md).
