/** @format */
import { useState } from "react";
import { FaHome, FaUser, FaBell, FaSignOutAlt } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom"; // CHANGED: added useNavigate
import { clearToken } from "../../api/token"; 

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate(); 

  // Temporary notification count
  const notificationCount = 3;

  // real logout (clear the token, then go to /auth)
  const handleLogout = () => {
    clearToken();
    setIsMenuOpen(false);
    navigate("/auth", { replace: true });
  };

  return (
    <nav className='sticky top-0 z-50 border-b border-gray-200 bg-[#FAF9F6]/95 backdrop-blur-md'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8'>
        {/* Logo */}
        <div className='flex items-center gap-2'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-[#70263F] text-lg font-bold text-white'>
            S
          </div>

          <span className='text-xl font-bold text-[#70263F]'>
            Social<span className='text-gray-800'>App</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className='hidden items-center gap-2 md:flex'>
          {/* Home */}
          <NavLink
            to='/home'
            className='flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-[#70263F] transition hover:bg-[#70263F]/10'>
            <FaHome />
            Home
          </NavLink>

          {/* Profile */}
          <NavLink
            to='/profile'
            className='flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-[#70263F]/10 hover:text-[#70263F] lg:hidden'>
            <FaUser />
            Profile
          </NavLink>

          {/* Notifications */}
          <NavLink
            to='/notification'
            className='relative flex items-center rounded-xl p-3 text-gray-600 transition hover:bg-[#70263F]/10 hover:text-[#70263F]'
            aria-label='Notifications'>
            <FaBell className='text-lg' />

            {/* Badge */}
            {notificationCount > 0 && (
              <span className='absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-[#FAF9F6]'>
                {notificationCount > 99 ? "99+" : notificationCount}
              </span>
            )}
          </NavLink>

          {/* Logout */}
          {/* CHANGED: button instead of NavLink */}
          <button
            onClick={handleLogout}
            className='ml-2 flex items-center gap-2 rounded-xl bg-[#70263F] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#5c1f34]'>
            <FaSignOutAlt />
            Logout
          </button>
        </div>

        {/* Mobile Button */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className='rounded-xl p-2 text-[#70263F] md:hidden'>
          {isMenuOpen ? <FiX className='text-2xl' /> : <FiMenu className='text-2xl' />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className='border-t border-gray-200 bg-[#FAF9F6] px-4 py-4 md:hidden'>
          <div className='flex flex-col gap-2'>
            <NavLink
              to='/home'
              className='flex items-center gap-3 rounded-xl px-4 py-3 text-[#70263F] hover:bg-[#70263F]/10'>
              <FaHome />
              Home
            </NavLink>

            <NavLink
              to='/profile'
              className='flex items-center gap-3 rounded-xl px-4 py-3 text-gray-600 hover:bg-[#70263F]/10'>
              <FaUser />
              Profile
            </NavLink>

            {/* Mobile Notifications */}
            <NavLink
              to='/notification'
              className='flex items-center justify-between rounded-xl px-4 py-3 text-gray-600 hover:bg-[#70263F]/10'>
              <div className='flex items-center gap-3'>
                <FaBell />
                Notifications
              </div>

              {notificationCount > 0 && (
                <span className='flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white'>
                  {notificationCount > 99 ? "99+" : notificationCount}
                </span>
              )}
            </NavLink>

            {/*  button instead of NavLink */}
            <button
              onClick={handleLogout}
              className='mt-2 flex items-center gap-3 rounded-xl bg-[#70263F] px-4 py-3 text-white'>
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
