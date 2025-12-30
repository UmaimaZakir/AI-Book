# Data Model: Module 3: The AI–Robot Brain — NVIDIA Isaac

## Educational Content Entities

### Chapter Entity
- **Name**: Unique identifier for the chapter (e.g., "chapter-1-isaac-sim-synthetic-data")
- **Title**: Display title of the chapter (e.g., "Isaac Sim & Synthetic Data")
- **Content**: MDX-formatted content with embedded React components
- **Learning Objectives**: Array of learning objectives for the chapter
- **Mental Models**: Array of conceptual frameworks for understanding complex topics
- **Key Takeaways**: Array of key concepts students should understand
- **Review Questions**: Array of questions to test comprehension
- **Prerequisites**: List of required knowledge (initially empty for beginner-friendly content)
- **Estimated Reading Time**: Time in minutes to complete the chapter

### Module Entity
- **Name**: Unique identifier for the module (e.g., "module-3-isaac-ai-brain")
- **Title**: Display title of the module (e.g., "Module 3: The AI–Robot Brain — NVIDIA Isaac")
- **Chapters**: Array of chapter entities in learning order
- **Description**: Brief overview of the module content
- **Target Audience**: Description of intended learners (AI students new to Isaac)
- **Prerequisites**: List of required knowledge (initially none for beginner-friendly content)

### Educational Content Components
- **LearningObjective**: Standardized component for displaying learning objectives
- **MentalModel**: Component for explaining conceptual frameworks and mental models
- **KeyTakeaway**: Highlight component for important concepts
- **ReviewQuestion**: Component for displaying and potentially collecting answers to review questions
- **DiagramPlaceholder**: Text-described diagrams for visual learners, especially for Isaac concepts
- **IsaacConcept**: Specialized component for explaining Isaac-specific concepts (Isaac Sim, ROS, Nav2)

## Content Structure Relationships

```
Module (1)
    └── Chapters (1..n)
        ├── Learning Objectives (0..n)
        ├── Mental Models (0..n)
        ├── Content Sections (1..n)
        ├── Key Takeaways (0..n)
        └── Review Questions (0..n)
```

## Validation Rules

- Each chapter must have at least one learning objective
- Each chapter must include key takeaways
- Each chapter must contain review questions
- Chapters 1 and 2 must include mental models
- Chapter 3 must include conceptual diagrams (DiagramPlaceholder components)
- Content must be written assuming no prior Isaac knowledge
- All concepts must be explained before abstracting
- No code-heavy implementation labs (as per system instruction)
- Content must be in MDX format for Docusaurus compatibility
- Text-described diagrams must be used instead of interactive elements
- Isaac concepts must be explained conceptually without requiring actual Isaac access
- Content must follow the clear progression from perception → localization → planning as specified