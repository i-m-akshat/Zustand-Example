import type { Movie } from '../../domain/entities/Movie';

interface MovieCardProps {
  movie: Movie & { inWatchList?: boolean }; 
  index: number;
  onRemove: (id: string) => void;
  onAdd: (movie: Movie) => void;
  isWatchlistTab: boolean;
}

const MovieCard = ({ movie, index, onRemove, onAdd, isWatchlistTab }: MovieCardProps) => {
  if (!movie || !movie.title) return null;

  const posterUrl = movie.poster && movie.poster !== 'N/A'
    ? movie.poster
    : 'https://via.placeholder.com/300x450?text=No+Poster';

  return (
    <div className="card" style={{ animationDelay: `${index * 0.08}s` }}>
      <div className="card-controls">
          {isWatchlistTab ? (
            <button 
              className="remove-btn" 
              onClick={(e) => { e.stopPropagation(); onRemove(movie.id); }}
              title="Remove from Watchlist"
            >
              ✕
            </button>
          ) : (
            !movie.inWatchList && (
              <button 
                className="remove-btn add-mode" 
                onClick={(e) => { e.stopPropagation(); onAdd(movie); }}
                title="Add to Watchlist"
              >
                +
              </button>
            )
          )}
      </div>
      
      <div className="card-poster" style={{ backgroundImage: `url('${posterUrl}')` }}></div>
      <div className="card-content">
        <div className="card-title">{movie.title}</div>
        <div className="card-meta">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.type}</span>
        </div>
        {movie.inWatchList && !isWatchlistTab && (
            <div className="card-tag" style={{ background: 'var(--accent-soft)', color: '#3d348b' }}>
                In Watchlist ✨
            </div>
        )}
        {!movie.inWatchList && <div className="card-tag">Curated</div>}
      </div>
    </div>
  );
};

export default MovieCard;
