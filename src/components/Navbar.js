import React, { useContext } from 'react';
import { ThemeContext, AuthContext } from '../App';
import { MdDarkMode } from "react-icons/md";
import { MdOutlineDarkMode } from "react-icons/md";

const Navbar = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '10px 20px',
        backgroundColor: theme === 'light' ? '#ddd' : '#555',
      }}
    >
      <h2>My App</h2>
      <div>
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          style={{ marginRight: '10px' }}
        >
          {theme === 'light' ? <MdDarkMode/> :<MdOutlineDarkMode/>}
        </button>
        {/* Login/Logout Toggle */}
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
