"""Validate data/set_*.json and bundle into data/exams.js (with optimized inline diagrams)."""
import base64
import io
import json
import os
import re
import sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
SET_FILES = [
    ("set_a.json", 66),
    ("set_b.json", 40),
    ("set_c.json", 40),
    ("set_d.json", 40),
]

exams = []
seen_ids = set()
errors = []

for fname, expected_count in SET_FILES:
    fpath = os.path.join(DATA_DIR, fname)
    if not os.path.exists(fpath):
        errors.append(f"Missing {fname}")
        continue
    with open(fpath, "r", encoding="utf-8") as f:
        exam = json.load(f)

    qs = exam.get("questions", [])
    if len(qs) != expected_count:
        errors.append(f"{fname}: expected {expected_count} questions, found {len(qs)}")

    for q in qs:
        qid = q.get("id", "<missing>")
        if qid in seen_ids:
            errors.append(f"Duplicate id {qid}")
        seen_ids.add(qid)

        if not q.get("stem", "").strip():
            errors.append(f"{qid}: empty stem")
        if re.search(r"Select\s+(ONE|TWO)\s+options?\.?\s*$", q.get("stem", ""), re.I):
            errors.append(f"{qid}: trailing Select ONE/TWO in stem")
        if not q.get("rationale", "").strip():
            errors.append(f"{qid}: empty rationale")

        opts = q.get("options", [])
        opt_keys = [o["key"] for o in opts]
        if len(opts) not in (4, 5):
            errors.append(f"{qid}: unexpected option count {len(opts)}")
        for o in opts:
            if not o.get("text", "").strip():
                errors.append(f"{qid}: empty option {o.get('key')}")

        ans = q.get("correctAnswers", [])
        if q.get("selectCount") != len(ans):
            errors.append(f"{qid}: selectCount {q.get('selectCount')} != len(correctAnswers) {len(ans)}")
        for a in ans:
            if a not in opt_keys:
                errors.append(f"{qid}: answer '{a}' not in option keys {opt_keys}")

        lo = q.get("lo", "")
        m = re.match(r"^FL-(\d)\.", lo)
        if not m or int(m.group(1)) != q.get("chapter"):
            errors.append(f"{qid}: chapter {q.get('chapter')} mismatch with LO {lo}")

        if q.get("kLevel") not in ("K1", "K2", "K3"):
            errors.append(f"{qid}: invalid kLevel {q.get('kLevel')}")

        for img_field in ("image", "rationaleImage"):
            img = q.get(img_field)
            if img:
                full = os.path.join(ROOT, img.replace("/", os.sep))
                if not os.path.exists(full):
                    errors.append(f"{qid}: missing {img_field} file {img}")

        # Check for PDF replacement character artifacts
        for fld in ("stem", "rationale"):
            if "\ufffd" in q.get(fld, ""):
                errors.append(f"{qid}: replacement char U+FFFD in {fld}")

    exams.append(exam)

if errors:
    print("VALIDATION FAILED:")
    for e in errors:
        print("  -", e)
    sys.exit(1)

def inline_diagram_uri(full_path):
    """Optimize diagram to smallest lossless WebP or 8-bit PNG and return a data URI."""
    im = Image.open(full_path)
    candidates = []

    # Candidate 1: Lossless WebP (pixel-perfect, supported in all modern desktop & mobile browsers)
    buf_webp = io.BytesIO()
    im.save(buf_webp, format="WEBP", lossless=True, quality=100, method=6)
    candidates.append(("image/webp", buf_webp.getvalue()))

    # Candidate 2: Quantized 8-bit palette PNG (universal fallback if smaller)
    buf_png = io.BytesIO()
    im.convert("RGB").quantize(colors=32, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(
        buf_png, format="PNG", optimize=True
    )
    candidates.append(("image/png", buf_png.getvalue()))

    mime, raw = min(candidates, key=lambda item: len(item[1]))
    b64 = base64.b64encode(raw).decode("ascii")
    return f"data:{mime};base64,{b64}", len(raw), mime


raw_img_bytes = 0
opt_img_bytes = 0
inlined_cache = {}

for exam in exams:
    for q in exam["questions"]:
        for img_field in ("image", "rationaleImage"):
            img = q.get(img_field)
            if img:
                if img not in inlined_cache:
                    full = os.path.join(ROOT, img.replace("/", os.sep))
                    raw_img_bytes += os.path.getsize(full)
                    uri, opt_len, mime = inline_diagram_uri(full)
                    opt_img_bytes += opt_len
                    inlined_cache[img] = uri
                    print(f"  Inlined {img}: {os.path.getsize(full):,} B -> {opt_len:,} B ({mime})")
                q[img_field] = inlined_cache[img]

out_path = os.path.join(DATA_DIR, "exams.js")
with open(out_path, "w", encoding="utf-8") as f:
    f.write("// Auto-generated bundle of official ISTQB CTFL v4.0 / v4.0.1 sample exams (Sets A-D)\n")
    f.write("window.ISTQB_EXAMS = ")
    json.dump(exams, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")

bundle_kb = os.path.getsize(out_path) / 1024
print(f"Diagrams total: {raw_img_bytes:,} B raw -> {opt_img_bytes:,} B optimized ({len(inlined_cache)} images)")
print(f"Bundle size: {bundle_kb:.1f} KB")

total_q = sum(len(e["questions"]) for e in exams)
by_ch = {}
by_k = {}
multi = 0
imgs = 0
for e in exams:
    for q in e["questions"]:
        by_ch[q["chapter"]] = by_ch.get(q["chapter"], 0) + 1
        by_k[q["kLevel"]] = by_k.get(q["kLevel"], 0) + 1
        if q["selectCount"] > 1:
            multi += 1
        if q.get("image") or q.get("rationaleImage"):
            imgs += 1

print(f"OK! Bundled {len(exams)} sets, {total_q} total questions -> {out_path}")
print(f"Chapters: {dict(sorted(by_ch.items()))}")
print(f"K-Levels: {dict(sorted(by_k.items()))}")
print(f"Multi-select questions: {multi} | Questions with diagrams: {imgs}")
