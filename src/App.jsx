import React, { useState, useEffect } from 'react';
import { db } from './utils/db';
import Navigation from './components/Navigation';
import StoryBar from './components/StoryBar';
import StoryViewer from './components/StoryViewer';
import PostCard from './components/PostCard';
import ExploreGrid from './components/ExploreGrid';
import ReelsViewer from './components/ReelsViewer';
import ChatWindow from './components/ChatWindow';
import ProfileView from './components/ProfileView';
import CreatePostModal from './components/CreatePostModal';
import { Eye, Heart, MessageSquare, Plus } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('insta_theme') || 'light';
  });

  // Database states
  const [profile, setProfile] = useState(() => db.getProfile());
  const [stories, setStories] = useState(() => db.getStories());
  const [posts, setPosts] = useState(() => db.getPosts());
  const [chats, setChats] = useState(() => db.getChats());
  const [reels, setReels] = useState(() => db.getReels());
  const [notifications, setNotifications] = useState(() => db.getNotifications());
  
  // UI states
  const [showNotifications, setShowNotifications] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedStoryId, setSelectedStoryId] = useState(null);
  const [activeChatId, setActiveChatId] = useState(null);

  // Suggestions followed states
  const [followedUsers, setFollowedUsers] = useState({});

  // Synchronize CSS Theme Class on mount/change
  useEffect(() => {
    localStorage.setItem('insta_theme', theme);
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  // Clean unread notifications when drawer opens
  useEffect(() => {
    if (showNotifications) {
      setTimeout(() => {
        const updated = db.markNotificationsRead();
        setNotifications(updated);
      }, 1500);
    }
  }, [showNotifications]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Actions
  const handleLikePost = (postId) => {
    const updated = db.likePost(postId);
    setPosts(updated);
  };

  const handleSavePost = (postId) => {
    const updated = db.savePost(postId);
    setPosts(updated);
  };

  const handleAddComment = (postId, text) => {
    const { updated } = db.addComment(postId, text);
    setPosts(updated);
  };

  const handleSelectStory = (storyId) => {
    const updated = db.markStoryViewed(storyId);
    setStories(updated);
    setSelectedStoryId(storyId);
  };

  const handlePublishPost = ({ mediaUrl, filter, caption, location }) => {
    const filterName = filter !== 'none' ? ` [Filter: ${filter}]` : '';
    const updated = db.addPost({
      mediaUrl,
      caption: caption + filterName,
      location
    });
    setPosts(updated);
    setProfile(db.getProfile()); // Refresh profile post count
    setActiveTab('home');
  };

  const handleSendMessage = (chatId, text, sender) => {
    const { updated } = db.addMessage(chatId, text, sender);
    setChats(updated);
  };

  const handleLikeReel = (reelId) => {
    const updated = db.likeReel(reelId);
    setReels(updated);
  };

  const handleUpdateProfile = (newProfile) => {
    const updated = db.updateProfile(newProfile);
    setProfile(updated);
  };

  const handleAddStory = () => {
    const url = prompt("Enter a image URL for your story:", "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&auto=format&fit=crop&q=80");
    if (!url) return;

    const newStory = {
      id: `story-${Date.now()}`,
      username: 'creative_pixel',
      name: 'Alex Rivera',
      avatar: profile.avatar,
      mediaUrl: url,
      timestamp: 'Just now',
      viewed: false
    };

    const updated = [newStory, ...stories];
    localStorage.setItem('insta_stories', JSON.stringify(updated));
    setStories(updated);
    alert('Story added successfully!');
  };

  const toggleFollowSuggestion = (username) => {
    setFollowedUsers(prev => {
      const isFollowing = !prev[username];
      // Update follow count visually for current user
      setProfile(cur => ({
        ...cur,
        following: isFollowing ? cur.following + 1 : cur.following - 1
      }));
      return { ...prev, [username]: isFollowing };
    });
  };

  // Computations
  const unreadNotificationsCount = notifications.filter(n => n.unread).length;
  // Mock DMs count: just count active conversations with messages
  const unreadDMsCount = chats.length > 0 ? 1 : 0;

  return (
    <div className="app-container">
      {/* Navigation Bars */}
      <Navigation 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadDMs={unreadDMsCount}
        unreadNotifications={unreadNotificationsCount}
        theme={theme}
        toggleTheme={toggleTheme}
        showNotifications={showNotifications}
        setShowNotifications={setShowNotifications}
        onOpenCreate={() => setIsCreateOpen(true)}
      />

      {/* Slide Out Notifications Drawer */}
      {showNotifications && (
        <aside className="notifications-dropdown">
          <div className="notifications-title">Notifications</div>
          <div className="notifications-list">
            {notifications.map((n) => (
              <div key={n.id} className="notification-row">
                <img className="notification-avatar" src={n.avatar} alt={n.username} />
                <div className="notification-content-wrap">
                  <span className="notification-username">{n.username}</span>
                  {n.detail}
                  <span className="notification-time">{n.timestamp}</span>
                </div>
                {n.targetMedia ? (
                  <img className="notification-media-preview" src={n.targetMedia} alt="target" />
                ) : (
                  <button 
                    className="notification-follow-btn"
                    style={followedUsers[n.username] ? { backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' } : {}}
                    onClick={() => toggleFollowSuggestion(n.username)}
                  >
                    {followedUsers[n.username] ? 'Following' : 'Follow'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Main Workspace Frame */}
      <main className="main-content">
        
        {/* Render Tab Views */}
        {activeTab === 'home' && (
          <div className="page-container">
            <div className="feed-layout">
              {/* Left Column: Stories & Main Feed */}
              <div className="feed-left">
                <StoryBar 
                  stories={stories}
                  onSelectStory={handleSelectStory}
                  currentUser={profile}
                  onAddStory={handleAddStory}
                />
                
                <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {posts.map((post) => (
                    <PostCard 
                      key={post.id}
                      post={post}
                      onLike={handleLikePost}
                      onSave={handleSavePost}
                      onAddComment={handleAddComment}
                    />
                  ))}
                </section>
              </div>

              {/* Right Column: Suggestions (Desktop/Large Screen only) */}
              <div className="feed-sidebar">
                {/* Current User details row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '10px' }}>
                  <img 
                    src={profile.avatar} 
                    alt="avatar" 
                    style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border-color)' }} 
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <span style={{ fontWeight: '700', fontSize: '14px' }}>{profile.username}</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{profile.name}</span>
                  </div>
                  <button 
                    className="suggestion-action-btn"
                    onClick={() => setActiveTab('profile')}
                    style={{ color: 'var(--accent-color)', cursor: 'pointer' }}
                  >
                    Switch
                  </button>
                </div>

                {/* Suggestions header */}
                <div className="suggestions-header">
                  <span className="suggestions-title">Suggestions for you</span>
                  <span className="suggestions-see-all">See All</span>
                </div>

                {/* Suggestions List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { username: 'cooking_hacks', name: 'Chef Jin', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face', relation: 'Followed by travel_bug' },
                    { username: 'sunset_hunter', name: 'Mia Wong', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face', relation: 'New to Instagram' },
                    { username: 'creative_mind', name: 'Arthur Pendelton', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', relation: 'Followed by jane_doe + 2 others' }
                  ].map((sug) => (
                    <div key={sug.username} className="suggestion-item">
                      <div className="suggestion-user">
                        <img className="suggestion-avatar" src={sug.avatar} alt={sug.username} />
                        <div className="suggestion-info">
                          <span className="suggestion-username">{sug.username}</span>
                          <span className="suggestion-relation">{sug.relation}</span>
                        </div>
                      </div>
                      <button 
                        className="suggestion-action-btn"
                        style={followedUsers[sug.username] ? { color: 'var(--text-primary)' } : {}}
                        onClick={() => toggleFollowSuggestion(sug.username)}
                      >
                        {followedUsers[sug.username] ? 'Following' : 'Follow'}
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '24px', lineHeight: '1.4' }}>
                  About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language • Meta Verified
                  <div style={{ marginTop: '16px' }}>© 2026 PARAMLITE FROM METAPARAM</div>
                </div>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'search' && (
          <ExploreGrid 
            posts={posts}
            onLike={handleLikePost}
            onSave={handleSavePost}
            onAddComment={handleAddComment}
          />
        )}

        {activeTab === 'reels' && (
          <ReelsViewer 
            reels={reels}
            onLikeReel={handleLikeReel}
          />
        )}

        {activeTab === 'messages' && (
          <ChatWindow 
            chats={chats}
            activeChatId={activeChatId}
            onSelectChat={setActiveChatId}
            onSendMessage={handleSendMessage}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView 
            profile={profile}
            posts={posts}
            onUpdateProfile={handleUpdateProfile}
            onLike={handleLikePost}
            onSave={handleSavePost}
            onAddComment={handleAddComment}
          />
        )}

      </main>

      {/* Story Viewer Modal Overlay */}
      {selectedStoryId && (
        <StoryViewer 
          stories={stories}
          initialStoryId={selectedStoryId}
          onClose={() => setSelectedStoryId(null)}
          onMarkAsViewed={(id) => {
            const updated = db.markStoryViewed(id);
            setStories(updated);
          }}
        />
      )}

      {/* Create Post Modal Wizard overlay */}
      <CreatePostModal 
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onPublish={handlePublishPost}
      />
    </div>
  );
}
