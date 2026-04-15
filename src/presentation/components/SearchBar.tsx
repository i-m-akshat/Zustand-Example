import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import useUiStore from '../stores/UiStore';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const { searchQuery, setSearchQuery } = useUiStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <motion.form 
      className="search-bar" 
      onSubmit={handleSubmit}
      whileFocus={{ scale: 1.02 }}
    >
      <Search size={20} color="#94a3b8" strokeWidth={3} />

      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <motion.button 
        type="submit" 
        className="btn add-btn" 
        style={{ padding: '8px 20px', fontSize: '0.9rem' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Search
      </motion.button>
    </motion.form>
  );
};

export default SearchBar;
