import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import BottomNav from "../components/BottomNav";
import Header from "../components/Header";
import PostCard from "../components/PostCard";
import Stories from "../components/Stories";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Home() {
  const { posts } = useApp();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex flex-col min-h-dvh">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="flex-1 pb-20">
        <Stories />
        <Separator className="my-0 opacity-30" />
        <div className="flex flex-col gap-4 p-4">
          {posts.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              index={i}
              isAuthenticated={isAuthenticated}
            />
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
