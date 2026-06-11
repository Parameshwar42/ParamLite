import React from 'react';
import { 
  Home, 
  Search, 
  Film, 
  MessageCircle, 
  Heart, 
  PlusSquare, 
  User, 
  Sun, 
  Moon, 
  Compass, 
  LogOut,
  Camera
} from 'lucide-react';

export default function Navigation({ 
  activeTab, 
  setActiveTab, 
  unreadDMs = 0, 
  unreadNotifications = 0, 
  theme, 
  toggleTheme, 
  showNotifications, 
  setShowNotifications,
  onOpenCreate
}) {

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search / Explore', icon: Compass },
    { id: 'reels', label: 'Reels', icon: Film },
    { id: 'messages', label: 'Messages', icon: MessageCircle, badge: unreadDMs },
    { id: 'notifications', label: 'Notifications', icon: Heart, badge: unreadNotifications, isNotification: true },
    { id: 'create', label: 'Create', icon: PlusSquare, action: onOpenCreate },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const handleItemClick = (item) => {
    if (item.action) {
      item.action();
      return;
    }

    if (item.isNotification) {
      setShowNotifications(!showNotifications);
      return;
    }

    // Close notifications panel if clicking other tabs
    setShowNotifications(false);
    setActiveTab(item.id);
  };

  return (
    <>
      {/* Mobile Top Header */}
      <header className="mobile-header">
        <span className="mobile-logo" onClick={() => setActiveTab('home')}>ParamLite</span>
        <div className="mobile-header-actions">
          <button 
            className="mobile-action-btn" 
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Heart size={24} />
            {unreadNotifications > 0 && <span className="mobile-badge">{unreadNotifications}</span>}
          </button>
          <button 
            className="mobile-action-btn" 
            onClick={() => setActiveTab('messages')}
          >
            <MessageCircle size={24} />
            {unreadDMs > 0 && <span className="mobile-badge">{unreadDMs}</span>}
          </button>
        </div>
      </header>

      {/* Desktop/Tablet Sidebar */}
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
            <Camera className="sidebar-logo-icon" size={24} />
            <span>ParamLite</span>
          </div>

          <ul className="sidebar-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id || (item.isNotification && showNotifications);
              
              return (
                <li key={item.id}>
                  <div
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                    onClick={() => handleItemClick(item)}
                  >
                    <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    <span>{item.label}</span>
                    {item.badge > 0 && <span className="sidebar-badge">{item.badge}</span>}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="sidebar-footer">
          {/* Theme Switcher Toggle */}
          <div className="theme-switch-row">
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
              <span className="theme-label" style={{ fontSize: '13px' }}>
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
            </span>
            <button className="theme-switch-btn" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-nav">
        <button 
          className={`mobile-nav-item ${activeTab === 'home' ? 'active' : ''}`} 
          onClick={() => { setActiveTab('home'); setShowNotifications(false); }}
        >
          <Home size={22} />
        </button>
        <button 
          className={`mobile-nav-item ${activeTab === 'search' ? 'active' : ''}`} 
          onClick={() => { setActiveTab('search'); setShowNotifications(false); }}
        >
          <Search size={22} />
        </button>
        <button 
          className="mobile-nav-item" 
          onClick={onOpenCreate}
        >
          <PlusSquare size={22} />
        </button>
        <button 
          className={`mobile-nav-item ${activeTab === 'reels' ? 'active' : ''}`} 
          onClick={() => { setActiveTab('reels'); setShowNotifications(false); }}
        >
          <Film size={22} />
        </button>
        <button 
          className={`mobile-nav-item ${activeTab === 'profile' ? 'active' : ''}`} 
          onClick={() => { setActiveTab('profile'); setShowNotifications(false); }}
        >
          <User size={22} />
        </button>
      </nav>
    </>
  );
}
