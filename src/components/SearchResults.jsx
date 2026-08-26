import { getPosterUrl } from "../api/tmdb";

const SearchResults = ({ results = [], onAdd, isLoading, error }) => {
  // 1. Unahing i-render ang Loading state
  if (isLoading) return <p className="mt-4 opacity-70">Loading movies...</p>;

  // 2. Unahing i-render ang Error state kapag offline o may problema sa API Key
  if (error) return <p className="mt-4 text-error font-bold">{error}</p>;

  // 3. Kapag walang error at walang resulta, saka mag-return ng null
  if (!results || results.length === 0) return null;

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Search Results</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {results.map((movie) => (
          <div key={movie.id} className="card bg-base-100 shadow-md p-4 flex flex-col justify-between">
            <div>
              <img
                src={getPosterUrl(movie.poster_path)}
                alt={movie.title}
                className="w-full h-48 object-cover rounded-md mb-2"
              />

              <h3 className="font-bold text-lg">{movie.title}</h3>
              <p className="text-sm opacity-70 mb-2">
                {movie.release_date ? movie.release_date.slice(0, 4) : "N/A"} • ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "—"}
              </p>
            </div>

            <button
              className="btn btn-primary btn-sm w-full mt-2"
              onClick={() => onAdd(movie)}
            >
              Add to Watchlist
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;