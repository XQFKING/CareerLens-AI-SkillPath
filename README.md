# CareerLens AI + SkillPath — Version 2.0
An explainable career intelligence studio and learning roadmap tool, designed for student **self-assessment**, not automated hiring screening. Built in React + Vite with browser-local NLP and a curated skills catalog.

## Features
- Upload PDF, DOCX or TXT; PDF.js extracts text, fflate/DOMParser reads Word paragraphs. Paste or edit extracted text. No raw document text is persistently stored or sent to a server.
- Paste an actual job description or pick a fictional role example.
- Identify required, preferred and generic skill mentions using aliases and word boundaries. Editable states: matched/self-confirmed, learning, missing evidence; add manual requirements when the catalog misses them.
- Explainable match estimate: 80% weighted skill mention coverage plus 20% TF-IDF cosine similarity. Required skills have weight 2, general mentions 1 and preferred skills .75. Learning receives half credit. No recognized terms means no score. This is **not** an official ATS score or probability of being hired.
- Résumé text checklist for headings, relevant links, contact and evidence (no fabricated qualifications).
- SkillPath uses a prerequisite dependency graph (topological traversal) and a greedy weekly time-budget scheduler to arrange learn, practice and evidence tasks. Adjustable study time, checklist persistence (task IDs only), downloadable report.
- Interview practice with curated questions, answer guides and suggested practical exercises. No pretend LLM inference or automatic interview grading.

## Version 2 upgrades
- **Career comparison:** Rank six fictional role descriptions (plus an edited/custom job description) using the same résumé and scoring algorithm. Compare matched, learning and required gaps. Select any role to open its editable Match report. Scores compare text alignment, not candidate quality or job suitability.
- **Learning resources:** 56 curated free-to-read official/institutional tutorials or references across 45 skills. Search by skill or category, filter to the current roadmap, open links directly from Learn tasks, and include resource URLs in the exported roadmap.
- **NLP evaluation:** Run the actual extractor against 58 manually labeled synthetic résumé snippets. Results include micro precision, recall, F1, confusion matrix, exact-match rate, per-label performance, error examples, and JSON export. The benchmark is transparent and included in the source.

### Evaluation results (built-in development cases)
| Metric | Value |
|---|---:|
| Synthetic snippets | 58 |
| Catalog skill labels | 45 |
| Micro precision | 90.00% |
| Micro recall | 91.01% |
| Micro F1 | 90.50% |
| Exact snippet match | 74.14% |
| True positive / False positive | 81 / 9 |
| False negative / True negative | 8 / 2512 |

The dashboard computes these numbers from the actual extractor, not hard-coded UI scores. The benchmark is hand-authored and non-independent; its metrics are not estimates of real résumé accuracy, ATS quality, or hiring performance. On a sparse multi-label task, label accuracy is dominated by true negatives, so precision, recall, F1 and error examples are more informative. Learning mentions count as present. This evaluates skill extraction, not the résumé parsing or ranking pipeline.

## Windows
1. Extract the ZIP and open the CareerLens-AI folder containing package.json in VS Code.
2. Node.js 22.12+ required. Double-click START-CAREERLENS.cmd, or run:
   ```powershell
   npm.cmd ci
   npm.cmd run dev
   ```
3. Open the localhost URL printed by Vite.
4. Click Analyze résumé & job with the fictional example, or upload your own résumé and replace the job text. Review suggested skills honestly. Open SkillPath to track the learning roadmap. Try Career comparison, search the Learning resources library, or run Model evaluation on the synthetic examples.
5. Run `npm.cmd test` to check the engine, `npm.cmd run build` for a deployment bundle; no external API key or server required.

## Technology & algorithms
- React, Vite, CSS · responsive UI
- PDF.js, fflate and DOMParser · local file text extraction
- NLP: normalized token/alias matching; phrase rules for learning/negation; TF-IDF and cosine similarity
- DSA: sets, maps, sorting, directed acyclic prerequisite traversal, greedy scheduling
- Browser localStorage: non-sensitive task completion IDs only
- Tests: alias boundaries, priorities, learning vs confirmed, score reproducibility, override, unsupported requirements, cosine, dependency order, budget, export privacy, ranking parity, resource coverage and evaluation metrics.
- Sample PDF/DOCX/TXT under tests/fixtures are fictional and contain no user personal data.

## Architecture
```mermaid
flowchart LR
  RES[Uploaded resume or pasted text] --> PARSE[Local document parser]
  JD[Job description] --> NLP[Skill alias matching and priority rules]
  PARSE --> NLP
  NLP --> REVIEW[User skill evidence review]
  REVIEW --> SCORE[Weighted coverage and TF-IDF estimate]
  REVIEW --> GAPS[Missing or learning skills]
  GAPS --> GRAPH[Prerequisite graph traversal]
  GRAPH --> PLAN[Greedy weekly learning schedule]
  PLAN --> TRACK[Local checklist and report]
```

## Limits
CareerLens is a deterministic educational tool, not a trained hiring model, official ATS, employment prediction or proof of qualification. The catalog cannot understand every requirement, context, or experience level. Review requirements, including education, location and years of experience, manually. Only report skills you actually possess. Scanned PDFs need OCR before upload; complex formats may require pasted text corrections. Never use this tool to screen other people or make employment decisions.
