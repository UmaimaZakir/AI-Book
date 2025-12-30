# Data Model: Module 4: Vision–Language–Action (VLA)

## Educational Content Entities

### Chapter Entity
- **Name**: Unique identifier for the chapter (e.g., "chapter-1-from-language-to-action")
- **Title**: Display title of the chapter (e.g., "From Language to Action")
- **Content**: MDX-formatted content with embedded React components
- **Learning Objectives**: Array of learning objectives for the chapter
- **Concept Explanations**: Array of conceptual explanations for complex topics
- **Key Takeaways**: Array of key concepts students should understand
- **Review Questions**: Array of questions to test comprehension
- **System Diagrams**: Array of system diagrams (described in text) for Chapter 2
- **Full System Walkthrough**: Full end-to-end system walkthrough for Chapter 3
- **Prerequisites**: List of required knowledge (initially empty for beginner-friendly content)
- **Estimated Reading Time**: Time in minutes to complete the chapter

### Module Entity
- **Name**: Unique identifier for the module (e.g., "module-4-vla-physical-ai")
- **Title**: Display title of the module (e.g., "Module 4: Vision–Language–Action (VLA)")
- **Chapters**: Array of chapter entities in learning order
- **Description**: Brief overview of the module content
- **Target Audience**: Description of intended learners (AI students new to VLA systems)
- **Prerequisites**: List of required knowledge (initially none for beginner-friendly content)

### Educational Content Components
- **LearningObjective**: Standardized component for displaying learning objectives
- **ConceptExplanation**: Component for explaining complex concepts with text-described diagrams
- **KeyTakeaway**: Highlight component for important concepts
- **ReviewQuestion**: Component for displaying and potentially collecting answers to review questions
- **SystemDiagramPlaceholder**: Text-described system diagrams for visual learners, especially for VLA concepts
- **VLAConcept**: Specialized component for explaining VLA-specific concepts (Vision-Language-Action, Whisper, ROS integration)

## Content Structure Relationships

```
Module (1)
    └── Chapters (1..n)
        ├── Learning Objectives (0..n)
        ├── Concept Explanations (0..n)
        ├── Content Sections (1..n)
        ├── System Diagrams (0..n) [for Chapter 2]
        ├── Full System Walkthrough (0..1) [for Chapter 3]
        ├── Key Takeaways (0..n)
        └── Review Questions (0..n)
```

## Validation Rules

- Each chapter must have at least one learning objective
- Each chapter must include key takeaways
- Each chapter must contain review questions
- Chapter 2 must include system diagrams (SystemDiagramPlaceholder components)
- Chapter 3 must include full system walkthrough
- Content must be written assuming no prior VLA knowledge
- All concepts must be explained before abstracting
- No code-heavy implementation labs (as per system instruction)
- Content must be in MDX format for Docusaurus compatibility
- Text-described diagrams must be used instead of interactive elements
- VLA concepts must be explained conceptually without requiring actual VLA access
- Content must focus on reasoning and system integration as specified
- Content must follow the end-to-end pipeline: voice → plan → navigate → perceive → manipulate as specified