# Quickstart Guide: Module 2: Digital Twins — Gazebo & Unity

## Setup

1. **Prerequisites**
   - Node.js 18+ installed
   - Git installed
   - Basic knowledge of command line tools

2. **Navigate to Docusaurus Project**
   ```bash
   cd My-Book  # Assuming the Docusaurus project from the previous module
   ```

3. **Install Additional Dependencies** (if not already installed)
   ```bash
   npm install --save @docusaurus/module-type-aliases @docusaurus/types
   ```

## Adding the Digital Twins Educational Module

1. **Create Module Directory**
   ```bash
   mkdir -p docs/module-2-digital-twins
   ```

2. **Create Chapter Files**
   ```bash
   touch docs/module-2-digital-twins/chapter-1-why-digital-twins-matter.mdx
   touch docs/module-2-digital-twins/chapter-2-physics-simulation-gazebo.mdx
   touch docs/module-2-digital-twins/chapter-3-human-environments-unity.mdx
   ```

3. **Update Sidebar Configuration**
   Edit `sidebars.js` to include the new module:
   ```javascript
   module.exports = {
     // Existing tutorialSidebar and ros2ModuleSidebar...

     // Add digital twins module sidebar
     digitalTwinsModuleSidebar: [
       {
         type: 'category',
         label: 'Module 2: Digital Twins — Gazebo & Unity',
         items: [
           'module-2-digital-twins/chapter-1-why-digital-twins-matter',
           'module-2-digital-twins/chapter-2-physics-simulation-gazebo',
           'module-2-digital-twins/chapter-3-human-environments-unity',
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

import {LearningObjective, KeyTakeaway, ReviewQuestion, ConceptExplanation, DiagramPlaceholder} from '@site/src/components/EducationalComponents';

# Chapter Title

## Learning Objectives
- <LearningObjective>Students will understand...</LearningObjective>
- <LearningObjective>Students will be able to...</LearningObjective>

## Content Section

Your educational content goes here with appropriate headings and explanations.

<ConceptExplanation>
Detailed explanation of a complex concept related to digital twins or simulation.
</ConceptExplanation>

<KeyTakeaway>
Important concept or takeaway for students.
</KeyTakeaway>

<DiagramPlaceholder description="Description of what the diagram would show about simulation concepts" title="Simulation Concept Diagram" />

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

## Special Considerations for Simulation Content

Since this module covers Gazebo and Unity simulation environments but must focus on conceptual understanding:

1. **Focus on concepts**: Explain physics simulation principles, sensor modeling, and environment design without requiring actual simulation access
2. **Use text-described diagrams**: Describe visual concepts in text rather than relying on interactive elements
3. **Emphasize intuition**: Help students understand why simulation is important for Physical AI rather than how to implement it
4. **Avoid code-heavy labs**: As per system instruction, keep content conceptual rather than implementation-focused