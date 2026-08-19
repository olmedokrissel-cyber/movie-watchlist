import React from 'react';
import MovieCard from "./MovieCard";

const MovieList = ({ movies, onToggleWatched }) => {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard 
          key={movie.id} 
          {...movie} 
          onToggleWatched={onToggleWatched}
        />
      ))}
    </div>
  );
};

export default MovieList;