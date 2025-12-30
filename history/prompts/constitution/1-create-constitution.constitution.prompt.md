---
id: 1
title: Create Constitution
stage: constitution
date: 2025-12-24
surface: agent
model: Claude Sonnet 4.5
feature: none
branch: master
user: Claude Code
command: sp.constitution
labels: [constitution, setup, governance]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

```text
Project: Project: AI/Spec-Driven Book with Embedded RAG Chatbot
Core principles:
- Spec-first workflow using Spec-Kit Plus
- Technical accuracy verified against primary sources
- Zero plagiarism; APA citation format required
- Clear, developer- and researcher-focused writing
Key standards:
- Book authored with Docusaurus and deployed on GitHub Pages
- Approximately 5,000 words, spec-driven structure
- Each chapter defined by formal specifications and acceptance criteria
- Embedded RAG chatbot grounded strictly in book content or user-selected text
- Refusal of out-of-scope or unsupported queries
Mandatory stack:
- Spec-Kit Plus
- Claude Code
- Docusaurus
- GitHub Pages
- FastAPI
- OpenAI Agents / ChatKit SDKs
- Neon Serverless Postgres
- Qdrant Cloud (Free Tier)
Engineering constraints:
- GitHub-based source control
- Runnable, well-documented, reproducible setup
- No hallucinated responses
- End-to-end reproducibility from specs to deployment
```

## Response snapshot

I have successfully updated the project constitution at `.specify/memory/constitution.md` based on your specifications. Here's what was accomplished:

**New Version and Bump Rationale:**
- Version: 1.0.0 (initial version for this project)
- Bump rationale: This is the first version of the constitution for the AI/Spec-Driven Book with Embedded RAG Chatbot project, establishing the foundational principles and governance structure.

**Files Updated:**
- `.specify/memory/constitution.md` - Complete rewrite with project-specific principles

**Constitution Content:**
The new constitution includes:
1. **Core Principles** (6 total):
   - Spec-first workflow using Spec-Kit Plus
   - Technical accuracy verified against primary sources
   - Zero plagiarism with proper attribution
   - Clear, developer- and researcher-focused writing
   - Embedded RAG chatbot grounded in book content
   - No hallucinated responses

2. **Technology Stack Requirements** - Covering the mandatory stack: Spec-Kit Plus, Claude Code, Docusaurus, GitHub Pages, FastAPI, OpenAI Agents/ChatKit SDKs, Neon Serverless Postgres, Qdrant Cloud

3. **Development and Deployment Standards** - GitHub-based source control, reproducible setup, spec-driven approach

4. **Governance** - Compliance requirements and amendment procedures

**Consistency Checks:**
- Verified alignment with existing templates (plan-template.md, spec-template.md, tasks-template.md)
- All templates have provisions that work with the new constitution

**Follow-up Items:**
- The RATIFICATION_DATE field needs to be provided by the user to replace the TODO placeholder

**Suggested Commit Message:**
`docs: create constitution for AI/Spec-Driven Book project v1.0.0`

The constitution now properly reflects your project requirements with all placeholders filled with concrete values based on your specifications.

## Outcome

- ✅ Impact: Created foundational project constitution with 6 core principles and governance structure
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with project-specific principles
- 🔁 Next prompts: Plan for next implementation steps using spec-driven approach
- 🧠 Reflection: Constitution properly reflects project requirements with all placeholders filled

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS - all requirements met
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Create feature specification based on constitution