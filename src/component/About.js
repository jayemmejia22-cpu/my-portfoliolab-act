// src/components/About.js
import React from 'react';

const chips = ['📍 San Francisco, CA','🎓 B.S. Computer Science','💼 Open to offers','🌐 English · Filipino','🎮 Gaming fan','📚 Book lover'];

const cards = [
  { color: 'var(--blue)',   title: '👋 Background',       text: "Hi! I'm a passionate UI/UX designer and front-end developer with over 3 years of experience crafting digital experiences. I earned my Bachelor of Science in Computer Science with a specialization in Human-Computer Interaction, where I fell in love with the intersection of technology and design." },
  { color: 'var(--accent)', title: '🎓 Education',         text: 'B.S Information Technology— University Of Cabuyao (2024–Present). I graduated with honors and focused my thesis on accessible design patterns for visually impaired users. I also completed certifications in Google UX Design and Meta Front-End Development.' },
  { color: '#22c55e',       title: '💼 Work Experience',   text: 'Currently working as a Junior UI/UX Designer at TechCorp Inc., collaborating with cross-functional teams to ship user-centered products. Previously interned at StartupXYZ, redesigning their mobile onboarding flow which improved activation by 34%.' },
  { color: '#a855f7',       title: '🎯 Hobbies & Interests', text: "When I'm not designing, you'll find me playing indie video games, reading science fiction novels, experimenting with digital illustration, or exploring coffee shops. I also enjoy contributing to open-source design projects on GitHub." },
];

function About() {
  return (
    <div className="page">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-tag">Who I Am</div>
          <h2 className="section-title">About Me</h2>
          <p className="section-sub">A little bit about my background, passions, and journey.</p>
        </div>

        <div className="about-grid">
          <div className="about-photo-col">
            <div className="about-photo">👩‍🎨</div>
            <div className="chips-wrap">
              {chips.map((c, i) => <div key={i} className="chip">{c}</div>)}
            </div>
          </div>

          <div className="about-text-col">
            {cards.map((card, i) => (
              <div key={i} className="about-card" style={{ borderLeftColor: card.color }}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;