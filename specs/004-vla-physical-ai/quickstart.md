# Quickstart Guide: Module 4: Vision–Language–Action (VLA)

## Setup

1. **Prerequisites**
   - Node.js 18+ installed
   - Git installed
   - Basic knowledge of command line tools

2. **Navigate to Docusaurus Project**
   ```bash
   cd My-Book  # Assuming the Docusaurus project from the previous modules
   ```

3. **Install Additional Dependencies** (if not already installed)
   ```bash
   npm install --save @docusaurus/module-type-aliases @docusaurus/types
   ```

## Adding the Vision-Language-Action Educational Module

1. **Create Module Directory**
   ```bash
   mkdir -p docs/module-4-vla-physical-ai
   ```

2. **Create Chapter Files**
   ```bash
   touch docs/module-4-vla-physical-ai/chapter-1-from-language-to-action.mdx
   touch docs/module-4-vla-physical-ai/chapter-2-voice-to-action-robotics.mdx
   touch docs/module-4-vla-physical-ai/chapter-3-autonomous-humanoid-capstone.mdx
   ```

3. **Update Sidebar Configuration**
   Edit `sidebars.js` to include the new module:
   ```javascript
   module.exports = {
     // Existing tutorialSidebar, ros2ModuleSidebar, digitalTwinsModuleSidebar, isaacModuleSidebar...

     // Add VLA module sidebar
     vlaModuleSidebar: [
       {
         type: 'category',
         label: 'Module 4: Vision–Language–Action (VLA)',
         items: [
           'module-4-vla-physical-ai/chapter-1-from-language-to-action',
           'module-4-vla-physical-ai/chapter-2-voice-to-action-robotics',
           'module-4-vla-physical-ai/chapter-3-autonomous-humanoid-capstone',
         ],
       },
     ],
   };
   ```

## Running the Development Server

```bash
npm start
```

This will start the development server and open your browser to the documentation site.

## Creating Educational Content

Each chapter file should follow this structure:

```md
---
title: "Chapter Title"
sidebar_label: "Chapter Title"
description: "Brief description of the chapter content"
---

import {LearningObjective, ConceptExplanation, KeyTakeaway, ReviewQuestion, SystemDiagramPlaceholder} from '@site/src/components/EducationalComponents';

# Chapter Title

## Learning Objectives
- <LearningObjective>Students will understand...</LearningObjective>
- <LearningObjective>Students will be able to...</LearningObjective>

## Content Section

Your educational content goes here with appropriate headings and explanations.

<ConceptExplanation>
Detailed explanation of a complex concept related to VLA or robotics.
</ConceptExplanation>

<KeyTakeaway>
Important concept or takeaway for students.
</KeyTakeaway>

<SystemDiagramPlaceholder description="Description of what the system diagram would show about VLA concepts" title="VLA System Diagram" />

## Review Questions

<ReviewQuestion>
What is the main concept covered in this section?
</ReviewQuestion>

```

## Building for Production

```bash
npm run build
```

This creates an optimized build of your site in the `build` directory.

## Special Considerations for VLA Content

Since this module covers Vision-Language-Action systems but must focus on conceptual understanding:

1. **Focus on reasoning**: Explain VLA paradigms, system integration concepts, and end-to-end pipelines without requiring actual VLA access
2. **Use text-described diagrams**: Describe system architectures and workflows in text rather than relying on interactive elements
3. **Emphasize system integration**: Help students understand the complete pipeline from voice → plan → navigate → perceive → manipulate as specified
4. **Avoid code-heavy labs**: As per system instruction, keep content reasoning-focused rather than implementation-focused