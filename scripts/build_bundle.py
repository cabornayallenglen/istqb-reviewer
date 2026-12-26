"""Validate data/set_*.json and bundle into data/exams.js for zero-server file:// loading."""
import json
import os
import re
import sys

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

out_path = os.path.join(DATA_DIR, "exams.js")
with open(out_path, "w", encoding="utf-8") as f:
    f.write("// Auto-generated bundle of official ISTQB CTFL v4.0 / v4.0.1 sample exams (Sets A-D)\n")
    f.write("window.ISTQB_EXAMS = ")
    json.dump(exams, f, ensure_ascii=False, indent=2)
    f.write(";\n")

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
