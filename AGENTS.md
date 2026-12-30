# EDU LAB contributor notes

Preserve the public home at `index.html` and the student-only view at `learning.html`. Both use the same catalog, so do not duplicate project metadata. Preserve the student links for approved original projects. Do not restore the six excluded materials based on other teachers’ work (social detectives, chicken market, mountain/terrain assignments, sun altitude, AI detective) without explicit instruction.

- Separate public GitHub projects: add `edu-lab` to repo topics. For student-facing projects also use `edu-lab-learning`; for research use `edu-lab-research`. Set the repository Website if the canonical live site differs from GitHub Pages. The hub retrieves public metadata automatically. Use the repository's actual stable ID for a curated project.
- Apps in this repository and unrelated external published URLs: update the BASE registry in `catalog.js`. Do not link internal preview URLs. Use only public project addresses authorized by the owner.
- For Kahoot, preserve private visibility and do not expose editor URLs, student reports, full private quizzes or third-party textbook images. List verified quiz metadata separately from historical activity.
- Keep research records factual and distinguish code update from deployment status. Add new journal entries without rewriting older ones.
- Do not publish student names, personal records, internal school files, API keys, or credentials. Do not include private GitHub repositories or private user data.
- Test filtering, search, new project discovery, changed URL handling, and fallback when API unavailable.
