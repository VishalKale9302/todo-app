# TaskFlow — To-Do Web App

A modern, responsive to-do application built with **React 18**, **Vite**, **JavaScript (ES6+)**, and **Tailwind CSS**. Built as a clean, portfolio-ready frontend project.

![Tech](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=fff&labelColor=15171d)
![Tech](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=fff&labelColor=15171d)
![Tech](https://img.shields.io/badge/TailwindCSS-3-38BDF8?logo=tailwindcss&logoColor=fff&labelColor=15171d)

## ✨ Features

- ✅ Add, edit (double-click a task), delete, and complete/uncomplete tasks
- 🔍 Live search across tasks
- 🗂️ Filter by All / Active / Completed, each with a live count
- 💾 Tasks and theme persist to **Local Storage** (survive page refresh)
- 🌗 Light/Dark mode toggle, respects system preference on first load
- 🛡️ Validation prevents empty tasks (on both create and edit)
- ⚠️ Confirmation dialog before deleting a task
- 📱 Fully responsive — mobile, tablet, and desktop
- 🎨 Custom design system (Space Grotesk + Inter, amber/ink palette), smooth transitions and micro-animations
- ♿ Keyboard-accessible: focus rings, Escape to close dialogs/cancel edits, Enter to save

## 🗂️ Project structure

```
src/
 ├── components/
 │    ├── Header.jsx        # Logo + theme toggle
 │    ├── TodoForm.jsx      # New task input with validation
 │    ├── SearchBar.jsx     # Live search input
 │    ├── FilterBar.jsx     # All / Active / Completed tabs
 │    ├── TodoList.jsx      # Renders TodoItem list + empty states
 │    ├── TodoItem.jsx      # Single task row: toggle, inline edit, delete
 │    ├── ConfirmDialog.jsx # Accessible delete-confirmation modal
 │    └── Footer.jsx        # Counts summary + clear completed
 ├── hooks/
 │    ├── useLocalStorage.js # Generic persisted-state hook
 │    └── useTheme.js        # Light/dark theme state + <html> class sync
 ├── utils/
 │    ├── constants.js      # Filter enums, storage keys
 │    └── todoHelpers.js    # id generation, filtering/search, counts
 ├── App.jsx                # Top-level state & composition
 ├── main.jsx                # React root
 └── index.css               # Tailwind directives + base styles
```

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The app runs at `http://localhost:5173` by default.

## 🧰 Tech stack

- **React 18** — functional components + hooks only (`useState`, `useEffect`, `useMemo`)
- **Vite** — dev server and build tooling
- **Tailwind CSS** — utility-first styling with a custom theme (`tailwind.config.js`)
- **react-icons** (Feather set) — iconography

## 📝 Notes

- All task data lives in `localStorage` under the key `taskflow-tasks`; the theme preference is stored under `taskflow-theme`.
- No backend/API is required — this is a fully client-side application.
