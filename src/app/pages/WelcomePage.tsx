import { Link } from "react-router";
import WelcomeSleep from "../../imports/WelcomeSleep";
import { motion } from "motion/react";

export function WelcomePage() {
  return (
    <div className="relative w-[414px] h-[896px]">
      <WelcomeSleep />
      {/* GET STARTED button overlay with micro interaction */}
      <motion.div
        className="absolute left-[20px] top-[739px] w-[374px] h-[63px] z-10"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
      >
        <Link
          to="/sleep"
          className="w-full h-full block rounded-[38px] cursor-pointer"
          aria-label="Get Started"
        />
      </motion.div>
    </div>
  );
}
