import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from './presentation/components/Sidebar';
import Header from './presentation/components/Header';
import MovieGrid from './presentation/components/MovieGrid';
import CustomCursor from './presentation/components/CustomCursor';
import { movieViewModel } from './di/ServiceLocator';
import useMovieStore from './presentation/stores/MovieStore';

function App() {
  const [greeting, setGreeting] = useState('Hello, Mochi!');
  const [accentColor, setAccentColor] = useState('var(--text-main)');
  const { watchList, loading } = useMovieStore();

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

    // Re-attach whenever the UI structure changes significantly (like loading finishing)
    if (!loading) {
      setTimeout(attachCursorEvents, 100); 
    }
  }, [watchList, loading]);

  const pickRandomMovie = () => {
    if (watchList.length === 0) {
      setGreeting("Add some movies first! 💖");
      setTimeout(() => setGreeting('Hello, Mochi!'), 2000);
      return;
    }
    const random = watchList[Math.floor(Math.random() * watchList.length)];

    setAccentColor('var(--accent)');
    setGreeting(`Watch ${random.title}!`);

    setTimeout(() => {
      setAccentColor('var(--text-main)');
      setGreeting('Hello, Mochi!');
    }, 4000);
  };

  return (
    <div className="app-root">
      <CustomCursor />

      {/* Dynamic Background Blobs */}
      <motion.div 
        className="blob" 
        animate={{ 
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.9, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: '600px', height: '600px', top: '-150px', left: '-100px', background: 'var(--accent)' }} 
      />
      <motion.div 
        className="blob" 
        animate={{ 
          x: [0, -50, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 1.2, 0.8, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ width: '500px', height: '500px', bottom: '-100px', right: '0px', background: 'var(--accent-soft)' }} 
      />
      <motion.div 
        className="blob" 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: '400px', height: '400px', top: '30%', right: '15%', background: 'var(--accent-mint)' }} 
      />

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
        #greeting { color: ${accentColor}; transition: color 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
      `}</style>
    </div>
  );
}

export default App;
