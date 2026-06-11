// Sandbox-safe LocalStorage database utilities for ParamLite

const DEFAULT_PROFILE = {
  username: 'creative_pixel',
  name: 'Alex Rivera',
  bio: 'Visual Artist & UI Designer | Turning ideas into digital experiences 🎨✨',
  website: 'alexrivera.design',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
  postsCount: 3,
  followers: 1420,
  following: 482,
};

const DEFAULT_STORIES = [
  {
    id: 'story-1',
    username: 'jane_doe',
    name: 'Jane Doe',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    mediaUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    timestamp: '2h ago',
    viewed: false,
  },
  {
    id: 'story-2',
    username: 'photophile',
    name: 'Marcus Bell',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    mediaUrl: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800&auto=format&fit=crop&q=80',
    timestamp: '4h ago',
    viewed: false,
  },
  {
    id: 'story-3',
    username: 'travel_bug',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    mediaUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80',
    timestamp: '5h ago',
    viewed: false,
  },
  {
    id: 'story-4',
    username: 'chef_master',
    name: 'Chef Jin',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    mediaUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80',
    timestamp: '6h ago',
    viewed: false,
  },
];

const DEFAULT_POSTS = [
  {
    id: 'post-1',
    username: 'jane_doe',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    location: 'Yosemite Valley, CA',
    mediaUrl: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&auto=format&fit=crop&q=80',
    likes: 128,
    caption: 'Chasing sunsets in the mountains. Absolutely breathtaking view! ⛰️🌲 #wanderlust #nature #naturelovers',
    comments: [
      { id: 'c-1', username: 'travel_bug', text: 'Stunning! I need to visit soon.', timestamp: '1h ago' },
      { id: 'c-2', username: 'creative_pixel', text: 'That lighting is gorgeous!', timestamp: '45m ago' },
    ],
    timestamp: '3h ago',
    hasLiked: false,
    hasSaved: false,
  },
  {
    id: 'post-2',
    username: 'photophile',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    location: 'Shibuya, Tokyo',
    mediaUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80',
    likes: 342,
    caption: 'Neon lights and rainy nights in Tokyo. 🌧️🏙️ #tokyostreet #cyberpunk #photography',
    comments: [
      { id: 'c-3', username: 'jane_doe', text: 'This looks straight out of a movie!', timestamp: '2h ago' },
    ],
    timestamp: '5h ago',
    hasLiked: true,
    hasSaved: true,
  },
  {
    id: 'post-3',
    username: 'chef_master',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    location: 'Noodle House',
    mediaUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80',
    likes: 215,
    caption: 'Warm bowl of Tonkotsu Ramen for a cold evening. Recipe dropping on my bio soon! 🍜🔥 #foodie #ramen #japanesefood',
    comments: [
      { id: 'c-4', username: 'creative_pixel', text: 'Omg, looking forward to the recipe! 😍', timestamp: '3h ago' },
    ],
    timestamp: '7h ago',
    hasLiked: false,
    hasSaved: false,
  },
  {
    id: 'post-mine-1',
    username: 'creative_pixel',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    location: 'Design Studio',
    mediaUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    likes: 89,
    caption: 'Desk setup for the week. Clean, minimal, productive. 💻☕ #deskinspiration #minimalism #workspace',
    comments: [
      { id: 'c-5', username: 'photophile', text: 'Love the keyboard! What model is it?', timestamp: '4h ago' },
    ],
    timestamp: '1d ago',
    hasLiked: false,
    hasSaved: false,
  },
  {
    id: 'post-mine-2',
    username: 'creative_pixel',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    location: 'Modern Gallery',
    mediaUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop&q=80',
    likes: 154,
    caption: 'Experimenting with fluid gradients and digital flows. Abstract art series. 🎨✨ #digitalart #gradients #abstract',
    comments: [
      { id: 'c-6', username: 'jane_doe', text: 'This is absolutely gorgeous, Alex!', timestamp: '1d ago' },
    ],
    timestamp: '2d ago',
    hasLiked: false,
    hasSaved: false,
  },
];

