import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  Image,
  ShieldCheck,
  ShieldX,
  Trash2,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { UserRole } from "../backend.d";
import { useApp } from "../context/AppContext";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: { icon: React.ElementType; label: string; value: number; color: string }) {
  return (
    <motion.div
      className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}
      >
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="text-xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </motion.div>
  );
}

export default function Admin() {
  const { users, posts } = useApp();
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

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

  if (!isAdmin) {
    return (
      <div className="flex flex-col min-h-dvh items-center justify-center gap-4 px-6">
        <ShieldX size={48} className="text-muted-foreground" />
        <h2 className="text-xl font-bold text-foreground">Access Denied</h2>
        <p className="text-muted-foreground text-sm text-center">
          You don't have permission to view this page.
        </p>
        <Link to="/">
          <Button variant="outline" data-ocid="admin.cancel_button">
            Back to Feed
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="sticky top-0 z-40 bg-[oklch(0.1_0.007_258/0.95)] backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Link to="/profile" data-ocid="admin.close_button">
              <ShieldCheck size={20} className="text-muted-foreground" />
            </Link>
            <h1 className="text-base font-bold text-foreground">Admin Panel</h1>
          </div>
          <Badge variant="secondary" className="text-xs">
            Admin
          </Badge>
        </div>
      </header>

      <main className="flex-1 pb-8 px-4 pt-4 space-y-6">
        <div className="grid grid-cols-3 gap-3">
          <StatCard
            icon={Users}
            label="Users"
            value={users.length}
            color="bg-blue-500/80"
          />
          <StatCard
            icon={Image}
            label="Posts"
            value={posts.length}
            color="bg-purple-500/80"
          />
          <StatCard
            icon={TrendingUp}
            label="Stories"
            value={6}
            color="bg-like-red/80"
          />
        </div>

        <section>
          <h2 className="text-sm font-bold text-foreground mb-3">Users</h2>
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <Table data-ocid="admin.table">
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">
                    User
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs">
                    Role
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user, i) => (
                  <TableRow
                    key={user.id}
                    className="border-border"
                    data-ocid={`admin.row.${i + 1}`}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <img
                          src={user.avatar}
                          alt={user.username}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-xs font-semibold text-foreground">
                            {user.username}
                          </p>
                          <p className="text-[10px] text-muted-foreground">
                            {user.postsCount} posts
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          user.role === "admin" ? "default" : "secondary"
                        }
                        className="text-[10px]"
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:text-destructive"
                        data-ocid={`admin.delete_button.${i + 1}`}
                      >
                        <Trash2 size={13} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold text-foreground mb-3">Posts</h2>
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <Table data-ocid="admin.table">
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">
                    Post
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs">
                    Author
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {posts.map((post, i) => (
                  <TableRow
                    key={post.id}
                    className="border-border"
                    data-ocid={`admin.row.${i + 1}`}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <img
                          src={post.image}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-[10px] text-foreground line-clamp-1 max-w-[100px]">
                            {post.caption.substring(0, 40)}...
                          </p>
                          <p className="text-[10px] text-muted-foreground">
                            ❤ {post.likes}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-xs text-foreground">{post.username}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {post.timestamp}
                      </p>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:text-destructive"
                        data-ocid={`admin.delete_button.${i + 1}`}
                      >
                        <Trash2 size={13} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      </main>
    </div>
  );
}
