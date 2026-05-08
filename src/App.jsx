import React, { useState } from 'react';
import { 
  Home, 
  Compass, 
  PlusSquare, 
  MessageCircle, 
  User, 
  Heart, 
  Share2, 
  Bookmark, 
  MoreHorizontal,
  X,
  ShoppingBag,
  Sparkles,
  Film,
  Music,
  Mail,
  Lock,
  ArrowRight
} from 'lucide-react';
import './index.css';

// --- MOCK DATA ---
const MOCK_POSTS = [
  {
    id: 1,
    user: {
      name: "Elena Rossi",
      username: "@elenadesigns",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80"
    },
    media: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    likes: "12.4K",
    caption: "Spring collection preview. Loving the new silhouettes! 🌸✨",
    tags: ["#springfashion", "#design", "#ootd"],
    time: "2 hours ago",
    shoppingTags: [
      { x: 40, y: 60, name: "Silk Blouse - $120" }
    ]
  },
  {
    id: 2,
    user: {
      name: "Marcus Chen",
      username: "@marcus_style",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80"
    },
    media: "https://images.unsplash.com/photo-1492288991661-058aa541ff43?w=800&q=80",
    likes: "8.2K",
    caption: "Urban minimalism. Keeping it clean today.",
    tags: ["#streetwear", "#minimalist"],
    time: "5 hours ago",
    shoppingTags: []
  }
];

const DISCOVER_IMAGES = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80",
  "https://images.unsplash.com/photo-1550614000-4b95d4ed9a60?w=400&q=80",
  "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=400&q=80",
  "https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=400&q=80",
  "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&q=80",
  "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&q=80"
];

const REELS_DATA = [
  { id: 1, video: "/reels/reel1.png", likes: "15.4K", comments: "1.2K", caption: "Cyberpunk streetwear vibes 🌃 #techwear", audio: "Original Audio - Neon Nights", user: "cyber_stylist" },
  { id: 2, video: "/reels/reel2.png", likes: "32.1K", comments: "4.5K", caption: "Soft pastel elegance 🌸 #minimalist", audio: "Trending Sound - Calm", user: "pastel_dream" },
  { id: 3, video: "/reels/reel3.png", likes: "8.9K", comments: "800", caption: "Underground aesthetics 🚇 #darkfashion", audio: "Underground Beats", user: "subway_fashion" },
];

// --- COMPONENTS ---