const DEFAULT_CHATS = [
  {
    id: 'chat-jane',
    user: {
      username: 'jane_doe',
      name: 'Jane Doe',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
      online: true,
    },
    messages: [
      { id: 'm1', sender: 'jane_doe', text: 'Hey Alex! Loved your digital art post.', timestamp: 'Yesterday' },
      { id: 'm2', sender: 'creative_pixel', text: 'Thanks Jane! Appreciate it so much.', timestamp: 'Yesterday' },
      { id: 'm3', sender: 'jane_doe', text: 'Are you planning to sell prints of it?', timestamp: '10:30 AM' },
    ],
  },
  {
    id: 'chat-photo',
    user: {
      username: 'photophile',
      name: 'Marcus Bell',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      online: false,
    },
    messages: [
      { id: 'm4', sender: 'creative_pixel', text: 'Hey Marcus, what lens did you use for the Shibuya shot?', timestamp: '2 days ago' },
      { id: 'm5', sender: 'photophile', text: 'Hey! That was a 35mm f/1.8 prime lens. Great in low light!', timestamp: 'Yesterday' },
    ],
  },
  {
    id: 'chat-travel',
    user: {
      username: 'travel_bug',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      online: true,
    },
    messages: [
      { id: 'm6', sender: 'travel_bug', text: 'Kyoto was so beautiful! Let me know if you want travel recommendations!', timestamp: '3 hours ago' },
    ],
  },
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'n-1',
    type: 'like',
    username: 'jane_doe',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    detail: 'liked your photo.',
    targetMedia: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    timestamp: '4m ago',
    unread: true,
  },
  {
    id: 'n-2',
    type: 'comment',
    username: 'photophile',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    detail: 'commented: "Love the keyboard! What model..."',
    targetMedia: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    timestamp: '1h ago',
    unread: true,
  },
  {
    id: 'n-3',
    type: 'follow',
    username: 'chef_master',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    detail: 'started following you.',
    timestamp: '2d ago',
    unread: false,
  },
];

const DEFAULT_REELS = [
  {
    id: 'reel-1',
    username: 'travel_bug',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    mediaUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop&q=80',
    caption: 'Cruising through the turquoise waters of Amalfi Coast! 🇮🇹🛥️ #amalfi #italy #travelgoals',
    likes: '1.2k',
    commentsCount: 94,
    hasLiked: false,
  },
  {
    id: 'reel-2',
    username: 'chef_master',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    mediaUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80',
    caption: 'Quick sizzling steak tutorial. Watch that butter foam! 🥩🧈 #cookinghacks #steak #chefsecrets',
    likes: '4.8k',
    commentsCount: 312,
    hasLiked: true,
  },
  {
    id: 'reel-3',
    username: 'photophile',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    mediaUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&auto=format&fit=crop&q=80',
    caption: 'Shibuya Crossing at speed. Tokyo pulses with energy. ⚡🏙️ #streetreel #cyberpunk #tokyo',
    likes: '891',
    commentsCount: 42,
    hasLiked: false,
  },
];

// Memory Storage Fallback for restricted sandboxes/iframes
const memoryStore = {};
const safeStorage = {
  getItem: (key) => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return memoryStore[key] || null;
    }
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      memoryStore[key] = value;
    }
  }
};

// Initialize Storage
const initDB = () => {
  try {
    if (!safeStorage.getItem('insta_profile')) {
      safeStorage.setItem('insta_profile', JSON.stringify(DEFAULT_PROFILE));
    }
    if (!safeStorage.getItem('insta_stories')) {
      safeStorage.setItem('insta_stories', JSON.stringify(DEFAULT_STORIES));
    }
    if (!safeStorage.getItem('insta_posts')) {
      safeStorage.setItem('insta_posts', JSON.stringify(DEFAULT_POSTS));
    }
    if (!safeStorage.getItem('insta_chats')) {
      safeStorage.setItem('insta_chats', JSON.stringify(DEFAULT_CHATS));
    }
    if (!safeStorage.getItem('insta_notifications')) {
      safeStorage.setItem('insta_notifications', JSON.stringify(DEFAULT_NOTIFICATIONS));
    }
    if (!safeStorage.getItem('insta_reels')) {
      safeStorage.setItem('insta_reels', JSON.stringify(DEFAULT_REELS));
    }
  } catch (e) {
    console.error("Storage initialization failed:", e);
  }
};

// Initialize on import
initDB();

