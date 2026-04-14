# AI & Data Science Portfolio Website Implementation Plan

Create a modern, clean, and minimal portfolio website for an AI & Data Science student.

## User Review Required

> [!IMPORTANT]
> The website will be built using **React** and **Vanilla CSS**.
> The provided color palette (#2A363B, #99B898, #FECEA8, #FF847C, #E84A5F) will be used for a professional dark theme.
> We will use **Recharts** for the interactive data science visualizations.

## Proposed Changes

We will initialize a new React project using Vite and build the following sections:

### Foundation
- [NEW] `src/App.css` - Global styles, CSS variables for colors, typography, and layout.
- [NEW] `src/App.jsx` - Main app structure and layout components.

### Components
- [NEW] `src/components/Navbar.jsx` - Navigation with smooth scroll links.
- [NEW] `src/components/Hero.jsx` - Name, tagline, personal photo placeholder, and CV button.
- [NEW] `src/components/About.jsx` - Professional summary section.
- [NEW] `src/components/Skills.jsx` - Categorized skill cards (Programming, Data Science, Tools).
- [NEW] `src/components/Projects.jsx` - Portfolio projects display.
- [NEW] `src/components/DataScience.jsx` - Interactive charts using Recharts.
- [NEW] `src/components/Resume.jsx` - Resume preview and download section.
- [NEW] `src/components/Contact.jsx` - Contact info and social links.

## Open Questions

1. Do you have a specific profile image or should I use a generic AI-themed placeholder?
2. Are there any specific projects you would like me to pre-fill?
3. Would you like a specific library for smooth scroll (e.g., `framer-motion` or standard CSS)?

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure the project compiles without errors.
- Use the browser tool to verify the layout, responsiveness, and interactivity of the charts.

### Manual Verification
- Check smooth scrolling functionality.
- Verify hover effects on buttons and cards.
- Ensure the dark theme adheres to the specified color palette.
