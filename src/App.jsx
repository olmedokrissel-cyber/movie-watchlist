import { useState, useEffect } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import movies from "./data/movies";

// Imports for TMDB search
import { searchMovies, toWatchlistMovie } from "./api/tmdb";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";

export default function App() {
  // Restore movies from localStorage on mount
  const [moviesList, setMoviesList] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : movies;
  });

  // Restore active filter from localStorage 
  const [filter, setFilter] = useState(() => {
    return localStorage.getItem("filter") || "all";
  });

  // NEW state — for TMDB search
  const [results, setResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync movies to localStorage whenever moviesList changes
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(moviesList));
  }, [moviesList]);

  // Sync active filter to localStorage whenever filter changes
  useEffect(() => {
    localStorage.setItem("filter", filter);
  }, [filter]);

  // Fetch movies from TMDB whenever search term changes
  useEffect(() => {
    // FIX 1: Kapag walang nilalaman ang search, burahin pati lumang results at error
    if (!searchTerm || !searchTerm.trim()) {
      setResults([]);
      setError(null);
      setIsLoading(false);
      return;
    }

    let isCancelled = false;

    const fetchResults = async () => {
      setIsLoading(true);
      setError(null);   // FIX 2: Clear lumang error
      setResults([]);  // FIX 3: Clear lumang results bago mag-fetch ulit

      try {
        const data = await searchMovies(searchTerm);
        if (!isCancelled) {
          setResults(data || []);
        }
      } catch (err) {
        if (!isCancelled) {
          setError("Failed to fetch movies. Please check your network connection.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchResults();

    return () => {
      isCancelled = true; // ignore stale response if user searches again
    };
  }, [searchTerm]);

  const visibleMovies = moviesList.filter((movie) => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  // Sync Document Title 
  useEffect(() => {
    const filterLabel =
      filter === "watched"
        ? "Watched Movies"
        : filter === "unwatched"
        ? "Unwatched Movies"
        : "Movie Watchlist";

    document.title = `${filterLabel} (${visibleMovies.length})`;
  }, [filter, visibleMovies.length]);

  const handleToggleWatched = (id) => {
    setMoviesList(
      moviesList.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  const handleDeleteMovie = (id) => {
    setMoviesList(moviesList.filter((movie) => movie.id !== id));
  };

  const handleAddMovie = (newMovie) => {
    setMoviesList([...moviesList, newMovie]);
  };

  // Add movie from TMDB search results to state
  const handleAddFromSearch = (tmdbMovie) => {
    // Avoid adding duplicates (checks using moviesList state)
    if (moviesList.some((m) => m.id === tmdbMovie.id)) return;
    
    const watchlistMovie = toWatchlistMovie(tmdbMovie);
    setMoviesList([...moviesList, watchlistMovie]);
  };

  // clear all movies with confirmation
  const handleClearAll = () => {
    if (confirm("Clear your entire watchlist? This cannot be undone.")) {
      setMoviesList([]);
    }
  };

  return (
    <Layout>
      {/* 1. Header / Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <p className="opacity-70">
          A collection of movies I've watched and want to watch.
        </p>
      </div>

      {/* 2. NEW: TMDB Search Section */}
      <div className="mb-8 p-4 bg-base-200 rounded-lg">
        <SearchBar onSearch={setSearchTerm} />
        <SearchResults 
          results={results} 
          isLoading={isLoading} 
          error={error} 
          onAdd={handleAddFromSearch} 
        />
      </div>

      <hr className="my-6 border-base-300" />

      {/* 3. Personal Watchlist Section */}
      <div className="flex items-center justify-between mb-4">
        <SummaryBar movies={moviesList} />
        <button className="btn btn-error btn-sm" onClick={handleClearAll}>
          Clear All
        </button>
      </div>

      <AddMovieForm onAddMovie={handleAddMovie} />
      <FilterBar currentFilter={filter} onChangeFilter={setFilter} />

      <MovieList
        movies={visibleMovies}
        onToggleWatched={handleToggleWatched}
        onDeleteMovie={handleDeleteMovie}
      />
    </Layout> 
  );
}