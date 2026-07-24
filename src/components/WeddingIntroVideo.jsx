import { motion } from "framer-motion";

import weddingIntroVideo from "../assets/videos/new.mp4";

function WeddingIntroVideo({ onComplete }) {
  return (
    <motion.section
      className="
        fixed
        inset-0
        z-[100]
        h-dvh
        w-full
        overflow-hidden
        bg-[#FFFDFB]
      "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: 1,
          ease: "easeInOut",
        },
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      <video
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={onComplete}
        className="
          h-full
          w-full
          object-cover
        "
      >
        <source src={weddingIntroVideo} type="video/mp4" />
      </video>
    </motion.section>
  );
}

export default WeddingIntroVideo;
