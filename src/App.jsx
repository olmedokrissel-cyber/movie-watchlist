import { useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import movies from "./data/movies";

export default function App() {
  const [moviesList, setMoviesList] = useState(movies);
  // Task 5: Add filter state
  const [filter, setFilter] = useState("all");

  const handleToggleWatched = (id) => {
    setMoviesList(
      moviesList.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  // Task 3: Delete movie handler
  const handleDeleteMovie = (id) => {
    setMoviesList(moviesList.filter((movie) => movie.id !== id));
  };

  // Task 4: Add movie handler
  const handleAddMovie = (newMovie) => {
    setMoviesList([...moviesList, newMovie]);
  };

  // Task 5: Derive a filtered array based on current filter state
  const visibleMovies = moviesList.filter((movie) => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <p className="opacity-70">
          A collection of movies I've watched and want to watch.
        </p>
      </div>

      {/* Task 6: Render SummaryBar at top */}
      <SummaryBar movies={moviesList} />

      {/* Task 4: Render AddMovieForm above the movie grid */}
      <AddMovieForm onAddMovie={handleAddMovie} />

      {/* Task 5: Render FilterBar */}
      <FilterBar currentFilter={filter} onChangeFilter={setFilter} />

      {/* Pass the filtered visibleMovies array and delete handler down */}
      <MovieList 
        movies={visibleMovies} 
        onToggleWatched={handleToggleWatched}
        onDeleteMovie={handleDeleteMovie} 
      />
    </Layout>
  );
}