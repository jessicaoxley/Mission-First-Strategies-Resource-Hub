import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-slate-900 text-white z-50 shadow-md sticky top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          <div className="flex items-center">
            <span className="font-bold text-lg tracking-tight uppercase">MISSION FIRST <span className="text-red-500">STRATEGIES</span></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;