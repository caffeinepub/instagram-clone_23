import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Grid3X3, Settings, UserCheck, UserPlus } from "lucide-react";
import { motion } from "motion/react";
import { UserRole } from "../backend.d";
import BottomNav from "../components/BottomNav";
import Header from "../components/Header";
import { useApp } from "../context/AppContext";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export default function Profile() {
  const { posts, users, toggleFollow } = useApp();
  const { login, clear, isLoggingIn, identity } = useInternetIdentity();
  const { actor, isFetching } = useActor();
  const isAuthenticated = !!identity;
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: role } = useQuery({
    queryKey: ["userRole", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60000,
  });
  const isAdmin = role === UserRole.admin;

  const myPosts = posts.filter((p) => p.userId === "u1");
  const myUser = users.find((u) => u.id === "u1")!;

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: "/" });
  };

  return (
    <div className="flex flex-col min-h-dvh">
      <Header showSearch={false} />

      <main className="flex-1 pb-20">
        {!isAuthenticated ? (
          <div className="flex flex-col items-center justify-center gap-6 px-6 pt-20">
            <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center">
              <img
                src="https://i.pravatar.cc/150?img=9"
                alt="guest"
                className="w-full h-full rounded-full object-cover opacity-40"
              />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground mb-2">
                Sign in to PixelGram
              </h2>
              <p className="text-muted-foreground text-sm">
                Sign in to see your photos and connect with others.
              </p>
            </div>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="w-full max-w-xs bg-like-red hover:bg-like-red/90 text-white font-semibold"
              data-ocid="profile.primary_button"
            >
              {isLoggingIn ? "Signing in..." : "Sign In with Internet Identity"}
            </Button>
          </div>
        ) : (
          <>
            <div className="px-4 pt-6 pb-4">
              <div className="flex items-center gap-6 mb-4">
                <div className="story-ring flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-background p-0.5">
                    <img
                      src={myUser.avatar}
                      alt={myUser.username}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-base font-bold text-foreground">
                      {myPosts.length}
                    </p>
                    <p className="text-xs text-muted-foreground">Posts</p>
                  </div>
                  <div className="text-center">
                    <p className="text-base font-bold text-foreground">
                      {formatCount(myUser.followersCount)}
                    </p>
                    <p className="text-xs text-muted-foreground">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-base font-bold text-foreground">
                      {formatCount(myUser.followingCount)}
                    </p>
                    <p className="text-xs text-muted-foreground">Following</p>
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <p className="text-sm font-bold text-foreground">
                  {myUser.displayName}
                </p>
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {myUser.bio}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  className="flex-1 text-sm font-semibold h-9"
                  data-ocid="profile.edit_button"
                >
                  Edit Profile
                </Button>
                {isAdmin && (
                  <Link to="/admin">
                    <Button
                      variant="secondary"
                      className="h-9 px-3"
                      data-ocid="profile.secondary_button"
                    >
                      <Settings size={16} />
                    </Button>
                  </Link>
                )}
                <Button
                  variant="secondary"
                  className="h-9 px-3"
                  onClick={handleLogout}
                  data-ocid="profile.secondary_button"
                >
                  Sign Out
                </Button>
              </div>
            </div>

            <div className="border-t border-border">
              <div className="flex items-center justify-center py-3">
                <Grid3X3 size={18} className="text-foreground" />
              </div>
              <div className="grid grid-cols-3 gap-0.5 px-0.5">
                {myPosts.map((post, i) => (
                  <motion.div
                    key={post.id}
                    className="aspect-square overflow-hidden cursor-pointer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.06 }}
                    data-ocid={`profile.item.${i + 1}`}
                  >
                    <img
                      src={post.image}
                      alt=""
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="px-4 pt-6 pb-6">
              <h3 className="text-sm font-bold text-foreground mb-3">
                Suggested for you
              </h3>
              <div className="space-y-3">
                {users
                  .filter((u) => u.id !== "u1")
                  .slice(0, 4)
                  .map((u, i) => (
                    <div
                      key={u.id}
                      className="flex items-center gap-3"
                      data-ocid={`profile.item.${i + 1}`}
                    >
                      <img
                        src={u.avatar}
                        alt={u.username}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {u.username}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Suggested for you
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFollow(u.id)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                          u.isFollowing
                            ? "bg-secondary text-foreground"
                            : "bg-like-red text-white hover:opacity-90"
                        }`}
                        data-ocid={`profile.toggle.${i + 1}`}
                      >
                        {u.isFollowing ? (
                          <>
                            <UserCheck size={12} className="inline mr-1" />
                            Following
                          </>
                        ) : (
                          <>
                            <UserPlus size={12} className="inline mr-1" />
                            Follow
                          </>
                        )}
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
