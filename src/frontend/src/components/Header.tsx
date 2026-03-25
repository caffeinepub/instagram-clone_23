import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, Grid3X3, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  showSearch?: boolean;
}

export default function Header({
  searchQuery = "",
  onSearchChange,
  showSearch = true,
}: HeaderProps) {
  const { unreadNotifications, unreadMessages } = useApp();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full bg-[oklch(0.1_0.007_258/0.95)] backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-2 px-4 py-3">
        {/* Brand */}
        <Link to="/" className="flex-shrink-0">
          <span
            className="text-lg font-bold tracking-tight text-foreground"
            data-ocid="header.link"
          >
            PixelGram
          </span>
        </Link>

        {/* Search */}
        {showSearch && (
          <div className="flex-1 mx-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search people, tags, places"
              className="w-full bg-[oklch(var(--search-bg))] text-foreground text-sm rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
              data-ocid="header.search_input"
              onFocus={() => navigate({ to: "/explore" })}
            />
          </div>
        )}

        {/* Icons */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <Link
            to="/messages"
            className="relative p-2 rounded-full hover:bg-accent transition-colors"
            data-ocid="header.messages_link"
          >
            <MessageCircle size={22} className="text-foreground" />
            {unreadMessages > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-badge-red text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                {unreadMessages}
              </span>
            )}
          </Link>
          <Link
            to="/notifications"
            className="relative p-2 rounded-full hover:bg-accent transition-colors"
            data-ocid="header.notifications_link"
          >
            <Bell size={22} className="text-foreground" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-badge-red text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                {unreadNotifications}
              </span>
            )}
          </Link>
          <Link
            to="/profile"
            className="p-1 rounded-full hover:bg-accent transition-colors"
            data-ocid="header.profile_link"
          >
            <img
              src="https://i.pravatar.cc/150?img=9"
              alt="My profile"
              className="w-7 h-7 rounded-full object-cover ring-2 ring-border"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
