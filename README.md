# CineSearch — React Movie Discovery App

A responsive movie discovery web application built with **React**, **Vite**, and **Tailwind CSS**, powered by the **TMDB API**. Curated for Tamil, South Indian, Pan-Indian, and International cinema with instant search, detailed cast & metadata views, and persistent favorites.

## Features

- **Curated Regional & Global Feed:** Combines Tamil, South Indian (`ta|te|ml|kn`), Pan-Indian (`hi`), and International releases via TMDB `/discover` and `/movie/popular` endpoints with one-click category filtering.
- **Controlled Search & Validation:** Search movies by title with inline empty-query validation, clear reset button, and empty-state feedback.
- **Dynamic Movie Details (`/movie/:id`):** Displays backdrop artwork, poster, rating, runtime, release date, genres, overview, and top-billed cast.
- **Persistent Favorites:** Global state managed via React Context API (`FavoritesContext`) backed by a custom `useLocalStorage` hook so saved movies persist across browser refreshes.
- **Resilient Network Handling:** Uses `AbortController` to cancel stale in-flight requests alongside dedicated loading spinners and error retry states.

## Tech Stack

- **Frontend:** React 19, Vite, React Router DOM
- **Styling:** Tailwind CSS, Lucide React Icons
- **API:** The Movie Database (TMDB) REST API v3
- **State & Storage:** React Context API + Custom `useLocalStorage` Hook

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Krishnagsk19/movie-search-app.git](https://github.com/Krishnagsk19/movie-search-app.git)
   cd movie-search-app
