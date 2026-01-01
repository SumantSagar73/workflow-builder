# Workflow Builder UI

A professional, interactive workflow builder built with React, focusing on a robust data structure and a seamless "infinite-canvas" user experience.

## Features

*   **Visual Workflow**: Create complex decision trees with Start, Action, Branch, and End nodes.
*   **Recursive Rendering**: Handles unlimited nested depth for complex logic flows.
*   **Visual Aesthetics**: Custom "hand-drawn" node styles with a dotted grid background.
*   **Interactive Editing**:
    *   **Add Nodes**: Context-sensitive insertion.
    *   **Delete Nodes**: Smart deletion re-links the graph (Parent -> Grandchild).
    *   **Edit Labels**: Inline editing support.
*   **State Management**:
    *   **Undo/Redo**: Full history stack implementation.
    *   **Save**: Exports workflow JSON to console.

## Project Structure

*   **Design Pattern**: Centralized normalized state (`nodes: { id: ... }`) managed via `useReducer`.
*   **Styling**: Pure CSS using modern flexbox layouts and CSS variables. No external UI frameworks.
*   **Icons**: React Icons (Feather).

## Setup & Running

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Deployment

To deploy on Vercel:
1. Push to GitHub.
2. Import project in Vercel Dashboard.
3. Select `Vite` as the framework preset.
4. Deploy.
