> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api

# Audio Processing API

Scalable audio REST API to convert, trim, concatenate, optimize, and compress audio files.

```
https://upcdn.io/W142hJk/audio/example.mp3?br=96
```

### 1 Upload your input

Firstly, your audio file must be uploaded **or** accessible to Bytescale:

Use the [Bytescale Dashboard](https://www.bytescale.com/dashboard) to upload a file manually.

Use the [Upload Widget](https://www.bytescale.com/docs/upload-widget.md), [Bytescale SDKs](https://www.bytescale.com/docs/sdks.md) or [Bytescale API](https://www.bytescale.com/docs/upload-api/BasicUpload.md) to upload a file programmatically.

Use our [external storage options](https://www.bytescale.com/docs/storage/sources.md) to process external audio.

### 2 Build your audio URL

Build an audio processing URL:

**2a**

Get the raw URL for your file:

`https://upcdn.io/W142hJk/raw/example.mp3`

**2b**

Replace "raw" with "audio":

`https://upcdn.io/W142hJk/audio/example.mp3`

**2c**

Add querystring parameters to control the output:

`https://upcdn.io/W142hJk/audio/example.mp3?br=96`

### 3 Play your audio

Play your audio by navigating to the [URL from step 2](https://www.bytescale.com/docs/audio-processing-api#url-syntax).

> By default, your audio will be encoded to AAC.
>
> The default HTTP response will be an HTML webpage with an embedded audio player. This is for debug purposes only: developers are expected to override this behavior by specifying an `f` option when embedding audio into their webpages and apps.

## Examples

[Embed Code Read the docs](https://www.bytescale.com/docs/audio-processing-api#embedding-audio)

[MP3 Output Read the docs](https://www.bytescale.com/docs/audio-processing-api#creating-mp3-audio)

[AAC Output Read the docs](https://www.bytescale.com/docs/audio-processing-api#creating-aac-audio)

[WAV Output Read the docs](https://www.bytescale.com/docs/audio-processing-api#creating-wav-audio)

[HLS Output Read the docs](https://www.bytescale.com/docs/audio-processing-api#creating-hls-audio)

[Metadata Read the docs](https://www.bytescale.com/docs/audio-processing-api#extracting-audio-metadata)

### Example #1: Embedding an audio file

Use a publicly accessible `f=aac` URL. Choose player options, then copy the HTML.

#### Transcoding

Wait for transcoding

Starts the player once the file is ready. Turn off for a plain tag if this output is already transcoded.

Show transcode progress

Shows a status message with the percentage while it transcodes.

Smooth Transcode Progress

**Results in more code:** the player estimates transcode progress so the percentage updates more smoothly.

#### Playback

Show player controls

Lets visitors play, pause, and seek with the browser's built-in controls.

Autoplay

Most browsers block audio autoplay until the visitor interacts with the page.

Mute

Starts playback with the sound off.

Loop

Starts playback again from the beginning when it ends.

```html
<div>
<audio data-bytescale-player controls
  data-src="https://upcdn.io/W142hJk/audio/example.mp3?f=aac&amp;a=/audio.aac"></audio>


<script>
(async function () {
  const embed = document.currentScript.parentElement;
  const player = embed.querySelector("[data-bytescale-player]");
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));


  try {
    while (true) {
      const response = await fetch(player.dataset.src, {
        headers: { Range: "bytes=0-0" }
      });
      if (response.ok) {
        response.body?.cancel();
        break;
      }
      // While transcoding, the URL returns 404 with the job's status.
      if (response.status !== 404) throw new Error(`HTTP ${response.status}`);


      const { status, summary } = await response.json();
      // A successful job can still be waiting for the artifact URL to serve bytes.
      if (!["Created","Pending","Running","Rollback","Cancelling","Succeeded"].includes(status)) throw new Error(status);
      await wait(5000);
    }
    player.src = player.dataset.src;
  } catch (error) {
    console.error("Could not prepare the audio.", error);
  }
})();
</script>
</div>
```

### Example #3: Creating MP3 audio

To create an MP3 file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=mp3` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response.

**5**

The result will contain a URL to the MP3 file:

```html
https://upcdn.io/W142hJk/audio/example.mp3?f=mp3
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessFileJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessFileJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.mp3",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=mp3&a=/audio.mp3"
    }
  }
}
```

### Example #4: Creating AAC audio

To create an AAC file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=aac` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response.

**5**

The result will contain a URL to the AAC file:

```html
https://upcdn.io/W142hJk/audio/example.mp3?f=aac
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessFileJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessFileJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.aac",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=aac&a=/audio.aac"
    }
  }
}
```

### Example #2: Creating WAV audio

To create a WAV file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=wav-riff` to the URL.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response.

**5**

The result will contain a URL to the WAV file:

```html
https://upcdn.io/W142hJk/audio/example.mp3?f=wav-riff
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessFileJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessFileJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.wav",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=wav-riff&a=/audio.wav"
    }
  }
}
```

### Example #5: Creating HLS audio with multiple bitrates

To create an HTTP Live Streaming (HLS) file:

**1**

[Upload an input file](https://www.bytescale.com/docs.md) (e.g. an audio or video file) or [create an external file source](https://www.bytescale.com/docs/storage/sources.md).

**2**

Replace `/raw/` with `/audio/` in the file's URL, and then append `?f=hls-aac` to the URL.

**2a**

Add parameters from the [Audio Transcoding API](https://www.bytescale.com/docs/audio-processing-api#audio-transcoding-api) or [Audio Compression API](https://www.bytescale.com/docs/audio-processing-api#audio-compression-api)

**2b**

You can create adaptive bitrate (ABR) audio by specifying multiple groups of bitrate and/or sample rate parameters. The end-user's audio player will automatically switch to the most appropriate variant during playback. By default, a single 96 kbps variant is produced.

**2c**

You can specify up to 10 variants. Each variant's parameters must be adjacent on the querystring. For example: `br=80&sr=24&br=256&sr=48` specifies 2 variants, whereas `br=80&br=256&sr=24&sr=48` specifies 3 variants (which would most likely be a mistake). You can add `next=true` between groups of parameters to forcefully split them into separate variants.

**3**

Navigate to the URL (i.e. request the URL using a simple `GET` request).

**4**

Wait for `status: "Succeeded"` in the JSON response.

**5**

The result will contain a URL to the HTTP Live Streaming (HLS) file:

```html
https://upcdn.io/W142hJk/audio/example.mp3?f=hls-aac&br=80&br=256
```

```json
{
  "jobUrl": "https://api.bytescale.com/v2/accounts/W142hJk/jobs/ProcessFileJob/01H3211XMV1VH829RV697VE3WM",
  "jobDocs": "https://www.bytescale.com/docs/job-api/GetJob",
  "jobId": "01H3211XMV1VH829RV697VE3WM",
  "jobType": "ProcessFileJob",
  "accountId": "W142hJk",
  "created": 1686916626075,
  "lastUpdated": 1686916669389,
  "status": "Succeeded",
  "summary": {
    "result": {
      "type": "Artifact",
      "artifact": "/audio.m3u8",
      "artifactUrl": "https://upcdn.io/W142hJk/audio/example.mp3!f=hls-aac&br=80&br=256&a=/audio.m3u8"
    }
  }
}
```

### Example #6: Extracting audio metadata

The [Audio Metadata API](https://www.bytescale.com/docs/audio-processing-api#audio-metadata-api) allows you to extract the audio file's duration, codec, and more.

To extract an audio file's duration using JavaScript:

```html
<!DOCTYPE html>
<html>
<body>
  <p>Please wait, loading audio metadata...</p>
  <script>
    async function getAudioDuration() {
      const response = await fetch("https://upcdn.io/W142hJk/audio/example.mp4?f=meta");
      const jsonData = await response.json();
      const audioTrack = (jsonData.tracks ?? []).find(x => x.type === "Audio");
      if (audioTrack === undefined) {
        alert("Cannot find audio metadata.")
      }
      else {
        alert(`Duration (seconds): ${audioTrack.duration}`)
      }
    }
    getAudioDuration().then(() => {}, e => alert(`Error: ${e}`))
  </script>
</body>
</html>
```

## Supported Inputs

The Audio Processing API can transcode audio from [video](https://www.bytescale.com/docs/audio-processing-api#supported-video-inputs) and [audio](https://www.bytescale.com/docs/audio-processing-api#supported-audio-inputs) files:

### Supported Input Audio

The Audio Processing API can transcode audio from the following **audio inputs**:

| File Extension(s) | Audio Container | Audio Codecs |
| --- | --- | --- |
| .aac, .mp4, .m4a | MPEG-4 | AAC |
| .aif, .aiff | Audio Interchange File Format (AIFF) | AIFF, PCM |
| .ac3 | Dolby Digital Audio | Dolby Digital (AC3) |
| .eac3 | Dolby Digital Plus | Dolby Digital Plus (EAC3) |
| .mp3 | MPEG-1 Layer 3 | MP3, MPEG Audio |
| .ts, .m2ts | MPEG-2 TS | MPEG Audio, PCM |
| .wav | Waveform Audio File | PCM |
| .fla, .flac | FLAC | FLAC |
| .wma, .asf | Advanced Systems Format (ASF) | WMA, WMA2, WMA Pro |
| .mka | Matroska Audio Container | Opus, FLAC |
| .oga | OGA | Opus, Vorbis, FLAC |
| .dde | Dolby E | Dolby E |
| .amr | Adaptive Multi-Rate (AMR) | AMR-NB, AMR-WB |
| .gsm | GSM Audio | GSM |

### Supported Input Videos

The Audio Processing API can transcode audio from the following **video inputs**:

| File Extension(s) | Video Container | Video Codecs |
| --- | --- | --- |
| .gif | No Container | GIF 87a, GIF 89a |
| .m2v, .mpeg, .mpg | No Container | AVC (H.264), DV/DVCPRO, HEVC (H.265), MPEG-1, MPEG-2 |
| .3g2 | 3G2 | AVC (H.264), H.263, MPEG-4 part 2 |
| .3gp | 3GP | AVC (H.264), H.263, MPEG-4 part 2 |
| .wmv | Advanced Systems Format (ASF) | VC-1 |
| .flv | Adobe Flash | AVC (H.264), Flash 9 File, H.263 |
| .avi | Audio Video Interleave (AVI) | Uncompressed, Canopus HQ, DivX/Xvid, DV/DVCPRO, MJPEG |
| .mxf | Interoperable Master Format (IMF) | Apple ProRes, JPEG 2000 (J2K) |
| .mxf | Material Exchange Format (MXF) | Uncompressed, AVC (H.264), AVC Intra 50/100, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DV25, DV50, DVCPro HD, JPEG 2000 (J2K), MPEG-2, Panasonic P2, SonyXDCam, SonyXDCam MPEG-4 Proxy, VC-3 |
| .mkv | Matroska | AVC (H.264), MPEG-2, MPEG-4 part 2, PCM, VC-1 |
| .mpg, .mpeg, .m2p, .ps | MPEG Program Streams (MPEG-PS) | MPEG-2 |
| .m2t, .ts, .tsv | MPEG Transport Streams (MPEG-TS) | AVC (H.264), HEVC (H.265), MPEG-2, VC-1 |
| .dat, .m1v, .mpeg, .mpg, .mpv | MPEG-1 System Streams | MPEG-1, MPEG-2 |
| .mp4, .mpeg4 | MPEG-4 | Uncompressed, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000, MPEG-2, MPEG-4 part 2, VC-1 |
| .mov, .qt | QuickTime | Uncompressed, Apple ProRes (4444, 4444 XQ, 422, 422 HQ, LT, Proxy), DV/DVCPRO, DivX/Xvid, H.261, H.262, H.263, AVC (H.264), AVC Intra 50/100, HEVC (H.265), JPEG 2000 (J2K), MJPEG, MPEG-2, MPEG-4 part 2, QuickTime Animation (RLE) |
| .webm | WebM | VP8, VP9 |

> Some codec profiles are not supported by Bytescale. It is worth noting that AVC (H.264) High 4:4:4 Predictive is currently not supported. We aim to provide a full list of supported profiles in the near future.

## Audio Metadata API

Use the Audio Metadata API to extract the duration, codec, and other information from an audio file.

**Instructions:**

1. Replace `raw` with `audio` in your audio URL.
2. Append `?f=meta` to the URL.
3. The result will be a JSON payload describing the audio's tracks (see below).

**Example audio metadata JSON response:**

```json
{
  "tracks": [
    {
      "bitRate": 159980,
      "bitRateMode": "VBR",
      "channels": 2,
      "codec": "AAC",
      "codecId": "mp4a-40-2",
      "frameCount": 35875,
      "frameRate": 46.875,
      "samplingRate": 48000,
      "title": "Stereo",
      "type": "Audio"
    }
  ]
}
```

## Audio Transcoding API

Use the Audio Transcoding API to transcode your audio to a specific format.

### Output Format f

Use the `f` parameter to change the output format of the audio:

| Format | Transcoding | Compression | Browser Support |
| --- | --- | --- | --- |
| `f=mp3` | medium | good | all |
| `f=aac` recommended | medium | excellent | all |
| `f=wav-riff` | medium | none | none |
| `f=wav-rf64` | medium | none | none |
| `f=hls-aac` | medium | excellent | requires SDK |

Use `f=html-aac` for a hosted player that shows transcoding progress and plays the resulting AAC audio once it's ready.

#### `f=mp3`

Transcodes the audio to MP3 (`.mp3`).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the MP3 file on job completion.

#### `f=aac`

Transcodes the audio to AAC (`.aac`).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the AAC file on job completion.

#### `f=wav-riff`

Transcodes the audio to Waveform (`.wav`) using the RIFF wave format.

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the WAV file on job completion.

#### `f=wav-rf64`

Transcodes the audio to Waveform (`.wav`) using the RF64 wave format (to support output audio larger than 4GB).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the WAV file on job completion.

#### `f=hls-aac`

Transcodes the audio to HLS AAC (`.m3u8`).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the M3U8 file on job completion.

**Browser support:** all browsers (requires an audio player SDK with HLS support, like Video.js)

#### `f=html-aac`

Returns a webpage with an embedded audio player that's configured to play the requested audio in AAC.

Useful for sharing links to audio files and for previewing/debugging audio transformation parameters.

**Response:** HTML

**This is the default value.**

#### `f=meta`

Returns metadata for the audio file (duration, codec, etc.).

See the Audio Metadata API docs for more information.

**Response:** JSON (audio metadata)

## Audio Compression API

Use the Audio Compression API to control the file size of your audio.

### Bitrate br

#### `br=<int>`

Sets the output audio bitrate (kbps).

Supported values for `f=aac`, `f=hls-aac` and `f=html-aac`:

- `16`

- `20`

- `24`

- `28`

- `32`

- `40`

- `48`

- `56`

- `64`

- `80`

- `96`

- `112`

- `128`

- `160`

- `192`

- `224`

- `256`

- `288`

- `320`

- `384`

- `448`

- `512`

- `576`

Supported values for `f=mp3`:

- `16`

- `24`

- `32`

- `40`

- `48`

- `56`

- `64`

- `72`

- `80`

- `88`

- `96`

- `104`

- `112`

- `120`

- `128`

- `136`

- `144`

- `152`

- `160`

- `168`

- `176`

- `184`

- `192`

- `200`

- `208`

- `216`

- `224`

- `232`

- `240`

- `248`

- `256`

- `264`

- `272`

- `280`

- `288`

- `296`

Not applicable to `f=wav` (Waveform audio files do not have a bitrate).

*Default:* `96`

### Sample Rate sr

#### `sr=<number>`

Sets the output audio sample rate (kHz).

Supported values for `f=aac`, `f=hls-aac` and `f=html-aac`:

- `8`

- `12`

- `16`

- `22.05`

- `24`

- `32`

- `44.1`

- `48`

- `88.2`

- `96`

Supported values for `f=mp3`:

- `22.05`

- `32`

- `44.1`

- `48`

Supported values for `f=wav`:

- `8`

- `16`

- `22.05`

- `24`

- `32`

- `44.1`

- `48`

- `88.2`

- `96`

- `192`

**Note:** the sample rate will be automatically adjusted if the provided value is unsupported by the requested bitrate for the requested audio format (for example, AAC only supports sample rates between 32kHz - 48kHz when a bitrate of 96kbps is used).

*Default:* `48`

## Audio Normalization API

Use the Audio Normalization API to control the volume of your video.

### Normalization n

#### `n=true`

Alias for `n=itu-1770-4` (recommended audio normalization algorithm for most use cases).

#### `n=false`

Disables audio normalization.

**This is the default value.**

#### `n=itu-1770-1`

Enables audio normalization, measuring the perceived loudness as the **ungated average** across the entire track in compliance with ATSC A/85.

Suitable for short-form content.

Supports up to 5.1 audio channels.

#### `n=itu-1770-2`

Enables audio normalization, measuring the perceived loudness as the **gated average** across the entire track, excluding very quiet sections below the gating threshold, in compliance with EBU R128.

Supports up to 5.1 audio channels.

#### `n=itu-1770-3`

Enables audio normalization, measuring the perceived loudness as the **gated average** using the 1770-2 algorithm, but with an **updated true-peak calculation** for improved peak accuracy.

Supports up to 5.1 audio channels.

#### `n=itu-1770-4`

Enables audio normalization, measuring the perceived loudness as the **gated average** using the 1770-3 algorithm, with support for **higher channel counts**.

**Recommended audio normalization algorithm for most use cases** (`n=true` is an alias for `n=itu-1770-4`).

### Normalization Target nt

#### `nt=<number>`

Sets the target perceived loudness for the output.

Value is expressed in LKFS (Loudness, K-weighted, relative to Full Scale). Unlike dBFS, which measures peak signal strength, LKFS reflects perceived loudness.

Value must be between -59 and 0.

Default value is -23. When `n=itu-1770-1` is selected, the default changes to -24.

### Normalization Gate ng

#### `ng=<number>`

Sets the minimum signal level (in dBFS) that audio must exceed for normalization to take effect.

Segments above this level are adjusted toward the target loudness (as defined by the `nt` parameter), while quieter segments are left unaltered.

Value must be between -70 and 0.

Default value is -70.

### Normalization Peak np

#### `np=<number>`

Sets the maximum signal level (in dBFS) for the output.

Applies a true-peak limiter that automatically reduces gain when audio levels approach this level, preventing digital clipping and preserving the waveform's shape.

Value must be between -8 and 0.

Default value is 0.

## Audio Trimming API

Use the Audio Trimming API to remove parts of the audio from the start and/or end.

### Trim Start ts

#### `ts=<number>`

Sets the start position of audio, and removes all audio before that point.

If `s` exceeds the length of the audio, then an error will be returned.

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for audio inputs, decimals will be interpreted as frame numbers, not milliseconds.

### Trim End te

#### `te=<number>`

Sets the end position of audio, and removes all audio after that point.

If `te` exceeds the length of the audio, then no error will be returned, and the parameter effectively does nothing.

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for audio inputs, decimals will be interpreted as frame numbers, not milliseconds.

### Trim Mode tm

#### `tm=after-repeat`

Applies the trim specified by `ts` and/or `te` after the `rp` parameter is applied.

#### `tm=before-repeat`

Applies the trim specified by `ts` and/or `te` before the `rp` parameter is applied.

**This is the default value.**

## Audio Concatenation API

Use the Audio Concatenation API to append additional audio files to the primary audio file's timeline.

### Append append

#### `append=<string>`

Appends the audio from another media file (video or audio file) to the output.

You can specify this parameter multiple times to append multiple media files.

If you specify `append` multiple times, then the media files will be concatenated in the order of the querystring parameters, with the primary input audio (specified on the URL's file path) playing first.

To use: specify the "file path" attribute of another media file as the query parameter's value.

### Repeat rp

#### `rp=<int>`

Number of times to play the audio file.

If this parameter appears after an `append` parameter, then it will repeat the appended audio file only.

If this parameter appears before any `append` parameters, then it will repeat the primary audio file only.

*Default:* `1`

## Audio pricing

The Audio Processing API is available on all Bytescale Plans.

### Audio price list

Your processing quota (see [pricing](https://www.bytescale.com/pricing)) is consumed by the output audio file's duration multiplied by a "processing multiplier": the codec of your output audio file determines the "processing multiplier" that will be used.

Audio files can be played an unlimited number of times.

Your processing quota will only be deducted once per URL: for the very first request to the URL.

There is a minimum billable duration of 10 seconds per audio file.

> **Audio billing example:**
>
> A 60-second audio file encoded to AAC would consume 45 seconds (60 × 0.75) from your monthly processing quota.
>
> If the audio file is initially played in January 2026, and is then played 100k times for the following 2 years, then you would be billed 45 seconds in January 2026 and 0 seconds in all the following months. (This assumes you never clear your [permanent cache](https://www.bytescale.com/docs/cdn/permanent-cache.md)).

| Codec | Processing Multiplier |
| --- | --- |
| AAC | 0.75 |
| MP3 | 0.75 |
| WAV | 1.15 |

### HLS audio pricing

When using `f=hls-aac`, your processing quota is consumed per HLS variant.

The default behavior for HLS outputs is to produce one HLS AAC variant.

You can change this behavior using the querystring parameters documented on this page.

> **Real-time HLS pricing** Deprecated
>
> For existing `f=hls-aac-rt` URLs, each real-time variant (`rt=true` or `rt=auto`) adds 10 seconds to its billable duration.
>
> Given an input audio file of 60 seconds and the querystring `?f=hls-aac-rt&br=64&br=128&br=256&rt=false`, you would be billed:
>
> - 3×60 seconds for 3× HLS variants (`br=64&br=128&br=256`).
> - 2×10 seconds for 2× HLS variants using real-time transcoding.
>
>   - The first two variants on the querystring (`br=64&br=128`) do not specify `rt` parameters, so will default to `rt=auto`.
>   - Per the pricing above, real-time variants incur an additional 10 seconds of billable duration.
> - 200 seconds total billed duration: 3×60 + 2×10
