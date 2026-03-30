import React from 'react';

export default function GradientText({
  children,
  className = "",
  colors = ["#ffaa40", "#9c40ff", "#ffaa40"],
  animationSpeed = 8,
  showBorder = false,
}) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(to right, ${colors.join(", ")})`,
    animationDuration: `${animationSpeed}s`,
  };

  return (
    <div className={`animated-gradient-text ${className}`}>
      {showBorder && (
        <div
          className="animated-gradient-text-content"
          style={{
            ...gradientStyle,
            position: 'absolute',
            inset: '-2px',
            zIndex: -1,
            filter: 'blur(8px)',
          }}
        >
          {children}
        </div>
      )}
      <div className="animated-gradient-text-content" style={gradientStyle}>
        {children}
      </div>
    </div>
  );
}
