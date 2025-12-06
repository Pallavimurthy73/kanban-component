# kanban-component
# Kanban Board Component

This project implements an interactive Kanban Board view using React, TypeScript, Vite, and Tailwind CSS for the “Kanban Board View” frontend assignment.[file:3]

The board supports:
- Three main columns (To Do, In Progress, Done) managed through a `useKanbanBoard` hook.
- Drag-and-drop to move tasks between columns.
- A Task Modal to create and edit tasks directly on the board.
- Storybook documentation with a `KanbanBoard` Default story that showcases the component.[file:3]

## Project structure

Key files and folders:

- `package.json` – project dependencies and scripts  
- `vite.config.ts` – Vite configuration  
- `tailwind.config.js`, `postcss.config.js` – Tailwind and PostCSS setup  
- `.storybook/` – Storybook configuration (`main.ts`, `preview.ts`)  
- `src/`
  - `main.tsx`, `App.tsx` – app entry and root component
  - `components/KanbanBoard/`
    - `KanbanBoard.tsx` – main Kanban board component  
    - `KanbanBoard.stories.tsx` – Storybook story  
    - `KanbanBoard.types.ts` – shared TypeScript types  
    - `KanbanColumn.tsx` – column component  
    - `KanbanCard.tsx` – task card component  
    - `TaskModal.tsx` – modal for creating and editing tasks  
  - `hooks/useKanbanBoard.ts` – board state and task operations.[file:3]

## Getting started


1. Install dependencies:
   npm install

2. Run the development server:
   npm run dev

Then open `http://localhost:5173` in your browser.

3. Run Storybook:
   npm run storybook


Then open `http://localhost:6006` in your browser.[file:3]

## Features implemented

- Responsive Kanban layout with horizontal scrolling for columns.  
- Task cards showing title, priority, description, and tags.  
- Native drag-and-drop interaction to reorder tasks across columns.  
- Modal dialog for adding new tasks and editing existing ones.  
- Storybook story demonstrating the KanbanBoard component in isolation.[file:3]


