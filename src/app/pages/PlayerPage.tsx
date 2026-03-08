import { useNavigate } from "react-router";
import Music from "../../imports/Music";
import { motion } from "motion/react";
import { useState } from "react";

export function PlayerPage() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative w-[414px] h-[896px]">
      <Music />

      {/* Close/Back Button: left-[20px] top-[50px] 55x55 */}
      <motion.button
        onClick={() => navigate(-1)}
        className="absolute left-[20px] top-[50px] w-[55px] h-[55px] z-10 rounded-full cursor-pointer"
        aria-label="Close Player"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      />

      {/* Heart Button: left-[269px] top-[50px] 55x55 */}
      <motion.button
        className="absolute left-[269px] top-[50px] w-[55px] h-[55px] z-10 rounded-full cursor-pointer"
        aria-label="Like"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      />

      {/* Download Button: left-[339px] top-[50px] 55x55 */}
      <motion.button
        className="absolute left-[339px] top-[50px] w-[55px] h-[55px] z-10 rounded-full cursor-pointer"
        aria-label="Download"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      />

      {/* Skip Back 15s: left-[63.7px] top-[553px] ~50x50 */}
      <motion.button
        className="absolute left-[54px] top-[553px] w-[50px] h-[50px] z-10 rounded-full cursor-pointer"
        aria-label="Skip Back 15s"
        whileTap={{ scale: 0.9, x: -3 }}
      />

      {/* Play/Pause: centered circle at left-[152px] top-[528px] 109x109 */}
      <motion.button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute left-[152px] top-[528px] w-[109px] h-[109px] z-10 rounded-full cursor-pointer"
        aria-label={isPlaying ? "Pause" : "Play"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
      />

      {/* Skip Forward 15s: left-[311px] top-[553px] ~50x50 */}
      <motion.button
        className="absolute left-[301px] top-[553px] w-[50px] h-[50px] z-10 rounded-full cursor-pointer"
        aria-label="Skip Forward 15s"
        whileTap={{ scale: 0.9, x: 3 }}
      />

      {/* Progress bar area: top-[686px] to top-[700px] */}
      <div className="absolute left-[40px] top-[680px] w-[334px] h-[30px] z-10 cursor-pointer" />
    </div>
  );
}
