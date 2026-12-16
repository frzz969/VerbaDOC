# VerbaDOC (Claude Code adapter)

Canonical skill: `SKILL.md` at this repo root. This file is only a pointer; it does not restate VerbaDOC rules.
Before any VerbaDOC task, read `SKILL.md`, then load only the modules listed in its Reference Loading Rules:
`references/01-human-writing.md`, `references/02-academic-writing.md`, `references/03-sentence-and-paragraph.md`, `references/04-document-structure.md`, `references/05-factual-integrity.md`, `references/06-logical-analysis.md`, `references/07-editing-protocol.md`, `references/08-evaluation-rubric.md`.
Claude Code may also discover the thin entry at `.claude/skills/VerbaDOC/SKILL.md`; that stub only points back here.
Use relative paths only. On any conflict, canonical `SKILL.md` wins over this adapter, the stub, and any reference module.
Never weaken a canonical rule because an adapter is silent; silence here means "see SKILL.md".
