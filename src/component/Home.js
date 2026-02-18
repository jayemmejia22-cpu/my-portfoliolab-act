// src/components/Home.js
import React from 'react';

function Home({ navigate }) {
  return (
    <div className="page home-page">
      {/* Hero Section */}
      <div className="home-inner">
        <div className="home-text">
          <div className="home-badge">
            <span className="badge-dot" />
            Available for work
          </div>
          <h1 className="home-h1">
            Welcome to<br /><span>My Profile!</span>
          </h1>
          <p className="home-sub">
            Aspiring UI/UX Designer dedicated to creating seamless digital experiences
            and innovative user interfaces.
          </p>
          <p className="home-desc">
            Passionate about bridging the gap between complex technology and intuitive
            human interaction. Currently focusing on building scalable design systems
            and accessible web applications.
          </p>
          <div className="home-btns">
            <button className="btn-primary" onClick={() => alert('Link your PDF resume here!')}>
              ⬇ Download Resume
            </button>
            <button className="btn-secondary" onClick={() => navigate('contact')}>
              💬 Let's Talk
            </button>
          </div>
        </div>

        <div className="home-visual">
          <div className="avatar-wrap">
            <div className="avatar-inner">👩‍💻</div>
            <div className="avatar-online" />
          </div>
          <div className="stats-row">
            <div className="stat-card"><div className="stat-num">3+</div><div className="stat-lbl">Years Exp.</div></div>
            <div className="stat-card"><div className="stat-num">20+</div><div className="stat-lbl">Projects</div></div>
            <div className="stat-card"><div className="stat-num">8+</div><div className="stat-lbl">Clients</div></div>
          </div>
        </div>
      </div>

      {/* Quick Nav Cards */}
      <div className="nav-quick">
        {[
          { icon: '👤', label: 'About Me',   page: 'about' },
          { icon: '⚡', label: 'My Skills',  page: 'skills' },
          { icon: '🗂️', label: 'Projects',  page: null },
          { icon: '✉️', label: 'Contact',    page: 'contact' },
        ].map((item, i) => (
          <div key={i} className="nav-card"
            onClick={() => item.page ? navigate(item.page) : alert('Projects coming soon!')}>
            <div className="nc-icon">{item.icon}</div>
            <div className="nc-label">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Career Objective */}
      <div className="career-section">
        <div className="career-card">
          <h2>Career Objective</h2>
          <p>
            "My goal is to leverage my expertise in modern UI frameworks and user-centric
            design principles to create digital products that are not only visually stunning
            but also solve real-world problems. I am committed to continuous learning and
            contributing to innovative teams that push the boundaries of what's possible on the web."
          </p>
          <div className="vision-tag">— My Vision</div>
        </div>
      </div>
    </div>
  );
}

export default Home;