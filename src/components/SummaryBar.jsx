export default function SummaryBar({ movies }) {
  const total = movies.length;
  const watched = movies.filter((m) => m.watched).length;
  const unwatched = movies.filter((m) => !m.watched).length;

  return (
    <div className="flex gap-6 p-4 mb-6 bg-base-200 rounded-box">
      <div><strong>Total:</strong> {total}</div>
      <div><strong>Watched:</strong> {watched}</div>
      <div><strong>Unwatched:</strong> {unwatched}</div>
    </div>
  );
}   