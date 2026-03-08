import { Link } from "react-router";
import Sleep from "../../imports/Sleep";
import { motion } from "motion/react";

export function SleepPage() {
  return (
    <div className="relative w-[414px] h-[896px]">
      <Sleep />

      {/* Category pills row: top-[189px] to top-[280px] */}
      {/* All pill */}
      <motion.div className="absolute left-[20px] top-[189px] size-[65px] z-10" whileTap={{ scale: 0.9 }}>
        <Link to="/sleep-music" className="w-full h-full block rounded-[25px] cursor-pointer" aria-label="All" />
      </motion.div>
      {/* My pill */}
      <motion.div className="absolute left-[105px] top-[189px] size-[65px] z-10" whileTap={{ scale: 0.9 }}>
        <Link to="/sleep-music" className="w-full h-full block rounded-[25px] cursor-pointer" aria-label="My" />
      </motion.div>
      {/* Anxious pill */}
      <motion.div className="absolute left-[189.75px] top-[189px] size-[65px] z-10" whileTap={{ scale: 0.9 }}>
        <Link to="/sleep-music" className="w-full h-full block rounded-[25px] cursor-pointer" aria-label="Anxious" />
      </motion.div>
      {/* Sleep pill */}
      <motion.div className="absolute left-[274px] top-[189px] size-[65px] z-10" whileTap={{ scale: 0.9 }}>
        <Link to="/sleep-music" className="w-full h-full block rounded-[25px] cursor-pointer" aria-label="Sleep" />
      </motion.div>
      {/* Kids pill */}
      <motion.div className="absolute left-[359px] top-[189px] size-[65px] z-10" whileTap={{ scale: 0.9 }}>
        <Link to="/sleep-music" className="w-full h-full block rounded-[25px] cursor-pointer" aria-label="Kids" />
      </motion.div>

      {/* The Ocean Moon Featured Card: top-[311px] h-[233px] */}
      <motion.div
        className="absolute left-[20px] top-[311px] w-[374px] h-[233px] z-10"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
      >
        <Link
          to="/play/ocean-moon"
          className="w-full h-full block rounded-[10px] cursor-pointer"
          aria-label="Play The Ocean Moon"
        />
      </motion.div>

      {/* Night Island Card: left-[20px] top-[564px] ~177×130px card image area */}
      <motion.div
        className="absolute left-[20px] top-[564px] w-[177px] h-[175px] z-10"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
      >
        <Link
          to="/track/night-island"
          className="w-full h-full block rounded-[10px] cursor-pointer"
          aria-label="Night Island"
        />
      </motion.div>

      {/* Sweet Sleep Card: left-[217px] top-[564px] */}
      <motion.div
        className="absolute left-[217px] top-[564px] w-[177px] h-[175px] z-10"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
      >
        <Link
          to="/track/sweet-sleep"
          className="w-full h-full block rounded-[10px] cursor-pointer"
          aria-label="Sweet Sleep"
        />
      </motion.div>

      {/* Tab Bar: icons at top-[794px], labels at top-[845px] */}
      <div className="absolute left-0 top-[790px] w-full h-[106px] z-10 flex">
        {/* Home */}
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Home" />
        {/* Sleep (active) */}
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Sleep" />
        {/* Meditate */}
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Meditate" />
        {/* Music */}
        <Link to="/sleep-music" className="flex-1 cursor-pointer" aria-label="Music" />
        {/* Afsar */}
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Afsar" />
      </div>
    </div>
  );
}
