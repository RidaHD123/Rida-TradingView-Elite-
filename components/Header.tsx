import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-yellow-500/30 shadow-lg shadow-yellow-500/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl sm:text-3xl font-bold tracking-wider">
              <span className="text-white">Rida </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">
                TradingView Elite
              </span>
            </NavLink>
          </div>
          <nav className="hidden md:flex md:space-x-4 lg:space-x-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ease-in-out transform hover:scale-105 ${
                    isActive
                      ? 'text-black bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-md shadow-yellow-500/40'
                      : 'text-gray-300 hover:text-white hover:shadow-[0_0_15px_#D4AF37] hover:bg-yellow-500/10'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
