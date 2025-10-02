# GitHub Repository Explorer

A modern and user-friendly GitHub repository discovery application. Users can search GitHub profiles, view repositories, and add them to favorites.

## Features

-  **Smart Search** - GitHub username search and suggestions
-  **Responsive Design** - Mobile and desktop compatible
-  **Dark/Light Theme** - Theme switching based on user preference
-  **Favorites** - Save favorite repositories
-  **Search History** - View recent searches
-  **Fast Loading** - Optimized performance with cache system
-  **Modern UI** - Stylish design with Bootstrap

## Technologies

- **React 18** - Modern React hooks and context API
- **TypeScript** - Type safety
- **React Bootstrap** - UI components
- **GitHub API** - Repository data
- **LocalStorage** - Data storage

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build
```

## Project Structure

```
src/
├── components/          # UI components
├── context/            # React Contexts
│   ├── Theme/          # Theme management
│   ├── Search/         # Search history
│   └── Favorites/      # Favorite repositories
├── hooks/              # Custom hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── styles.css          # Global styles
```

## Usage

1. **Search** - Enter GitHub username
2. **Explore Repositories** - View stars, language, fork counts
3. **Add to Favorites** - Save your favorite repos
4. **Change Theme** - Switch between Dark/Light mode

## Feature Details

- **Debounced Search** - API optimization with 500ms delay
- **Smart Caching** - 5 minutes repository, 2 minutes suggestion cache
- **Error Handling** - User-friendly error messages
- **Loading States** - Loading experience with skeleton loader

## Responsive

- **Mobile First** - Mobile-first design
- **Breakpoints** - 768px, 992px, 1200px
- **Flexible Grid** - Bootstrap grid system

## Theme System

- **CSS Variables** - Dynamic color changes
- **Bootstrap Integration** - `data-bs-theme` attribute
- **Smooth Transitions** - Smooth transitions

---

**Developer:** Su Naz Aloglu