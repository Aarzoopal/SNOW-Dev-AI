import React from 'react';

const Spinner: React.FC = () => (
  <div className="flex justify-center items-center space-x-2">
    <div className="w-3 h-3 bg-brand-secondary rounded-full animate-pulse-fast"></div>
    <div className="w-3 h-3 bg-brand-secondary rounded-full animate-pulse-fast" style={{ animationDelay: '0.2s' }}></div>
    <div className="w-3 h-3 bg-brand-secondary rounded-full animate-pulse-fast" style={{ animationDelay: '0.4s' }}></div>
  </div>
);

export default Spinner;