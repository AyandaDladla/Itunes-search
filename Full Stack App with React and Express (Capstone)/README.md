# iTunes Media Search Application

A full-stack web application that provides a comprehensive search interface for iTunes media content including music albums, movies, podcasts, audiobooks, TV shows, software, and eBooks. Built with React frontend and Express.js backend with JWT authentication.

## Purpose

This application allows users to search and explore various types of media content available on iTunes without requiring user authentication. It provides a clean, intuitive interface to discover media content with essential information like album names, artist names, cover images, and release dates. The application features a modern design with favorites management and responsive layout.

## Key Features

### Universal Apple iTunes Media Search

- **Search across multiple media types:**

  - Music (Albums & Songs)
  - Movies
  - Podcasts
  - Audiobooks
  - Short Films
  - TV Shows
  - Software
  - eBooks
  - All Media (combined search)

- **Favorites Management System:**

  - Add/remove items from favorites with one click
  - Persistent favorites storage during session
  - Dedicated favorites tab for easy access
  - Visual indicators for favorited items

- **Modern User Interface:**

  - Clean, responsive design with blue theme
  - Grid-based layout for optimal viewing
  - Hover effects and smooth animations
  - Mobile-friendly responsive design
  - Tab-based navigation (Search/Favorites)

- **Enhanced Media Display:**
  - High-quality album artwork and covers
  - Detailed information including release dates
  - Media type categorization
  - Artist and title information
  - Clickable cards for detailed views

## Technology Stack

### Frontend

- **React 18** - Modern UI library with hooks
- **Vite** - Fast development build tool
- **Axios** - HTTP client for API requests
- **CSS3** - Custom styling with grid and flexbox
- **Responsive Design** - Mobile-first approach

### Backend

- **Express.js** - Web application framework
- **JWT (JSON Web Tokens)** - Authentication system
- **Axios** - iTunes API integration
- **CORS** - Cross-origin resource sharing
- **Node.js** - JavaScript runtime

### APIs & Services

- **iTunes Search API** - Apple's official media search service
- **Custom JWT Authentication** - Secure API access

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   node index.js
   ```
   The backend will run on `http://localhost:7050`

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd "frontend/Food Quick"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## Usage

1. **Search Media:** Enter search terms in the search bar and select media type
2. **Browse Results:** View search results in a responsive grid layout
3. **Add Favorites:** Click "Add to Favorites" on any media item
4. **View Details:** Click on any media card to see detailed information
5. **Manage Favorites:** Switch to the Favorites tab to view saved items
6. **Remove Favorites:** Click "Remove" to remove items from favorites

## API Endpoints

### Authentication

- `POST /api/auth/name` - Generate JWT token for API access

### iTunes Integration

- `GET /api/itunes/search` - Search iTunes media content
- `GET /api/itunes/album/:id` - Get detailed album information
