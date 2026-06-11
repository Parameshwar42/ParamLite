import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function StoryViewer({ stories, initialStoryId, onClose, onMarkAsViewed }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressTimerRef = useRef(null);

  // Find the index of the story that was opened
  useEffect(() => {
    const idx = stories.findIndex(s => s.id === initialStoryId);
    if (idx !== -1) {
      setCurrentIndex(idx);
    }
  }, [initialStoryId, stories]);

  const currentStory = stories[currentIndex];

  // Mark story as viewed when current index changes
  useEffect(() => {
    if (currentStory && onMarkAsViewed) {
      onMarkAsViewed(currentStory.id);
    }
  }, [currentIndex, currentStory, onMarkAsViewed]);

  // Handle progress animation (5 seconds per story)
  useEffect(() => {
    setProgress(0);
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
    }

    const duration = 5000; // 5 seconds
    const intervalTime = 50; // Update every 50ms
    const step = (intervalTime / duration) * 100;

    progressTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimerRef.current);
          handleNext();
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
      }
    };
  }, [currentIndex]);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      // Loop back to start or stay? Let's just reset progress
      setProgress(0);
    }
  };

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // End of stories, close viewer
      onClose();
    }
  };

  if (!currentStory) return null;

  return (
    <div className="story-viewer-modal">
      <div className="story-viewer-content">
        {/* Progress indicators */}
        <div className="story-progress-bar">
          {stories.map((story, idx) => {
            let fillWidth = '0%';
            if (idx < currentIndex) fillWidth = '100%';
            else if (idx === currentIndex) fillWidth = `${progress}%`;

            return (
              <div key={story.id} className="story-progress-segment">
                <div 
                  className="story-progress-fill" 
                  style={{ width: fillWidth }} 
                />
              </div>
            );
          })}
        </div>

        {/* Story Header */}
        <div className="story-viewer-header">
          <img 
            className="story-viewer-avatar" 
            src={currentStory.avatar} 
            alt={currentStory.username} 
          />
          <span className="story-viewer-username">{currentStory.username}</span>
          <span className="story-viewer-time">{currentStory.timestamp}</span>
          <button className="story-viewer-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Story Media */}
        <div className="story-media-container">
          <img src={currentStory.mediaUrl} alt="Story Media" />
          
          {/* Navigation Controls */}
          {currentIndex > 0 && (
            <button className="story-nav-btn prev" onClick={handlePrev}>
              <ChevronLeft size={20} />
            </button>
          )}
          
          <button className="story-nav-btn next" onClick={handleNext}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
