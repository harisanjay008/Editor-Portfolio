import React, { useState } from 'react';
import nakkalImg from '../assets/nakkal.jpeg';
import viralImg from '../assets/viral.jpeg';
import rcMonsterImg from '../assets/rc_monster.jpeg';
import ShinyText from './ShinyText';

const projects = [
  { id: 1, title: 'Nakkal Animals', category: 'YouTube Channel', img: nakkalImg, link: 'https://www.youtube.com/@nakkalanimals', type: 'youtube' },
  { id: 2, title: 'Viral Venue Tamil', category: 'YouTube Channel', img: viralImg, link: 'https://www.youtube.com/@ViralVenueTamil', type: 'youtube' },
  { id: 3, title: 'RC Monster 333', category: 'YouTube Shorts', img: rcMonsterImg, link: 'https://www.youtube.com/@rc_monster_333', type: 'youtube' },
  { id: 4, title: 'RC Monster 333', category: 'Instagram Reels', img: rcMonsterImg, link: 'https://www.instagram.com/rc_monster_333?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', type: 'instagram' }
];


const ProjectCard = React.memo(({ project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="glass" 
      style={{ 
        borderRadius: '24px', 
        overflow: 'hidden', 
        transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease', 
        cursor: 'pointer',
        transform: isHovered ? 'translateY(-10px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 30px 60px rgba(0,0,0,0.6)' : 'none',
        position: 'relative',
        border: isHovered ? '1px solid rgba(139, 92, 246, 0.5)' : '1px solid var(--surface-border)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ height: '320px', overflow: 'hidden', position: 'relative' }}>
        <img 
          src={project.img} 
          alt={project.title} 
          loading="lazy"
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover', 
            transition: 'transform 0.7s ease',
            transform: isHovered ? 'scale(1.1)' : 'scale(1)'
          }}
        />
        {/* Hover Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(5, 5, 17, 0.75)',
          backdropFilter: 'blur(4px)',
          opacity: isHovered ? 1 : 0,
          transition: 'all 0.4s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          zIndex: 1
        }}>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              padding: '1rem 2.5rem',
              background: project.type === 'instagram' ? 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' : '#ff0000',
              color: '#fff',
              borderRadius: '30px',
              fontWeight: 600,
              textDecoration: 'none',
              transform: isHovered ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.1s',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '1.1rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{ fontSize: '1.4rem' }}>{project.type === 'instagram' ? '📷' : '▶'}</span> 
            {project.type === 'instagram' ? 'View on Instagram' : 'Watch on YouTube'}
          </a>
        </div>
      </div>
      <div style={{ padding: '2rem', background: 'var(--surface-color)', position: 'relative', zIndex: 2 }}>
        <span style={{ color: 'var(--accent-color)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>{project.category}</span>
        <h3 style={{ fontSize: '1.8rem', marginTop: '0.5rem' }}>{project.title}</h3>
      </div>
    </div>
  );
});

const Projects = () => {
  return (
    <section id="projects" className="container" style={{ padding: '8rem 0' }}>
      <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem', textAlign: 'center' }}><ShinyText text="Client Works" disabled={false} speed={3} /></h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem', fontSize: '1.2rem', textAlign: 'center' }}>A showcase of my recent editing projects and visual experiments.</p>
      
      {/* Dynamic Grid: Forces a 2x2 layout on desktop, cascades seamlessly on mobile */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', 
        gap: '2.5rem' 
      }}>
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
