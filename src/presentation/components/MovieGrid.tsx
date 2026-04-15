import MovieCard from './MovieCard';
import useMovieStore from '../stores/MovieStore';
import useUiStore from '../stores/UiStore';
import MovieViewModel from '../viewmodels/MovieViewModel';

interface MovieGridProps {
  viewModel: MovieViewModel;
}

const MovieGrid = ({ viewModel }: MovieGridProps) => {
  const { searchResults, watchList, loading, error } = useMovieStore();
  const { activeTab } = useUiStore();

  const isWatchlistTab = activeTab === 'watchlist';
  const movies = isWatchlistTab ? watchList : searchResults;

  if (loading) {
    return (
      <div className="grid-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1.2rem' }}>Fetching magical movies... ✨</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ color: '#f43f5e', fontWeight: 600 }}>Oops! {error}</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="grid-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>
          {isWatchlistTab ? "Your watchlist is empty. Add some magic! 💖" : "Search for a movie to get started! 🔎"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid-container">
      <div className="grid">
        {movies.map((movie, index) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            index={index}
            onRemove={(id) => viewModel.removeFromWatchList(id)}
            onAdd={(m) => viewModel.addToWatchList(m)}
            isWatchlistTab={isWatchlistTab}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
