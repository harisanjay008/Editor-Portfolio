import React, { useState } from 'react';
import ShinyText from './ShinyText';

const Contact = () => {
  const [status, setStatus] = useState('');
  const [selectedServices, setSelectedServices] = useState([]);

  const handleServiceToggle = (service) => {
    setSelectedServices(prev => 
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  // === GOOGLE FORMS INTEGRATION INSTRUCTIONS ===
  // 1. Create a Google Form with: Short Answer (Name, Phone, Email) & Checkboxes (Works)
  // 2. Get the "formResponse" URL and replace GOOGLE_FORM_ACTION_URL below.
  // 3. Find your form's input "entry.XXXXX" IDs natively and replace "entry.1000001", etc.
  const GOOGLE_FORM_ACTION_URL = "https://docs.google.com/forms/d/e/1FAIpQLScAPwEtjcHwfz77cBvgOLpJ4RXiPnbvts9zCj5NLAcW0jWgTA/formResponse";

  const handleSubmit = (e) => {
    // The form natively submits to the hidden iframe in the background
    setTimeout(() => {
      setStatus('✅ Details submitted successfully!');
      e.target.reset();
      setSelectedServices([]);
    }, 500);

    // Hide message after 5 seconds
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <section id="contact" style={{ padding: 'clamp(4rem, 10vw, 8rem) 1rem', backgroundColor: 'rgba(255, 255, 255, 0.01)' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 3.5rem)', marginBottom: '1rem', textAlign: 'center' }}><ShinyText text="Let's Work Together" disabled={false} speed={3} /></h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'clamp(2rem, 6vw, 4rem)', fontSize: 'clamp(1rem, 3vw, 1.2rem)', textAlign: 'center' }}>
          Have a project in mind? Reach out and let's create something extraordinary.
        </p>
        
        {/* Hidden iframe prevents the browser from redirecting to the Google Forms page */}
        <iframe name="hidden_iframe" id="hidden_iframe" style={{ display: 'none' }}></iframe>
        
        <form 
          action={GOOGLE_FORM_ACTION_URL} 
          method="POST" 
          target="hidden_iframe"
          onSubmit={handleSubmit} 
          className="glass" 
          style={{ 
            padding: 'clamp(1.5rem, 5vw, 3.5rem)', 
            borderRadius: '24px', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'clamp(1.5rem, 4vw, 2.5rem)' 
          }}
        >
          {/* Text Inputs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Name <span style={{color: 'red'}}>*</span></label>
              <input name="entry.1577158447" required type="text" style={inputStyle} placeholder="Your Name" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Phone Number <span style={{color: 'red'}}>*</span></label>
              <input name="entry.856291584" required type="tel" style={inputStyle} placeholder="Your Phone Number" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Email Address <span style={{color: 'red'}}>*</span></label>
              <input name="entry.356551926" required type="email" style={inputStyle} placeholder="Your Email Address" />
            </div>
          </div>

          {/* Description Box */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Project Details / Description</label>
            <textarea name="entry.160352523" rows="5" style={{ ...inputStyle, resize: 'vertical' }} placeholder="Tell me more about your project..." />
          </div>

          {/* Checkboxes for services */}
          <div>
            <label style={{ display: 'block', marginBottom: '1.2rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Services Needed (Select all that apply) <span style={{color: 'red'}}>*</span></label>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              
              <label style={{
                ...checkboxLabelStyle,
                background: selectedServices.includes("Voice Dubbing") ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255,255,255,0.03)',
                borderColor: selectedServices.includes("Voice Dubbing") ? '#3b82f6' : 'var(--surface-border)'
              }}>
                <input 
                  type="checkbox" 
                  name="entry.2130285813" 
                  value="Voice Dubbing" 
                  style={{ display: 'none' }} 
                  checked={selectedServices.includes("Voice Dubbing")}
                  onChange={() => handleServiceToggle("Voice Dubbing")}
                />
                <span style={{ color: selectedServices.includes("Voice Dubbing") ? '#fff' : 'var(--text-secondary)' }}>🎙️ Voice Dubbing</span>
              </label>

              <label style={{
                ...checkboxLabelStyle,
                background: selectedServices.includes("Video Editing") ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255,255,255,0.03)',
                borderColor: selectedServices.includes("Video Editing") ? '#3b82f6' : 'var(--surface-border)'
              }}>
                <input 
                  type="checkbox" 
                  name="entry.2130285813" 
                  value="Video Editing" 
                  style={{ display: 'none' }}
                  checked={selectedServices.includes("Video Editing")}
                  onChange={() => handleServiceToggle("Video Editing")}
                />
                <span style={{ color: selectedServices.includes("Video Editing") ? '#fff' : 'var(--text-secondary)' }}>🎬 Video Editing</span>
              </label>
              
              <label style={{
                ...checkboxLabelStyle,
                background: selectedServices.includes("Script Writing") ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255,255,255,0.03)',
                borderColor: selectedServices.includes("Script Writing") ? '#3b82f6' : 'var(--surface-border)'
              }}>
                <input 
                  type="checkbox" 
                  name="entry.2130285813" 
                  value="Script Writing" 
                  style={{ display: 'none' }}
                  checked={selectedServices.includes("Script Writing")}
                  onChange={() => handleServiceToggle("Script Writing")}
                />
                <span style={{ color: selectedServices.includes("Script Writing") ? '#fff' : 'var(--text-secondary)' }}>✍️ Script Writing</span>
              </label>

            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ 
            alignSelf: 'stretch', /* Full width on mobile natively fits better */
            marginTop: '0.5rem', 
            padding: '1rem 2rem', 
            fontSize: '1.1rem',
            textAlign: 'center'
          }}>
            Submit Request
          </button>
        </form>
      </div>

      {/* Toast Notification */}
      <div style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        background: 'rgba(15, 15, 25, 0.95)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid #10b981',
        borderRadius: '12px',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
        transform: status ? 'translateY(0) scale(1)' : 'translateY(100px) scale(0.9)',
        opacity: status ? 1 : 0,
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        zIndex: 9999,
        pointerEvents: status ? 'auto' : 'none',
      }}>
        <p style={{ margin: 0, color: '#f8fafc', fontWeight: 500, fontSize: '1.05rem' }}>{status}</p>
      </div>
    </section>
  );
};

// Extracted styles to keep JSX clean
const inputStyle = {
  width: '100%', 
  padding: 'clamp(0.8rem, 2vw, 1.2rem)', 
  borderRadius: '8px', 
  border: '1px solid var(--surface-border)', 
  background: 'rgba(0,0,0,0.5)', 
  color: 'white', 
  fontFamily: 'inherit',
  fontSize: '1rem',
  transition: 'border-color 0.3s ease'
};

const checkboxLabelStyle = {
  display: 'flex', 
  alignItems: 'center', 
  gap: '0.8rem', 
  cursor: 'pointer',
  background: 'rgba(255,255,255,0.03)',
  padding: 'clamp(0.6rem, 2vw, 0.8rem) clamp(1rem, 3vw, 1.5rem)',
  borderRadius: '30px',
  border: '1px solid var(--surface-border)',
  transition: 'background 0.3s ease',
  flex: '1 1 auto', /* Let checkboxes wrap and stretch proportionally on mobile */
  justifyContent: 'center' /* Center text rigidly when wrapped */
};

const checkboxStyle = {
  width: '1.3rem', 
  height: '1.3rem', 
  accentColor: '#8b5cf6', // Indigo/Violet match
  cursor: 'pointer',
  flexShrink: 0
};

export default Contact;
