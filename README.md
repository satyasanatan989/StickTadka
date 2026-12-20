# StickTadka

**Turn a Hinglish or English script into a vertical stick-figure cartoon.** Draw the cast in JavaScript, time the captions, then mix narration, music and sound effects in Python.

[![StickTadka preview of Raju and Golu and the pirate story](preview.gif)](https://github.com/satyasanatan989/StickTadka/releases/latest/download/StickTadka.html)

[**Download the skill**](https://github.com/satyasanatan989/StickTadka/releases/latest/download/stick-figure.skill) · [**Try the offline player**](https://github.com/satyasanatan989/StickTadka/releases/latest/download/StickTadka.html) · [Read the instructions](SKILL.md)

## Watch before installing

Download **StickTadka.html** and open it in a browser. Play either storyboard, drag the timeline or jump between shots. Both silent previews run locally without a model, an API key or an internet connection.

| Story | Language | Timeline | What to edit |
| --- | --- | --- | --- |
| [Raju and Golu](examples/raju-golu) | Hindi / Hinglish | 10 shots · 28 s | [Bilingual lines](examples/raju-golu/lines.json) and [poses](examples/raju-golu/web/shots.js) |
| [The pirate’s eye patch](engine/template) | English | 12 shots · 37 s | [Script](engine/template/script.json) and [camera moves](engine/template/web/shots.js) |

Raju and Golu illustrate compounding with fictional characters. The pirate story explores a theory. Check factual claims before publishing your own version.

## Try this prompt

Import `stick-figure.skill` in an agent that supports skill archives, or extract the ZIP-compatible package and direct your coding agent to the included `SKILL.md`. The skill ID is `stick-figure`. Rendering needs a local environment that can run commands.

> Use stick-figure to make a 25-second Hinglish Short about why popcorn pops. Open with two kernels arguing inside a pan. Show the trapped water turning into steam, then cut to a slow-motion pop. Give me the Roman captions, Devanagari narration and a shot list first. Wait for script approval before generating audio.

The agent edits the script and shot code. Changing the words alone will leave the old animation in place.

## Run from source

Clone the repo and build a portable player with Python 3.10–3.13. Open the resulting `StickTadka.html` file.

```sh
git clone https://github.com/satyasanatan989/StickTadka.git
cd StickTadka
python3 preview.py
```

On Windows use `py preview.py`. The player uses the Python standard library. To make an MP4, the build scripts below use Bash, Node.js 18+, npm, FFmpeg with libx264, curl and Python with venv. On Windows, run the Bash commands inside WSL with the dependencies installed there.

### Export your first reel

Use a fresh copy for each project. The voice setup installs dependencies, Chromium and about 1 GB of speech models. The English template includes a synthetic Kokoro take. The Hindi demo generates a voice locally.

```bash
bash kit/setup.sh --voice
cp -R examples/raju-golu my-hindi-reel
WORKERS=2 bash engine/make_hindi.sh my-hindi-reel kokoro
```

For English, reuse the bundled take or replace it after editing the script.

```bash
cp -R engine/template my-english-reel
WORKERS=2 bash engine/make.sh my-english-reel
# After changing script.json, generate a new take
WORKERS=2 bash engine/make.sh my-english-reel kokoro
```

The final file is `<reel-folder>/<reel-folder>.mp4` at 1080 × 1920 and 30 fps. Set `WORKERS=1` on low-memory machines. If narration changes speed, check the shot boundaries and audio cues before the final export. Hindi caption times are estimates.

### Bring your own voice

For local Hindi narration, install [HinglishVoice MCP](https://github.com/satyasanatan989/hinglishvoice-mcp), download its separate model and create an authorized voice profile called `narrator`. Set `HV_BIN` to the executable path, then run `bash engine/make_hindi.sh my-hindi-reel hinglishvoice`. Use only your own voice or a speaker who has explicitly agreed to cloning. Label synthetic speech when sharing.

ElevenLabs is optional for English. It sends text to an external service and may incur charges. Keep API keys, personal recordings and new voice profiles out of Git.

## Credits

Based on [Artem Novitckii’s animation skills](https://github.com/artemnovitckii/claude-animation-skills). The original [MIT notice](LICENSE) is preserved. Bundled fonts carry their own OFL notices in [kit/fonts](kit/fonts) and the example font folders. Voice models are downloaded separately and have their own terms.
