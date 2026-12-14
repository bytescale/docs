> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/StorageLayerUpdate

# StorageLayerUpdate

Data type used to update or create a folder's storage layer.

This data type may contain credentials.

This type must be one of the following types:

---

## AzureReadOnlyStorage

*Type:* [`AzureReadOnlyStorage`](https://www.bytescale.com/docs/types/AzureReadOnlyStorage.md)

---

## DigitalOceanStorage

Storage layer used for storing files in a [DigitalOcean Space](https://www.bytescale.com/docs/storage/sources/digitalocean-spaces.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`DigitalOceanStorage`](https://www.bytescale.com/docs/types/DigitalOceanStorage.md)

---

## GenericS3Storage

*Type:* [`GenericS3Storage`](https://www.bytescale.com/docs/types/GenericS3Storage.md)

---

## GoogleStorage

Storage layer used for storing files in [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`GoogleStorage`](https://www.bytescale.com/docs/types/GoogleStorage.md)

---

## InternalStorageV2

Default storage layer used for files uploaded via the [Bytescale API](https://www.bytescale.com/docs/apis.md) V2 (latest version).

This is a read/write storage layer.

*Type:* [`InternalStorageV2`](https://www.bytescale.com/docs/types/InternalStorageV2.md)

---

## R2Storage

Storage layer used for storing files in [Cloudflare R2](https://www.bytescale.com/docs/storage/sources/cloudflare-r2.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`R2Storage`](https://www.bytescale.com/docs/types/R2Storage.md)

---

## S3Storage

Storage layer used for storing files in custom S3 buckets, as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`S3Storage`](https://www.bytescale.com/docs/types/S3Storage.md)

---

## WebStorage

Storage layer used for serving files from external HTTP origins.

This is a read-only storage layer.

*Type:* [`WebStorage`](https://www.bytescale.com/docs/types/WebStorage.md)

---

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md)
