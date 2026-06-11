import React, { useState, useEffect, useRef } from 'react';
import { Send, Image, Heart, ChevronLeft, Phone, Video, Info, Smile } from 'lucide-react';

export default function ChatWindow({ chats, activeChatId, onSelectChat, onSendMessage }) {
  const [typedMessage, setTypedMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const activeChat = chats.find(c => c.id === activeChatId);

  // Auto-scroll to bottom of chat history when active chat or messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats, activeChatId, isTyping]);

  // Predefined AI responder phrases per contact
  const responsesMap = {
    'jane_doe': [
      "That sounds great! Let's arrange a time to meet up.",
      "Honestly, I loved your last post! Keep the content coming.",
      "Yes! The exhibition starts this Friday, are you coming?",
      "Haha, indeed! 😂",
      "I'll send over the prints catalogue in a bit!"
    ],
    'photophile': [
      "Definitely! Low light photography is all about exposure control.",
      "I highly recommend checking out Shinjuku alleyways at 10 PM.",
      "Yes, I use a UV filter on all my prime lenses.",
      "Cool, let me know when you buy that camera!",
      "Let's shoot together sometime next week."
    ],
    'travel_bug': [
      "Kyoto is amazing. You must visit the bamboo groves!",
      "I am currently traveling around Southeast Asia! Lots of updates coming.",
      "Absolutely! Travel changes your perspective completely.",
      "Oh, I stayed in a small traditional Ryokan. Highly recommend!",
      "Safe travels on your next journey! ✈️"
    ]
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeChatId) return;

    // Send user message
    onSendMessage(activeChatId, typedMessage, 'creative_pixel');
    const userMsg = typedMessage;
    setTypedMessage('');

    // Trigger simulated reply after 1.5s delay
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const contactUsername = activeChat.user.username;
      const possibleReplies = responsesMap[contactUsername] || [
        "That's interesting!",
        "Cool! I'll get back to you soon.",
        "Nice! 👍",
        "Awesome! talk to you later!"
      ];
      const randomReply = possibleReplies[Math.floor(Math.random() * possibleReplies.length)];
      onSendMessage(activeChatId, randomReply, contactUsername);
    }, 1500);
  };

  return (
    <div className="page-container" style={{ padding: '20px 0' }}>
      <div className="messages-container">
        
        {/* Chat List Pane */}
        <div className={`chat-sidebar ${activeChatId ? 'mobile-hidden' : ''}`}>
          <div className="chat-sidebar-header">
            <h2>creative_pixel</h2>
          </div>
          <div className="chat-list">
            {chats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              const isActive = chat.id === activeChatId;

              return (
                <div 
                  key={chat.id} 
                  className={`chat-item ${isActive ? 'active' : ''}`}
                  onClick={() => onSelectChat(chat.id)}
                >
                  <div className="chat-item-avatar-wrap">
                    <img className="chat-item-avatar" src={chat.user.avatar} alt={chat.user.username} />
                    {chat.user.online && <div className="online-dot"></div>}
                  </div>
                  <div className="chat-item-details">
                    <span className="chat-item-username">{chat.user.username}</span>
                    <span className="chat-item-last-msg">
                      {lastMsg ? `${lastMsg.sender === 'creative_pixel' ? 'You: ' : ''}${lastMsg.text}` : 'No messages yet'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat Window Pane */}
        {activeChat ? (
          <div className={`chat-window ${!activeChatId ? 'mobile-hidden' : ''}`}>
            
            {/* Window Header */}
            <div className="chat-window-header">
              <button 
                className="post-action-btn" 
                style={{ display: 'none', marginRight: '8px' }} // Controlled by mobile media queries
                id="chat-back-btn"
                onClick={() => onSelectChat(null)}
              >
                <ChevronLeft size={24} />
              </button>
              <img className="chat-header-avatar" src={activeChat.user.avatar} alt={activeChat.user.username} />
              <div style={{ flex: 1 }}>
                <span className="chat-header-username">{activeChat.user.username}</span>
                <div style={{ fontSize: '11px', color: '#4ade80' }}>
                  {activeChat.user.online ? 'Active now' : 'Offline'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px', color: 'var(--text-primary)' }}>
                <Phone size={20} style={{ cursor: 'pointer' }} />
                <Video size={20} style={{ cursor: 'pointer' }} />
                <Info size={20} style={{ cursor: 'pointer' }} />
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="chat-messages-scroll">
              {activeChat.messages.map((msg) => {
                const isSentByMe = msg.sender === 'creative_pixel';
                return (
                  <div 
                    key={msg.id} 
                    className={`chat-msg-bubble ${isSentByMe ? 'sent' : 'received'}`}
                  >
                    <div>{msg.text}</div>
                    {msg.timestamp && (
                      <div className="chat-msg-timestamp">{msg.timestamp}</div>
                    )}
                  </div>
                );
              })}

              {/* Simulated Typing Indicator */}
              {isTyping && (
                <div className="chat-msg-bubble received" style={{ opacity: 0.65, display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontStyle: 'italic' }}>{activeChat.user.username} is typing...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input message footer bar */}
            <form onSubmit={handleSend} className="chat-input-area">
              <div className="chat-input-wrapper">
                <Smile size={20} style={{ color: 'var(--text-secondary)', marginRight: '10px', cursor: 'pointer' }} />
                <input 
                  type="text" 
                  placeholder="Message..."
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                />
                <div style={{ display: 'flex', gap: '12px', color: 'var(--text-secondary)' }}>
                  <Image size={20} style={{ cursor: 'pointer' }} />
                  <Heart size={20} style={{ cursor: 'pointer' }} />
                </div>
              </div>
              <button 
                type="submit" 
                className="chat-send-btn"
                disabled={!typedMessage.trim()}
              >
                Send
              </button>
            </form>
          </div>
        ) : (
          /* Empty Chat Screen */
          <div className={`chat-window ${!activeChatId ? 'mobile-hidden' : ''}`}>
            <div className="chat-empty-state">
              <div style={{ 
                border: '2px solid var(--text-primary)', 
                borderRadius: '50%', 
                padding: '16px', 
                marginBottom: '12px' 
              }}>
                <Send size={44} style={{ transform: 'rotate(-20deg)' }} />
              </div>
              <span className="chat-empty-title">Your Messages</span>
              <p style={{ fontSize: '14px', maxWidth: '280px', textAlign: 'center' }}>
                Send private photos and messages to a friend or group. Select a chat to begin.
              </p>
            </div>
          </div>
        )}

      </div>
      
      {/* Mobile back button display control styling inject */}
      <style>{`
        @media (max-width: 480px) {
          #chat-back-btn {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}
