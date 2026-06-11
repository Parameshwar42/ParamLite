import React from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreVertical, Volume2, VolumeX } from 'lucide-react';

export default function ReelsViewer({ reels, onLikeReel }) {
  const [muted, setMuted] = React.useState(true);

  return (
    <div className="page-container" style={{ padding: '0', maxWidth: '480px' }}>
      <div className="reels-container">
        {reels.map((reel) => (
          <div key={reel.id} className="reel-card">
            {/* Reel Media (Using Unsplash portrait photos as visual placeholder) */}
            <img 
              className="reel-media" 
              src={reel.mediaUrl} 
              alt={reel.caption} 
              onClick={() => setMuted(!muted)}
            />

            {/* Mute/Audio status overlay feedback */}
            <div 
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                cursor: 'pointer',
                zIndex: 15
              }}
              onClick={() => setMuted(!muted)}
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </div>

            {/* Right Action Sidebar */}
            <div className="reel-actions-sidebar">
              <div className="reel-action-item">
                <div 
                  className={`reel-action-btn ${reel.hasLiked ? 'liked' : ''}`}
                  onClick={() => onLikeReel(reel.id)}
                >
                  <Heart 
                    size={22} 
                    fill={reel.hasLiked ? 'currentColor' : 'none'} 
                    strokeWidth={reel.hasLiked ? 0 : 2}
                  />
                </div>
                <span className="reel-action-value">{reel.likes}</span>
              </div>

              <div className="reel-action-item" onClick={() => alert('Comments drawer opening... (Mocked)')}>
                <div className="reel-action-btn">
                  <MessageCircle size={22} />
                </div>
                <span className="reel-action-value">{reel.commentsCount}</span>
              </div>

              <div className="reel-action-item" onClick={() => alert('Link copied to clipboard!')}>
                <div className="reel-action-btn">
                  <Send size={22} />
                </div>
                <span className="reel-action-value">Share</span>
              </div>

              <div className="reel-action-item" onClick={() => alert('Saved to collection!')}>
                <div className="reel-action-btn">
                  <Bookmark size={22} />
                </div>
              </div>

              <div className="reel-action-item">
                <MoreVertical size={20} />
              </div>
            </div>

            {/* Bottom Details Overlay */}
            <div className="reel-overlay-bottom">
              <div className="reel-user">
                <img className="reel-avatar" src={reel.avatar} alt={reel.username} />
                <span className="reel-username">{reel.username}</span>
                <button className="reel-follow-btn">Follow</button>
              </div>
              <p className="reel-caption">{reel.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
