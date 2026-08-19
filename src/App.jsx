import { useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import movies from "./data/movies";

export default function App() {
  const [moviesList, setMoviesList] = useState(movies);
  const [filter, setFilter] = useState("all");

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

      <SummaryBar movies={moviesList} />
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