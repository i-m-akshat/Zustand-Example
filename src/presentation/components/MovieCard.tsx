import { motion } from 'framer-motion';
import { Heart, HeartOff, Star } from 'lucide-react';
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
    <motion.div 
      className="card"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.05,
        type: "spring",
        stiffness: 260,
        damping: 20 
      }}
      whileHover={{ y: -15, rotate: index % 2 === 0 ? 1 : -1 }}
    >
      <div className="card-controls">
          {isWatchlistTab ? (
            <motion.button 
              className="remove-btn" 
              onClick={(e) => { e.stopPropagation(); onRemove(movie.id); }}
              title="Remove from Watchlist"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.8 }}
            >
              <HeartOff size={20} fill="currentColor" />
            </motion.button>
          ) : (
            !movie.inWatchList && (
              <motion.button 
                className="remove-btn add-mode" 
                onClick={(e) => { e.stopPropagation(); onAdd(movie); }}
                title="Add to Watchlist"
                whileHover={{ scale: 1.2, rotate: -10 }}
                whileTap={{ scale: 0.8 }}
              >
                <Heart size={20} />
              </motion.button>
            )
          )}
      </div>
      
      <motion.div 
        className="card-poster" 
        style={{ backgroundImage: `url('${posterUrl}')` }}
        whileHover={{ scale: 1.05 }}
      />
      
      <div className="card-content">
        <div className="card-title">{movie.title}</div>
        <div className="card-meta">
          <Star size={14} fill="#FCD34D" color="#FCD34D" />
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.type}</span>
        </div>
        
        {movie.inWatchList && !isWatchlistTab && (
            <div className="card-tag" style={{ background: 'var(--accent-mint)', color: '#065f46' }}>
                In Watchlist ✨
            </div>
        )}
        {!movie.inWatchList && <div className="card-tag">Curated</div>}
      </div>
    </motion.div>
  );
};

export default MovieCard;
