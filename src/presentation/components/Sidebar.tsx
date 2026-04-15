import { motion } from "framer-motion";
import { Home, Heart, Sparkles, User, Settings } from "lucide-react";
import useUiStore from "../stores/UiStore";

const Sidebar = () => {
  const { activeTab, setActiveTab } = useUiStore();

  const navItems = [
    { id: 'search', icon: Home, label: 'Search' },
    { id: 'watchlist', icon: Heart, label: 'Watchlist' },
    { id: 'discover', icon: Sparkles, label: 'Discover' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside>
      {navItems.map((item) => (
        <motion.div
          key={item.id}
          className={`nav-dot ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id as any)}
          whileHover={{ scale: 1.15, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          title={item.label}
          style={{ cursor: 'pointer' }}
        >
          <item.icon size={28} strokeWidth={2.5} />
        </motion.div>
      ))}
    </aside>
  );
};

export default Sidebar;
