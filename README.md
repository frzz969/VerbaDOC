<h1 align="center">VerbaDOC</h1>

<p align="center">

![Agent Skill](https://img.shields.io/badge/Agent%20Skill-Markdown%20Instructions-2563EB?style=flat-square)
![Document Humanizing](https://img.shields.io/badge/Humanizing-Document%20Editing-0F766E?style=flat-square)
![Author Voice Preservation](https://img.shields.io/badge/Author%20Voice-Preservation-7C3AED?style=flat-square)
![Anti-Fabrication](https://img.shields.io/badge/Anti--Fabrication-Factual%20Integrity-B45309?style=flat-square)
![Adaptive Editing](https://img.shields.io/badge/Adaptive%20Editing-Levels%200--3-4F46E5?style=flat-square)
![Logical Audit](https://img.shields.io/badge/Logical%20Audit-Reasoning%20%26%20Evidence-0891B2?style=flat-square)
![Academic Writing](https://img.shields.io/badge/Academic%20Writing-Indonesian%20Documents-059669?style=flat-square)
![Reference Modules](https://img.shields.io/badge/Reference%20Modules-8%20Modules-334155?style=flat-square)
![Install](https://img.shields.io/badge/Install-npx%20from%20GitHub-111827?style=flat-square)

</p>

<p align="center">

![Claude Code](https://img.shields.io/badge/Claude%20Code-Supported-6F5BD6?style=flat-square)
![Codex](https://img.shields.io/badge/Codex-Supported-111827?style=flat-square)
![Gemini CLI](https://img.shields.io/badge/Gemini%20CLI-Supported-1D4ED8?style=flat-square)
![OpenCode](https://img.shields.io/badge/OpenCode-Supported-0F766E?style=flat-square)
![Cursor](https://img.shields.io/badge/Cursor-Supported-334155?style=flat-square)
![Windsurf](https://img.shields.io/badge/Windsurf-Supported-0EA5E9?style=flat-square)

</p>

A document-writing and humanizing skill for AI agents. VerbaDOC helps produce and revise academic and professional documents in Indonesian: reports, proposals, theses, papers, studies, and official documents. It does this without changing meaning, facts, citations, or the author's voice.

## What is VerbaDOC?

VerbaDOC is an agent skill distributed as Markdown instructions. [`SKILL.md`](SKILL.md) is the single source of truth: core rules, workflow, and the reference-loading table. Detailed guidance lives in eight modules under [`references/`](references/), loaded on demand according to the task. Small pointer files for individual agent platforms point back to `SKILL.md` instead of duplicating its content.

Humanizing, in this skill, means turning generic, pattern-heavy academic text into academic text that is more natural, specific, clear, and varied, in the same formal register. It never means making a formal document sound like a chat message.

## Core Philosophy

- Accuracy before fluency.
- Meaning before style.
- Author voice before generic perfection.
- Evidence before persuasion.
- Minimal intervention before unnecessary rewriting.

Every revision is verified against the original and classified as BETTER, EQUIVALENT, or WORSE. Only BETTER is accepted. EQUIVALENT keeps the original or the smallest possible change, and WORSE is rejected and restored.

## Key Features

- **Author voice preservation**: consistent habits of the original writer are kept; only generic machine patterns are targeted.
- **Sentence and paragraph work**: a six-criterion effectiveness gate (directness, precision, clarity, economy, completeness, parallelism), redundancy cleaning, cohesion versus coherence, and paragraph-opening rules.
- **Logical audit**: claim, evidence, causality, and conclusion limits checked per module, plus semantic repetition detection. The audit flags gaps; it never invents evidence to fill them.
- **Factual integrity**: numbers keep their source, year, and origin label (recorded, modelled, measured, surveyed, estimated); facts, citations, and technical terms are preserved during revision, and missing detail is marked `[detail spesifik diperlukan]` instead of being invented.
- **Adaptive editing levels 0 to 3**: from "change nothing" (Level 0, a valid outcome) to a bounded rewrite of one damaged section (Level 3), always the lowest level that solves the problem.
- **Evaluator rubric**: a delivery gate whose items cite numbered rule IDs (`VD-...`), so every finding traces back to the exact rule it verifies.

## How VerbaDOC Works

`SKILL.md` runs a fixed pipeline for every writing or revision task:

1. **Document Understanding**: purpose, document type, evaluator, and constraints.
2. **Author Voice Analysis**: register and habits that must be preserved.
3. **Diagnostic Analysis**: problems mapped per sentence or paragraph before anything changes.
4. **Adaptive Editing**: the lowest sufficient editing level, previewed first.
5. **Consistency and Fact Verification**: terminology, numbers, citations, and claims rechecked across sections.
6. **Comparative Review**: original versus revision, classified BETTER, EQUIVALENT, or WORSE.
7. **Final Decision**: accept, keep the original, or restore, with honest reporting.

Reference modules are loaded by task type as defined in the Reference Loading Rules table in `SKILL.md`. For example, humanizing one paragraph loads modules 01, 02, 03, 05, and 07, while a full final-report evaluation loads 02, 03, 04, 05, 06, and 08.

## Supported AI Agents and Compatibility

`SKILL.md` at the repository root is canonical for every platform. Each platform gets a thin pointer, never a copy of the rules:

| Platform | Entry point | How it reaches the canonical skill |
|---|---|---|
| OpenCode, Codex, generic agents | `AGENTS.md` | Pointer to `SKILL.md` and `references/` |
| Claude Code | `CLAUDE.md`, `.claude/skills/VerbaDOC/SKILL.md` | Project instructions plus a discovery stub that points to the root `SKILL.md` |
| Gemini CLI | `GEMINI.md`, `.gemini/skills/VerbaDOC/SKILL.md` | Project instructions plus a discovery stub |
| Cursor | `.cursor/rules/VerbaDOC.mdc` | Rule pointer to the root `SKILL.md` |
| Windsurf | `.windsurf/rules/VerbaDOC.md` | Rule pointer to the root `SKILL.md` |
| Codex (skill directory) | `.codex/skills/VerbaDOC/SKILL.md` | Discovery stub pointing to the root `SKILL.md` |
| OpenCode (skill directory) | `.opencode/skills/VerbaDOC/SKILL.md` | Discovery stub pointing to the root `SKILL.md` |

On any conflict, the canonical root `SKILL.md` wins over adapters and reference modules.

## Repository Structure

```text
VerbaDOC/
├── SKILL.md                      Canonical skill: core rules, workflow, loading table
├── README.md                     This file
├── package.json                  Installer metadata (enables npx-from-GitHub)
├── AGENTS.md                     Generic agent pointer
├── CLAUDE.md                     Claude Code pointer
├── GEMINI.md                     Gemini CLI pointer
├── cli/
│   └── install.js                Installer used by the npx command below
├── references/
│   ├── 01-human-writing.md       Natural writing, voice, rhythm, paragraph openings
│   ├── 02-academic-writing.md    Formal register guardrails, diction, style bans
│   ├── 03-sentence-and-paragraph.md  Sentence effectiveness, cohesion, coherence
│   ├── 04-document-structure.md  Genre adaptation, 5W+1H, flow, consistency
│   ├── 05-factual-integrity.md   Numbers, sourcing, fact preservation
│   ├── 06-logical-analysis.md    Semantic repetition, logical reasoning audit
│   ├── 07-editing-protocol.md    Editing levels 0 to 3, workflow, reporting
│   └── 08-evaluation-rubric.md   Evaluator rubric and delivery gate
├── .claude/skills/VerbaDOC/      Claude Code discovery stub
├── .codex/skills/VerbaDOC/       Codex discovery stub
├── .gemini/skills/VerbaDOC/      Gemini CLI discovery stub
├── .opencode/skills/VerbaDOC/    OpenCode discovery stub
├── .cursor/rules/                Cursor rule pointer
└── .windsurf/rules/              Windsurf rule pointer
```

## Installation and Setup

Requirements: Node.js 18 or later for the installer commands.

Install into your agent's skill directory directly from GitHub. No account or login is required:

```bash
npx -y github:frzz969/VerbaDOC verbadoc
```

Useful options (see `cli/install.js`):

```bash
# Install for specific platforms only
npx -y github:frzz969/VerbaDOC verbadoc --platform opencode,claude

# Preview the copy destinations without writing anything
npx -y github:frzz969/VerbaDOC verbadoc --dry-run

# Copy the skill folder to one exact destination
npx -y github:frzz969/VerbaDOC verbadoc --dest ./my-skills/VerbaDOC
```

Alternatively, install with the skills CLI:

```bash
npx skills add frzz969/VerbaDOC
```

Or manually: clone the repository and copy this folder to your platform's skill directory (`~/.config/opencode/skills/VerbaDOC`, `~/.claude/skills/VerbaDOC`, `~/.gemini/skills/VerbaDOC`, or `~/.codex/skills/VerbaDOC`). For Cursor and Windsurf, copy the pointer file from `.cursor/rules/` or `.windsurf/rules/` into your project instead. Restart your agent afterwards so it discovers the skill.

Note: this package is not published to the npm registry. `package.json` exists so that `npx` can run the installer directly from GitHub.

## Usage

After installation, describe the task normally and mention VerbaDOC when you want its rules applied. Examples:

```text
Use VerbaDOC to revise this thesis chapter. Keep the author's voice and all citations unchanged.
```

```text
Humanize this paragraph with VerbaDOC at editing Level 1 only. Do not touch sentences that are already good.
```

```text
Audit the logic of this proposal with VerbaDOC: check claims against evidence and flag anything unsupported. Do not add new data.
```

```text
Evaluate this final report as a lecturer would, using VerbaDOC's delivery gate. List findings with their rule IDs.
```

Editing levels can be requested in the prompt: Level 0 (preserve as is), Level 1 (local fixes only), Level 2 (sentence and paragraph restructuring), Level 3 (bounded rewrite of one damaged section). If no level is requested, the agent chooses the lowest sufficient one and reports it.

## Example: Before and After

One illustrative pair from [`references/03-sentence-and-paragraph.md`](references/03-sentence-and-paragraph.md) (parataxis, shown as a pattern example, not real data):

> ❌ Bad: "Data masuk. Petugas memeriksa. Berkas disetujui. Pasien dipanggil."
>
> ✅ Good: "Setelah petugas memeriksa berkas yang masuk, berkas disetujui dan pasien dipanggil ke ruang layanan."
>
> The revision states the sequence and the relationships instead of leaving the reader to guess them.

Further Bad/Good pairs live in [`references/01-human-writing.md`](references/01-human-writing.md) and [`references/06-logical-analysis.md`](references/06-logical-analysis.md).

## Configuration and Customization

There is no configuration file. The available knobs are:

- Installer flags: `--platform`, `--dest`, and `--dry-run` (see Installation).
- Per-platform skill directories and pointer files listed under Repository Structure.
- The Reference Loading Rules table in `SKILL.md`, which decides which modules load for which task. Edit that table, not the adapters, to change loading behavior.
- Editing level requested in the prompt (0 to 3), per `references/07-editing-protocol.md`.

To adapt the rules themselves, edit `SKILL.md` or the relevant reference module. Adapters are pointers and are never the place to change a rule.

## Writing Principles and Quality Standards

The full rule set is in `SKILL.md` and the reference modules. In brief: formal academic phrases that occur once and naturally are not violations and are never mass-replaced; patterns are judged by frequency, context, and combination. Superlative max-claims carry their conditions, numbers carry sources and origin labels, technical terms are defined once at first use, and invented perfection (slang, deliberate typos, forced anecdotes) is prohibited. Reports about text use honest language such as "indicated", "needs review", and low/medium/high confidence, never certainty claims about detectors.

## Limitations

- VerbaDOC improves documents; it does not guarantee any detector score or outcome, and it never claims "100% AI" or equivalent verdicts about a text.
- It is tuned for Indonesian academic and professional registers. Applying it to casual or social-media writing is out of scope.
- Human judgment is still required: ambiguous meaning is flagged for the author or evaluator, not guessed.
- References load on demand, so an agent that skips the loading table will miss relevant rules.

## Contributing

Fork, branch, and open a pull request. Keep `SKILL.md` as the single source of truth: add rules to `SKILL.md` or the correct reference module with a stable `VD-...` ID, keep adapters as thin pointers, and do not duplicate rule text into platform files. Keep examples illustrative and free of invented facts.

## License

No `LICENSE` file is present in this repository yet, so no license is granted by this README. The `license` field in `package.json` is metadata only until a license file is added.

## Acknowledgements

Built from established academic-writing criteria (including the Trismanto sentence-effectiveness criteria used in module 03) and the documented patterns of AI-generated text catalogued by the respective skill authors whose work informed the anti-slop and humanizing rules. See the modules themselves for the rules distilled from those sources.
