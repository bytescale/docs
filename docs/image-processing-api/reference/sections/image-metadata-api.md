> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api/reference

Section of: [Image API reference](https://www.bytescale.com/docs/image-processing-api/reference.md)

<a id="image-metadata-api"></a>

## Image Metadata API

Use the Image Metadata API to extract the dimensions, rotation, mirroring, color profiles, keywords, GPS coordinates, and other EXIF information from an image.

**Instructions:**

1. Replace `raw` with `image` in your image URL.
2. Append `?f=meta` to the URL to return the **input image**'s metadata.
3. The result will be a JSON object (see below).

You can use `?f=meta-out` to return the **output image**'s metadata.

> This can be useful for observing changes to ICC profiles and color spaces made via the Color Management API.

**Example image metadata JSON response:**

```json
{
  "dimensions": {
    "width": 1500,
    "height": 1000
  },
  "rotation": {
    "degrees": 0,
    "mirrorX": false,
    "mirrorY": false
  },
  "size": {
    "exif": 9540,
    "icc": 557168,
    "iptc": 9998,
    "raw": 187636,
    "tiffTagPhotoshop": 0,
    "total": 781291,
    "xmp": 16949
  },
  "exif": {
    "applicationRecordVersion": "\u0000\u0000",
    "colorMode": 3,
    "colorSpace": 1,
    "colorSpaceData": "RGB",
    "createDate": "2022-09-22T14:49:03+01:00",
    "creatorTool": "Adobe Photoshop 23.2 (Macintosh)",
    "documentID": "adobe:docid:photoshop:0a99566f-a60d-744d-9f74-f614130ba392",
    "exifImageHeight": 1000,
    "exifImageWidth": 1500,
    "imageHeight": 3630,
    "imageWidth": 5445,
    "history": [
      {
        "action": "created",
        "instanceID": "xmp.iid:c6cc9587-bde2-41ad-a103-2795a768652e",
        "softwareAgent": "Adobe Photoshop 23.2 (Macintosh)",
        "when": "2022-09-22T14:49:03+01:00"
      },
      {
        "action": "saved",
        "changed": "/",
        "instanceID": "xmp.iid:4f02d905-a8ca-4eae-ad14-cabd90a71105",
        "softwareAgent": "Adobe Photoshop 23.2 (Macintosh)",
        "when": "2022-09-22T14:52:23+01:00"
      }
    ],
    "iccProfile": "Display",
    "instanceID": "xmp.iid:417ea026-b3be-4355-9eb8-a3817710410c",
    "keywords": [
      "bjølsen",
      "oslo",
      "sommer",
      "sushi rose bjølsen"
    ],
    "metadataDate": "2022-09-22T14:52:23+01:00",
    "modifyDate": "2022-09-22T14:52:23.000Z",
    "orientation": 1,
    "originalDocumentID": "xmp.did:c6cc9587-bde2-41ad-a103-2795a768652e",
    "primaryPlatform": "Apple Computer",
    "profileCMMType": "Apple Computer",
    "profileClass": "Monitor",
    "profileConnectionSpace": "XYZ",
    "profileCopyright": "Copyright Apple Inc., 2022",
    "profileCreator": "Apple Computer",
    "profileDateTime": "2022-09-16T07:23:30.000Z",
    "profileDescription": "Display",
    "profileDescriptionML": [
      {
        "country": "US",
        "lang": "en",
        "text": "BenQ PD3220U"
      }
    ],
    "profileFileSignature": "acsp",
    "profileVersion": "2.1.0",
    "renderingIntent": "Relative Colorimetric",
    "resolutionUnit": "inches",
    "software": "Adobe Photoshop 23.2 (Macintosh)",
    "xResolution": 144,
    "yResolution": 144
  }
}
```

> The `size` field contains the image's size in bytes, broken down into its various components:
>
> - The `size.total` field shows the sum of the other fields, and represents the total file size of the image in bytes.
> - The `size.raw` field shows the size of the raw image data.
> - The remaining fields represent the size of the image's metadata components in bytes.
