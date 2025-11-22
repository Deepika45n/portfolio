import React from "react";

function Summary() {
  const bannerStyle = {
    backgroundImage: `linear-gradient(135deg, rgba(102, 126, 234, 0.85) 0%, rgba(118, 75, 162, 0.85) 100%), url(${process.env.PUBLIC_URL || ''}/banner.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  };

  return (
    <section id="summary" className="hero-section">
      <div className="hero-banner" style={bannerStyle}>
        <div className="banner-overlay"></div>
        <div className="hero-content">
          <div className="profile-image-container">
            <div className="profile-image-wrapper">
              <img 
                src="/myphoto.jpg" 
                alt="Deepika" 
                className="profile-photo"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face";
                }}
              />
              <div className="profile-border"></div>
            </div>
          </div>
          <div className="hero-text">
            <div className="hero-greeting">Hello, I'm</div>
            <h1 className="hero-name">
              <span className="name-highlight">Deepika</span>
            </h1>
            <p className="hero-title">
              <span className="typing-text">Computer Science Student &Passionate Web  Developer</span>
            </p>
            <p className="hero-description">
              Computer Science undergraduate with strong problem-solving and analytical skills. 
              Skilled in Java, MySQL, and backend/web applications. Quick learner with a positive attitude.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                <span>View My Work</span>
                <i className="fas fa-arrow-right"></i>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Get In Touch</span>
                <i className="fas fa-envelope"></i>
              </a>
            </div>
            <div className="social-links">
              <a href="https://github.com/Deepika45n" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>
          
              <a href="https://www.linkedin.com/in/deepika-n-swamy" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="mailto:deepikanswamys@gmail.com" className="social-icon" aria-label="Email">
                <i className="fas fa-envelope"></i>
              </a>
              <a href="https://leetcode.com/Deepika-N/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="leetcode">
                <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/leet-code.svg" alt="LeetCode" style={{ width: '24px', height: '24px', filter: 'brightness(0) invert(1)' }} />
              </a>
              <a href="https://www.codechef.com/users/codedeep45" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="codechef">
                <img src="https://cdn.codechef.com/images/cc-logo.svg" alt="CodeChef" style={{ width: '24px', height: '24px', filter: 'brightness(0) invert(1)' }} />
              </a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <div className="arrow">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Summary;