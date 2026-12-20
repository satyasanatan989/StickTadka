# Hindi / Hinglish voiceover for a reel folder, plus word timings for the captions.
# Reads lines.json: a list of [roman_hinglish, devanagari_or_empty] pairs, one sentence each.
# Writes audio/vo.wav, audio/lines.json and web/words.js (captions use the Roman text).
#   tts_hindi.py hinglishvoice [voice=narrator]   HinglishVoice (github.com/satyasanatan989/hinglishvoice-mcp), cloned voice
#   tts_hindi.py kokoro [voice=hm_omega] [speed=1.12]   free Kokoro Hindi voice (needs the Devanagari column)
# Set HV_BIN to the hinglishvoice executable if it is not on PATH (on Windows: ...\hinglishvoice.exe).
import json, os, subprocess, sys, tempfile, numpy as np, soundfile as sf
mode = sys.argv[1] if len(sys.argv) > 1 else 'hinglishvoice'
lines = json.load(open('lines.json'))
os.makedirs('audio', exist_ok=True)
ROOT = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
KIT = os.path.realpath(os.path.join(ROOT, '..', 'kit'))

def hv(text, voice):
    exe = os.environ.get('HV_BIN', 'hinglishvoice')
    out = os.path.join(tempfile.mkdtemp(), 'line.wav')
    subprocess.run([exe, 'speak', '--voice', voice, '--text', text, '--out', out], check=True)
    a, sr = sf.read(out, dtype='float32'); return (a.mean(1) if a.ndim > 1 else a), sr

if mode == 'kokoro':
    import espeakng_loader
    from kokoro_onnx import Kokoro, EspeakConfig
    k = Kokoro(os.path.join(KIT, 'models/kokoro-v1.0.onnx'), os.path.join(KIT, 'models/voices-v1.0.bin'),
               espeak_config=EspeakConfig(lib_path=espeakng_loader.get_library_path(), data_path=espeakng_loader.get_data_path()))
    voice = sys.argv[2] if len(sys.argv) > 2 else 'hm_omega'; speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.12
    def say(ro, dv):
        if not dv: sys.exit('kokoro needs the Devanagari column in lines.json (hinglishvoice preview "<text>" prints it)')
        return k.create(dv, voice=voice, speed=speed, lang='hi')
else:
    voice = sys.argv[2] if len(sys.argv) > 2 else 'narrator'
    def say(ro, dv): return hv(dv or ro, voice)

out, words, meta, t, SR = [], [], [], 0.0, None
for i, (ro, dv) in enumerate(lines):
    a, sr = say(ro, dv); SR = SR or sr
    if sr != SR: a = np.interp(np.linspace(0, len(a) - 1, int(len(a) * SR / sr)), np.arange(len(a)), a)
    idx = np.where(np.abs(a) > .01)[0]; a = a[max(0, idx[0] - int(.02 * SR)): idx[-1] + int(.05 * SR)]
    d = len(a) / SR
    toks = ro.split(); wt = np.array([len(x.strip('.,?!')) + 2 for x in toks], float)
    edges = np.concatenate([[0], np.cumsum(wt) / wt.sum()]) * d          # word times spread by word length
    for j, w in enumerate(toks): words.append({'w': w, 's': round(t + edges[j], 3), 'e': round(t + edges[j + 1], 3), 'line': i})
    meta.append({'i': i, 'text': ro, 'start': round(t, 3), 'dur': round(d, 3)})
    gap = .12 + (.18 if ro.rstrip().endswith(('?', '.')) and i == 0 else 0)
    out += [a.astype(np.float32), np.zeros(int(gap * SR), np.float32)]; t += d + gap
sf.write('audio/vo.wav', np.concatenate(out), SR)
json.dump(meta, open('audio/lines.json', 'w'), indent=1, ensure_ascii=False)
os.makedirs('web', exist_ok=True)
open('web/words.js', 'w', encoding='utf-8').write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';')
open('web/warp.js', 'w').write('')
for m in meta: print(m)
print('total', round(t, 2), 's')
