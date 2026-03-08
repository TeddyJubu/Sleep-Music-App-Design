import { useLocation, useOutlet } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

/**
 * Freezes the outlet content so AnimatePresence can animate out
 * the previous page without it re-rendering the new route.
 */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

export function MainLayout() {
  const location = useLocation();

  return (
    <div className="flex items-center justify-center min-h-screen bg-black w-full overflow-hidden font-sans">
      {/* Phone chrome: outer shell with ring + visual border via padding+bg */}
      <div className="rounded-[44px] bg-neutral-800 p-[6px] ring-[12px] ring-neutral-900 shadow-2xl">
        {/* Content area: exact 414x896 Figma viewport */}
        <div className="relative w-[414px] h-[896px] bg-[#03174c] overflow-hidden rounded-[38px]">
          <style>{`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
          `}</style>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 overflow-y-auto overflow-x-hidden hide-scrollbar"
            >
              <FrozenOutlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
