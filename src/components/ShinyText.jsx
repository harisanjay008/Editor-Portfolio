import React from 'react';

const ShinyText = ({ text, disabled = false, speed = 3, className = '' }) => {
  const animationDuration = `${speed}s`;

  return (
    <>
      <style>
        {`
          @keyframes shine-anim {
            0% {
              background-position: 100%;
            }
            100% {
              background-position: -100%;
            }
          }
          .shiny-text-component {
            color: transparent;
            background: linear-gradient(
              120deg,
              rgba(255, 255, 255, 0.6) 30%,
              rgba(255, 255, 255, 1) 45%,
              rgba(255, 255, 255, 1) 55%,
              rgba(255, 255, 255, 0.6) 70%
            );
            background-size: 200% 100%;
            -webkit-background-clip: text;
            background-clip: text;
            display: inline-block;
          }
          .shiny-text-component.animating {
            animation: shine-anim var(--anim-duration) linear infinite;
          }
        `}
      </style>
      <div
        className={`shiny-text-component ${!disabled ? 'animating' : ''} ${className}`}
        style={{ '--anim-duration': animationDuration }}
      >
        {text}
      </div>
    </>
  );
};

export default ShinyText;
