# AI Wishlist

A modern, responsive wishlist web app built with React, TypeScript, Vite, and TailwindCSS.

## Features

- Add wishlist items with title, description, and category
- Delete items
- Mark items as completed
- Filter by category
- Search items by title or description
- Persistent data with `localStorage`
- Dark mode toggle
- Responsive mobile-first design
- Smooth UI animations
- Toast notifications and empty state UI
- Statistics panel with completed and pending counts

## Tech Stack

- React
- TypeScript
- Vite
- TailwindCSS

## Project Structure

- `src/components/` — reusable UI components
- `src/hooks/` — custom hooks
- `src/types/` — TypeScript data models
- `src/data/` — static category data
- `hooks/` — developer utilities like `validate-input.js` and `pre-commit.js`

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the app at `http://localhost:5173`.

## Build for Production

```bash
npm run build
```

## Notes

- No backend or database is included; all data is stored locally in the browser.
- Dark mode state is persisted in `localStorage`.
- The project is designed for clean, production-like UI and architecture.
