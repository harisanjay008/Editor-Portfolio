import React from 'react';
import GradientText from './GradientText';
const Hero = () => {
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px',
      position: 'relative', overflow: 'hidden'
    }} className="container">
      <div style={{
        position: 'absolute', top: '20%', right: '10%', width: '400px', height: '400px',
        background: 'var(--accent-color)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%', zIndex: -1
      }}></div>
      <div className="animate-fade-in" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
          <GradientText
            colors={["#8b5cf6", "#e2e8f0", "#8b5cf6", "#e2e8f0", "#8b5cf6"]}
            animationSpeed={6}
            showBorder={false}
          >
            Crafting Visual <br /> Masterpieces
          </GradientText>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
          We craft engaging scripts that capture attention and tell powerful stories.
          Our team delivers high-quality voice dubbing with perfect emotion and clarity.
          We create visually stunning video edits designed to make your content stand out
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Let's Talk</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
