import React, { useState } from 'react';
import { Search, Heart, MessageSquare, X, Send, Bookmark, Smile } from 'lucide-react';

export default function ExploreGrid({ posts, onLike, onSave, onAddComment }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [commentText, setCommentText] = useState('');

  // Combine database posts with additional high-quality explore posts to keep grid populated
  const explorePosts = [
    ...posts,
    {
      id: 'exp-1',
      username: 'art_lover',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      mediaUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop&q=80',
      likes: 1205,
      comments: [
        { id: 'ec-1', username: 'creative_pixel', text: 'Stunning colors!' }
      ],
      caption: 'Exhibition opening tonight! Fluid art and shapes.',
      location: 'Louvre Museum, Paris',
      hasLiked: false,
      hasSaved: false,
      timestamp: '2d ago'
    },
    {
      id: 'exp-2',
      username: 'neon_rider',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      mediaUrl: 'https://images.unsplash.com/photo-1513829096999-4978602294fc?w=800&auto=format&fit=crop&q=80',
      likes: 843,
      comments: [],
      caption: 'Cruising through the night. Cyberpunk vibes.',
      location: 'Shinjuku, Tokyo',
      hasLiked: false,
      hasSaved: false,
      timestamp: '3d ago'
    },
    {
      id: 'exp-3',
      username: 'nature_geek',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
      mediaUrl: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&auto=format&fit=crop&q=80',
      likes: 2190,
      comments: [],
      caption: 'Deep in the green woods. Clear mind, clear focus.',
      location: 'Black Forest, Germany',
      hasLiked: false,
      hasSaved: false,
      timestamp: '4d ago'
    },
    {
      id: 'exp-4',
      username: 'architect_design',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
      mediaUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
      likes: 932,
      comments: [],
      caption: 'Linear architecture details. Minimalism at its best.',
      location: 'Rotterdam, Netherlands',
      hasLiked: false,
      hasSaved: false,
      timestamp: '5d ago'
    }
  ];

  // Filter explore posts by username, location, or caption hashtags
  const filteredPosts = explorePosts.filter(post => {
    const query = searchQuery.toLowerCase();
    return (
      post.username.toLowerCase().includes(query) ||
      (post.location && post.location.toLowerCase().includes(query)) ||
      post.caption.toLowerCase().includes(query)
    );
  });

  const handlePostClick = (post) => {
    setSelectedPost(post);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    // Call the parent's comment handler if it is from the active posts DB
    const isDbPost = posts.some(p => p.id === selectedPost.id);
    if (isDbPost) {
      onAddComment(selectedPost.id, commentText);
    }

    // Append locally to modal view
    const newComment = {
      id: `ec-${Date.now()}`,
      username: 'creative_pixel',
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
    const isDbPost = posts.some(p => p.id === selectedPost.id);
    if (isDbPost) {
      onLike(selectedPost.id);
    }
    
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
    const isDbPost = posts.some(p => p.id === selectedPost.id);
    if (isDbPost) {
      onSave(selectedPost.id);
    }
    
    setSelectedPost(prev => ({
      ...prev,
      hasSaved: !prev.hasSaved
    }));
  };

  return (
    <div className="page-container">
      {/* Search Input */}
      <div className="search-container">
        <div className="search-input-wrapper">
          <Search size={18} style={{ color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search tags, users, locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <X 
              size={18} 
              style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
              onClick={() => setSearchQuery('')} 
            />
          )}
        </div>
      </div>

      {/* Explore Grid */}
      {filteredPosts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
          No posts match your search query. Try another keyword.
        </div>
      ) : (
        <div className="explore-grid">
          {filteredPosts.map((post, index) => {
            // Give every 5th item a double-span row/col to match Instagram's explore grid structure
            const isFeatured = index % 5 === 2;
            const style = isFeatured && window.innerWidth > 768
              ? { gridRow: 'span 2', gridColumn: 'span 2', aspectRatio: 'auto', height: '100%' }
              : {};
              
            return (
              <div 
                key={post.id} 
                className="explore-item" 
                style={style}
                onClick={() => handlePostClick(post)}
              >
                <img src={post.mediaUrl} alt="Explore Card" />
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
            );
          })}
        </div>
      )}

      {/* Explore Post Detail Modal */}
      {selectedPost && (
        <div className="post-detail-modal" onClick={() => setSelectedPost(null)}>
          <div 
            className="post-detail-wrapper" 
            onClick={(e) => e.stopPropagation()} // Stop propagation to prevent close
          >
            {/* Left side: Media */}
            <div className="post-detail-media">
              <img src={selectedPost.mediaUrl} alt="Post Content" />
            </div>

            {/* Right side: Post Details & Comments */}
            <div className="post-detail-sidebar">
              {/* Header */}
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

              {/* Comments Scrollable Panel */}
              <div className="post-detail-comments-scroll">
                {/* Caption as first comment */}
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

                {/* Actual comments */}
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

              {/* Feed Actions Section */}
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

              {/* Submit Comment Area */}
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
