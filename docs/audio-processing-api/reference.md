> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api/reference

# Audio API reference

Every parameter of the [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md). Add them to a file’s URL after a `?`, with an `&` between them.

<a id="audio-metadata-api"></a>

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

<a id="audio-transcoding-api"></a>

## Audio Transcoding API

Use the Audio Transcoding API to transcode your audio to a specific format.

[Convert to MP3](https://www.bytescale.com/docs/audio-processing-api/convert.md)[Convert to HLS](https://www.bytescale.com/docs/audio-processing-api/stream.md)

<a id="f"></a>

### fOutput Format

Use the `f` parameter to change the output format of the audio:

| Format | Transcoding | Compression | Browser Support |
| --- | --- | --- | --- |
| `f=mp3` | medium | good | all |
| `f=aac` recommended | medium | excellent | all |
| `f=wav-riff` | medium | none | none |
| `f=wav-rf64` | medium | none | none |
| `f=hls-aac` | medium | excellent | requires SDK |

Use `f=html-aac` for a hosted player that shows transcoding progress and plays the resulting AAC audio once it's ready.

`f=mp3`

Converts (transcodes) the audio to MP3 (`.mp3`).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the MP3 file on job completion.

`f=aac`

Converts (transcodes) the audio to AAC (`.aac`).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the AAC file on job completion.

`f=wav-riff`

Converts (transcodes) the audio to lossless Waveform (`.wav`) using the RIFF wave format.

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the WAV file on job completion.

`f=wav-rf64`

Converts (transcodes) the audio to lossless Waveform (`.wav`) using the RF64 wave format (to support output audio larger than 4GB).

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the WAV file on job completion.

`f=hls-aac`

Converts (transcodes) the audio to HLS AAC (`.m3u8`), for streaming.

**Response:** JSON for an asynchronous transcode job. The JSON will contain the URL to the M3U8 file on job completion.

**Browser support:** all browsers (requires an audio player SDK with HLS support, like Video.js)

`f=html-aacDefault`

Returns a webpage with an embedded audio player for AAC. The player uses the first configured rendition and starts playback when the completed artifact is available.

Useful for sharing links to audio files and for previewing/debugging audio transformation parameters.

**Response:** HTML

`f=meta`

Returns metadata for the audio file (duration, codec, etc.).

See the Audio Metadata API docs for more information.

**Response:** JSON (audio metadata)

<a id="audio-compression-api"></a>

## Audio Compression API

Use the Audio Compression API to control the file size of your audio.

[Make it smaller](https://www.bytescale.com/docs/audio-processing-api/compress.md)

<a id="br"></a>

### brBitrate

`br=<int>`

Sets the output audio bitrate (kbps). Lower bitrates compress the audio more, which reduces its file size. Higher bitrates give better quality.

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

Default: 96

<a id="sr"></a>

### srSample Rate

`sr=<number>`

Sets the output audio sample rate, or sampling frequency (kHz).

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

Default: 48

<a id="bit-depth"></a>

### bit-depthWAV Bit Depth

`bit-depth=16``bit-depth=24`

Sets the number of bits per PCM audio sample in RIFF or RF64 WAV output, for 16-bit or 24-bit audio.

<a id="audio-normalization-api"></a>

## Audio Normalization API

Use the Audio Normalization API to control the volume of your video.

[Even out the volume](https://www.bytescale.com/docs/audio-processing-api/normalize.md)

<a id="n"></a>

### nNormalization

`n=true`

Normalizes the volume (perceived loudness) of the audio. Alias for `n=itu-1770-4` (recommended audio normalization algorithm for most use cases).

`n=falseDefault`

Disables audio normalization.

`n=itu-1770-1`

Enables audio normalization, measuring the perceived loudness as the **ungated average** across the entire track in compliance with ATSC A/85.

Suitable for short-form content.

Supports up to 5.1 audio channels.

`n=itu-1770-2`

Enables audio normalization, measuring the perceived loudness as the **gated average** across the entire track, excluding very quiet sections below the gating threshold, in compliance with EBU R128.

Supports up to 5.1 audio channels.

`n=itu-1770-3`

Enables audio normalization, measuring the perceived loudness as the **gated average** using the 1770-2 algorithm, but with an **updated true-peak calculation** for improved peak accuracy.

Supports up to 5.1 audio channels.

`n=itu-1770-4`

Enables audio normalization, measuring the perceived loudness as the **gated average** using the 1770-3 algorithm, with support for **higher channel counts**.

**Recommended audio normalization algorithm for most use cases** (`n=true` is an alias for `n=itu-1770-4`).

<a id="nt"></a>

### ntNormalization Target

`nt=<number>`

Sets the target loudness (perceived loudness) for the output.

Value is expressed in LKFS (Loudness, K-weighted, relative to Full Scale), which is the same as LUFS. Unlike dBFS, which measures peak signal strength, LKFS reflects perceived loudness.

Value must be between -59 and 0.

Default value is -23. When `n=itu-1770-1` is selected, the default changes to -24.

<a id="ng"></a>

### ngNormalization Gate

`ng=<number>`

Sets the minimum signal level (in dBFS) that audio must exceed for normalization to take effect.

Segments above this level are adjusted toward the target loudness (as defined by the `nt` parameter), while quieter segments are left unaltered.

Value must be between -70 and 0.

Default value is -70.

<a id="np"></a>

### npNormalization Peak

`np=<number>`

Sets the maximum signal level (in dBFS) for the output.

Applies a true-peak limiter that automatically reduces gain when audio levels approach this level, preventing digital clipping and preserving the waveform's shape.

Value must be between -8 and 0.

Default value is 0.

<a id="audio-trimming-api"></a>

## Audio Trimming API

Use the Audio Trimming API to remove parts of the audio from the start and/or end.

[Cut a clip](https://www.bytescale.com/docs/audio-processing-api/trim.md)

<a id="ts"></a>

### tsTrim Start

`ts=<number>`

Trims (cuts) the start of the audio: sets its start time, and removes all audio before that point. Use `ts` and `te` together to clip the audio to a shorter duration.

If `s` exceeds the length of the audio, then an error will be returned.

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for audio inputs, decimals will be interpreted as frame numbers, not milliseconds.

<a id="te"></a>

### teTrim End

`te=<number>`

Trims (cuts) the end of the audio: sets its end time, and removes all audio after that point. Use `ts` and `te` together to clip the audio to a shorter duration.

If `te` exceeds the length of the audio, then no error will be returned, and the parameter effectively does nothing.

Supports numbers between `0 - 86399` with up to two decimal places. To provide frame accuracy for audio inputs, decimals will be interpreted as frame numbers, not milliseconds.

<a id="tm"></a>

### tmTrim Mode

`tm=after-repeat`

Applies the trim specified by `ts` and/or `te` after the `rp` parameter is applied.

`tm=before-repeatDefault`

Applies the trim specified by `ts` and/or `te` before the `rp` parameter is applied.

<a id="audio-concatenation-api"></a>

## Audio Concatenation API

Use the Audio Concatenation API to append additional audio files to the primary audio file's timeline.

[Add an outro](https://www.bytescale.com/docs/audio-processing-api/join.md)

<a id="append"></a>

### append

`append=<string>`

Appends the audio from another media file (video or audio file) to the output, to join (concatenate, merge or combine) files.

You can specify this parameter multiple times to append multiple media files.

If you specify `append` multiple times, then the media files will be concatenated in the order of the querystring parameters, with the primary input audio (specified on the URL's file path) playing first.

To use: specify the "file path" attribute of another media file as the query parameter's value.

<a id="rp"></a>

### rpRepeat

`rp=<int>`

Repeats (loops) the audio: sets the number of times to play it.

If this parameter appears after an `append` parameter, then it will repeat the appended audio file only.

If this parameter appears before any `append` parameters, then it will repeat the primary audio file only.

Default: 1
