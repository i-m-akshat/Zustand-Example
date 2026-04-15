import { motion, AnimatePresence } from 'framer-motion';
import { Dices } from 'lucide-react';
import SearchBar from './SearchBar';
import MovieViewModel from '../viewmodels/MovieViewModel';

interface HeaderProps {
  greeting: string;
  onRandomMovie: () => void;
  viewModel: MovieViewModel;
}

const Header = ({ greeting, onRandomMovie, viewModel }: HeaderProps) => {
  const handleSearch = (query: string) => {
    viewModel.searchMovies(query);
  };

  return (
    <header>
      <div className="welcome-text">
        <AnimatePresence mode="wait">
          <motion.h1
            key={greeting}
            id="greeting"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {greeting}
          </motion.h1>
        </AnimatePresence>
        <p>Ready for a cozy movie night? ✨</p>
      </div>
      <div className="controls">
        <motion.button
          className="btn random-btn"
          onClick={onRandomMovie}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ height: '56px', whiteSpace: 'nowrap' }}
        >
          <Dices size={22} />
          Pick for me!
        </motion.button>
        <SearchBar onSearch={handleSearch} />
      </div>
    </header>
  );
};

export default Header;
