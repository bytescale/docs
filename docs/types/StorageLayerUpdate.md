> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/StorageLayerUpdate

# StorageLayerUpdate

Data type used to update or create a folder's storage layer.

This data type may contain credentials.

This type must be one of the following types:

---

<a id="AzureReadOnlyStorage"></a>

## AzureReadOnlyStorage

*Type:* [`AzureReadOnlyStorage`](https://www.bytescale.com/docs/types/AzureReadOnlyStorage.md)

---

<a id="CloudinaryStorage"></a>

## CloudinaryStorage

Storage layer that reads files from a [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) product environment.

This is a read-only storage layer: Bytescale never uploads to, changes or deletes anything in [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md). It lists the product environment's assets and reads their originals from [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md)'s CDN.

A file's path in the folder is its [Cloudinary](https://www.bytescale.com/docs/storage/sources/cloudinary.md) public ID followed by its format, such as `/sample.jpg`. Raw files keep their public ID as it is, as it already ends in the file extension. Only assets with the public `upload` delivery type are read.

*Type:* [`CloudinaryStorage`](https://www.bytescale.com/docs/types/CloudinaryStorage.md)

---

<a id="DigitalOceanStorage"></a>

## DigitalOceanStorage

Storage layer used for storing files in a [DigitalOcean Space](https://www.bytescale.com/docs/storage/sources/digitalocean-spaces.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`DigitalOceanStorage`](https://www.bytescale.com/docs/types/DigitalOceanStorage.md)

---

<a id="FilestackStorage"></a>

## FilestackStorage

Storage layer that reads files from [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md).

This is a read-only storage layer: Bytescale never uploads to, changes or deletes anything in [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md). [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md) has no API for listing an app's files, so this folder does not list its files: it reads each file by its handle.

A file's path in the folder is its [Filestack](https://www.bytescale.com/docs/storage/sources/filestack.md) handle, such as `/AbCdEfGhIjKlMnOpQrSt`.

*Type:* [`FilestackStorage`](https://www.bytescale.com/docs/types/FilestackStorage.md)

---

<a id="GenericS3Storage"></a>

## GenericS3Storage

*Type:* [`GenericS3Storage`](https://www.bytescale.com/docs/types/GenericS3Storage.md)

---

<a id="GoogleStorage"></a>

## GoogleStorage

Storage layer used for storing files in [Google Storage](https://www.bytescale.com/docs/storage/sources/google-storage.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`GoogleStorage`](https://www.bytescale.com/docs/types/GoogleStorage.md)

---

<a id="InternalStorageV2"></a>

## InternalStorageV2

Default storage layer used for files uploaded via the [Bytescale API](https://www.bytescale.com/docs/apis.md) V2 (latest version).

This is a read/write storage layer.

*Type:* [`InternalStorageV2`](https://www.bytescale.com/docs/types/InternalStorageV2.md)

---

<a id="R2Storage"></a>

## R2Storage

Storage layer used for storing files in [Cloudflare R2](https://www.bytescale.com/docs/storage/sources/cloudflare-r2.md), as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`R2Storage`](https://www.bytescale.com/docs/types/R2Storage.md)

---

<a id="S3Storage"></a>

## S3Storage

Storage layer used for storing files in custom S3 buckets, as opposed to [Bytescale's built-in storage](https://www.bytescale.com/docs/storage/sources/built-in.md).

This is a read/write storage layer.

*Type:* [`S3Storage`](https://www.bytescale.com/docs/types/S3Storage.md)

---

<a id="UploadcareStorage"></a>

## UploadcareStorage

Storage layer that reads files from an [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) project.

This is a read-only storage layer: Bytescale never uploads to, changes or deletes anything in [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md). It lists the project's files and reads them from the project's CDN domain.

A file's path in the folder is its [Uploadcare](https://www.bytescale.com/docs/storage/sources/uploadcare.md) UUID, for example the fictional path `/00000000-0000-4000-8000-000000000000`.

*Type:* [`UploadcareStorage`](https://www.bytescale.com/docs/types/UploadcareStorage.md)

---

<a id="WebStorage"></a>

## WebStorage

Storage layer used for serving files from external HTTP origins.

This is a read-only storage layer.

*Type:* [`WebStorage`](https://www.bytescale.com/docs/types/WebStorage.md)

---

<a id="usages"></a>

## Used by

- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md)
- [PutFolderParams](https://www.bytescale.com/docs/types/PutFolderParams.md) > [PutFolderRequest](https://www.bytescale.com/docs/types/PutFolderRequest.md) > [PatchFolderSettings](https://www.bytescale.com/docs/types/PatchFolderSettings.md) > [PatchFolderStorageLayer](https://www.bytescale.com/docs/types/PatchFolderStorageLayer.md)
