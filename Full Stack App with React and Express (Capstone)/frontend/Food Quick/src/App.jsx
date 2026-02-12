import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [token, setToken] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [mediaType, setMediaType] = useState("all");
  const [searchResults, setSearchResults] = useState([]);
  const [error, setError] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState("search");

  // Auto-authenticate on component mount
  useEffect(() => {
    const authenticateUser = async () => {
      try {
        // Check for existing token first
        const savedToken = localStorage.getItem("token");
        if (savedToken) {
          setToken(savedToken);
          return;
        }

        // Auto-generate a JWT token for API access
        const response = await axios.post(
          "http://localhost:7050/api/auth/name",
          {
            name: "AppUser", // Generic user name since authentication is not required
          }
        );

        if (response.data.success) {
          const authToken = response.data.data.token;
          setToken(authToken);
          localStorage.setItem("token", authToken);
        }
      } catch (error) {
        console.error("Auto-authentication failed:", error);
        setError("Failed to initialize app. Please refresh the page.");
      }
    };

    authenticateUser();
  }, []);

  // Clear data when token expires
  const handleTokenExpiry = () => {
    setToken(null);
    localStorage.removeItem("token");
    setSearchResults([]);
    setSelectedAlbum(null);
    setSearchTerm("");
    setMediaType("all");
    // Automatically re-authenticate
    window.location.reload();
  };

  // Search iTunes API with JWT authentication
  const searchMusic = async (term, media = "all") => {
    if (!term.trim()) return;

    try {
      setError(null);
      console.log("Searching for:", {
        term,
        media,
        token: token ? "present" : "missing",
      });

      const response = await axios.get(
        `http://localhost:7050/api/itunes/search`,
        {
          params: { term, media },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Search response:", response.data);

      if (response.data.success) {
        console.log("Search results:", response.data.data);
        setSearchResults(response.data.data);
        setActiveTab("search");
      }
    } catch (error) {
      console.error("Error searching music:", error);
      if (error.response?.status === 403) {
        setError("Session expired. Refreshing app...");
        handleTokenExpiry();
      } else {
        setError("Failed to search music. Please try again.");
      }
    }
  };

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    searchMusic(searchTerm, mediaType);
  };

  // Get album details with JWT authentication
  const getAlbumDetails = async (albumId) => {
    try {
      console.log("Getting album details for ID:", albumId);

      const response = await axios.get(
        `http://localhost:7050/api/itunes/album/${albumId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Album details response:", response.data);

      if (response.data.success) {
        setSelectedAlbum(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching album details:", error);
      if (error.response?.status === 403) {
        setError("Session expired. Refreshing app...");
        handleTokenExpiry();
      } else {
        setError("Failed to fetch album details.");
      }
    }
  };

  // Format release date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Favorites functionality
  const addToFavorites = (item) => {
    if (!favorites.some((fav) => fav.itemId === item.itemId)) {
      setFavorites([...favorites, item]);
    }
  };

  const removeFromFavorites = (itemId) => {
    setFavorites(favorites.filter((fav) => fav.itemId !== itemId));
  };

  const isFavorite = (itemId) => {
    return favorites.some((fav) => fav.itemId === itemId);
  };

  const toggleFavorite = (item) => {
    if (isFavorite(item.itemId)) {
      removeFromFavorites(item.itemId);
    } else {
      addToFavorites(item);
    }
  };

  // Render media card component
  const MediaCard = ({ item, showFavoriteButton = true }) => (
    <div
      key={item.itemId}
      className="cart-item album-card"
      onClick={() => getAlbumDetails(item.itemId)}
    >
      <div className="item-details">
        <img
          src={item.coverImage}
          alt={item.itemName}
          className="album-cover-card"
        />
        <h4>{item.itemName}</h4>
        <p className="artist-name-card">{item.artistName}</p>
        <p className="release-date-card">{formatDate(item.releaseDate)}</p>
        <p className="media-type-card">{item.mediaType}</p>
        {showFavoriteButton && (
          <button
            className={`favorite-btn ${
              isFavorite(item.itemId) ? "favorite-active" : ""
            }`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(item);
            }}
          >
            {isFavorite(item.itemId) ? "Remove" : "Add to Favorites"}
          </button>
        )}
      </div>
    </div>
  );

  // Show error if token failed to generate
  if (!token) {
    return (
      <div className="app-container">
        <div className="main-app">
          <div className="error-message">
            <h1>iTunes Media Search</h1>
            <p>Failed to initialize app. Please refresh the page.</p>
            <button
              className="back-btn"
              onClick={() => window.location.reload()}
            >
              Refresh
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show album details view
  if (selectedAlbum) {
    return (
      <div className="app-container">
        <div className="main-app">
          <div className="header-container album-details">
            <button className="back-btn" onClick={() => setSelectedAlbum(null)}>
              ← Back to{" "}
              {activeTab === "search" ? "Search Results" : "Favorites"}
            </button>
          </div>
          <div className="checkout-wrapper">
            <div className="customer-details">
              <div className="form-group">
                <img
                  src={selectedAlbum.coverImage}
                  alt={selectedAlbum.itemName}
                  className="album-cover-large album-cover-detail"
                />
              </div>
              <div className="form-group">
                <h1>{selectedAlbum.itemName}</h1>
                <h2>by {selectedAlbum.artistName}</h2>
                <p>
                  <strong>Release Date:</strong>{" "}
                  {formatDate(selectedAlbum.releaseDate)}
                </p>
                <p>
                  <strong>Media Type:</strong> {selectedAlbum.mediaType}
                </p>
                {selectedAlbum.genre && (
                  <p>
                    <strong>Genre:</strong> {selectedAlbum.genre}
                  </p>
                )}
                {selectedAlbum.trackCount && (
                  <p>
                    <strong>Track Count:</strong> {selectedAlbum.trackCount}
                  </p>
                )}
                <button
                  className={`favorite-btn ${
                    isFavorite(selectedAlbum.itemId) ? "favorite-active" : ""
                  }`}
                  onClick={() => toggleFavorite(selectedAlbum)}
                >
                  {isFavorite(selectedAlbum.itemId)
                    ? "Remove from Favorites"
                    : "Add to Favorites"}
                </button>
              </div>
            </div>

            {selectedAlbum.tracks && selectedAlbum.tracks.length > 0 && (
              <div className="cart-items">
                <h3>Track List</h3>
                {selectedAlbum.tracks.map((track, index) => (
                  <div key={track.trackId || index} className="cart-item">
                    <div className="item-details">
                      <span className="track-number">
                        {track.trackNumber || index + 1}.
                      </span>
                      <h4>{track.trackName}</h4>
                    </div>
                    <div className="item-total">
                      {track.duration && (
                        <span>
                          {Math.floor(track.duration / 60000)}:
                          {(Math.floor(track.duration / 1000) % 60)
                            .toString()
                            .padStart(2, "0")}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main app view
  return (
    <div className="app-container">
      <div className="main-app">
        <div className="header-container">
          <h1>iTunes Media Search</h1>
          <div className="favorites-indicator">
            {favorites.length} favorites
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === "search" ? "active" : ""}`}
            onClick={() => setActiveTab("search")}
          >
            Search
          </button>
          <button
            className={`tab-btn ${activeTab === "favorites" ? "active" : ""}`}
            onClick={() => setActiveTab("favorites")}
          >
            Favorites ({favorites.length})
          </button>
        </div>

        {/* Search Tab */}
        {activeTab === "search" && (
          <>
            <form className="search-bar" onSubmit={handleSearch}>
              <div className="search-controls">
                <input
                  type="text"
                  placeholder="Search for media, artists, or titles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <select
                  value={mediaType}
                  onChange={(e) => setMediaType(e.target.value)}
                  className="media-select"
                >
                  <option value="all">All Media</option>
                  <option value="music">Music</option>
                  <option value="movie">Movies</option>
                  <option value="podcast">Podcasts</option>
                  <option value="audiobook">Audiobooks</option>
                  <option value="shortFilm">Short Films</option>
                  <option value="tvShow">TV Shows</option>
                  <option value="software">Software</option>
                  <option value="ebook">eBooks</option>
                </select>
                <button type="submit" className="search-button">
                  Search
                </button>
              </div>
            </form>

            {error && <div className="error-message">{error}</div>}

            <div className="search-results-grid">
              {searchResults.map((item) => (
                <MediaCard key={item.itemId} item={item} />
              ))}
            </div>
          </>
        )}

        {/* Favorites Tab */}
        {activeTab === "favorites" && (
          <>
            <div className="favorites-header">
              <h2>Your Favorites ({favorites.length} items)</h2>
            </div>

            {favorites.length > 0 ? (
              <div className="search-results-grid">
                {favorites.map((item) => (
                  <MediaCard
                    key={item.itemId}
                    item={item}
                    showFavoriteButton={true}
                  />
                ))}
              </div>
            ) : (
              <div className="no-results-container">
                <h3>No Favorites Yet</h3>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
