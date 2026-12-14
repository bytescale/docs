> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/image-processing-api

Section of: [Image Processing API](https://www.bytescale.com/docs/image-processing-api.md)

## Image Analysis API

Use the Image Analysis API to measure how similar a transformed image is to its source image. Add `an=q` to the same URL as your other Image Processing API parameters.

The response is a JSON object containing a numeric `qualityScore` and a `comparedTo` value:

```json
{
  "qualityScore": 92.7,
  "comparedTo": "LosslessResizedRawImage"
}
```

- `qualityScore` has a maximum score of `100`, which means the transformed image is identical to its comparison image. Lower scores mean less similarity. Very dissimilar images can receive negative scores.
- `comparedTo: "RawImage"` means the transformed image was compared directly with the raw source image.
- `comparedTo: "LosslessResizedRawImage"` means the API matched the lossless reference to the output geometry or downsampled both images for analysis. Matching the geometry prevents intentional changes like resizing and cropping from reducing the score.

When the output exceeds 3,000,000 pixels, the API scales the decoded output and its lossless reference down to the same size within that budget, preserving the aspect ratio. The score reflects the reduced resolution, which can smooth away fine artifacts. This extra resize only applies to the comparison images.

> Quality analysis supports static image outputs with minimum dimensions of 8×8 pixels.

### Analyse an

#### `an=q`

Returns \`{ "qualityScore": number, "comparedTo": "RawImage" | "LosslessResizedRawImage" }\` for the requested image transformation.

The maximum score is `100`, which means the transformed image is identical to its comparison image. Lower scores indicate less similarity.

`comparedTo` is `RawImage` when the raw input can be compared directly. It is `LosslessResizedRawImage` when the API matches the raw image to the output geometry or downsamples both images for analysis.

Supports static outputs of at least `8x8` pixels. If the output exceeds `3,000,000` pixels, the API downscales the decoded output and its lossless reference to the same size within that budget. The score reflects the reduced resolution, which can smooth away fine artifacts.
