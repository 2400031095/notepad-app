# ♡ my little notes

A cozy, pastel digital notebook / journal — React + Vite, frontend-only,
everything persisted to `localStorage`. No backend, no accounts, no API calls.

## Features

- Dashboard with stats, a random daily thought, and a friendly greeting
- Create / edit notes in a paper-style editor (title, content, category,
  color, favorite, pin) with a character counter and a "Saved just now ♡" flash
- Draft autosave — if you close the editor without saving, your draft is
  recovered next time you open that note
- Keyboard shortcuts: `Ctrl/Cmd+S` to save, `Escape` to close the editor,
  `N` to start a new note from anywhere
- Quick-capture floating panel (the ⚡ button) for one-click note saving
- Instant search across title, content, and category
- Favorites, Pinned, Quick Notes, and custom Categories (add your own icon + name)
- Soft-delete Trash with Restore / Permanently Delete / Empty Trash
  (with confirmation dialogs)
- Calendar view — click a date to see what you wrote that day
- Sort by Newest, Oldest, Alphabetical, Recently Updated, or Favorites
- Light and dark theme (dark mode stays cute, not just "everything black")
- Settings panel: theme, card style, font size, toggle decorative elements,
  and a "Clear all local data" reset (with confirmation)
- Fully responsive — sidebar becomes a drawer, notes go single-column,
  editor goes full-screen on mobile
- Realistic sample notes seeded on first launch so the app doesn't look empty

## Getting started

You'll need [Node.js](https://nodejs.org/) 18+ installed.

```bash
# 1. Move into the project folder
cd notepad-app

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the URL Vite prints (usually **http://localhost:5173**) in your browser.

### Building for production

```bash
npm run build      # outputs a production build to /dist
npm run preview    # preview that build locally
```

## Project structure

```
src/
├── components/       # Sidebar, Navbar, NoteCard, NoteEditor, QuickNote, etc.
├── pages/            # Home, Favorites, Pinned, Categories, Calendar, Trash, Settings
├── hooks/useNotes.js # central state (notes, categories, trash, theme, settings) + localStorage sync
├── utils/            # storage.js (localStorage helpers), sampleData.js (seed content)
├── styles/           # variables.css (design tokens/theme), global.css
├── App.jsx
└── main.jsx
```

All data lives under `localStorage` keys prefixed with `mln:` — notes,
categories, trash, theme, settings, and in-progress editor drafts. Clearing
your browser storage (or using Settings → Clear all local data) resets the
app back to its first-launch sample state.
