---
name: stick-figure
description: Makes code-animated stick-figure explainer reels (9:16, 20 to 45 s) with a bright cartoon world, stick people with big white heads, whip transitions, 1-2 word captions, music and SFX, all drawn and synthesised in code. Hindi/Hinglish voiceovers come from HinglishVoice (cloned voice) by default. Use when the user asks for a stickman / stick-figure reel, Short or cartoon explainer.
license: MIT (based on github.com/artemnovitckii/claude-animation-skills)
---

# Stick-figure reels

A reel is one folder with a script, a voiceover, a shot list in JavaScript and a sound mix in Python. Everything is drawn in code; no stock footage or copyrighted audio.

Two finished examples come with the skill:
- `engine/template`: an English 37 s reel about pirate eye patches (word timings from the Parakeet aligner).
- `examples/raju-golu`: a Hindi 28 s reel, "the 1% rule" (Raju reads one page a day, Golu scrolls one extra hour; 37x vs 0.03 after 365 days). Start Hindi reels from this one.

## Folder layout
```
SKILL.md
engine/make.sh            English build (Kokoro or ElevenLabs voice + Parakeet word alignment)
engine/make_hindi.sh      Hindi/Hinglish build (HinglishVoice or Kokoro Hindi, word times spread per line)
engine/tools/tts_hindi.py Hindi voiceover + web/words.js from lines.json
engine/tools/render.js    stills / segments / full video through headless Chrome
engine/template/          English example reel (web/lib.js, chars.js, env.js, shots.js, main.js, audio.py)
examples/raju-golu/       Hindi example reel (lines.json, audio.py, web/shots.js ...)
kit/                      setup.sh, fonts, node package list
```

## One-time setup
```bash
SKILL_DIR="<base directory of this skill>"; KIT="$SKILL_DIR/kit"
bash "$KIT/setup.sh"            # Node packages (Playwright, three.js), GSAP
bash "$KIT/setup.sh" --voice    # optional: Kokoro + Parakeet models (~1 GB) for English or the free Hindi fallback
```
- Needs ffmpeg, Node 18+ and Python 3.10 to 3.13.
- If Playwright cannot download its Chromium, point it at an installed Chrome: `export CHROME=/usr/bin/google-chrome` (Windows: the path to chrome.exe).

### Voice: HinglishVoice (default for Hindi/Hinglish)
The user's voiceovers come from **HinglishVoice** (https://github.com/satyasanatan989/hinglishvoice-mcp). It reads Roman Hinglish, converts it to Devanagari with an editable dictionary, and speaks it with a cloned voice (Chatterbox Multilingual ONNX, offline).
1. Windows: extract the release ZIP, run `hinglishvoice.exe`, choose **Download model** (1.56 GB) and import the user's own voice (WAV or Voicebox ZIP) as profile `narrator`. Only the user's voice or one they have permission to clone.
2. Point the tools at it: `export HV_BIN="/path/to/hinglishvoice"` (Windows: `...\hinglishvoice.exe`).
3. Check pronunciation before rendering: `"$HV_BIN" preview "Har bite ke peeche ek code hai."`. Fix a misread word by putting your own Devanagari in the second column of `lines.json`.
4. It is slow on CPU (about 25 s of compute per second of speech in a Linux test), so render once, after the script is final.
- If HinglishVoice is not available (no model, no voice profile, or the model host is blocked), fall back to `tts_hindi.py kokoro` (free Kokoro Hindi voice `hm_omega`; needs the Devanagari column) and tell the user it is the fallback voice.

## Steps
1. **Hook first.** Check the user's recent numbers if available. Viewers decide in the first 1-2 seconds: the first frame must already show the conflict (both characters, a number, a question), never an empty scene.
2. **Script.** 20 to 30 s (about 60 to 80 Hindi words): hook, the turn ("par"), two concrete examples, one mechanism shot, a payoff with a number, a comment prompt. One idea per sentence. Show it to the user before rendering the voice. Check every fact or number.
3. **Folder.** `cp -r "$SKILL_DIR/examples/raju-golu" <reel>` (Hindi) or `"$SKILL_DIR/engine/template"` (English). Delete `audio/`, `seg/`, old mp4s.
4. **lines.json.** A list of `["roman hinglish line", "देवनागरी line or empty"]`. The Roman text becomes the captions; HinglishVoice reads the Roman text (or the Devanagari if you filled it).
5. **Voice + timings.** In the reel folder: `python3 "$SKILL_DIR/engine/tools/tts_hindi.py" hinglishvoice narrator`. It writes `audio/vo.wav`, `audio/lines.json` (start and length of each line) and `web/words.js`. Word times are spread over each line by word length, so captions can be a few frames off; that is fine for 1-2 word captions.
6. **Shots.** Rewrite `web/shots.js` against the line starts in `audio/lines.json`: one setup per line, most 2 to 4 s. `SHOTS.push({start, end, tr: 'whip' | 'cut', draw(ctx, lt, t)})`. Helpers: `drawStick` (rig, faces: eyes normal/happy/wide/half/squint, mouth smile/grin/teeth/o/frown/flat/smirk), `kf` keyframes, `burst`, `sparkle`, `sweat`, `text`; the example adds `field`, `sign`, `bigText`, `book`, `phone`, `calendar`, `block`, `pit`, `plusPop`. Set the last shot's `end` to the voice length + about 0.6 s.
7. **Stills.** `node "$SKILL_DIR/engine/tools/render.js" stills 0.4,3,7,12` → `stills/`. Look at them. Keep faces and numbers out of the caption band (y 1250 to 1420) and inside x 100 to 980, y 220 to 1500. Character name labels go above heads, never at the feet.
8. **Sound.** Edit the cues in `audio.py` to the new times (whooshes on whips, pops on numbers, riser into the payoff, `playful()` music, darker `strings()` for the negative part). Set `DUR` to the reel length.
9. **Build.** `bash "$SKILL_DIR/engine/make_hindi.sh" <reel>` (keeps `audio/vo.wav`; pass `hinglishvoice` or `kokoro` to make a new take). English: `bash "$SKILL_DIR/engine/make.sh" <reel>`.
10. **Hand over** `<reel>/<name>.mp4` with a caption, a cover line and a posting time. Say which voice was used, and label AI voice/visuals when posting.

## Style
- Captions: Poppins Bold, white with a dark outline, 1-2 words, lowercase, no punctuation except decimals and % (`capText()` in `main.js` keeps "0.03").
- Bright saturated palette, ink outlines (`#221c22`), soft contact shadows, slow push-ins with handheld drift, whip transitions with motion blur. An impact is a burst, a shake and a flash.
- Numbers on screen are big (`bigText`) and appear with a pop sound.
- SFX sit under the voice; the music is a quiet plucked underscore, ducked under the voice.
- Named characters are fictional (Raju, Golu). No real people, brands or copyrighted characters.
