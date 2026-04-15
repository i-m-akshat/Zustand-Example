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
        <h1 id="greeting">{greeting}</h1>
        <p>Ready for a cozy movie night? ✨</p>
      </div>
      <div className="controls">
        <button
          className="btn random-btn"
          onClick={onRandomMovie}
          style={{ height: '48px', whiteSpace: 'nowrap' }}
        >
          Pick for me!
        </button>
        <SearchBar onSearch={handleSearch} />
      </div>
    </header>
  );
};

export default Header;
