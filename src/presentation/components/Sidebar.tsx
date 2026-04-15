import useUiStore from "../stores/UiStore";

const Sidebar = () => {
  const { activeTab, setActiveTab } = useUiStore();

  return (
    <aside>
      <div 
        className={`nav-dot ${activeTab === 'search' ? 'active' : ''}`}
        onClick={() => setActiveTab('search')}
        title="Search Movies"
        style={{ cursor: 'pointer' }}
      >
        🏠
      </div>
      <div 
        className={`nav-dot ${activeTab === 'watchlist' ? 'active' : ''}`}
        onClick={() => setActiveTab('watchlist')}
        title="Your Watchlist"
        style={{ cursor: 'pointer' }}
      >
        💖
      </div>
      <div className="nav-dot" title="Discover">🌈</div>
      <div className="nav-dot" title="Profile">🌸</div>
      <div className="nav-dot" title="Settings">⚙️</div>
    </aside>
  );
};

export default Sidebar;
