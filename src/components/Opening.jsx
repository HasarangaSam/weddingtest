import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const weddingDate = new Date("2026-08-27T19:00:00+05:30").getTime();

function calculateTimeLeft() {
  const difference = weddingDate - new Date().getTime();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const timeUnits = [
  {
    key: "days",
    label: "Days",
  },
  {
    key: "hours",
    label: "Hrs",
  },
  {
    key: "minutes",
    label: "Min",
  },
  {
    key: "seconds",
    label: "Sec",
  },
];

function Opening({ onOpen }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: {
          duration: 0.8,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      className="
        fixed
        inset-0
        z-50
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        bg-[#FFFDFB]
        px-5
        py-8
      "
    >
      {/* =========================================
          BACKGROUND DECORATIONS
      ========================================== */}

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="
          absolute
          -left-24
          -top-24
          h-72
          w-72
          rounded-full
          bg-[#FCECEF]
          blur-3xl
        "
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          delay: 0.2,
          ease: "easeOut",
        }}
        className="
          absolute
          -bottom-24
          -right-24
          h-80
          w-80
          rounded-full
          bg-[#F6DDE3]
          blur-3xl
        "
      />

      {/* Small decorative circles */}

      <div
        className="
          absolute
          left-[10%]
          top-[18%]
          h-2
          w-2
          rounded-full
          bg-[#C98296]
          opacity-50
        "
      />

      <div
        className="
          absolute
          right-[12%]
          top-[25%]
          h-3
          w-3
          rounded-full
          bg-[#C9A86A]
          opacity-50
        "
      />

      <div
        className="
          absolute
          bottom-[20%]
          left-[15%]
          h-3
          w-3
          rounded-full
          bg-[#C98296]
          opacity-40
        "
      />

      {/* =========================================
          INVITATION CARD
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.96,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 1,
          delay: 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative
          z-10
          w-full
          max-w-xl
        "
      >
        <div
          className="
            relative
            overflow-hidden
            rounded-[2.5rem]
            border
            border-white/80
            bg-white/70
            px-7
            py-14
            shadow-[0_25px_80px_rgba(169,87,112,0.12)]
            backdrop-blur-xl
            sm:px-12
            sm:py-16
          "
        >
          {/* Inner border */}

          <div
            className="
              pointer-events-none
              absolute
              inset-3
              rounded-[2rem]
              border
              border-[#F6DDE3]/70
            "
          />

          {/* =========================================
              TOP DECORATION
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.7,
            }}
            className="
              relative
              flex
              items-center
              justify-center
              gap-3
            "
          >
            <span className="h-px w-12 bg-[#D8A9B7]" />

            <Sparkles size={16} strokeWidth={1.5} className="text-[#C9A86A]" />

            <span className="h-px w-12 bg-[#D8A9B7]" />
          </motion.div>

          {/* =========================================
              INVITATION LABEL
          ========================================== */}

          <motion.p
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.9,
            }}
            className="
              relative
              mt-8
              text-center
              text-[10px]
              font-medium
              uppercase
              tracking-[0.4em]
              text-[#A95770]
            "
          >
            You are invited
          </motion.p>

          {/* =========================================
              NAMES
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 1.1,
            }}
            className="relative mt-6 text-center"
          >
            <h1
              className="
                font-serif
                text-5xl
                font-light
                tracking-wide
                text-[#332B2E]
                sm:text-6xl
              "
            >
              Binura
            </h1>

            <div
              className="
                my-2
                font-serif
                text-3xl
                font-light
                italic
                text-[#C98296]
              "
            >
              &
            </div>

            <h1
              className="
                font-serif
                text-5xl
                font-light
                tracking-wide
                text-[#332B2E]
                sm:text-6xl
              "
            >
              Upeksha
            </h1>
          </motion.div>

          {/* =========================================
              WEDDING INVITATION
          ========================================== */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 1.5,
            }}
            className="
              relative
              mt-7
              text-center
              font-serif
              text-lg
              italic
              text-[#806B70]
            "
          >
            Wedding Invitation
          </motion.p>

          {/* =========================================
              DATE
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 1.7,
            }}
            className="
              relative
              mt-8
              flex
              items-center
              justify-center
              gap-4
              text-xs
              uppercase
              tracking-[0.25em]
              text-[#806B70]
            "
          >
            <span>27</span>

            <span className="h-1 w-1 rounded-full bg-[#C98296]" />

            <span>08</span>

            <span className="h-1 w-1 rounded-full bg-[#C98296]" />

            <span>2026</span>
          </motion.div>

          {/* =========================================
              SMALL COUNTDOWN
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 1.9,
            }}
            className="
              relative
              mx-auto
              mt-8
              max-w-sm
            "
          >
            <p
              className="
                mb-4
                text-center
                text-[9px]
                font-medium
                uppercase
                tracking-[0.35em]
                text-[#A95770]
              "
            >
              Counting down to forever
            </p>

            <div
              className="
                grid
                grid-cols-4
                gap-2
                sm:gap-3
              "
            >
              {timeUnits.map((unit) => (
                <div
                  key={unit.key}
                  className="
                    rounded-xl
                    border
                    border-[#F1DEE3]
                    bg-[#FFFDFB]/70
                    px-2
                    py-3
                    shadow-[0_8px_25px_rgba(169,87,112,0.04)]
                  "
                >
                  <motion.div
                    key={timeLeft[unit.key]}
                    initial={{
                      opacity: 0.4,
                      y: -3,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="
                      font-serif
                      text-lg
                      font-light
                      tabular-nums
                      text-[#A95770]
                      sm:text-xl
                    "
                  >
                    {String(timeLeft[unit.key]).padStart(2, "0")}
                  </motion.div>

                  <p
                    className="
                      mt-1
                      text-[7px]
                      font-medium
                      uppercase
                      tracking-[0.15em]
                      text-[#806B70]
                      sm:text-[8px]
                    "
                  >
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* =========================================
              OPEN BUTTON
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 2.1,
            }}
            className="
              relative
              mt-9
              flex
              justify-center
            "
          >
            <motion.button
              onClick={onOpen}
              whileHover={{
                y: -3,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="
                group
                flex
                items-center
                gap-3
                rounded-full
                bg-[#A95770]
                px-7
                py-3.5
                text-sm
                font-medium
                text-white
                shadow-[0_12px_30px_rgba(169,87,112,0.25)]
                transition-shadow
                duration-300
                hover:shadow-[0_16px_35px_rgba(169,87,112,0.35)]
              "
            >
              <span>Open Invitation</span>

              <motion.span
                animate={{
                  x: [0, 3, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowRight size={16} />
              </motion.span>
            </motion.button>
          </motion.div>

          {/* =========================================
              BOTTOM DECORATION
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 2.3,
            }}
            className="
              relative
              mt-9
              flex
              items-center
              justify-center
              gap-2
            "
          >
            <span className="h-px w-8 bg-[#E6C7D0]" />

            <span className="text-sm text-[#C98296]">♡</span>

            <span className="h-px w-8 bg-[#E6C7D0]" />
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}

export default Opening;