const ReelsFeed = () => (
  <div className="reels-container">
    {REELS_DATA.map((reel) => (
      <div key={reel.id} className="reel-item">
        <img src={reel.video} alt="Reel" className="reel-video" />
        <div className="reel-overlay">
          <div className="reel-content">
            <h3 className="reel-user">@{reel.user}</h3>
            <p className="reel-caption">{reel.caption}</p>
            <div className="reel-audio"><Music size={14} /> {reel.audio}</div>
          </div>
          <div className="reel-actions">
            <button className="reel-action-btn"><Heart size={28} /><span>{reel.likes}</span></button>
            <button className="reel-action-btn"><MessageCircle size={28} /><span>{reel.comments}</span></button>
            <button className="reel-action-btn"><Share2 size={28} /><span>Share</span></button>
            <button className="reel-action-btn"><MoreHorizontal size={28} /></button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const FeedPost = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <article className="post-card">
      <div className="post-header">
        <img src={post.user.avatar} alt={post.user.name} className="avatar" />
        <div className="user-info">
          <div className="username">{post.user.username}</div>
          <div className="post-time">{post.time}</div>
        </div>
        <button className="icon-btn" style={{ border: 'none', background: 'none' }}>
          <MoreHorizontal size={20} />
        </button>
      </div>
      
      <div style={{ position: 'relative' }}>
        <img src={post.media} alt="Post media" className="post-media" onDoubleClick={() => setLiked(true)} />
        {post.shoppingTags.map((tag, i) => (
          <div 
            key={i} 
            className="shopping-tag" 
            style={{ top: `${tag.y}%`, left: `${tag.x}%` }}
          >
            <ShoppingBag size={14} /> {tag.name}
          </div>
        ))}
      </div>

      <div className="post-actions">
        <button 
          className={`action-btn ${liked ? 'active' : ''}`} 
          onClick={() => setLiked(!liked)}
        >
          <Heart size={24} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <button className="action-btn">
          <MessageCircle size={24} />
        </button>
        <button className="action-btn">
          <Share2 size={24} />
        </button>
        <div style={{ flex: 1 }}></div>
        <button 
          className={`action-btn ${saved ? 'active' : ''}`}
          onClick={() => setSaved(!saved)}
        >
          <Bookmark size={24} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="post-content">
        <div className="likes-count">{post.likes} likes</div>
        <div className="caption">
          <span className="username" style={{ marginRight: '8px' }}>{post.user.username}</span>
          {post.caption}
          <div>
            {post.tags.map((tag, i) => <span key={i} className="tag">{tag} </span>)}
          </div>
        </div>
        <button className="view-comments">View all 128 comments</button>
      </div>
    </article>
  );
};

const HomeFeed = ({ posts }) => (
  <div className="feed">
    {posts.map(post => <FeedPost key={post.id} post={post} />)}
  </div>
);

const Discover = () => (
  <div className="discover-grid">
    {DISCOVER_IMAGES.map((img, i) => (
      <div key={i} className={`discover-item ${i === 0 ? 'large' : ''}`}>
        <img src={img} alt="Discover" className="discover-img" />
        <div className="discover-overlay">
          <div style={{ fontWeight: 600 }}>Trending Trend #{i+1}</div>
        </div>
      </div>
    ))}
  </div>
);

const Profile = ({ posts, profile, onAddPost, onEditProfile }) => (
  <div>
    <div className="profile-header">
      <img src={profile.avatar} alt="Profile" className="profile-avatar" />
      <h2 className="profile-name">{profile.name}</h2>
      <p className="profile-bio" style={{ whiteSpace: 'pre-wrap' }}>{profile.bio}</p>
      
      <div className="profile-stats">
        <div className="stat">
          <span className="stat-value">{profile.postsCount}</span>
          <span className="stat-label">Posts</span>
        </div>
        <div className="stat">
          <span className="stat-value">{profile.followers}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-value">{profile.following}</span>
          <span className="stat-label">Following</span>
        </div>
      </div>

      <div className="profile-actions">
        <button className="btn-primary" onClick={onEditProfile}>Edit Profile</button>
        <button className="btn-secondary">Share Profile</button>
      </div>
    </div>
    
    <div className="portfolio-grid">
      <div className="portfolio-item add-post-tile" onClick={onAddPost}>
        <PlusSquare size={32} />
        <span>Add Post</span>
      </div>
      {posts.map(p => <div key={p.id} className="portfolio-item"><img src={p.media} alt="Portfolio" /></div>)}
      {DISCOVER_IMAGES.slice(0, 4).map((img, i) => <div key={`p-${i}`} className="portfolio-item"><img src={img} alt="Portfolio" /></div>)}
    </div>
  </div>
);

const EditProfileModal = ({ profile, onClose, onSave }) => {
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Edit Profile</div>
          <button className="icon-btn" style={{ background: 'none', border: 'none' }} onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <div className="input-group">
            <label>Name</label>
            <input className="form-input" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Bio</label>
            <textarea className="form-input" rows={3} value={bio} onChange={e => setBio(e.target.value)}></textarea>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-primary btn-full" onClick={() => onSave({ ...profile, name, bio })}>Save Changes</button>
        </div>
      </div>
    </div>
  );
};

const UploadModal = ({ onClose, onUpload }) => {
  const [caption, setCaption] = useState('');
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Create New Post</div>
          <button className="icon-btn" style={{ background: 'none', border: 'none' }} onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <div className="upload-area">
            <PlusSquare size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <div>Drag photos/videos here</div>
            <div style={{ fontSize: '0.8rem', marginTop: '8px' }}>or click to browse</div>
          </div>
          <div className="input-group">
            <label>Caption</label>
            <textarea 
              className="form-input" 
              rows={3} 
              placeholder="Write a caption..."
              value={caption}
              onChange={e => setCaption(e.target.value)}
            ></textarea>
          </div>
          <div className="input-group">
            <label>AI Styling Suggestions</label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', background: 'rgba(139, 92, 246, 0.1)', padding: '12px', borderRadius: '12px', color: 'var(--primary-color)', fontSize: '0.9rem', cursor: 'pointer' }}>
              <Sparkles size={18} /> Auto-generate tags and shop links
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-primary btn-full" onClick={() => onUpload(caption)}>Share</button>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTS ---

const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <h1 className="auth-logo">Lumière</h1>
        <p className="auth-subtitle">{isLogin ? 'Welcome back to the runway.' : 'Join the fashion revolution.'}</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="input-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <User size={18} />
                <input type="text" className="form-input" placeholder="Elena Rossi" required />
              </div>
            </div>
          )}
          
          <div className="input-group">
            <label>Email</label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input type="email" className="form-input" placeholder="elena@example.com" required />
            </div>
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input type="password" className="form-input" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" className="btn-primary btn-full auth-submit">
            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setIsLogin(!isLogin)} className="auth-switch-btn">
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [userProfile, setUserProfile] = useState({
    name: "Elena Rossi",
    username: "@elenadesigns",
    bio: "Fashion Designer | Milan 🇮🇹\nCreating elegant silhouettes for the modern era.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80",
    postsCount: 142,
    followers: "84.2K",
    following: 340
  });

  if (!isAuthenticated) {
    return <AuthScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  const handleUpload = (caption) => {
    const newPost = {
      id: Date.now(),
      user: {
        name: "Elena Rossi",
        username: "@elenadesigns",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80"
      },
      media: DISCOVER_IMAGES[Math.floor(Math.random() * DISCOVER_IMAGES.length)],
      likes: "0",
      caption: caption,
      tags: ["#newpost", "#fashion"],
      time: "Just now",
      shoppingTags: []
    };
    setPosts([newPost, ...posts]);
    setUserProfile(prev => ({ ...prev, postsCount: prev.postsCount + 1 }));
    setIsUploadOpen(false);
    setActiveTab('home');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeFeed posts={posts} />;
      case 'discover': return <Discover />;
      case 'reels': return <ReelsFeed />;
      case 'profile': return <Profile posts={posts} profile={userProfile} onAddPost={() => setIsUploadOpen(true)} onEditProfile={() => setIsEditProfileOpen(true)} />;
      default: return <HomeFeed posts={posts} />;
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Header */}
      <header className="app-header">
        <div className="app-logo">Lumière</div>
        <div className="header-actions">
          <button className="icon-btn"><Heart size={20} /></button>
          <button className="icon-btn"><MessageCircle size={20} /></button>
        </div>
      </header>

      {/* Navigation (Sidebar Desktop / Bottom Nav Mobile) */}
      <nav className="nav-container glass">
        {/* Desktop Logo */}
        <div className="app-logo hidden desktop-logo" style={{ marginBottom: '40px', display: 'none' }}>Lumière</div>

        <button className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Home size={24} />
          <span className="nav-label" style={{ display: 'none' }}>Home</span>
        </button>
        <button className={`nav-item ${activeTab === 'discover' ? 'active' : ''}`} onClick={() => setActiveTab('discover')}>
          <Compass size={24} />
          <span className="nav-label" style={{ display: 'none' }}>Discover</span>
        </button>
        <button className={`nav-item ${activeTab === 'reels' ? 'active' : ''}`} onClick={() => setActiveTab('reels')}>
          <Film size={24} />
          <span className="nav-label" style={{ display: 'none' }}>Reels</span>
        </button>
        
        <button className="nav-item upload-btn-nav" onClick={() => setIsUploadOpen(true)}>
          <PlusSquare size={24} />
          <span className="nav-label" style={{ display: 'none' }}>Create</span>
        </button>
        
        <button className="nav-item">
          <Heart size={24} />
          <span className="nav-label" style={{ display: 'none' }}>Activity</span>
        </button>
        <button className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
          <User size={24} />
          <span className="nav-label" style={{ display: 'none' }}>Profile</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        {renderContent()}
      </main>

      {/* Upload Modal */}
      {isUploadOpen && <UploadModal onClose={() => setIsUploadOpen(false)} onUpload={handleUpload} />}
      
      {/* Edit Profile Modal */}
      {isEditProfileOpen && (
        <EditProfileModal 
          profile={userProfile} 
          onClose={() => setIsEditProfileOpen(false)} 
          onSave={(updated) => {
            setUserProfile(updated);
            setIsEditProfileOpen(false);
          }} 
        />
      )}
    </div>
  );
}
