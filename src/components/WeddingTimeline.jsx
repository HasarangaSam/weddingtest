import { motion } from "framer-motion";
import { Camera, Cake, GlassWater, Heart, Music, Sparkles } from "lucide-react";

const timelineItems = [
  {
    time: "6.30 PM",
    title: "Guest Arrival",
    description:
      "Welcome to Avenra Gardens. Take a moment to settle in, meet loved ones, and enjoy the beautiful evening ahead.",
    icon: Heart,
  },
  {
    time: "7.00 PM",
    title: "The Wedding Ceremony",
    description:
      "The moment we have been waiting for. Join us as we make our promises and begin our forever together.",
    icon: Sparkles,
  },
  {
    time: "8.00 PM",
    title: "Dinner & Toasts",
    description:
      "Let's gather around the table, share wonderful food, raise a glass, and celebrate with our closest family and friends.",
    icon: GlassWater,
  },
  {
    time: "9.00 PM",
    title: "Let the Celebration Begin",
    description:
      "The formalities are over. It's time for laughter, music, dancing, and making memories that will last a lifetime.",
    icon: Music,
  },
  {
    time: "10.30 PM",
    title: "Sweet Moments",
    description:
      "A little something sweet to make an already unforgettable evening even more special.",
    icon: Cake,
  },
  {
    time: "11.00 PM",
    title: "Until Forever",
    description:
      "As the evening comes to an end, we leave with hearts full of gratitude and memories we will cherish forever.",
    icon: Camera,
  },
];

const smoothEase = [0.22, 1, 0.36, 1];

