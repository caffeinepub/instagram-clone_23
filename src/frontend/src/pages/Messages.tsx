import { ArrowLeft, Edit, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";
import type { Conversation } from "../data/sampleData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function ConversationView({
  conv,
  onBack,
}: { conv: Conversation; onBack: () => void }) {
  const { sendMessage } = useApp();
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(conv.id, text.trim());
    setText("");
  };

  return (
    <div className="flex flex-col h-dvh">
      <header className="sticky top-0 z-40 bg-[oklch(0.1_0.007_258/0.95)] backdrop-blur-md border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="p-1"
            data-ocid="messages.close_button"
          >
            <ArrowLeft size={22} className="text-foreground" />
          </button>
          <img
            src={conv.avatar}
            alt={conv.username}
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">
              {conv.username}
            </p>
            <p className="text-xs text-muted-foreground">Active now</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {conv.messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            className={`flex ${msg.senderId === "me" ? "justify-end" : "justify-start"}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            data-ocid={`messages.item.${i + 1}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                msg.senderId === "me"
                  ? "bg-like-red text-white rounded-br-sm"
                  : "bg-card border border-border text-foreground rounded-bl-sm"
              }`}
            >
              {msg.text}
              <p className="text-[10px] opacity-60 mt-0.5 text-right">
                {msg.timestamp}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="sticky bottom-0 border-t border-border bg-[oklch(0.1_0.007_258/0.95)] p-4">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Message..."
            className="flex-1 bg-[oklch(var(--search-bg))] text-sm text-foreground rounded-full px-4 py-2.5 outline-none placeholder:text-muted-foreground"
            data-ocid="messages.input"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!text.trim()}
            className="p-2.5 bg-like-red rounded-full disabled:opacity-40 transition-opacity"
            data-ocid="messages.submit_button"
          >
            <Send size={16} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Messages() {
  const { conversations, markConversationRead } = useApp();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const [selected, setSelected] = useState<Conversation | null>(null);

  const handleSelect = (conv: Conversation) => {
    markConversationRead(conv.id);
    setSelected(conv);
  };

  if (selected) {
    return (
      <ConversationView conv={selected} onBack={() => setSelected(null)} />
    );
  }

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="sticky top-0 z-40 bg-[oklch(0.1_0.007_258/0.95)] backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold text-foreground">Messages</h1>
          <button
            type="button"
            className="p-1"
            data-ocid="messages.edit_button"
          >
            <Edit size={22} className="text-foreground" />
          </button>
        </div>
      </header>

      <main className="flex-1 pb-20">
        {!isAuthenticated ? (
          <div className="flex flex-col items-center justify-center gap-4 px-6 pt-20 text-center">
            <p className="text-muted-foreground">
              Sign in to view your messages
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {conversations.map((conv, i) => (
              <motion.button
                type="button"
                key={conv.id}
                className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-accent/20 transition-colors text-left"
                onClick={() => handleSelect(conv)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                data-ocid={`messages.item.${i + 1}`}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={conv.avatar}
                    alt={conv.username}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  {conv.unreadCount > 0 && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-like-red rounded-full border-2 border-background" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p
                      className={`text-sm ${conv.unreadCount > 0 ? "font-bold text-foreground" : "font-semibold text-foreground"}`}
                    >
                      {conv.username}
                    </p>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {conv.lastMessageTime}
                    </span>
                  </div>
                  <p
                    className={`text-xs truncate ${conv.unreadCount > 0 ? "text-foreground font-medium" : "text-muted-foreground"}`}
                  >
                    {conv.lastMessage}
                  </p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="min-w-[20px] h-5 bg-like-red text-white text-xs font-bold rounded-full flex items-center justify-center px-1 flex-shrink-0">
                    {conv.unreadCount}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
