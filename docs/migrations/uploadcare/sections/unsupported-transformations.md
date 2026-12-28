> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="unsupported-transformations"></a>

## Differences from Uploadcare

The reference above gives a Bytescale equivalent for 112 Uploadcare parameters and values. This section covers the rest: the transformations that work differently on Bytescale, and the ones it has no equivalent for.

You do not need to read it all. Put your URLs through the [translator](https://www.bytescale.com/docs/migrations/uploadcare/sections/translate-a-url.md): it marks every part that is not an exact match, and says what differs.

<a id="workarounds"></a>

### Transformations with a workaround

Bytescale currently has no matching parameter for these, but you can get the same or a similar result another way.

<a id="workarounds-images"></a>

#### Images

| Uploadcare | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `-/crop/face/`<br>`-/scale_crop/<width>x<height>/smart_faces/`<br>`-/scale_crop/<width>x<height>/smart_objects/` | `w=<int>&h=<int>&fit=crop&crop=smart` | Crops to the largest face, or around detected faces or objects.<br><br>Bytescale currently has no face or object detection. `crop=smart` keeps the area with the most detail, color and skin tone, which often keeps faces in the frame, but it cannot choose a particular face or object. |
| `-/stretch/fill/` | `extend=<int>&extend-color=<color>` | Places the image in a larger box filled with the `setfill` color, instead of enlarging it. A `crop` that is larger than the image does the same.<br><br>Bytescale cannot pad an image out to a given size, but it can add a fixed number of pixels to each side with `extend`, or with `extend-top`, `extend-right`, `extend-bottom` and `extend-left`. Work out the number of pixels from the size of the image. |
| `-/contrast/<-100..500>/` | `contrast=<int>` | Adjusts the contrast of an image.<br><br>Start with the same value in `contrast` and compare the results. Bytescale uses a linear curve and accepts -100 to 100. |
| `-/gamma/<amount>/` | `gamma=<int>` | Adjusts the brightness of the midtones.<br><br>Subtract 100 from the Uploadcare level and keep the result within -50 to 150. For example, `-/gamma/150/` becomes `gamma=50`. |
| `-/exposure/<-500..500>/` | `brightness=<int>` | Adjusts the exposure of the image.<br><br>`brightness` multiplies every pixel, which is close to a change of exposure. It runs from -100 to 100, where 0 leaves the image unchanged, and its scale is not Uploadcare's, so adjust it by eye. |
| `-/blur/<strength>/<negative amount>/` | `sharpen=<int>` | A blur with a negative amount is an unsharp mask, which sharpens the image.<br><br>Use `sharpen`. A blur with a positive amount below 100, which mixes the blurred image with the original, has no equivalent. |

<a id="workarounds-video"></a>

#### Video

| Uploadcare | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `-/size/<width>x<height>/add_padding/` | `w=<int>&h=<int>&fit=shrink` | Keeps the aspect ratio and adds black bars to fill the frame.<br><br>Bytescale does not add bars to a video. `fit=shrink` returns the video at its own aspect ratio, as large as fits inside the width and height. Video players add the bars themselves when the video is narrower or shorter than the player. |
| `-/format/ogg/` | `f=webm-vp9` | Transcodes to Ogg with Theora. Uploadcare has deprecated it.<br><br>Bytescale does not write Ogg. WebM is the open format it supports, and browsers that play Ogg also play WebM. |
| `-/thumbs~50/` | `t=<seconds>` | Makes up to 50 thumbnails in one job.<br><br>Bytescale's batch mode makes up to 10 per request. For more, request one `/image/` URL per thumbnail, each with its own `t`. |

<a id="workarounds-other"></a>

#### Documents and other files

| Uploadcare | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `:group_uuid/nth/<i>/` |  | Returns one file of a file group, by its position in the group.<br><br>Bytescale currently has no file groups. Store the file paths of the files that belong together, and request each by its own URL. |

<a id="no-equivalent"></a>

### Transformations with no equivalent

Bytescale cannot reproduce these. If your app depends on one, apply it before uploading the file, or keep serving those files from Uploadcare.

<a id="no-equivalent-images"></a>

#### Images

| Uploadcare | What it does |
| --- | --- |
| `-/smart_resize/<width>x<height>/` | Resizes to a new aspect ratio while keeping faces and objects in proportion. |
| `-/zoom_objects/<zoom>/` | Enlarges the main object within the image. |
| `-/strip_meta/none/`<br>`-/strip_meta/sensitive/` | Keeps the image's EXIF metadata, with or without its location. Bytescale always removes it. |
| `-/max_icc_size/<kilobytes>/` | Sets the size above which an ICC profile is discarded instead of embedded. |
| `-/vibrance/`<br>`-/warmth/` | Vibrance and color temperature adjustments. |
| `-/enhance/<strength>/` | Automatic levels, contrast and saturation. |
| `-/filter/<name>/<amount>/` | Uploadcare's 40 named photo filters. |
| `-/blur_region/<width>x<height>/<x>,<y>/`<br>`-/blur_region/faces/` | Blurs a rectangle of the image, or the faces found in it. |
| `-/text_box/<mode>/<color>/<padding>/<radius>/` | Draws a colored background behind text. |
| `-/main_colors/<n>/`<br>`:uuid/detect_faces/` | Returns the image's dominant colors, or the positions of the faces in it, as JSON. |

<a id="no-equivalent-video"></a>

#### Video

| Uploadcare | What it does |
| --- | --- |
| `:uuid/gif2video/-/crop/`<br>`:uuid/gif2video/-/scale_crop/<width>x<height>/<x>p,<y>p/` | Crops an animated image to a rectangle or a percentage position while converting it to video. Bytescale crops video only as part of resizing, with `fit=crop` and the nine `crop` positions. |

<a id="no-equivalent-audio"></a>

#### Audio

| Uploadcare | What it does |
| --- | --- |
| `:uuid/document/-/format/flac/`<br>`:uuid/document/-/format/ogg/`<br>`:uuid/document/-/format/ac3/` | FLAC, Ogg and AC-3 audio. Bytescale writes MP3, AAC, WAV and HLS. |

<a id="no-equivalent-antivirus"></a>

#### Antivirus

| Uploadcare | What it does |
| --- | --- |
| `params.purge_infected` | Deletes the file automatically when it is infected. On Bytescale, read the report and delete the file yourself. |

<a id="no-equivalent-other"></a>

#### Documents and other files

| Uploadcare | What it does |
| --- | --- |
| `:uuid/document/-/format/<target>/` | Converts documents, spreadsheets, presentations, eBooks, CAD drawings and archives between formats, through a REST job. Bytescale only converts PDFs to images. |
| `addons/remove_bg/execute/`<br>`addons/aws_rekognition_detect_labels/execute/`<br>`addons/aws_rekognition_detect_moderation_labels/execute/` | Background removal, object recognition and content moderation. These are REST add-ons on Uploadcare, not URL operations. |
