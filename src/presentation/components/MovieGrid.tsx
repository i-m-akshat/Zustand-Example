import { motion, AnimatePresence } from 'framer-motion';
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

  return (
    <div className="grid-container">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}
          >
            <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1.4rem' }}>
              Fetching magical movies... ✨
            </p>
          </motion.div>
        ) : error ? (
          <motion.div 
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}
          >
            <p style={{ color: '#f43f5e', fontWeight: 600, fontSize: '1.2rem' }}>Oops! {error} 🌸</p>
          </motion.div>
        ) : movies.length === 0 ? (
          <motion.div 
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center' }}
          >
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '400px' }}>
              {isWatchlistTab 
                ? "Your watchlist is empty. Add some magic from the search tab! 💖" 
                : "Search for your favorite movies to build your dream list! 🔎"}
            </p>
          </motion.div>
        ) : (
          <motion.div 
            key={activeTab}
            className="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {movies.map((movie, index) => (
              <MovieCard
                key={`${activeTab}-${movie.id}`}
                movie={movie}
                index={index}
                onRemove={(id) => viewModel.removeFromWatchList(id)}
                onAdd={(m) => viewModel.addToWatchList(m)}
                isWatchlistTab={isWatchlistTab}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MovieGrid;
