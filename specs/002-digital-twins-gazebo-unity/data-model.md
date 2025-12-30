# Data Model: Module 2: Digital Twins — Gazebo & Unity

## Educational Content Entities

### Chapter Entity
- **Name**: Unique identifier for the chapter (e.g., "chapter-1-why-digital-twins-matter")
- **Title**: Display title of the chapter (e.g., "Why Digital Twins Matter")
- **Content**: MDX-formatted content with embedded React components
- **Learning Objectives**: Array of learning objectives for the chapter
- **Key Takeaways**: Array of key concepts students should understand
- **Review Questions**: Array of questions to test comprehension
- **Prerequisites**: List of required knowledge (initially empty for beginner-friendly content)
- **Estimated Reading Time**: Time in minutes to complete the chapter

### Module Entity
- **Name**: Unique identifier for the module (e.g., "module-2-digital-twins")
- **Title**: Display title of the module (e.g., "Module 2: Digital Twins — Gazebo & Unity")
- **Chapters**: Array of chapter entities in learning order
- **Description**: Brief overview of the module content
- **Target Audience**: Description of intended learners (AI students new to simulation)
- **Prerequisites**: List of required knowledge (initially none for beginner-friendly content)

### Educational Content Components
- **LearningObjective**: Standardized component for displaying learning objectives
- **ConceptExplanation**: Component for explaining complex concepts with text-described diagrams
- **KeyTakeaway**: Highlight component for important concepts
- **ReviewQuestion**: Component for displaying and potentially collecting answers to review questions
- **DiagramPlaceholder**: Text-described diagrams for visual learners, especially for simulation concepts
- **SimulationConcept**: Specialized component for explaining simulation-specific concepts (Gazebo/Unity)

## Content Structure Relationships

```
Module (1)
    └── Chapters (1..n)
        ├── Learning Objectives (0..n)
        ├── Content Sections (1..n)
        ├── Key Takeaways (0..n)
        └── Review Questions (0..n)
```

## Validation Rules

- Each chapter must have at least one learning objective
- Each chapter must include key takeaways
- Each chapter must contain review questions
- Content must be written assuming no prior simulation knowledge
- All concepts must be explained before abstracting
- No code-heavy implementation labs (as per system instruction)
- Content must be in MDX format for Docusaurus compatibility
- Text-described diagrams must be used instead of interactive elements
- Simulation concepts (Gazebo/Unity) must be explained conceptually without requiring actual simulation access