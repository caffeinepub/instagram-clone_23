import { AtSign, Heart, MessageCircle, UserPlus } from "lucide-react";
import { motion } from "motion/react";
import BottomNav from "../components/BottomNav";
import Header from "../components/Header";
import { useApp } from "../context/AppContext";
import type { Notification } from "../data/sampleData";

function NotifIcon({ type }: { type: Notification["type"] }) {
  const classes =
    "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0";
  if (type === "like")
    return (
      <div className={`${classes} bg-like-red/20`}>
        <Heart size={16} className="text-like-red fill-like-red" />
      </div>
    );
  if (type === "comment")
    return (
      <div className={`${classes} bg-blue-500/20`}>
        <MessageCircle size={16} className="text-blue-400" />
      </div>
    );
  if (type === "follow")
    return (
      <div className={`${classes} bg-green-500/20`}>
        <UserPlus size={16} className="text-green-400" />
      </div>
    );
  return (
    <div className={`${classes} bg-purple-500/20`}>
      <AtSign size={16} className="text-purple-400" />
    </div>
  );
}

function NotifGroup({
  title,
  items,
  startIndex,
}: { title: string; items: Notification[]; startIndex: number }) {
  if (items.length === 0) return null;
  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold text-foreground mb-3 px-4">{title}</h3>
      <div className="space-y-1">
        {items.map((n, i) => (
          <motion.div
            key={n.id}
            className={`flex items-center gap-3 px-4 py-2.5 ${!n.read ? "bg-accent/40" : ""} hover:bg-accent/20 transition-colors`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (startIndex + i) * 0.04 }}
            data-ocid={`notifications.item.${startIndex + i + 1}`}
          >
            <div className="relative flex-shrink-0">
              <img
                src={n.avatar}
                alt={n.username}
                className="w-11 h-11 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1">
                <NotifIcon type={n.type} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">
                <span className="font-semibold">{n.username}</span> {n.text}
              </p>
              <p className="text-xs text-muted-foreground">{n.timestamp}</p>
            </div>
            {n.postImage && (
              <img
                src={n.postImage}
                alt=""
                className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
              />
            )}
            {n.type === "follow" && (
              <button
                type="button"
                className="text-xs font-semibold text-white bg-like-red px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity flex-shrink-0"
                data-ocid="notifications.button"
              >
                Follow
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Notifications() {
  const { notifications } = useApp();

  const today = notifications.filter((n) => n.group === "today");
  const week = notifications.filter((n) => n.group === "week");
  const earlier = notifications.filter((n) => n.group === "earlier");

  return (
    <div className="flex flex-col min-h-dvh">
      <Header showSearch={false} />
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-foreground">Notifications</h1>
      </div>
      <main className="flex-1 pb-20 pt-2">
        <NotifGroup title="Today" items={today} startIndex={0} />
        <NotifGroup title="This Week" items={week} startIndex={today.length} />
        <NotifGroup
          title="Earlier"
          items={earlier}
          startIndex={today.length + week.length}
        />
      </main>
      <BottomNav />
    </div>
  );
}
