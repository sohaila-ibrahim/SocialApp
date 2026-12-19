/** @format */

import RightSidebar from "./Components/RightSidebar.tsx";

function Home() {
  return (
    <div className='grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]'>
      {/* Feed */}
      <section className='min-w-0 space-y-6'>
        <div className='rounded-2xl bg-white p-4 shadow-sm'>create Post</div>
        <div className='rounded-2xl bg-white p-4 shadow-sm'>post feeds</div>
      </section>

      {/* Right Sidebar */}
      <aside className='hidden xl:block'>
        <div className='sticky top-24'>
          <RightSidebar />
        </div>
      </aside>
    </div>
  );
}

export default Home;
