/** @format */
import { FaRegHeart, FaRegComment, FaRegShareSquare, FaRegBookmark, FaBookmark } from "react-icons/fa";
import type { Post } from "../../../types/post";

// "2 hours ago" style time
function timeAgo(iso: string) {
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(seconds) >= secs) return rtf.format(Math.round(seconds / secs), unit);
  }
  return "just now";
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className='rounded-2xl bg-white p-4 shadow-sm'>
      {/* Header */}
      <header className='flex items-center gap-3'>
        <img src={post.user.photo} alt={post.user.name} className='h-11 w-11 rounded-full object-cover' />
        <div>
          <p className='font-bold text-slate-800'>{post.user.name}</p>
          <p className='text-xs text-slate-400'>
            @{post.user.username} · {timeAgo(post.createdAt)}
          </p>
        </div>
      </header>

      {/* Body */}
      <p className='mt-3 whitespace-pre-wrap wrap-break-word text-slate-700'>{post.body}</p>

      {/* Post image (optional) */}
      {post.image && (
        <img
          src={post.image}
          alt='Post attachment'
          loading='lazy'
          className='mt-3 max-h-120 w-full rounded-xl object-cover'
        />
      )}

      {/* Actions */}
      <footer className='mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm text-slate-500'>
        <span className='flex items-center gap-2'>
          <FaRegHeart /> {post.likesCount}
        </span>
        <span className='flex items-center gap-2'>
          <FaRegComment /> {post.commentsCount}
        </span>
        <span className='flex items-center gap-2'>
          <FaRegShareSquare /> {post.sharesCount}
        </span>
        <span aria-label={post.bookmarked ? "Bookmarked" : "Not bookmarked"}>
          {post.bookmarked ? <FaBookmark className='text-[#70263F]' /> : <FaRegBookmark />}
        </span>
      </footer>
    </article>
  );
}

export default PostCard;
