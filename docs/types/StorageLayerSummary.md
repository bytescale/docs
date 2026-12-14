> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/types/StorageLayerSummary

# StorageLayerSummary

Storage layer summary information, describing an existing folder's storage layer.

This data type does not contain credentials.

This type must be one of the following types:

---

## AzureReadOnlyStorageWithoutCredentials

The same data structure as [`AzureReadOnlyStorage`](https://www.bytescale.com/docs/types/AzureReadOnlyStorage.md), but with all AWS credentials removed.

*Type:* [`AzureReadOnlyStorageWithoutCredentials`](https://www.bytescale.com/docs/types/AzureReadOnlyStorageWithoutCredentials.md)

---

## DigitalOceanStorageWithoutCredentials

The same data structure as [`DigitalOceanStorage`](https://www.bytescale.com/docs/types/DigitalOceanStorage.md), but with all DigitalOcean credentials removed.

*Type:* [`DigitalOceanStorageWithoutCredentials`](https://www.bytescale.com/docs/types/DigitalOceanStorageWithoutCredentials.md)

---

## GenericS3StorageWithoutCredentials

The same data structure as [`GenericS3Storage`](https://www.bytescale.com/docs/types/GenericS3Storage.md), but with all AWS credentials removed.

*Type:* [`GenericS3StorageWithoutCredentials`](https://www.bytescale.com/docs/types/GenericS3StorageWithoutCredentials.md)

---

## GoogleStorageWithoutCredentials

The same data structure as [`GoogleStorage`](https://www.bytescale.com/docs/types/GoogleStorage.md), but with all Google credentials removed.

*Type:* [`GoogleStorageWithoutCredentials`](https://www.bytescale.com/docs/types/GoogleStorageWithoutCredentials.md)

---

## InternalStorageV1

Storage layer used for all files uploaded via the [Bytescale API](https://www.bytescale.com/docs/apis.md) V1 (legacy version).

This is a read/write storage layer.

*Type:* [`InternalStorageV1`](https://www.bytescale.com/docs/types/InternalStorageV1.md)

---

## InternalStorageV2

Default storage layer used for files uploaded via the [Bytescale API](https://www.bytescale.com/docs/apis.md) V2 (latest version).

This is a read/write storage layer.

*Type:* [`InternalStorageV2`](https://www.bytescale.com/docs/types/InternalStorageV2.md)

---

## R2StorageWithoutCredentials

The same data structure as [`R2Storage`](https://www.bytescale.com/docs/types/R2Storage.md), but with all Cloudflare credentials removed.

*Type:* [`R2StorageWithoutCredentials`](https://www.bytescale.com/docs/types/R2StorageWithoutCredentials.md)

---

## S3StorageWithoutCredentials

The same data structure as [`S3Storage`](https://www.bytescale.com/docs/types/S3Storage.md), but with all AWS credentials removed.

*Type:* [`S3StorageWithoutCredentials`](https://www.bytescale.com/docs/types/S3StorageWithoutCredentials.md)

---

## WebStorage

Storage layer used for serving files from external HTTP origins.

This is a read-only storage layer.

*Type:* [`WebStorage`](https://www.bytescale.com/docs/types/WebStorage.md)

---

## Used by

- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [GetFolderDetails](https://www.bytescale.com/docs/folder-api/GetFolderDetails.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [ListFolder](https://www.bytescale.com/docs/folder-api/ListFolder.md) > [ListFolderResponse](https://www.bytescale.com/docs/types/ListFolderResponse.md) > [ObjectSummary](https://www.bytescale.com/docs/types/ObjectSummary.md) > [FolderSummary](https://www.bytescale.com/docs/types/FolderSummary.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettings](https://www.bytescale.com/docs/types/FolderSettings.md)
- [PutFolder](https://www.bytescale.com/docs/folder-api/PutFolder.md) > [FolderDetails](https://www.bytescale.com/docs/types/FolderDetails.md) > [FolderSettingsInherited](https://www.bytescale.com/docs/types/FolderSettingsInherited.md) > [StorageLayerInherited](https://www.bytescale.com/docs/types/StorageLayerInherited.md)
