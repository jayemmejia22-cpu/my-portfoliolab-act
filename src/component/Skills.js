// src/components/Skills.js
import React from 'react';

const categories = [
  {
    title: '🎨 Design',
    skills: [
      { icon: '🎨', name: 'Figma',       pct: 92 },
      { icon: '✏️', name: 'Adobe XD',    pct: 80 },
      { icon: '🖼️', name: 'Illustrator', pct: 72 },
      { icon: '🌊', name: 'UI/UX Design', pct: 90 },
    ]
  },
  {
    title: '💻 Frontend Development',
    skills: [
      { icon: '⚛️', name: 'React.js',         pct: 85 },
      { icon: '🌐', name: 'HTML5 & CSS3',     pct: 95 },
      { icon: '⚡', name: 'JavaScript',        pct: 82 },
      { icon: '💅', name: 'Tailwind CSS',      pct: 88 },
      { icon: '🅱️', name: 'Bootstrap',         pct: 90 },
      { icon: '📱', name: 'Responsive Design', pct: 93 },
    ]
  },
  {
    title: '🛠️ Tools & Others',
    skills: [
      { icon: '🐙', name: 'Git & GitHub',      pct: 80 },
      { icon: '🚀', name: 'Vercel / Netlify',  pct: 78 },
      { icon: '♿', name: 'Accessibility',      pct: 76 },
      { icon: '🎯', name: 'Prototyping',        pct: 87 },
    ]
  }
];

function SkillCard({ icon, name, pct }) {
  return (
    <div className="skill-card">
      <div className="skill-icon">{icon}</div>
      <div className="skill-name">{name}</div>
      <div className="skill-bar-bg">
        <div className="skill-bar" style={{ width: `${pct}%` }} />
      </div>
      <div className="skill-pct">{pct}%</div>
    </div>
  );
}

function Skills() {
  return (
    <div className="page skills-page">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-tag">What I Know</div>
          <h2 className="section-title">My Skills</h2>
          <p className="section-sub">Technologies and tools I work with to bring ideas to life.</p>
        </div>

        <div className="skills-cats">
          {categories.map((cat, i) => (
            <div key={i}>
              <div className="skills-cat-title">{cat.title}</div>
              <div className="skills-grid">
                {cat.skills.map((s, j) => <SkillCard key={j} {...s} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;