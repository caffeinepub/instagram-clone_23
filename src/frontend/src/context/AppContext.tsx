import { type ReactNode, createContext, useContext, useState } from "react";
import {
  type Conversation,
  type Notification,
  type Post,
  SAMPLE_CONVERSATIONS,
  SAMPLE_NOTIFICATIONS,
  SAMPLE_POSTS,
  SAMPLE_STORIES,
  SAMPLE_USERS,
  type Story,
  type User,
} from "../data/sampleData";

interface AppContextType {
  posts: Post[];
  stories: Story[];
  notifications: Notification[];
  conversations: Conversation[];
  users: User[];
  unreadNotifications: number;
  unreadMessages: number;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  markStorySeen: (storyId: string) => void;
  addComment: (postId: string, text: string) => void;
  addPost: (image: string, caption: string, location?: string) => void;
  sendMessage: (conversationId: string, text: string) => void;
  markConversationRead: (conversationId: string) => void;
  toggleFollow: (userId: string) => void;
  markAllNotificationsRead: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS);
  const [stories, setStories] = useState<Story[]>(SAMPLE_STORIES);
  const [notifications, setNotifications] =
    useState<Notification[]>(SAMPLE_NOTIFICATIONS);
  const [conversations, setConversations] =
    useState<Conversation[]>(SAMPLE_CONVERSATIONS);
  const [users, setUsers] = useState<User[]>(SAMPLE_USERS);

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const unreadMessages = conversations.reduce(
    (acc, c) => acc + c.unreadCount,
    0,
  );

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  };

  const toggleBookmark = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, bookmarked: !p.bookmarked } : p,
      ),
    );
  };

  const markStorySeen = (storyId: string) => {
    setStories((prev) =>
      prev.map((s) => (s.id === storyId ? { ...s, seen: true } : s)),
    );
  };

  const addComment = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  userId: "me",
                  username: "you",
                  avatar: "https://i.pravatar.cc/150?img=9",
                  text,
                  timestamp: "now",
                },
              ],
            }
          : p,
      ),
    );
  };

  const addPost = (image: string, caption: string, location?: string) => {
    const newPost: Post = {
      id: `p-${Date.now()}`,
      userId: "me",
      username: "you",
      avatar: "https://i.pravatar.cc/150?img=9",
      location,
      image,
      caption,
      likes: 0,
      liked: false,
      bookmarked: false,
      timestamp: "Just now",
      likedBy: [],
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const sendMessage = (conversationId: string, text: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              lastMessage: text,
              lastMessageTime: "now",
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  senderId: "me",
                  text,
                  timestamp: "now",
                  read: true,
                },
              ],
            }
          : c,
      ),
    );
  };

  const markConversationRead = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              unreadCount: 0,
              messages: c.messages.map((m) => ({ ...m, read: true })),
            }
          : c,
      ),
    );
  };

  const toggleFollow = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? {
              ...u,
              isFollowing: !u.isFollowing,
              followersCount: u.isFollowing
                ? u.followersCount - 1
                : u.followersCount + 1,
            }
          : u,
      ),
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        posts,
        stories,
        notifications,
        conversations,
        users,
        unreadNotifications,
        unreadMessages,
        toggleLike,
        toggleBookmark,
        markStorySeen,
        addComment,
        addPost,
        sendMessage,
        markConversationRead,
        toggleFollow,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
