> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/filestack

Section of: [Migrate from Filestack to Bytescale](https://www.bytescale.com/docs/migrations/filestack.md)

<a id="unsupported-transformations"></a>

## Differences from Filestack

The reference above gives a Bytescale equivalent for 125 Filestack parameters and values. This section covers the rest: the transformations that work differently on Bytescale, and the ones it has no equivalent for.

You do not need to read it all. Put your URLs through the [translator](https://www.bytescale.com/docs/migrations/filestack/sections/translate-a-url.md): it marks every part that is not an exact match, and says what differs.

<a id="workarounds"></a>

### Transformations with a workaround

Bytescale currently has no matching parameter for these, but you can get the same or a similar result another way.

<a id="workarounds-images"></a>

#### Images

| Filestack | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `compress`<br>`output=compress:true` | `q=<int>`<br>`c=<int>` | Recompresses JPEG and PNG files to make them smaller.<br><br>Bytescale currently has no separate compression task, because every image it returns is encoded afresh. Lower `q` to make files smaller. For PNG, WebP and GIF, raise `c` (1 to 100) to spend more time finding a smaller file at the same quality. |
| `resize=align:faces`<br>`smart_crop=mode:face`<br>`smart_crop=mode:object`<br>`crop_faces` | `w=<int>&h=<int>&fit=crop&crop=smart` | Crops around detected faces, or around a named object.<br><br>Bytescale currently has no face or object detection. `crop=smart` keeps the area with the most detail, color and skin tone, which often keeps faces in the frame, but it cannot choose a particular face or object. |
| `sepia=tone:<0-100>` | `tint=%23704214` | Applies a sepia tone.<br><br>`tint` recolors the image with one color while keeping its light and dark areas, so a brown such as `#704214` gives a sepia look. There is no strength setting: choose a different brown to change the tone. |
| `collage` | `extend-right=<int>&image=<path>&layer-w=<int>&layer-h=<int>&gravity=right` | Arranges the image and a list of other images into a grid.<br><br>Bytescale does not lay images out for you, but you can build a fixed layout. Resize the first image, add space beside or below it with `extend-right` or `extend-bottom`, then place each further image as a layer with `layer-w`, `layer-h` and either `gravity` or `layer-x` and `layer-y`. Repeat `image` and its layer parameters once per image. |
| `upscale` | `w=<int>&h=<int>` | Enlarges the image with a machine-learning model.<br><br>Bytescale enlarges images by resampling them, which does not add detail. It is fine for modest enlargements, but not a replacement for an upscaling model. |

<a id="workarounds-video"></a>

#### Video

| Filestack | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `video_convert=aspect_mode:letterbox`<br>`video_convert=aspect_mode:pad` | `w=<int>&h=<int>&fit=max` | Keeps the aspect ratio and adds black bars to fill the frame.<br><br>Bytescale does not add bars to a video. `fit=max` returns the video at its own aspect ratio, as large as fits inside the width and height. Video players add the bars themselves when the video is narrower or shorter than the player. |
| `video_convert=preset:dash.variant`<br>`video_convert=preset:dash.variant.audio`<br>`video_convert=preset:dash.variant.playlist` | `f=hls-h264` | Creates an MPEG-DASH stream.<br><br>Bytescale streams with HLS, not DASH. HLS plays natively in Safari and in every other browser through a player library such as Video.js. |
| `video_convert=preset:ogg` | `f=webm-vp9` | Transcodes to Ogg video.<br><br>Bytescale does not write Ogg. WebM is the open format it supports, and browsers that play Ogg also play WebM. |
| `video_convert=force:true` | `v=<int>` | Runs the conversion again instead of returning the stored result.<br><br>Add a `v` parameter, or change its value, to make Bytescale treat the URL as new and process it again. Use `cache=false` only for testing. |

<a id="workarounds-audio"></a>

#### Audio

| Filestack | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `video_convert=preset:m4a` | `f=aac` | Transcodes to AAC audio in an M4A file.<br><br>Bytescale returns AAC as an `.aac` file rather than inside an M4A container. The audio is encoded the same way. |

<a id="workarounds-other"></a>

#### Documents and other files

| Filestack | Closest in Bytescale | What to do, and what differs |
| --- | --- | --- |
| `doc_to_images` | `f=png&page=<int>` | Converts every page of a document to an image and returns a list of their URLs.<br><br>For PDFs, request each page as its own `/image/` URL, with `page` counting from 0. Bytescale does not return the list of pages for you, and it cannot convert Office documents. |
| `store` |  | Saves the result of the transformation as a new file and returns its details.<br><br>Not available as a URL. Send the same parameters to the ProcessFileAndSave operation of the Bytescale API, which saves the result to a file path in your account. |

<a id="no-equivalent"></a>

### Transformations with no equivalent

Bytescale cannot reproduce these. If your app depends on one, apply it before uploading the file, or keep serving those files from Filestack.

<a id="no-equivalent-images"></a>

#### Images

| Filestack | What it does |
| --- | --- |
| `enhance`<br>`enhance=preset:<name>` | Automatic photo correction, including the `vivid`, `beautify`, `fix_dark`, `fix_noise`, `fix_tint`, `outdoor` and `fireworks` presets. |
| `redeye` | Removes red-eye. |
| `detect_faces`<br>`pixelate_faces`<br>`blur_faces` | Outlines, pixelates or blurs the faces found in the image, or returns their positions as JSON. |
| `partial_pixelate`<br>`partial_blur` | Pixelates or blurs chosen rectangles or ovals inside the image. |
| `oil_paint` | Applies an oil-painting effect. |
| `polaroid`<br>`torn_edges`<br>`shadow` | Frames the image like a Polaroid print, tears its edges, or adds a drop shadow. |
| `rounded_corners=blur:<0-20>` | Blurs the rounded edges. |
| `animate` | Combines a list of images into an animated GIF. |
| `ascii` | Turns the image into an HTML page of ASCII art. |
| `output=format:svg`<br>`output=format:bmp` | SVG and BMP output. Bytescale accepts SVG and BMP as input. |
| `output=quality:input` | Keeps the quality setting of the original file. |
| `compress=metadata:true`<br>`pjpg=metadata:true` | Keeps the image's embedded metadata. Bytescale always removes EXIF, XMP and IPTC metadata. Only the ICC profile can be kept, with `icc=keep`. |
| `smart_crop=fill_color:<color>`<br>`smart_crop=coords:true` | The fill color of a smart crop, and returning the chosen crop rectangle as JSON. |

<a id="no-equivalent-video"></a>

#### Video

| Filestack | What it does |
| --- | --- |
| `video_convert=preset:mpegps`<br>`video_convert=preset:mpegts.mpeg2`<br>`video_convert=preset:mpegts.h264`<br>`video_convert=preset:xdcam`<br>`video_convert=preset:prores422`<br>`video_convert=preset:avc.intra`<br>`video_convert=preset:imx` | Broadcast and editing formats. Bytescale writes MP4, WebM and HLS. |
| `video_convert=aspect_mode:center` | Centers the video in the frame without scaling it. |
| `video_convert=watermark_url:<url>`<br>`video_watermark` | Overlays an image or text on the video. |
| `video_subtitles`<br>`video_progress_bar` | Burns subtitles or a progress bar into the video. |
| `video_crop`<br>`video_auto_crop`<br>`video_delogo` | Crops the video to a chosen rectangle, removes black bars, or removes a logo. Bytescale crops video only as part of resizing, with `fit=crop`. |
| `video_boomerang`<br>`video_reverse`<br>`video_speed` | Plays the video forwards then backwards, backwards, or at a different speed. |
| `video_blur`<br>`video_noise`<br>`video_contrast`<br>`video_brightness`<br>`video_saturation`<br>`video_grayscale`<br>`video_vignette`<br>`video_vintage`<br>`video_fadein` | Visual effects and color adjustments. |
| `video_deshake` | Stabilizes shaky video. |
| `video_ambient_fill` | Pads the video to a new size with a blurred copy of itself. |
| `video_convert=segment_time:<seconds>`<br>`video_convert=dash_profile:<type>` | The length of each streaming segment, and the DASH streaming type. |
| `video_convert=extname:<ext>`<br>`video_convert=filename:<name>`<br>`video_convert=title:<text>` | The file extension, file name and title of the output file. |

<a id="no-equivalent-audio"></a>

#### Audio

| Filestack | What it does |
| --- | --- |
| `video_convert=preset:oga`<br>`video_convert=preset:vorbis`<br>`video_convert=audio_codec:libvorbis` | Ogg Vorbis audio. Bytescale writes MP3, AAC, WAV and HLS. |
| `video_convert=audio_codec:mp2`<br>`video_convert=audio_codec:ac3`<br>`video_convert=audio_codec:eac3`<br>`video_convert=audio_codec:dib_ac3` | MP2 and Dolby Digital audio. |
| `video_convert=audio_channels:<1-12>` | Sets the number of audio channels, for example to mix down to mono. |

<a id="no-equivalent-other"></a>

#### Documents and other files

| Filestack | What it does |
| --- | --- |
| `output=format:pdf`<br>`output=format:docx`<br>`output=format:xlsx`<br>`output=format:pptx`<br>`output=format:html`<br>`output=format:txt` | Converts documents between formats, including the `doc`, `odt`, `xls`, `ods`, `ppt` and `odp` formats and the `pageformat`, `pageorientation` and `engine` options. Bytescale only converts PDFs to images. |
| `pdfinfo`<br>`output=docinfo:true` | Returns details of a PDF or document as JSON, such as its page count. |
| `pdfcreate`<br>`pdfconvert` | Merges files into one PDF, or changes a PDF's page size, orientation and pages. |
| `preview`<br>`slide` | Shows the file in Filestack's document viewer or slide viewer. |
| `urlscreenshot` | Takes a screenshot of a web page. |
| `qr` | Generates a QR code for the file's URL. |
| `minify_css`<br>`minify_js` | Minifies CSS and JavaScript files. |
| `tags`<br>`sfw`<br>`caption`<br>`ocr`<br>`doc_detection`<br>`image_sentiment`<br>`text_sentiment`<br>`copyright` | Filestack Intelligence tasks, which return labels, safety checks, captions, recognized text and similar analysis as JSON. |
| `fallback` | Returns another file when the source is missing or the transformation fails. |
| `content=filename:"<name>"` | Sets the file name without `type:attachment`, for a file the browser displays. Bytescale's `download-name` also makes the browser download the file. |
| `output=secure:true` | Strips unsafe tags from HTML and SVG output. |
| `debug` | Returns a diagnosis of the task chain instead of the result. |
