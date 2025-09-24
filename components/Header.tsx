import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 flex-shrink-0">
      <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-black">
        ServiceNow AI Developer Assistant
      </h1>
    </header>
  );
};

export default Header;