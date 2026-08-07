import React from 'react';

  const MovieCard = ({
  title,
  poster,
  year,
  genre,
  rating,
  watched }) => {
  
  return (
    <div className="card">
      <figure>
        <img
          src={poster}
          alt={title}
          className="w-full h-80 object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {title}
          {rating >= 8 && (
            <span className="badge badge-warning">Top Rated</span>
          )}
        </h2>
        <p className="subtitle">
          {genre} • {year}
        </p>
        <p className="rating">
          ⭐ {rating}
        </p>
        <div className="card-actions">
          {watched? (
            <span className="badge badge-sucess">Watched ✓</span>
          ) : (
            <span className="badge badge-ghost">Unwatched</span>
          )
          }
        </div>
      </div>
    </div>
  )};

export default MovieCard;
