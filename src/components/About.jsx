import React, { useState } from 'react';
import ShinyText from './ShinyText';
import scriptImg from '../assets/script.jpeg';
import voiceImg from '../assets/voice.jpeg';
import editImg from '../assets/edit.jpeg';

const ServiceCard = React.memo(({ title, description, icon, image }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="glass"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius: '16px',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        transform: isHovered ? 'translateY(-10px)' : 'translateY(0)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '350px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.6)' : '0 10px 30px rgba(0,0,0,0.3)',
        border: isHovered ? '1px solid rgba(139, 92, 246, 0.5)' : '1px solid var(--surface-border)'
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'transform 0.6s ease',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        zIndex: 0
      }}></div>

      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: isHovered 
          ? 'linear-gradient(to top, rgba(5,5,17,1) 0%, rgba(139, 92, 246, 0.6) 40%, rgba(5,5,17,0.3) 100%)' 
          : 'linear-gradient(to top, rgba(5,5,17,0.95) 10%, rgba(5,5,17,0.4) 100%)',
        transition: 'background 0.4s ease',
        zIndex: 1
      }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, padding: '2rem' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: isHovered ? '#fff' : 'var(--accent-color)', transition: 'color 0.3s ease', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
          {icon}
        </div>
        <h3 style={{ fontSize: '1.8rem', marginBottom: isHovered ? '1rem' : '0', transition: 'margin 0.3s ease', fontWeight: 700, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{title}</h3>
        
        <div style={{
          maxHeight: isHovered ? '250px' : '0',
          opacity: isHovered ? 1 : 0,
          overflow: 'hidden',
          transition: 'all 0.4s ease',
          color: '#e2e8f0',
          lineHeight: '1.6',
          fontSize: '1.05rem',
          textShadow: '0 2px 5px rgba(0,0,0,0.8)'
        }}>
          {description}
        </div>
      </div>
    </div>
  );
});

const About = () => {
  return (
    <section id="works" className="container" style={{ padding: '8rem 2rem' }}>
      <div>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', textAlign: 'center' }}><ShinyText text="Paid Works" disabled={false} speed={3} /></h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', 
          gap: '2.5rem' 
        }}>
          <ServiceCard 
            icon=""
            title="Script Writing" 
            image={scriptImg}
            description="Crafting compelling narratives from concept to final draft. I specialize in engaging hook lines, structured storytelling, and clear dialogue that keeps viewers hooked from the first second."
          />
          <ServiceCard 
            icon=""
            title="Voice Dubbing" 
            image={voiceImg}
            description="Professional voiceover and dubbing services with studio-quality audio. Specializing in dramatic readings, energetic commercial reads, and character voice matching."
          />
          <ServiceCard 
            icon=""
            title="Video Editing" 
            image={editImg}
            description="High-end post-production including motion graphics, color grading, sound design, and seamless transitions to turn raw footage into cinematic masterpieces."
          />
        </div>
      </div>
    </section>
  );
};

export default About;
