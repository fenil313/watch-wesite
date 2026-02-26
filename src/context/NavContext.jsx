import React, { createContext, useState, useContext } from 'react';

const NavContext = createContext();

export const NavProvider = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <NavContext.Provider value={{ isMenuOpen, toggleMenu }}>
      {children}
    </NavContext.Provider>
  );
};

export const useNav = () => useContext(NavContext);