> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/migrations/uploadcare

Section of: [Migrate from Uploadcare to Bytescale](https://www.bytescale.com/docs/migrations/uploadcare.md)

<a id="audio"></a>

## Audio transformations

Uploadcare has no audio operations. The only audio processing it offers is a change of format, through the same REST conversion job it uses for documents, with a path such as `:uuid/document/-/format/mp3/`.

Bytescale has an Audio Processing API, so use an `/audio/` URL. It accepts video files too, which is how you extract the audio track from a video.

A Bytescale `/audio/` URL returns JSON that describes the transcoding job. To get the audio itself, add the `a` parameter to the same URL, for example `&a=/audio.mp3`. That URL returns 404 with the job's status until the audio is ready, then it returns the audio, so you can use it as the address of the audio in your app.

For every parameter and its accepted values, see the [Audio Processing API](https://www.bytescale.com/docs/audio-processing-api.md).

<a id="audio-format"></a>

### Output format

| Uploadcare | Bytescale | Notes |
| --- | --- | --- |
| `:uuid/document/-/format/mp3/` | `/audio/`<br>`f=mp3` | MP3. Always set `f`: without it, an `/audio/` URL returns a web page with an audio player. |
| `:uuid/document/-/format/aac/` | `f=aac` | AAC. |
| `:uuid/document/-/format/wav/` | `f=wav-riff` | WAV. Use `f=wav-rf64` for output larger than 4 GB. |

Example

Convert to MP3

Uploadcare `https://YOUR_SUBDOMAIN.ucarecd.net/AUDIO_UUID/document/-/format/mp3/`

Bytescale `https://upcdn.io/W142hJk/audio/example.wav?f=mp3`
