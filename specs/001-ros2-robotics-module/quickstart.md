# Quickstart Guide: Module 1: ROS 2 — The Robotic Nervous System

## Setup

1. **Prerequisites**
   - Node.js 18+ installed
   - Git installed
   - Basic knowledge of command line tools

2. **Clone and Setup Docusaurus Project**
   ```bash
   # If starting from scratch
   npx create-docusaurus@latest my-website classic

   # Navigate to project
   cd my-website
   ```

3. **Install Additional Dependencies**
   ```bash
   npm install --save @docusaurus/module-type-aliases @docusaurus/types
   ```

## Adding the Educational Module

1. **Create Module Directory**
   ```bash
   mkdir -p docs/module-1-ros2-nervous-system
   ```

2. **Create Chapter Files**
   ```bash
   touch docs/module-1-ros2-nervous-system/chapter-1-ros2-nervous-system.mdx
   touch docs/module-1-ros2-nervous-system/chapter-2-bridging-ai-agents.mdx
   touch docs/module-1-ros2-nervous-system/chapter-3-urdf-representation.mdx
   ```

3. **Update Sidebar Configuration**
   Edit `sidebars.js` to include the new module:
   ```javascript
   module.exports = {
     docs: [
       {
         type: 'category',
         label: 'Module 1: ROS 2 — The Robotic Nervous System',
         items: [
           'module-1-ros2-nervous-system/chapter-1-ros2-nervous-system',
           'module-1-ros2-nervous-system/chapter-2-bridging-ai-agents',
           'module-1-ros2-nervous-system/chapter-3-urdf-representation',
         ],
       },
       // ... other modules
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

import {LearningObjective, KeyTakeaway, ReviewQuestion} from '@site/src/components/EducationalComponents';

# Chapter Title

## Learning Objectives
- <LearningObjective>Students will understand...</LearningObjective>
- <LearningObjective>Students will be able to...</LearningObjective>

## Content Section

Your educational content goes here with appropriate headings and explanations.

<KeyTakeaway>
Important concept or takeaway for students.
</KeyTakeaway>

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