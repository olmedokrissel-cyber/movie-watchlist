import React from 'react';

const MovieCard = ({
  id,
  title,
  poster,
  year,
  genre,
  rating,
  watched,
  onToggleWatched,
  onDelete
}) => {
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
        <div className="card-actions flex justify-between items-center">
          <button
            onClick={() => onToggleWatched(id)}
            className={`badge ${watched ? "badge-success" : "badge-ghost"}`}
          >
            {watched ? "Watched ✓" : "Unwatched"}
          </button>

          {/* Task 3: Delete button */}
          <button
            onClick={() => onDelete(id)}
            className="btn btn-error btn-xs"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;