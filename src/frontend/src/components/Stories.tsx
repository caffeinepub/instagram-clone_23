import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "../context/AppContext";

export default function Stories() {
  const { stories, markStorySeen } = useApp();

  return (
    <section className="px-4 pt-4 pb-2">
      <h3 className="text-sm font-bold text-foreground mb-3">Stories</h3>
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
        {/* Your Story */}
        <motion.div
          className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer"
          whileTap={{ scale: 0.95 }}
        >
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center ring-2 ring-border">
              <img
                src="https://i.pravatar.cc/150?img=9"
                alt="Your story"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-like-red rounded-full flex items-center justify-center border-2 border-background">
              <Plus size={10} className="text-white" strokeWidth={3} />
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground w-14 text-center truncate">
            Your Story
          </span>
        </motion.div>

        {/* Other Stories */}
        {stories.map((story, i) => (
          <motion.div
            key={story.id}
            className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer"
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => markStorySeen(story.id)}
          >
            <div
              className={
                story.seen ? "p-[2px] rounded-full bg-muted" : "story-ring"
              }
            >
              <div className="w-14 h-14 rounded-full bg-background p-[2px]">
                <img
                  src={story.avatar}
                  alt={story.username}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground w-14 text-center truncate">
              {story.username}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
