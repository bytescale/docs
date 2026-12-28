> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/storage/sources/azure-storage

# Azure Storage Support

Transform, optimize, and deliver files from Azure Storage to boost your site's performance instantly, without moving any files.

<a id="benefits"></a>

## Benefits

Transform, optimize, and serve media assets on-the-fly.

Benefit from edge caching, permanent caching, and origin shielding, with Bytescale's media-optimized CDN.

Own and manage the Azure Storage container your files are stored in.

No storage charge for files stored in Azure Storage. \*

> \*
>
> You will still be required to pay the full price of your Bytescale Plan, which includes built-in storage as standard. The storage in your Azure Storage container is allowed to grow without limits, and won't incur additional charges from Bytescale, regardless of its size.

<a id="limitations"></a>

## Limitations

The following limitations apply when using Azure Storage:

- Uploading and listing files is not supported. (Only transforming, optimizing, and downloading files is supported.)
- Transformations from Azure Storage can take longer when Bytescale needs to fetch the source file.

  - **Image transformations can be much faster with built-in storage.** Bytescale fetches source images more quickly from [its built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md). The difference is greatest when the external origin is far from Bytescale's image processing region.\*
  - Video and audio transformations **incur at least 1 second of extra latency** per 75MB of input file size when using Azure Storage (subject to latency between the external data store and Bytescale's infrastructure).\*

> \*
>
> This extra latency applies when Bytescale needs to generate a transformation. A [cached result](https://www.bytescale.com/docs/cdn/permanent-cache.md) can be served without fetching the source file again.

<a id="get-started"></a>

## Instructions

Getting started with Bytescale on Azure Storage is easy.

**Estimated time required:** 3 minutes.

<a id="sas-token"></a>

### Step 1: Generate a Shared Access Signature (SAS) Token

Firstly, create a SAS token via the Azure Portal:

1. Sign in to the [Azure Portal »](https://portal.azure.com)
2. Select **Storage Accounts**.
3. Select the corresponding storage account.
4. Select **Shared Access Signature** in the settings pane on the left.
5. Enter the details below, click **Generate SAS**, and then copy your **SAS token** (starts with `sv=`)

   ![Azure SAS Config](https://assets.bytescale.com/website/e468f3c15cff58e847ac2c8a83701453.webp)

<a id="configuration"></a>

### Step 2: Configure your Azure Storage container with Bytescale

You should now have the following values available:

- **Azure Storage account name:** The name of your storage account (e.g. `mycompany`).
- **Azure Storage container name:** The name of your storage container (e.g. `assets-prod`).
- **SAS token:** The value generated in step 1 (e.g. `sv=2022-11-02&ss=b&srt=o...`).

Now follow these steps:

1. Create a folder in the [Bytescale Dashboard](https://www.bytescale.com/dashboard).
2. Edit the folder's settings.
3. Click on "Storage Settings".
4. Change "Storage Type" to "Azure Storage".
5. Follow the instructions on the form that appears.
6. Click on "Save Changes".

<a id="final-step"></a>

### Step 3: Access the file through a Bytescale URL

The following URL:

`https://upcdn.io/<bytescale-account-id>/image/<your-bytescale-folder>/rest-of-path.jpg?f=webp&w=800`

Will resolve to this URL:

`https://<storage-account-name>.blob.core.windows.net/<storage-container-name>/rest-of-path.jpg`

Image optimization will occur due to these URL commands:

`https://upcdn.io/.../image/...?f=webp&w=800`

Optimized images will be [permanently cached](https://www.bytescale.com/docs/cdn/permanent-cache.md) and [edge cached](https://www.bytescale.com/docs/cdn/edge-cache.md), ensuring lightning-fast delivery for all subsequent requests

For more details on transforming files, please see:

[Image API Read the docs](https://www.bytescale.com/docs/image-processing-api.md)

[Video API Read the docs](https://www.bytescale.com/docs/video-processing-api.md)

[Audio API Read the docs](https://www.bytescale.com/docs/audio-processing-api.md)

[Antivirus API Read the docs](https://www.bytescale.com/docs/antivirus-api.md)

[Archive API Read the docs](https://www.bytescale.com/docs/archive-processing-api.md)
