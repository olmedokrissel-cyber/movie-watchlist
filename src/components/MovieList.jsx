import React from 'react';
import MovieCard from "./MovieCard";

const MovieList = ({ movies, onToggleWatched, onDeleteMovie }) => {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard 
          key={movie.id} 
          {...movie} 
          onToggleWatched={onToggleWatched}
          onDelete={onDeleteMovie} 
        />
      ))}
    </div>
  );
};

export default MovieList;