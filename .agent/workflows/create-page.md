---
description: How to create a new page using the Taskbox Design System
---

When the user asks to "create a new page" or "add a screen", follow these steps:

1. **Understand Requirements**: 
   - Ask for the page name, layout (top/bottom sections), and components needed (Label, InputBox, Button, Image).
2. **Reference Rules**:
   - ALWAYS read and follow the guidelines in `/Users/kuldeeppatwal/Workspaces/taskbox/PAGE_CREATION_RULES.md` for JSON schema and component props.
3. **Generate Configuration**:
   - Create a `Confi.json` file in `src/Page/Screen[Name]/`.
   - Use design tokens (`background.global`, `text.primary`, `spacing.md`) to maintain consistency.
4. **Create Screen Component**:
   - Create a `Screen[Name].tsx` file that imports the `UIRenderer` and passes the `Confi.json` data to it.
5. **Verify**:
   - Ensure all component types and prop names match the `UIRenderer.tsx` logic.
   - Example `UIRenderer` usage:
     ```tsx
     import React from 'react';
     import { UIRenderer } from '../../MasterConfig/UIRenderer';
     import ConfigData from './Confi.json';

     const ScreenMyPage = () => {
         return <UIRenderer config={ConfigData} />;
     };

     export default ScreenMyPage;
     ```
6. **Polishing**:
   - Ensure proper spacing and typography variants are used.
   - Add subtitles or helper text where appropriate.
