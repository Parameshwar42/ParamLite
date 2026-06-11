import React, { useState, useRef } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal, 
  Smile 
} from 'lucide-react';

export default function PostCard({ post, onLike, onSave, onAddComment }) {
  const [commentText, setCommentText] = useState('');
  const [showAllComments, setShowAllComments] = useState(false);
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  
  // Double-tap tracker
  const lastTapRef = useRef(0);

  const handleDoubleTap = (e) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (now - lastTapRef.current < DOUBLE_PRESS_DELAY) {
      // Trigger like if not already liked
      if (!post.hasLiked) {
        onLike(post.id);
      }
      
      // Trigger heart pop-up animation
      setShowHeartAnim(true);
      setTimeout(() => {
        setShowHeartAnim(false);
      }, 800);
    }
    lastTapRef.current = now;
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText);
    setCommentText('');
  };

  const visibleComments = showAllComments 
    ? post.comments 
    : post.comments.slice(-2); // Display last two comments by default

  const handleShare = () => {
    alert('Link copied to clipboard! Shared successfully.');
  };

  return (
    <article className="post-card">
      {/* Post Header */}
      <div className="post-header">
        <a href="#profile" className="post-user-info">
          <img className="post-avatar" src={post.avatar} alt={post.username} />
          <div className="post-user-details">
            <span className="post-username">{post.username}</span>
            {post.location && <span className="post-location">{post.location}</span>}
          </div>
        </a>
        <button className="post-more-btn">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post Media (Image) */}
      <div 
        className="post-media-container" 
        onClick={handleDoubleTap}
      >
        <img src={post.mediaUrl} alt="Post Content" />
        
        {/* Double-tap heart animation element */}
        {showHeartAnim && (
          <div className="double-tap-heart">
            <Heart fill="currentColor" size={80} />
          </div>
        )}
      </div>

      {/* Post Action Buttons */}
      <div className="post-actions">
        <div className="post-actions-left">
          <button 
            className={`post-action-btn ${post.hasLiked ? 'liked' : ''}`}
            onClick={() => onLike(post.id)}
          >
            <Heart 
              size={24} 
              fill={post.hasLiked ? 'currentColor' : 'none'} 
              strokeWidth={post.hasLiked ? 0 : 2}
            />
          </button>
          
          <button className="post-action-btn">
            <MessageCircle size={24} />
          </button>
          
          <button className="post-action-btn" onClick={handleShare}>
            <Send size={24} />
          </button>
        </div>

        <button 
          className={`post-action-btn ${post.hasSaved ? 'saved' : ''}`}
          onClick={() => onSave(post.id)}
        >
          <Bookmark 
            size={24} 
            fill={post.hasSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Likes Count */}
      <div className="post-likes">
        {post.likes.toLocaleString()} likes
      </div>

      {/* Caption Section */}
      <div className="post-caption-section">
        <span className="post-caption-username">{post.username}</span>
        <span className="post-caption-text">{post.caption}</span>
      </div>

      {/* Comments Area */}
      {post.comments.length > 2 && (
        <div 
          className="post-comments-view-all"
          onClick={() => setShowAllComments(!showAllComments)}
        >
          {showAllComments 
            ? 'Hide comments' 
            : `View all ${post.comments.length} comments`
          }
        </div>
      )}

      {/* Comments List */}
      {visibleComments.length > 0 && (
        <div className="post-comments-list">
          {visibleComments.map((comment) => (
            <div key={comment.id} className="post-comment-item">
              <span className="post-comment-username">{comment.username}</span>
              <span className="post-comment-text">{comment.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* Time Elapsed */}
      <div className="post-time">{post.timestamp}</div>

      {/* Write Comment Input Bar */}
      <form onSubmit={handleCommentSubmit} className="post-comment-input-area">
        <Smile size={20} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }} />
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
    </article>
  );
}
