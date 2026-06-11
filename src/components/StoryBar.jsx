import React from 'react';
import { Plus } from 'lucide-react';

export default function StoryBar({ stories, onSelectStory, currentUser, onAddStory }) {
  return (
    <div className="story-bar-container">
      {/* Current User Story slot */}
      <div className="story-avatar-wrapper" onClick={onAddStory}>
        <div style={{ position: 'relative' }}>
          <div className="story-ring viewed" style={{ background: 'none', border: '1px solid var(--border-color)' }}>
            <img src={currentUser.avatar} alt="Your profile" />
          </div>
          <div style={{
            position: 'absolute',
            bottom: '2px',
            right: '2px',
            backgroundColor: 'var(--accent-color)',
            borderRadius: '50%',
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid var(--bg-primary)',
            color: 'white'
          }}>
            <Plus size={12} strokeWidth={3} />
          </div>
        </div>
        <span className="story-username">Your Story</span>
      </div>

      {/* Other stories */}
      {stories.map((story) => (
        <div 
          key={story.id} 
          className="story-avatar-wrapper" 
          onClick={() => onSelectStory(story.id)}
        >
          <div className={`story-ring ${story.viewed ? 'viewed' : ''}`}>
            <img src={story.avatar} alt={story.username} />
          </div>
          <span className="story-username">{story.username}</span>
        </div>
      ))}
    </div>
  );
}
