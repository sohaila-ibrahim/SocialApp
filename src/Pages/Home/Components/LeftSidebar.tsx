/** @format */

import { NavLink } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

const links = [
  { to: "/profile", label: "Profile", icon: FaUser },
  { to: "/change-password", label: "Change Password", icon: FaLock },
];

function LeftSidebar() {
  return (
    <div className='overflow-hidden rounded-3xl bg-white shadow-sm'>
      <nav className='flex flex-col gap-1 p-4'>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition ${
                isActive ? "bg-[#7A1F3D] text-white" : "text-gray-700 hover:bg-[#FAF1F3]"
              }`
            }>
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className='bg-linear-to-t from-pink-600 to-white p-6 pt-16'>
        <p className='font-semibold text-pink-900'>Stay connected with your community ❤️</p>
      </div>
    </div>
  );
}

export default LeftSidebar;
