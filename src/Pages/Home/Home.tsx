/** @format */

import { useEffect, useState } from "react";
import RightSidebar from "./Components/RightSidebar.tsx";
import PostCard from "./Components/PostCard.tsx";
import CreatePost from "./Components/CreatePost.tsx";
import { getPosts } from "../../api/posts";
import type { Post } from "../../types/post";

function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

        getPosts(page)
          .then((res) => {
            if (ignore) return;
            console.log(JSON.stringify(res.data.posts[0], null, 2)); // TEMP: remove after
            setPosts((prev) => (page === 1 ? res.data.posts : [...prev, ...res.data.posts]));
            setTotalPages(res.meta.pagination.numberOfPages);
          })
          .catch(() => {
            if (!ignore) setError("Could not load posts");
          })
          .finally(() => {
            if (!ignore) setIsLoading(false);
          });

    // Ignore the response if the component re-ran before it came back
    return () => {
      ignore = true;
    };
  }, [page, reloadKey]);

  const loadMore = () => {
    setIsLoading(true);
    setPage((p) => p + 1);
  };

  const retry = () => {
    setError("");
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  // After a new post is created: go back to page 1 and reload the feed
  const handlePostCreated = () => {
    setPage(1);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className='grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]'>
      {/* Feed */}
      <section className='min-w-0 space-y-6'>
        <CreatePost onCreated={handlePostCreated} />

        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}

        {/* Skeleton while the first page loads */}
        {isLoading && posts.length === 0 && (
          <div className='space-y-6'>
            {[1, 2, 3].map((n) => (
              <div key={n} className='h-40 animate-pulse rounded-2xl bg-white shadow-sm' />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className='rounded-2xl bg-white p-6 text-center shadow-sm'>
            <p className='text-red-600'>{error}</p>
            <button onClick={retry} className='mt-3 rounded-full bg-[#70263F] px-5 py-2 text-white'>
              Try again
            </button>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !error && posts.length === 0 && (
          <p className='rounded-2xl bg-white p-6 text-center text-slate-500 shadow-sm'>No posts yet</p>
        )}

        {/* Load more */}
        {!error && posts.length > 0 && page < totalPages && (
          <button
            onClick={loadMore}
            disabled={isLoading}
            className='w-full rounded-full bg-[#70263F] py-3 font-bold text-white disabled:opacity-60'>
            {isLoading ? "Loading..." : "Load more"}
          </button>
        )}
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
