import React, { useState } from 'react';
import { X, ArrowLeft, Image as ImageIcon, MapPin } from 'lucide-react';

export default function CreatePostModal({ isOpen, onClose, onPublish }) {
  const [step, setStep] = useState(1); // 1: Select Media, 2: Apply Filters, 3: Add Metadata
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');

  // Built-in high quality stock images for convenient mock post testing
  const stockImages = [
    { name: 'Cozy Workspace', url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80' },
    { name: 'Kyoto Temple', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80' },
    { name: 'City Lights', url: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800&auto=format&fit=crop&q=80' },
    { name: 'Cozy Cafe', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80' }
  ];

  const filters = [
    { name: 'Normal', class: 'none' },
    { name: 'Clarendon', class: 'cool' },
    { name: 'Gingham', class: 'vintage' },
    { name: 'Moon', class: 'grayscale' },
    { name: 'Sepia', class: 'sepia' },
    { name: 'Valencia', class: 'warm' }
  ];

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setSelectedImage(uploadEvent.target.result);
        setStep(2);
      };
      reader.readAsDataURL(file);
    }
  };

  const selectStockImage = (url) => {
    setSelectedImage(url);
    setStep(2);
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleShare = () => {
    onPublish({
      mediaUrl: selectedImage,
      filter: selectedFilter,
      caption,
      location
    });
    // Reset state & close
    setSelectedImage(null);
    setSelectedFilter('none');
    setCaption('');
    setLocation('');
    setStep(1);
    onClose();
  };

  return (
    <div className="create-modal-overlay" onClick={onClose}>
      <div className="create-modal-card" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div className="create-modal-header">
          {step > 1 ? (
            <button className="post-action-btn" onClick={handleBack}>
              <ArrowLeft size={20} />
            </button>
          ) : (
            <button className="post-action-btn" onClick={onClose}>
              <X size={20} />
            </button>
          )}
          
          <span className="create-modal-title">
            {step === 1 && 'Create new post'}
            {step === 2 && 'Filters'}
            {step === 3 && 'Create post details'}
          </span>

          {step === 2 && (
            <button className="create-modal-btn" onClick={handleNext}>
              Next
            </button>
          )}

          {step === 3 && (
            <button className="create-modal-btn" onClick={handleShare}>
              Share
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="create-modal-body">
          
          {/* LEFT: Image viewer container */}
          {step === 1 ? (
            <div className="create-image-picker" onClick={() => document.getElementById('image-upload-input').click()}>
              <input 
                type="file" 
                id="image-upload-input" 
                accept="image/*" 
                onChange={handleFileChange}
              />
              <ImageIcon size={52} strokeWidth={1} style={{ color: 'var(--text-secondary)' }} />
              <p style={{ fontSize: '15px' }}>Drag photos and videos here or click to upload</p>
              <button 
                className="profile-action-button" 
                style={{ backgroundColor: 'var(--accent-color)', color: 'white' }}
              >
                Select from computer
              </button>

              <div style={{ width: '100%', borderTop: '1px solid var(--border-color)', margin: '20px 0' }}></div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Or pick a stock template:</p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                {stockImages.map((img) => (
                  <div 
                    key={img.name} 
                    style={{ cursor: 'pointer', textAlign: 'center' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectStockImage(img.url);
                    }}
                  >
                    <img 
                      src={img.url} 
                      alt={img.name} 
                      style={{ width: '48px', height: '48px', borderRadius: '6px', objectFit: 'cover', border: '1px solid var(--border-color)' }}
                    />
                    <div style={{ fontSize: '9px', marginTop: '2px', color: 'var(--text-secondary)' }}>{img.name.split(' ')[0]}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="create-image-preview-container">
              <img 
                className={`filter-${selectedFilter}`}
                src={selectedImage} 
                alt="Selected Preview" 
              />
            </div>
          )}

          {/* RIGHT: Edit Details (Only visible on Step 2 or 3) */}
          {step > 1 && (
            <div className="create-details-panel">
              {step === 2 && (
                <>
                  <h4 style={{ fontSize: '14px', fontWeight: '600' }}>Select Filter</h4>
                  <div className="filters-grid">
                    {filters.map((f) => (
                      <div 
                        key={f.class} 
                        className={`filter-option ${selectedFilter === f.class ? 'selected' : ''}`}
                        onClick={() => setSelectedFilter(f.class)}
                      >
                        <div className="filter-option-preview">
                          <img 
                            className={`filter-${f.class}`}
                            src={selectedImage} 
                            alt={f.name} 
                          />
                        </div>
                        <span className="filter-option-name">{f.name}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  {/* User Profile Info Info */}
                  <div className="create-user-row">
                    <img 
                      className="create-user-avatar" 
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face" 
                      alt="avatar" 
                    />
                    <span className="post-username" style={{ fontSize: '14px' }}>creative_pixel</span>
                  </div>

                  {/* Caption Text Box */}
                  <textarea 
                    className="create-caption-textarea"
                    placeholder="Write a caption..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                  />

                  {/* Location field */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={18} style={{ color: 'var(--text-secondary)' }} />
                    <input 
                      type="text" 
                      placeholder="Add location" 
                      className="create-input-field"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
