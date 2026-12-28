> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="switching-over"></a>

## Step 5: Switch your app over

Find where your app builds its Uploadcare URLs: in most apps that is one helper function or one image component. Translate them with the [translator or the API from step 1](https://www.bytescale.com/docs/migrations/uploadcare.md#translate-a-url), and put the folder in front of each file path: `/22240276-2f06-41f8-9411-755c8ce926ed` becomes `/assets/22240276-2f06-41f8-9411-755c8ce926ed`. Do the same for any Uploadcare URLs stored in your database or your content.

Switch one page at a time, release it and check it. Uploadcare keeps serving every URL you have not switched, so if something looks wrong, put the Uploadcare URL back.
