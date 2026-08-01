const { useState, useEffect } = React;
const { Search, User, ShoppingBag, ArrowLeft, ArrowRight, Facebook, Twitter, Youtube } = lucide;

const App = () => {
  return (
    <div>
      <div className="wave-bg"></div>
      
      <div className="container">
        {/* Navigation */}
        <nav className="navbar">
          <div className="logo">Creamy</div>
          <div className="nav-links">
            <a href="#" className="active">HOME</a>
            <a href="#">MENU</a>
            <a href="#">ABOUT</a>
            <a href="#">CONTACT</a>
          </div>
          <div className="nav-icons">
            <button className="icon-btn"><User size={20} /></button>
            <button className="icon-btn" style={{ position: 'relative' }}>
              <ShoppingBag size={20} />
              <span style={{ 
                position: 'absolute', top: -5, right: -5, 
                backgroundColor: 'red', color: 'white', 
                borderRadius: '50%', width: 14, height: 14, 
                fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' 
              }}>2</span>
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="hero">
          <div className="hero-content">
            <h1 className="hero-title">Taste Joy in<br/>Every Bite</h1>
            <p className="hero-desc">
              They aren't just about incredible sound, they're designed for your well-being. With immersive audio and noise cancellation.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">ORDER NOW</button>
              <button className="btn btn-outline">SEE MENU ITEMS</button>
            </div>
            
            <div className="social-proof">
              <div className="avatars">
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar"></div>
              </div>
              <div className="reviews-text">
                <strong>10K+ Reviews</strong>
                Customers are satisfied
              </div>
            </div>
          </div>

          <div className="hero-image-container">
            <div className="badges">
              <div className="badge">10g</div>
              <div className="badge">15g</div>
              <div className="badge">20g</div>
            </div>
            
            <div className="main-product">
              {/* Replace with absolute path if needed */}
              <img src="C:/Users/nikhi/.gemini/antigravity-ide/brain/1688bcea-1d20-4932-aab4-b63e6ea4e5b3/mint_ice_cream_1785491795804.png" alt="Mint Ice Cream" style={{ borderRadius: '20px' }} />
            </div>
            
            <div className="secondary-products">
              <div className="secondary-product">
                <img src="C:/Users/nikhi/.gemini/antigravity-ide/brain/1688bcea-1d20-4932-aab4-b63e6ea4e5b3/strawberry_ice_cream_1785491882300.png" alt="Strawberry Ice Cream" style={{ width: '100%', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))', borderRadius: '20px' }} />
              </div>
              <div className="secondary-product">
                <img src="C:/Users/nikhi/.gemini/antigravity-ide/brain/1688bcea-1d20-4932-aab4-b63e6ea4e5b3/vanilla_ice_cream_1785491902228.png" alt="Vanilla Ice Cream" style={{ width: '100%', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))', borderRadius: '20px' }} />
              </div>
            </div>
          </div>
        </main>

        {/* Controls */}
        <div className="controls">
          <button className="control-btn"><ArrowLeft size={16} /></button>
          <button className="control-btn"><ArrowRight size={16} /></button>
        </div>

        {/* Footer */}
        <footer className="footer">
          <div>© 2025 All rights reserved</div>
          <div className="footer-socials">
            <Facebook size={16} />
            <Twitter size={16} />
            <Youtube size={16} />
          </div>
        </footer>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
