import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import type { Post } from "../data/sampleData";

function formatCaption(text: string) {
  const parts = text.split(/(#\w+|@\w+)/g);
  let offset = 0;
  return parts.map((part) => {
    const key = offset;
    offset += part.length;
    if (part.startsWith("#"))
      return (
        <span key={key} className="hashtag">
          {part}
        </span>
      );
    if (part.startsWith("@"))
      return (
        <span key={key} className="mention">
          {part}
        </span>
      );
    return <span key={key}>{part}</span>;
  });
}

function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

interface PostCardProps {
  post: Post;
  index: number;
  isAuthenticated: boolean;
}

export default function PostCard({
  post,
  index,
  isAuthenticated,
}: PostCardProps) {
  const { toggleLike, toggleBookmark, addComment } = useApp();
  const [commentText, setCommentText] = useState("");
  const [showAllComments, setShowAllComments] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);

  const handleDoubleTap = () => {
    if (!isAuthenticated) return;
    if (!post.liked) {
      toggleLike(post.id);
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 800);
    }
  };

  const handleLike = () => {
    if (!isAuthenticated) return;
    toggleLike(post.id);
  };

  const handleComment = () => {
    if (!isAuthenticated || !commentText.trim()) return;
    addComment(post.id, commentText.trim());
    setCommentText("");
  };

  return (
    <motion.article
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      data-ocid={`post.item.${index + 1}`}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={post.avatar}
          alt={post.username}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">
            {post.username}
          </p>
          {post.location && (
            <p className="text-xs text-muted-foreground truncate">
              {post.location}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {post.timestamp}
          </span>
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="More options"
          >
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      <div className="relative cursor-pointer" onDoubleClick={handleDoubleTap}>
        <img
          src={post.image}
          alt="Post"
          className="w-full aspect-square object-cover"
          loading="lazy"
        />
        <AnimatePresence>
          {heartBurst && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1.2 }}
              exit={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 0.4 }}
            >
              <Heart
                size={80}
                className="text-like-red fill-like-red drop-shadow-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 pt-3 pb-1">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <motion.button
              type="button"
              onClick={handleLike}
              whileTap={{ scale: 0.8 }}
              className={`transition-colors ${isAuthenticated ? "cursor-pointer" : "cursor-default opacity-60"}`}
              data-ocid={`post.toggle.${index + 1}`}
            >
              <Heart
                size={24}
                className={
                  post.liked ? "text-like-red fill-like-red" : "text-foreground"
                }
              />
            </motion.button>
            <button
              type="button"
              className="text-foreground hover:text-muted-foreground transition-colors"
            >
              <MessageCircle size={24} />
            </button>
            <button
              type="button"
              className="text-foreground hover:text-muted-foreground transition-colors"
            >
              <Send size={22} />
            </button>
          </div>
          <motion.button
            type="button"
            onClick={() => isAuthenticated && toggleBookmark(post.id)}
            whileTap={{ scale: 0.8 }}
            className={`transition-colors ${isAuthenticated ? "cursor-pointer" : "cursor-default opacity-60"}`}
          >
            <Bookmark
              size={24}
              className={
                post.bookmarked
                  ? "text-foreground fill-foreground"
                  : "text-foreground"
              }
            />
          </motion.button>
        </div>

        {post.likedBy.length > 0 && (
          <div className="flex items-center gap-1.5 mb-1">
            <div className="flex -space-x-1">
              {post.likedBy.slice(0, 2).map((u) => (
                <img
                  key={u.username}
                  src={u.avatar}
                  alt={u.username}
                  className="w-4 h-4 rounded-full ring-1 ring-card object-cover"
                />
              ))}
            </div>
            <p className="text-xs text-foreground">
              Liked by{" "}
              <span className="font-semibold">{post.likedBy[0].username}</span>
              {post.likedBy.length > 1 && (
                <>
                  {" "}
                  and{" "}
                  <span className="font-semibold">
                    {formatNumber(post.likes - 1)} others
                  </span>
                </>
              )}
            </p>
          </div>
        )}

        <p className="text-xs font-bold text-foreground mb-0.5">
          {formatNumber(post.likes)} likes
        </p>

        <p className="text-sm text-foreground leading-relaxed mb-1">
          <span className="font-semibold mr-1">{post.username}</span>
          {formatCaption(post.caption)}
        </p>

        {post.comments.length > 0 && (
          <div className="mb-1">
            {!showAllComments && post.comments.length > 2 && (
              <button
                type="button"
                className="text-xs text-muted-foreground mb-1 hover:text-foreground transition-colors"
                onClick={() => setShowAllComments(true)}
              >
                View all {post.comments.length} comments
              </button>
            )}
            {(showAllComments ? post.comments : post.comments.slice(0, 2)).map(
              (c) => (
                <p key={c.id} className="text-xs text-foreground mb-0.5">
                  <span className="font-semibold mr-1">{c.username}</span>
                  <span className="text-muted-foreground">{c.text}</span>
                </p>
              ),
            )}
          </div>
        )}

        {isAuthenticated && (
          <div className="flex items-center gap-2 pt-2 border-t border-border mt-1">
            <img
              src="https://i.pravatar.cc/150?img=9"
              alt="me"
              className="w-6 h-6 rounded-full object-cover flex-shrink-0"
            />
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleComment()}
              placeholder="Add a comment..."
              className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none"
              data-ocid={`post.input.${index + 1}`}
            />
            {commentText.trim() && (
              <button
                type="button"
                onClick={handleComment}
                className="text-xs font-semibold text-like-red hover:opacity-80 transition-opacity"
                data-ocid={`post.submit_button.${index + 1}`}
              >
                Post
              </button>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
