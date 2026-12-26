"""Convert the two CCNA workbooks into questions.js.

Usage: python build_questions.py "<ENSA workbook>" "<SRWE workbook>" ../questions.js
Requires openpyxl.
"""
import json, re, sys, warnings
import openpyxl

warnings.simplefilter("ignore")
sys.stdout.reconfigure(encoding="utf8")


def clean(v):
    return "" if v is None else str(v).replace("\r\n", "\n").strip()


def read(path, course):
    quizzes, problems = {}, []
    for ws in openpyxl.load_workbook(path):
        rows = [[clean(c) for c in r] for r in ws.iter_rows(values_only=True)]
        head = rows[0]
        if "Question" not in head:
            problems.append(f"{ws.title}: skipped, header {head}")
            continue
        for n, r in enumerate(rows[1:], 2):
            d = dict(zip(head, r))
            if not d["Question"]:
                if any(r): problems.append(f"{ws.title}!{n}: no question: {r}")
                continue
            module = d.get("Category (Module)") or d["Module"]
            section = d.get("Section") or ws.title.split(" ")[0]
            title = d.get("Quiz") or ws.title
            if title == "Module Quiz": title = f"{section} Module Quiz"
            title = re.sub(r"Understandin$", "Understanding", title)  # sheet names stop at 31 chars
            opts = {h[-1]: d[h] for h in head if re.fullmatch(r"Option [A-Z]", h) and d[h]}
            letters = re.findall(r"[A-Z]", d.get("Answer Letter(s)") or d["Answer"])
            text = d["Answer"] if "Answer Letter(s)" in d else d["Answer Text"]
            where = f"{ws.title}!{n} [{title}]"
            bad = [l for l in letters if l not in opts]
            if bad or not letters or len(opts) < 2:
                problems.append(f"{where}: letters={letters} opts={opts} text={text!r} Q={d['Question']}")
                continue
            norm = lambda s: re.sub(r"\W+", "", s).lower()
            if norm("".join(opts[l] for l in letters)) != norm(text):
                problems.append(f"{where}: MISMATCH {[opts[l] for l in letters]} vs {text!r}")
            keys = list(opts)
            q = {"q": d["Question"], "o": list(opts.values()), "a": sorted(keys.index(l) for l in letters)}
            if d.get("Why"): q["why"] = d["Why"]
            if "double-check" in d.get("How Checked", ""): q["check"] = 1
            quizzes.setdefault((module, title), []).append(q)
    return {"course": course, "quizzes": [
        {"module": m, "title": t, "questions": q} for (m, t), q in quizzes.items()]}, problems


out = []
for path, course in ((sys.argv[2], "SRWE"), (sys.argv[1], "ENSA")):
    data, problems = read(path, course)
    out.append(data)
    print(course, len(data["quizzes"]), "quizzes", sum(len(q["questions"]) for q in data["quizzes"]), "questions")
    print("\n".join("  ! " + p for p in problems))
with open(sys.argv[3], "w", encoding="utf8", newline="\n") as f:
    f.write("window.COURSES = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
