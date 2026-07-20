import { motion } from "framer-motion";

const petals = [
  {
    id: 1,
    left: "5%",
    delay: 0,
    duration: 18,
    size: 18,
    rotate: 120,
  },
  {
    id: 2,
    left: "15%",
    delay: 5,
    duration: 22,
    size: 12,
    rotate: 80,
  },
  {
    id: 3,
    left: "27%",
    delay: 2,
    duration: 20,
    size: 16,
    rotate: 160,
  },
  {
    id: 4,
    left: "39%",
    delay: 8,
    duration: 24,
    size: 11,
    rotate: 60,
  },
  {
    id: 5,
    left: "52%",
    delay: 4,
    duration: 19,
    size: 17,
    rotate: 200,
  },
  {
    id: 6,
    left: "64%",
    delay: 10,
    duration: 23,
    size: 13,
    rotate: 140,
  },
  {
    id: 7,
    left: "76%",
    delay: 1,
    duration: 21,
    size: 15,
    rotate: 100,
  },
  {
    id: 8,
    left: "88%",
    delay: 7,
    duration: 25,
    size: 11,
    rotate: 180,
  },
];

function FloatingPetals() {
  return (
    <div
      className="
        pointer-events-none
        fixed
        inset-0
        z-[50]
        overflow-hidden
      "
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            x: 0,
            y: "-10vh",
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            x: [0, 30, -25, 40, -10, 0],
            y: "110vh",
            rotate: petal.rotate,
            opacity: [0, 0.7, 0.8, 0.6, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute
            top-0
            rounded-full
            bg-[#E8B9C5]
            shadow-[0_2px_8px_rgba(169,87,112,0.08)]
          "
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 0.6}px`,
            borderRadius: "70% 30% 70% 30%",
          }}
        />
      ))}
    </div>
  );
}

export default FloatingPetals;
