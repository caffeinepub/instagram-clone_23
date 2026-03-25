import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import BottomNav from "../components/BottomNav";
import Header from "../components/Header";
import { useApp } from "../context/AppContext";

export default function Explore() {
  const { posts, users } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("foryou");

  const filteredUsers = users.filter(
    (u) =>
      searchQuery &&
      (u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.displayName.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  const explorePosts = [...posts].sort((a, b) => b.likes - a.likes);

  return (
    <div className="flex flex-col min-h-dvh">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch={false}
      />

      <main className="flex-1 pb-20 px-4">
        {/* Search bar */}
        <div className="relative mt-4 mb-4">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search people, tags, places"
            className="w-full bg-[oklch(var(--search-bg))] text-foreground text-sm rounded-xl pl-9 pr-4 py-2.5 outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
            data-ocid="explore.search_input"
          />
        </div>

        {/* User search results */}
        {filteredUsers.length > 0 && (
          <div className="mb-4 space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              People
            </p>
            {filteredUsers.map((u) => (
              <div
                key={u.id}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-accent transition-colors"
              >
                <img
                  src={u.avatar}
                  alt={u.username}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {u.username}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {u.displayName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full bg-secondary mb-4">
            <TabsTrigger
              value="foryou"
              className="flex-1"
              data-ocid="explore.tab"
            >
              For You
            </TabsTrigger>
            <TabsTrigger
              value="trending"
              className="flex-1"
              data-ocid="explore.tab"
            >
              Trending
            </TabsTrigger>
            <TabsTrigger
              value="people"
              className="flex-1"
              data-ocid="explore.tab"
            >
              People
            </TabsTrigger>
          </TabsList>

          <TabsContent value="foryou">
            <div className="grid grid-cols-3 gap-1">
              {explorePosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  className="aspect-square overflow-hidden rounded-lg cursor-pointer relative group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  data-ocid={`explore.item.${i + 1}`}
                >
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      ❤ {post.likes}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trending">
            <div className="grid grid-cols-3 gap-1">
              {[...explorePosts].reverse().map((post, i) => (
                <motion.div
                  key={post.id}
                  className="aspect-square overflow-hidden rounded-lg cursor-pointer relative group"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  data-ocid={`explore.item.${i + 1}`}
                >
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="people">
            <div className="space-y-3">
              {users.map((u, i) => (
                <motion.div
                  key={u.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  data-ocid={`explore.item.${i + 1}`}
                >
                  <img
                    src={u.avatar}
                    alt={u.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {u.username}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {u.displayName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(u.followersCount / 1000).toFixed(1)}k followers
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
