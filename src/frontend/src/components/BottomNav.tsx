import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Home, PlusSquare, Search, User } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function BottomNav() {
  const { unreadNotifications } = useApp();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const navItems = [
    { to: "/", icon: Home, label: "Home", ocid: "nav.home_link" },
    {
      to: "/explore",
      icon: Search,
      label: "Explore",
      ocid: "nav.explore_link",
    },
    {
      to: "/create",
      icon: PlusSquare,
      label: "Create",
      ocid: "nav.create_link",
    },
    {
      to: "/notifications",
      icon: Heart,
      label: "Notifications",
      badge: unreadNotifications,
      ocid: "nav.notifications_link",
    },
    {
      to: "/profile",
      icon: null,
      label: "Profile",
      isAvatar: true,
      ocid: "nav.profile_link",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[470px] z-40 bg-[oklch(0.1_0.007_258/0.95)] backdrop-blur-md border-t border-border">
      <div className="flex items-center justify-around px-2 py-2 pb-safe">
        {navItems.map((item) => {
          const isActive = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="flex flex-col items-center gap-0.5 p-2 rounded-xl transition-colors hover:bg-accent relative"
              data-ocid={item.ocid}
            >
              {item.isAvatar ? (
                <div
                  className={`w-6 h-6 rounded-full overflow-hidden ${isActive ? "ring-2 ring-foreground" : ""}`}
                >
                  <img
                    src="https://i.pravatar.cc/150?img=9"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative">
                  {item.icon && (
                    <item.icon
                      size={24}
                      className={
                        isActive
                          ? "text-foreground fill-foreground"
                          : "text-muted-foreground"
                      }
                      strokeWidth={isActive ? 2.5 : 1.5}
                    />
                  )}
                  {item.badge && item.badge > 0 ? (
                    <span className="absolute -top-1 -right-1 min-w-[14px] h-3.5 bg-badge-red text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                      {item.badge}
                    </span>
                  ) : null}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
