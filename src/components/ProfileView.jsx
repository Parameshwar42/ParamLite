import React, { useState } from 'react';
import { Grid, Bookmark, UserSquare2, Heart, MessageSquare, X, Edit3, Link as LinkIcon } from 'lucide-react';

export default function ProfileView({ profile, posts, onUpdateProfile, onLike, onSave, onAddComment }) {
  const [activeTab, setActiveTab] = useState('posts'); // 'posts' | 'saved' | 'tagged'
  const [isEditing, setIsEditing] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  
  // Form states for editing
  const [editName, setEditName] = useState(profile.name);
  const [editBio, setEditBio] = useState(profile.bio);
  const [editWebsite, setEditWebsite] = useState(profile.website);
  const [editAvatar, setEditAvatar] = useState(profile.avatar);
  const [commentText, setCommentText] = useState('');

  // Filter posts created by the current user
  const myPosts = posts.filter(p => p.username === profile.username);
  
  // Filter saved posts
  const savedPosts = posts.filter(p => p.hasSaved);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: editName,
      bio: editBio,
      website: editWebsite,
      avatar: editAvatar
    });
    setIsEditing(false);
  };

  const handlePostClick = (post) => {
    setSelectedPost(post);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    onAddComment(selectedPost.id, commentText);
    
    // Append locally to modal view
    const newComment = {
      id: `pc-${Date.now()}`,
      username: profile.username,
      text: commentText,
      timestamp: 'Just now'
    };
    
    setSelectedPost(prev => ({
      ...prev,
      comments: [...prev.comments, newComment]
    }));
    
    setCommentText('');
  };

  const handleLikeModal = () => {
    onLike(selectedPost.id);
    setSelectedPost(prev => {
      const liked = !prev.hasLiked;
      return {
        ...prev,
        hasLiked: liked,
        likes: liked ? prev.likes + 1 : prev.likes - 1
      };
    });
  };

  const handleSaveModal = () => {
    onSave(selectedPost.id);
    setSelectedPost(prev => ({
      ...prev,
      hasSaved: !prev.hasSaved
    }));
  };

  const handleAvatarChangeClick = () => {
    const newUrl = prompt("Enter image URL for your profile photo:", profile.avatar);
    if (newUrl) {
      setEditAvatar(newUrl);
      onUpdateProfile({ ...profile, avatar: newUrl });
    }
  };

  return (
    <div className="page-container">
      {/* Profile Header Block */}
      <section className="profile-info-section">
        
        {/* Avatar */}
        <div className="profile-avatar-container">
          <img 
            className="profile-avatar-big" 
            src={profile.avatar} 
            alt="Profile Big" 
            style={{ cursor: 'pointer' }}
            title="Click to change profile picture"
            onClick={handleAvatarChangeClick}
          />
        </div>

        {/* Details Details */}
        <div className="profile-details">
          <div className="profile-username-row">
            <h2 className="profile-username-text">{profile.username}</h2>
            <button 
              className="profile-action-button"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          </div>

          <ul className="profile-stats-row">
            <li className="profile-stat-item">
              <span className="profile-stat-number">{myPosts.length}</span> posts
            </li>
            <li className="profile-stat-item">
              <span className="profile-stat-number">{profile.followers.toLocaleString()}</span> followers
            </li>
            <li className="profile-stat-item">
              <span className="profile-stat-number">{profile.following.toLocaleString()}</span> following
            </li>
          </ul>

          <div className="profile-bio-container">
            <span className="profile-bio-name">{profile.name}</span>
            <p className="profile-bio-text">{profile.bio}</p>
            {profile.website && (
              <a 
                href={`https://${profile.website}`} 
                target="_blank" 
                rel="noreferrer" 
                className="profile-bio-link"
                style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}
              >
                <LinkIcon size={12} />
                {profile.website}
              </a>
            )}
          </div>
        </div>

      </section>

      {/* Tabs list (Posts / Saved / Tagged) */}
      <ul className="profile-tabs-header">
        <li>
          <button 
            className={`profile-tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            <Grid size={14} />
            <span>Posts</span>
          </button>
        </li>
        <li>
          <button 
            className={`profile-tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <Bookmark size={14} />
            <span>Saved</span>
          </button>
        </li>
        <li>
          <button 
            className={`profile-tab-btn ${activeTab === 'tagged' ? 'active' : ''}`}
            onClick={() => setActiveTab('tagged')}
          >
            <UserSquare2 size={14} />
            <span>Tagged</span>
          </button>
        </li>
      </ul>

      {/* Profile Tab Contents Grid */}
      {activeTab === 'posts' && (
        myPosts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            <h3>No Posts Yet</h3>
            <p style={{ fontSize: '14px', marginTop: '6px' }}>When you share photos, they will appear on your profile.</p>
          </div>
        ) : (
          <div className="profile-posts-grid">
            {myPosts.map((post) => (
              <div 
                key={post.id} 
                className="explore-item"
                onClick={() => handlePostClick(post)}
              >
                <img src={post.mediaUrl} alt="User post grid item" />
                <div className="explore-overlay">
                  <span className="explore-stat">
                    <Heart size={18} fill="white" />
                    {post.likes}
                  </span>
                  <span className="explore-stat">
                    <MessageSquare size={18} fill="white" />
                    {post.comments.length}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {activeTab === 'saved' && (
        savedPosts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            <h3>No Saved Posts</h3>
            <p style={{ fontSize: '14px', marginTop: '6px' }}>Save photos that you want to see again. No one is notified.</p>
          </div>
        ) : (
          <div className="profile-posts-grid">
            {savedPosts.map((post) => (
              <div 
                key={post.id} 
                className="explore-item"
                onClick={() => handlePostClick(post)}
              >
                <img src={post.mediaUrl} alt="User saved grid item" />
                <div className="explore-overlay">
                  <span className="explore-stat">
                    <Heart size={18} fill="white" />
                    {post.likes}
                  </span>
                  <span className="explore-stat">
                    <MessageSquare size={18} fill="white" />
                    {post.comments.length}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {activeTab === 'tagged' && (
        <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-secondary)' }}>
          <div style={{ border: '2px solid var(--text-secondary)', borderRadius: '50%', width: '64px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
            <UserSquare2 size={36} />
          </div>
          <h3>Photos of You</h3>
          <p style={{ fontSize: '14px', marginTop: '6px', maxWidth: '350px', margin: '6px auto 0 auto' }}>
            When people tag you in photos or videos, they will show up here.
          </p>
        </div>
      )}

      {/* Edit Profile Form Modal */}
      {isEditing && (
        <div className="create-modal-overlay" onClick={() => setIsEditing(false)}>
          <div className="create-modal-card" style={{ maxWidth: '500px', height: 'auto', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <div className="create-modal-header">
              <button className="post-action-btn" onClick={() => setIsEditing(false)}>
                <X size={20} />
              </button>
              <span className="create-modal-title">Edit Profile</span>
              <button className="create-modal-btn" onClick={handleEditSubmit}>
                Done
              </button>
            </div>
            <div style={{ padding: '20px', overflowY: 'auto' }}>
              <form onSubmit={handleEditSubmit} className="edit-profile-form">
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  <img src={editAvatar} alt="preview" style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <span style={{ fontWeight: '600', fontSize: '15px' }}>{profile.username}</span>
                    <div 
                      onClick={() => {
                        const newUrl = prompt("Enter profile picture URL:", editAvatar);
                        if (newUrl) setEditAvatar(newUrl);
                      }}
                      style={{ color: 'var(--accent-color)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
                    >
                      Change profile photo
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Name</label>
                  <input 
                    type="text" 
                    value={editName} 
                    onChange={(e) => setEditName(e.target.value)} 
                    placeholder="Your Name"
                  />
                </div>

                <div className="form-group">
                  <label>Website</label>
                  <input 
                    type="text" 
                    value={editWebsite} 
                    onChange={(e) => setEditWebsite(e.target.value)} 
                    placeholder="website.com"
                  />
                </div>

                <div className="form-group">
                  <label>Bio</label>
                  <textarea 
                    value={editBio} 
                    onChange={(e) => setEditBio(e.target.value)} 
                    placeholder="Write a bio..."
                    rows={3}
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Post Detail Modal (When viewing post details from Grid) */}
      {selectedPost && (
        <div className="post-detail-modal" onClick={() => setSelectedPost(null)}>
          <div 
            className="post-detail-wrapper" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="post-detail-media">
              <img src={selectedPost.mediaUrl} alt="Post Content" />
            </div>

            <div className="post-detail-sidebar">
              <div className="post-header" style={{ borderBottom: '1px solid var(--border-color)' }}>
                <div className="post-user-info">
                  <img className="post-avatar" src={selectedPost.avatar} alt={selectedPost.username} />
                  <div className="post-user-details">
                    <span className="post-username">{selectedPost.username}</span>
                    {selectedPost.location && <span className="post-location">{selectedPost.location}</span>}
                  </div>
                </div>
                <button className="post-more-btn" onClick={() => setSelectedPost(null)}>
                  <X size={20} />
                </button>
              </div>

              <div className="post-detail-comments-scroll">
                <div className="post-detail-comment-row">
                  <img className="post-detail-comment-avatar" src={selectedPost.avatar} alt={selectedPost.username} />
                  <div className="post-detail-comment-text-wrap">
                    <div>
                      <span className="post-username" style={{ marginRight: '6px' }}>{selectedPost.username}</span>
                      <span>{selectedPost.caption}</span>
                    </div>
                    <span className="story-viewer-time" style={{ fontSize: '11px' }}>{selectedPost.timestamp}</span>
                  </div>
                </div>

                {selectedPost.comments.map((comment) => (
                  <div key={comment.id} className="post-detail-comment-row">
                    <img 
                      className="post-detail-comment-avatar" 
                      src={comment.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face"} 
                      alt={comment.username} 
                    />
                    <div className="post-detail-comment-text-wrap">
                      <div>
                        <span className="post-username" style={{ marginRight: '6px' }}>{comment.username}</span>
                        <span>{comment.text}</span>
                      </div>
                      <span className="story-viewer-time" style={{ fontSize: '11px' }}>{comment.timestamp || 'Just now'}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="post-actions" style={{ borderTop: '1px solid var(--border-color)' }}>
                <div className="post-actions-left">
                  <button 
                    className={`post-action-btn ${selectedPost.hasLiked ? 'liked' : ''}`}
                    onClick={handleLikeModal}
                  >
                    <Heart 
                      size={22} 
                      fill={selectedPost.hasLiked ? 'currentColor' : 'none'} 
                      strokeWidth={selectedPost.hasLiked ? 0 : 2}
                    />
                  </button>
                  <button className="post-action-btn">
                    <MessageSquare size={22} />
                  </button>
                  <button className="post-action-btn" onClick={() => alert('Shared!')}>
                    <Send size={22} />
                  </button>
                </div>

                <button 
                  className={`post-action-btn ${selectedPost.hasSaved ? 'saved' : ''}`}
                  onClick={handleSaveModal}
                >
                  <Bookmark 
                    size={22} 
                    fill={selectedPost.hasSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <div className="post-likes" style={{ padding: '0 16px', marginBottom: '8px' }}>
                {selectedPost.likes.toLocaleString()} likes
              </div>

              <form onSubmit={handleCommentSubmit} className="post-comment-input-area" style={{ borderTop: '1px solid var(--border-color)' }}>
                <Smile size={20} style={{ color: 'var(--text-secondary)' }} />
                <textarea 
                  placeholder="Add a comment..."
                  className="post-comment-textarea"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={1}
                />
                <button 
                  type="submit" 
                  className="post-comment-submit-btn"
                  disabled={!commentText.trim()}
                >
                  Post
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
