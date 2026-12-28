> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/auth/api-keys

# Configuring API Keys

Bytescale API keys can be configured with different permissions, upload locations, and tags.

<a id="api-key-types"></a>

## API key types

Bytescale supports **two types** of API key:

- Secret API keys (`secret_xxxxx`):

  - Secret API keys are designed for your backend code.
  - Secret API keys can perform all API operations.
- Public API keys (`public_xxxxx`):

  - Public API keys are designed for your frontend code.
  - New public API keys allow uploads by default. You can also configure them to allow downloads. File overwrites, file deletes, and other destructive operations require the public API key to be [accompanied by a JWT](https://www.bytescale.com/docs/auth.md#jwt-with-api-key) that includes these permissions.
  - **To mitigate public API key theft:** configure origin whitelists and upload rate limits in the Bytescale Dashboard.
  - **To prevent public API key theft:** use [public API keys with JWTs](https://www.bytescale.com/docs/auth.md#jwt-with-api-key) and enable "require JWT" in the API key's settings page.

<a id="configuring-api-key-permissions"></a>

## Configuring API key permissions

To configure a Bytescale API key:

1. Open the API keys page in the [Bytescale Dashboard](https://www.bytescale.com/dashboard/security/api_keys).
2. Find and edit your API key:

   ![Edit your API key](https://assets.bytescale.com/website/1dd9b1cba4b90e2b5efe52234777a5ac.webp)
3. Click the "Permissions" tab.
4. Click the "Add Path Permission" button.
5. Add the paths `/my_folder/*` and/or `/my_folder/*/**`

   > The `/*` path suffix matches all children of the folder.
   >
   > The `/*/**` path suffix matches all grandchildren of the folder, recursively.
   >
   > Since they match different levels within the folder, you may want to specify both patterns, or just one of them.

   ![Update API key path permissions](https://assets.bytescale.com/website/21f4fd8182765b05a91d106fc2795982.webp)
6. Set the relevant permissions for your new path permission(s), e.g. "Uploads" and "Downloads".
7. Click "Save Changes".