export const db = {
  getProfile: () => {
    try {
      const val = safeStorage.getItem('insta_profile');
      return val ? JSON.parse(val) : DEFAULT_PROFILE;
    } catch (e) {
      return DEFAULT_PROFILE;
    }
  },
  updateProfile: (profile) => {
    try {
      safeStorage.setItem('insta_profile', JSON.stringify(profile));
    } catch (e) {
      console.error(e);
    }
    return profile;
  },

  getStories: () => {
    try {
      const val = safeStorage.getItem('insta_stories');
      return val ? JSON.parse(val) : DEFAULT_STORIES;
    } catch (e) {
      return DEFAULT_STORIES;
    }
  },
  markStoryViewed: (storyId) => {
    const stories = db.getStories();
    const updated = stories.map(s => s.id === storyId ? { ...s, viewed: true } : s);
    try {
      safeStorage.setItem('insta_stories', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    return updated;
  },

  getPosts: () => {
    try {
      const val = safeStorage.getItem('insta_posts');
      return val ? JSON.parse(val) : DEFAULT_POSTS;
    } catch (e) {
      return DEFAULT_POSTS;
    }
  },
  setPosts: (posts) => {
    try {
      safeStorage.setItem('insta_posts', JSON.stringify(posts));
    } catch (e) {
      console.error(e);
    }
  },
  addPost: (post) => {
    const posts = db.getPosts();
    const newPost = {
      id: `post-${Date.now()}`,
      username: 'creative_pixel',
      avatar: db.getProfile().avatar,
      likes: 0,
      comments: [],
      timestamp: 'Just now',
      hasLiked: false,
      hasSaved: false,
      ...post
    };
    const updated = [newPost, ...posts];
    db.setPosts(updated);
    
    // Update profile post count
    const profile = db.getProfile();
    profile.postsCount = (profile.postsCount || 0) + 1;
    db.updateProfile(profile);

    return updated;
  },
  likePost: (postId) => {
    const posts = db.getPosts();
    const updated = posts.map(p => {
      if (p.id === postId) {
        const liked = !p.hasLiked;
        return {
          ...p,
          hasLiked: liked,
          likes: liked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    });
    db.setPosts(updated);
    return updated;
  },
  savePost: (postId) => {
    const posts = db.getPosts();
    const updated = posts.map(p => {
      if (p.id === postId) {
        return { ...p, hasSaved: !p.hasSaved };
      }
      return p;
    });
    db.setPosts(updated);
    return updated;
  },
  addComment: (postId, text) => {
    const posts = db.getPosts();
    const username = db.getProfile().username;
    let newComment = null;
    const updated = posts.map(p => {
      if (p.id === postId) {
        newComment = {
          id: `c-${Date.now()}`,
          username,
          text,
          timestamp: '1s ago'
        };
        return {
          ...p,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    });
    db.setPosts(updated);
    return { updated, newComment };
  },

  getChats: () => {
    try {
      const val = safeStorage.getItem('insta_chats');
      return val ? JSON.parse(val) : DEFAULT_CHATS;
    } catch (e) {
      return DEFAULT_CHATS;
    }
  },
  addMessage: (chatId, text, sender = 'creative_pixel') => {
    const chats = db.getChats();
    let updatedMessage = null;
    const updated = chats.map(c => {
      if (c.id === chatId) {
        updatedMessage = {
          id: `m-${Date.now()}`,
          sender,
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        return {
          ...c,
          messages: [...c.messages, updatedMessage]
        };
      }
      return c;
    });
    try {
      safeStorage.setItem('insta_chats', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    return { updated, newMessage: updatedMessage };
  },

  getNotifications: () => {
    try {
      const val = safeStorage.getItem('insta_notifications');
      return val ? JSON.parse(val) : DEFAULT_NOTIFICATIONS;
    } catch (e) {
      return DEFAULT_NOTIFICATIONS;
    }
  },
  markNotificationsRead: () => {
    const notifications = db.getNotifications();
    const updated = notifications.map(n => ({ ...n, unread: false }));
    try {
      safeStorage.setItem('insta_notifications', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    return updated;
  },

  getReels: () => {
    try {
      const val = safeStorage.getItem('insta_reels');
      return val ? JSON.parse(val) : DEFAULT_REELS;
    } catch (e) {
      return DEFAULT_REELS;
    }
  },
  likeReel: (reelId) => {
    const reels = db.getReels();
    const updated = reels.map(r => {
      if (r.id === reelId) {
        const liked = !r.hasLiked;
        let count = parseFloat(r.likes);
        if (isNaN(count)) count = 1.0;
        const newCountStr = liked ? (count + 0.1).toFixed(1) + 'k' : (count - 0.1).toFixed(1) + 'k';
        return {
          ...r,
          hasLiked: liked,
          likes: newCountStr
        };
      }
      return r;
    });
    try {
      safeStorage.setItem('insta_reels', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    return updated;
  }
};
