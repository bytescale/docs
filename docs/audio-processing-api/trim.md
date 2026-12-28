> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/audio-processing-api/trim

# Cut a clip from a recording

Share the best half minute, or take out the silence before someone starts to talk.

…/audio/site/example.wav?f=mp3&ts=95&te=130

Original

Result

<a id="start-and-end"></a>

## Set the start and the end

Both are in seconds, counted from the start of the original. Use one of them, or both.

- `ts=95`  
  Everything after 1:35
- `te=130`  
  Everything before 2:10
- `ts=95&te=130`  
  The 35 seconds in between

<a id="past-the-end"></a>

## If the recording is shorter

An end past the last second does no harm: the clip stops where the recording does. A start past the last second is an error.

<a id="play-it"></a>

## Play it on your page

Swap the `?` for a `!`, and end the URL with `a=/audio.mp3`. That gives you the finished file:

```html
<audio
  controls
  src="https://upcdn.io/abc1234/audio/site/example.wav!f=mp3&ts=95&te=130&a=/audio.mp3"
></audio>
```

The first request starts the conversion. Until it’s done, that URL returns a 404 with the progress, so open it once before you publish. The result is then kept, and every later visit plays it straight away.

```
{
  "status": "Running",
  "summary": { "progress": 27 }
}
```

<a id="parameters"></a>

## Parameters

Every value and default is in the audio API reference:

- [ts](https://www.bytescale.com/docs/audio-processing-api/reference.md#ts)
- [te](https://www.bytescale.com/docs/audio-processing-api/reference.md#te)
- [tm](https://www.bytescale.com/docs/audio-processing-api/reference.md#tm)
- [rp](https://www.bytescale.com/docs/audio-processing-api/reference.md#rp)
