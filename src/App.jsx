import { useState, useEffect } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import movies from "./data/movies";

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

  // Sync movies to localStorage whenever moviesList changes
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(moviesList));
  }, [moviesList]);

  // Sync active filter to localStorage whenever filter changes
  useEffect(() => {
    localStorage.setItem("filter", filter);
  }, [filter]);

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

  // clear all movies with confirmation
  const handleClearAll = () => {
    if (confirm("Clear your entire watchlist? This cannot be undone.")) {
      setMoviesList([]);
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <p className="opacity-70">
          A collection of movies I've watched and want to watch.
        </p>
      </div>

      {/*Clear All button next to SummaryBar */}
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