function WeddingTimeline() {
  return (
    <section
      className="
     relative
     overflow-hidden
     bg-[#FFFDFB]
     px-4
     pb-24
     pt-8
     sm:px-6
     sm:pb-32
     sm:pt-16
     lg:pb-40
     lg:pt-20
   "
    >
      {/* =========================================
BACKGROUND DECORATION
========================================== */}
      ```
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 1.4,
          ease: smoothEase,
        }}
        className="
      pointer-events-none
      absolute
      -left-40
      top-1/4
      h-96
      w-96
      rounded-full
      bg-[#FCECEF]
      blur-3xl
    "
      />
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 1.4,
          delay: 0.2,
          ease: smoothEase,
        }}
        className="
      pointer-events-none
      absolute
      -right-40
      bottom-0
      h-96
      w-96
      rounded-full
      bg-[#F6DDE3]/60
      blur-3xl
    "
      />
      <div className="relative mx-auto max-w-5xl">
        {/* =========================================
        MAIN GLASS CARD
    ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 45,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.12,
          }}
          transition={{
            duration: 1,
            ease: smoothEase,
          }}
          className="
        rounded-[2.5rem]
        border
        border-[#F0DDE2]
        bg-[#FCECEF]/50
        p-4
        shadow-[0_25px_80px_rgba(169,87,112,0.07)]
        backdrop-blur-xl
        sm:p-6
        lg:p-8
      "
        >
          <div
            className="
          rounded-[2rem]
          border
          border-white/80
          bg-white/70
          px-5
          py-14
          backdrop-blur-xl
          sm:px-10
          sm:py-20
          lg:px-16
          lg:py-24
        "
          >
            {/* =========================================
            HEADER
        ========================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.4,
              }}
              transition={{
                duration: 0.8,
                ease: smoothEase,
              }}
              className="
            mx-auto
            max-w-2xl
            text-center
          "
            >
              {/* Decoration */}

              <motion.div
                initial={{
                  opacity: 0,
                  scaleX: 0.6,
                }}
                whileInView={{
                  opacity: 1,
                  scaleX: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                  ease: smoothEase,
                }}
                className="
              flex
              items-center
              justify-center
              gap-3
            "
              >
                <span className="h-px w-10 bg-[#C98296]" />

                <motion.span
                  initial={{
                    opacity: 0,
                    scale: 0.5,
                    rotate: -45,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.25,
                    ease: smoothEase,
                  }}
                  className="text-sm text-[#C9A86A]"
                >
                  ✦
                </motion.span>

                <span className="h-px w-10 bg-[#C98296]" />
              </motion.div>

              <p
                className="
              mt-5
              text-[10px]
              font-medium
              uppercase
              tracking-[0.4em]
              text-[#A95770]
            "
              >
                The Wedding Day
              </p>

              <h2
                className="
              mt-5
              font-serif
              text-4xl
              font-light
              leading-tight
              text-[#332B2E]
              sm:text-5xl
              lg:text-6xl
            "
              >
                A beautiful
                <br />
                evening awaits.
              </h2>

              <p
                className="
              mx-auto
              mt-6
              max-w-lg
              text-sm
              leading-7
              text-[#806B70]
              sm:text-base
            "
              >
                From the moment you arrive to the last dance of the evening,
                here's a little glimpse of how we will celebrate together.
              </p>
            </motion.div>

            {/* =========================================
            TIMELINE
        ========================================== */}

            <div
              className="
            relative
            mx-auto
            mt-16
            max-w-3xl
            sm:mt-20
          "
            >
              {/* Desktop center line */}

              <motion.div
                initial={{
                  scaleY: 0,
                  transformOrigin: "top",
                }}
                whileInView={{
                  scaleY: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: 1.8,
                  delay: 0.2,
                  ease: "easeInOut",
                }}
                className="
              absolute
              bottom-0
              left-1/2
              top-0
              hidden
              w-px
              -translate-x-1/2
              bg-[#EED9DF]
              md:block
            "
              />

              {/* Mobile left line */}

              <motion.div
                initial={{
                  scaleY: 0,
                  transformOrigin: "top",
                }}
                whileInView={{
                  scaleY: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: 1.8,
                  delay: 0.2,
                  ease: "easeInOut",
                }}
                className="
              absolute
              bottom-0
              left-5
              top-0
              w-px
              bg-[#EED9DF]
              md:hidden
            "
              />

              <div className="space-y-12 sm:space-y-16">
                {timelineItems.map((item, index) => {
                  const Icon = item.icon;
                  const isEven = index % 2 === 0;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{
                        opacity: 0,
                        y: 35,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.15,
                      }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.08,
                        ease: smoothEase,
                      }}
                      className="
                    relative
                    md:grid
                    md:grid-cols-2
                    md:gap-16
                  "
                    >
                      {/* =================================
                      TIMELINE NODE
                  ================================= */}

                      <motion.div
                        initial={{
                          opacity: 0,
                          scale: 0.5,
                        }}
                        whileInView={{
                          opacity: 1,
                          scale: 1,
                        }}
                        viewport={{
                          once: true,
                          amount: 0.3,
                        }}
                        transition={{
                          duration: 0.6,
                          delay: index * 0.08 + 0.15,
                          ease: smoothEase,
                        }}
                        whileHover={{
                          scale: 1.08,
                        }}
                        className="
                      absolute
                      left-5
                      top-1/2
                      z-10
                      flex
                      h-10
                      w-10
                      -translate-x-1/2
                      -translate-y-1/2
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-[#EED9DF]
                      bg-[#FFFDFB]
                      text-[#A95770]
                      shadow-[0_5px_20px_rgba(169,87,112,0.08)]
                      md:left-1/2
                    "
                      >
                        <motion.div
                          initial={{
                            opacity: 0,
                            scale: 0.7,
                          }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                          }}
                          viewport={{
                            once: true,
                          }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.08 + 0.3,
                          }}
                        >
                          <Icon size={16} strokeWidth={1.4} />
                        </motion.div>
                      </motion.div>

                      {/* =================================
                      EMPTY SIDE
                  ================================= */}

                      <div
                        className={`
                      hidden
                      md:block
                      ${isEven ? "" : "md:order-2"}
                    `}
                      />

                      {/* =================================
                      CONTENT
                  ================================= */}

                      <div
                        className={`
                      pl-14
                      md:pl-0
                      ${
                        isEven
                          ? "md:pr-12 md:text-right"
                          : "md:order-2 md:pl-12"
                      }
                    `}
                      >
                        {/* Time */}

                        <motion.span
                          initial={{
                            opacity: 0,
                            scale: 0.95,
                          }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                          }}
                          viewport={{
                            once: true,
                          }}
                          transition={{
                            duration: 0.5,
                            delay: index * 0.08 + 0.15,
                            ease: smoothEase,
                          }}
                          className="
                        inline-flex
                        rounded-full
                        border
                        border-[#F0DDE2]
                        bg-[#FCECEF]
                        px-4
                        py-2
                        text-[10px]
                        font-medium
                        uppercase
                        tracking-[0.2em]
                        text-[#A95770]
                      "
                        >
                          {item.time}
                        </motion.span>

                        {/* Title */}

                        <h3
                          className="
                        mt-4
                        font-serif
                        text-2xl
                        font-light
                        text-[#332B2E]
                        sm:text-3xl
                      "
                        >
                          {item.title}
                        </h3>

                        {/* Description */}

                        <p
                          className="
                        mt-3
                        text-sm
                        leading-7
                        text-[#806B70]
                      "
                        >
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* =========================================
            FOOTER MESSAGE
        ========================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: smoothEase,
              }}
              className="
            mt-16
            border-t
            border-[#F0DDE2]
            pt-10
            text-center
            sm:mt-20
            sm:pt-12
          "
            >
              <p
                className="
              font-serif
              text-lg
              italic
              text-[#A95770]
              sm:text-xl
            "
              >
                Come ready to celebrate, laugh, and make memories with us.
              </p>

              <motion.div
                initial={{
                  opacity: 0,
                  y: 8,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                }}
                className="
              mt-5
              text-xs
              tracking-[0.3em]
              text-[#C9A86A]
            "
              >
                ✦ &nbsp; ✦ &nbsp; ✦
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WeddingTimeline;
