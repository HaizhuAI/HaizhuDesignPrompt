import json, re, sys, os
src = r"C:\Users\Administrator\.gemini\antigravity\brain\2afcdd15-2c0f-460a-b847-073decb58064\.system_generated\logs\transcript_full.jsonl"
best = None
for line in open(src, encoding="utf-8"):
    if 'x.com' not in line:
        continue
    o = json.loads(line)
    txt = (o.get("content") or "") + " ".join(str((tc.get("args") or {}).get("Message", "")) for tc in (o.get("tool_calls") or []))
    i = txt.find('[{"url"')
    if i < 0:
        continue
    seg = txt[i:]
    # find matching end of array
    j = seg.rfind('}]')
    if j < 0: continue
    try:
        arr = json.loads(seg[: j + 2])
    except Exception as e:
        # try progressively
        arr = None
        dec = json.JSONDecoder()
        try:
            arr, _ = dec.raw_decode(seg)
        except Exception as e2:
            print("parse fail", e2); continue
    if not best or len(arr) > len(best):
        best = arr
print("posts:", len(best) if best else 0)
seen, out = set(), []
for p in best or []:
    u = p.get("url", "").split("?")[0]
    if u in seen or "/status/" not in u: continue
    seen.add(u); out.append(p)
print("unique:", len(out))
os.makedirs(r"d:\Antigravity\HaizhuDesignPrompt\research", exist_ok=True)
json.dump(out, open(r"d:\Antigravity\HaizhuDesignPrompt\research\x-posts.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
from collections import Counter
print(Counter(p["area"] for p in out)); print("with prompt:", sum(1 for p in out if p.get("prompt")))
