import { useState, useEffect } from 'react';
import Sidebar from './presentation/components/Sidebar';
import Header from './presentation/components/Header';
import MovieGrid from './presentation/components/MovieGrid';
import CustomCursor from './presentation/components/CustomCursor';
import { movieViewModel } from './di/ServiceLocator';
import useMovieStore from './presentation/stores/MovieStore';

function App() {
  const [greeting, setGreeting] = useState('Hello, Mochi!');
  const [accentColor, setAccentColor] = useState('var(--text-main)');
  const { watchList } = useMovieStore();

  // Load watchlist and initial movies on mount
  useEffect(() => {
    movieViewModel.loadWatchList();
    movieViewModel.searchMovies("Studio Ghibli");
  }, []);

  // Custom Cursor Hover Logic
  useEffect(() => {
    const attachCursorEvents = () => {
      const targets = document.querySelectorAll('button, .nav-dot, .card, input');

      const onMouseEnter = () => document.body.classList.add('cursor-active');
      const onMouseLeave = () => document.body.classList.remove('cursor-active');

      targets.forEach(el => {
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });

      return () => {
        targets.forEach(el => {
          el.removeEventListener('mouseenter', onMouseEnter);
          el.removeEventListener('mouseleave', onMouseLeave);
        });
      };
    };

    // Re-attach whenever the UI structure changes significantly
    attachCursorEvents();
  }, [watchList]);

  const pickRandomMovie = () => {
    if (watchList.length === 0) {
      setGreeting("Add some movies first! 💖");
      setTimeout(() => setGreeting('Hello, Mochi!'), 2000);
      return;
    }
    const random = watchList[Math.floor(Math.random() * watchList.length)];

    setAccentColor('var(--accent)');
    setGreeting(`Let's watch ${random.title}!`);

    setTimeout(() => {
      setAccentColor('var(--text-main)');
      setGreeting('Hello, Mochi!');
    }, 4000);
  };

  return (
    <div className="app-root">
      <CustomCursor />

      {/* Background Blobs */}
      <div className="blob" style={{ width: '500px', height: '500px', top: '-150px', left: '-100px', background: '#fff1f2' }}></div>
      <div className="blob" style={{ width: '400px', height: '400px', bottom: '-100px', right: '0px', background: '#eff6ff', animationDelay: '-5s' }}></div>
      <div className="blob" style={{ width: '300px', height: '300px', top: '40%', right: '10%', background: '#faf5ff', animationDelay: '-2s' }}></div>

      <div className="app-window">
        <Sidebar />
        <main>
          <Header
            greeting={greeting}
            onRandomMovie={pickRandomMovie}
            viewModel={movieViewModel}
          />
          <MovieGrid viewModel={movieViewModel} />
        </main>
      </div>

      <style>{`
        #greeting { color: ${accentColor}; transition: color 0.3s; }
      `}</style>
    </div>
  );
}

export default App;
