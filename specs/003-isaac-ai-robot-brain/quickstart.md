# Quickstart Guide: Module 3: The AI–Robot Brain — NVIDIA Isaac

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

## Adding the Isaac AI Robot Brain Educational Module

1. **Create Module Directory**
   ```bash
   mkdir -p docs/module-3-isaac-ai-brain
   ```

2. **Create Chapter Files**
   ```bash
   touch docs/module-3-isaac-ai-brain/chapter-1-isaac-sim-synthetic-data.mdx
   touch docs/module-3-isaac-ai-brain/chapter-2-perception-localization-slam.mdx
   touch docs/module-3-isaac-ai-brain/chapter-3-planning-movement-nav2.mdx
   ```

3. **Update Sidebar Configuration**
   Edit `sidebars.js` to include the new module:
   ```javascript
   module.exports = {
     // Existing tutorialSidebar, ros2ModuleSidebar, digitalTwinsModuleSidebar...

     // Add isaac ai robot brain module sidebar
     isaacModuleSidebar: [
       {
         type: 'category',
         label: 'Module 3: The AI–Robot Brain — NVIDIA Isaac',
         items: [
           'module-3-isaac-ai-brain/chapter-1-isaac-sim-synthetic-data',
           'module-3-isaac-ai-brain/chapter-2-perception-localization-slam',
           'module-3-isaac-ai-brain/chapter-3-planning-movement-nav2',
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

import {LearningObjective, MentalModel, KeyTakeaway, ReviewQuestion, DiagramPlaceholder} from '@site/src/components/EducationalComponents';

# Chapter Title

## Learning Objectives
- <LearningObjective>Students will understand...</LearningObjective>
- <LearningObjective>Students will be able to...</LearningObjective>

## Mental Models
<MentalModel>
A conceptual framework for understanding complex Isaac concepts.
</MentalModel>

## Content Section

Your educational content goes here with appropriate headings and explanations.

<KeyTakeaway>
Important concept or takeaway for students.
</KeyTakeaway>

<DiagramPlaceholder description="Description of what the diagram would show about Isaac concepts" title="Isaac Concept Diagram" />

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

## Special Considerations for Isaac Content

Since this module covers NVIDIA Isaac simulation environments but must focus on conceptual understanding:

1. **Focus on concepts**: Explain Isaac simulation principles, perception, localization, and planning without requiring actual Isaac access
2. **Use text-described diagrams**: Describe visual concepts in text rather than relying on interactive elements
3. **Emphasize intuition**: Help students understand how Isaac enables perception → localization → planning clearly rather than how to implement it
4. **Avoid code-heavy labs**: As per system instruction, keep content conceptual rather than implementation-focused