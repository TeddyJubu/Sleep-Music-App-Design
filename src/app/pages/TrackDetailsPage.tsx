import { Link, useNavigate } from "react-router";
import PlayOption from "../../imports/PlayOption";
import { motion } from "motion/react";

export function TrackDetailsPage() {
  const navigate = useNavigate();
  return (
    <div className="relative w-[414px] h-[896px]">
      <PlayOption />

      {/* Back Button: left-[20px] top-[50px] 55x55 */}
      <motion.button
        onClick={() => navigate(-1)}
        className="absolute left-[20px] top-[50px] w-[55px] h-[55px] z-10 rounded-full cursor-pointer"
        aria-label="Back"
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

      {/* PLAY Button: left-[20.44px] top-[800.39px] w-[374px] h-[63px] */}
      <motion.div
        className="absolute left-[20px] top-[800px] w-[374px] h-[63px] z-10"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
      >
        <Link
          to="/play/night-island"
          className="w-full h-full block rounded-[38px] cursor-pointer"
          aria-label="Play Track"
        />
      </motion.div>
    </div>
  );
}
