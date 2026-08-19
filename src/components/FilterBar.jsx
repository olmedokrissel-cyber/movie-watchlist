export default function FilterBar({ currentFilter, onChangeFilter }) {
  const filterOptions = ["all", "watched", "unwatched"];

  return (
    <div className="flex gap-2 my-4">
      {filterOptions.map((option) => (
        <button
          key={option}
          onClick={() => onChangeFilter(option)}
          className={`btn ${
            currentFilter === option ? "btn-primary" : "btn-ghost"
          } capitalize`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}