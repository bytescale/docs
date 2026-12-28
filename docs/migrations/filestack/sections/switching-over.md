> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="switching-over"></a>

## Step 5: Switch your app over

Find where your app builds its Filestack URLs: in most apps that is one helper function or one image component. Translate them with the [translator or the API from step 1](https://www.bytescale.com/docs/migrations/filestack.md#translate-a-url), and put the folder in front of each handle: `/pdn7PhZdT02GoYZCVYeF` becomes `/assets/pdn7PhZdT02GoYZCVYeF`. Do the same for any Filestack URLs stored in your database or your content.

Switch one page at a time, release it and check it. Filestack keeps serving every URL you have not switched, so if something looks wrong, put the Filestack URL back.
