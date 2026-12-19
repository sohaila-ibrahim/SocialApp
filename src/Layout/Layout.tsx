/** @format */

import { Outlet } from "react-router-dom";
import Footer from "./Footer/Footer.tsx";
import Navbar from "./Navbar/Navbar.tsx";
import LeftSidebar from "../Pages/Home/Components/LeftSidebar.tsx";

function Layout() {
  return (
    <div className='flex min-h-screen flex-col bg-slate-200'>
      <Navbar />

      <main className='mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8'>
        {/* Left Sidebar */}
        <aside className='hidden lg:block'>
          <div className='sticky top-24'>
            <LeftSidebar />
          </div>
        </aside>

        {/* main*/}
        <div className='min-w-0'>
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
