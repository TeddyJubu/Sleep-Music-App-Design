import { Link } from "react-router";
import SleepMusic from "../../imports/SleepMusic";
import { motion } from "motion/react";

export function SleepMusicPage() {
  return (
    <div className="relative w-[414px] min-h-[896px]">
      <SleepMusic />

      {/* Back Button: left-[20.2px] top-[50px] 55x55 */}
      <motion.div
        className="absolute left-[20px] top-[50px] w-[55px] h-[55px] z-10"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Link
          to="/sleep"
          className="w-full h-full block rounded-full cursor-pointer"
          aria-label="Back"
        />
      </motion.div>

      {/* Row 1: Night Island left, Sweet Sleep right — cards at top-[155px] */}
      <motion.div className="absolute left-[20px] top-[155px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/night-island" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Night Island" />
      </motion.div>
      <motion.div className="absolute left-[217px] top-[155px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/sweet-sleep" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Sweet Sleep" />
      </motion.div>

      {/* Row 2: Good Night left, Moon Clouds right — cards at top-[349px] */}
      <motion.div className="absolute left-[20px] top-[349px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/good-night" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Good Night" />
      </motion.div>
      <motion.div className="absolute left-[217px] top-[349px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/moon-clouds" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Moon Clouds" />
      </motion.div>

      {/* Row 3: Sweet Sleep left, Night Island right — cards at top-[543px] */}
      <motion.div className="absolute left-[20px] top-[543px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/sweet-sleep-2" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Sweet Sleep" />
      </motion.div>
      <motion.div className="absolute left-[217px] top-[543px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/night-island-2" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Night Island" />
      </motion.div>

      {/* Row 4: cards at top-[737px] — partially visible, scrollable */}
      <motion.div className="absolute left-[20px] top-[737px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/night-island-3" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Night Island" />
      </motion.div>
      <motion.div className="absolute left-[217px] top-[737px] w-[177px] h-[170px] z-10" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
        <Link to="/track/night-island-4" className="w-full h-full block rounded-[10px] cursor-pointer" aria-label="Night Island" />
      </motion.div>

      {/* Tab Bar at top-[794px] */}
      <div className="absolute left-0 top-[790px] w-full h-[106px] z-20 flex">
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Home" />
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Sleep" />
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Meditate" />
        <Link to="/sleep-music" className="flex-1 cursor-pointer" aria-label="Music" />
        <Link to="/sleep" className="flex-1 cursor-pointer" aria-label="Afsar" />
      </div>
    </div>
  );
}
