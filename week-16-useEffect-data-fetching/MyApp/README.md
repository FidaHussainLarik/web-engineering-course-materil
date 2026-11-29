# Movie and TV Search

A React app that searches the TVMaze public API as the user types.

## Features

- Debounced search to reduce API requests
- Loading, error, empty, and results UI states
- Cancelled outdated requests with `AbortController`
- Responsive display of posters, years, genres, and ratings

## Run locally

```bash
npm install
npm run dev
```