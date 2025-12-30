<!-- SYNC IMPACT REPORT
Version change: N/A → 1.0.0
Added sections: All principles and sections based on project requirements
Removed sections: Template placeholders
Modified principles: N/A (new creation)
Templates requiring updates: ✅ updated (.specify/templates/plan-template.md, .specify/templates/spec-template.md, .specify/templates/tasks-template.md)
Follow-up TODOs: None
-->

# AI/Spec-Driven Book with Embedded RAG Chatbot Constitution

## Core Principles

### Spec-First Workflow
Every feature and component begins with formal specifications using Spec-Kit Plus; All requirements must be documented with acceptance criteria before implementation; Specifications drive development, testing, and validation processes.

### Technical Accuracy Verification
All technical content must be verified against primary or peer-reviewed sources; Claims require evidence from authoritative documentation; Plagiarism is strictly prohibited; All sources must follow APA citation format.

### Clear Developer and Researcher Focus
Content must be written with clear, precise language for developers and researchers; Documentation follows structured, specification-driven format; Accessibility and comprehension for technical audiences are paramount.

### Quality Content Standards
Zero tolerance for plagiarism; All citations must follow APA format; Content must be original, well-researched, and properly attributed; Writing must be clear, professional, and technically accurate.

### RAG Chatbot Grounding
Embedded RAG chatbot must be strictly grounded in book content or user-selected text; Responses must cite specific sources within the book; Chatbot refuses out-of-scope or unsupported queries; Accuracy and source attribution are non-negotiable.

### Reproducible Engineering
All implementations must be runnable, well-documented, and reproducible; End-to-end reproducibility from specifications to deployment is required; No hallucinated responses or assumptions; Setup must be comprehensible and verifiable.

## Technology Stack Requirements

The project must utilize the following mandatory technology stack:
- Spec-Kit Plus for specification-driven development
- Claude Code for AI-assisted development
- Docusaurus for book authoring and documentation
- GitHub Pages for deployment
- FastAPI for backend services
- OpenAI Agents / ChatKit SDKs for chatbot functionality
- Neon Serverless Postgres for database
- Qdrant Cloud (Free Tier) for vector storage

Additional technologies may be added only if they directly support the core functionality and have been approved through specification.

## Development Workflow

- GitHub-based source control with clear commit messages and PR descriptions
- Each chapter must be defined by formal specifications and acceptance criteria
- Approximately 5,000 words total with spec-driven structure
- All changes must pass through review process verifying compliance with constitution
- Continuous integration ensures reproducible builds and deployments

## Governance

This constitution supersedes all other development practices and guidelines; All implementations must comply with the specified principles and requirements; Amendments require formal documentation, team approval, and migration plan; All PRs and reviews must verify constitutional compliance; Complexity must be justified against the established principles.

**Version**: 1.0.0 | **Ratified**: 2025-12-20 | **Last Amended**: 2025-12-24
