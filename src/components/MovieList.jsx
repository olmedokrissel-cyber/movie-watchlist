import React from 'react';
import MovieCard from "./MovieCard";


  // TODO: destructure props — movies
const MovieList = ({ movies }) => {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
<MovieCard key={movie.id} {...movie}/>
      ))}
    </div>
  );
};
export default MovieList;
