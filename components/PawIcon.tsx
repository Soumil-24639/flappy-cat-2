
import React from 'react';

const PawIcon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor">
      <circle cx="50" cy="40" r="18" />
      <circle cx="25" cy="65" r="12" />
      <circle cx="75" cy="65" r="12" />
      <circle cx="40" cy="85" r="10" />
      <circle cx="60" cy="85" r="10" />
    </svg>
  );
};

export default PawIcon;
