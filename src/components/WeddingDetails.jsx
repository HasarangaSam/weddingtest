import { motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin } from "lucide-react";

const details = [
  {
    icon: CalendarDays,
    label: "The Date",
    value: "27 October",
    subValue: "2026",
  },
  {
    icon: Clock3,
    label: "The Time",
    value: "7.00 PM",
    subValue: "Evening",
  },
  {
    icon: MapPin,
    label: "The Venue",
    value: "Avenra Gardens",
    subValue: "Negombo",
  },
];

const revealTransition = {
  duration: 0.8,
  ease: [0.22, 1, 0.36, 1],
};

function WeddingDetails() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#FFFDFB]
        px-4
        py-20
        sm:px-6
        sm:py-28
        lg:py-36
      "
    >
      {/* =========================================
          BACKGROUND DECORATIONS
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.1,
        }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          pointer-events-none
          absolute
          -left-40
          top-1/4
          h-96
          w-96
          rounded-full
          bg-[#FCECEF]/70
          blur-3xl
          will-change-transform
        "
      />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.85,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.1,
        }}
        transition={{
          duration: 1.4,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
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
          will-change-transform
        "
      />

      <div className="relative mx-auto max-w-6xl">
        {/* =========================================
            SECTION HEADER
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={revealTransition}
          className="
            mx-auto
            max-w-2xl
            text-center
            will-change-transform
          "
        >
          {/* Decoration */}

          <motion.div
            initial={{
              opacity: 0,
              scaleX: 0.7,
            }}
            whileInView={{
              opacity: 1,
              scaleX: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              flex
              items-center
              justify-center
              gap-3
              will-change-transform
            "
          >
            <span className="h-px w-10 bg-[#C98296]" />

            <motion.span
              initial={{
                opacity: 0,
                scale: 0.5,
                rotate: -20,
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
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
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
            The Wedding Details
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
            The day we
            <br />
            have been waiting for.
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
            Here are the details you need to join us as we celebrate love,
            family, and the beginning of forever.
          </p>
        </motion.div>

        {/* =========================================
            PINK DETAILS CONTAINER
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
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
            duration: 0.9,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-16
            rounded-[2.5rem]
            border
            border-[#F1D9E0]
            bg-[#FCECEF]
            p-3
            shadow-[0_25px_80px_rgba(169,87,112,0.08)]
            sm:mt-20
            sm:p-5
          "
        >
          {/* =========================================
              INNER WHITE CARD
          ========================================== */}

          <div
            className="
              rounded-[2rem]
              border
              border-white/80
              bg-white/70
              p-3
              backdrop-blur-xl
              sm:p-5
            "
          >
            {/* =========================================
                DETAILS CARDS
            ========================================== */}

            <div
              className="
                grid
                gap-3
                sm:gap-5
                md:grid-cols-3
              "
            >
              {details.map((detail, index) => {
                const Icon = detail.icon;

                return (
                  <motion.div
                    key={detail.label}
                    initial={{
                      opacity: 0,
                      y: 35,
                      scale: 0.97,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      ...revealTransition,
                      duration: 0.75,
                      delay: index * 0.12,
                    }}
                    whileHover={{
                      y: -6,
                      transition: {
                        duration: 0.3,
                        ease: "easeOut",
                      },
                    }}
                    className="
                      group
                      rounded-[1.75rem]
                      border
                      border-[#F1D9E0]
                      bg-[#FCECEF]/70
                      p-2
                      shadow-[0_15px_45px_rgba(169,87,112,0.05)]
                      transition-shadow
                      duration-500
                      hover:shadow-[0_20px_55px_rgba(169,87,112,0.10)]
                      will-change-transform
                    "
                  >
                    {/* =========================================
                        INNER WHITE DETAIL CARD
                    ========================================== */}

                    <div
                      className="
                        flex
                        h-full
                        min-h-[280px]
                        flex-col
                        items-center
                        justify-center
                        rounded-[1.4rem]
                        border
                        border-white/90
                        bg-white/75
                        px-6
                        py-10
                        text-center
                        backdrop-blur-sm
                      "
                    >
                      {/* ICON */}

                      <motion.div
                        initial={{
                          opacity: 0,
                          scale: 0.7,
                          rotate: -10,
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
                          duration: 0.6,
                          delay: index * 0.12 + 0.15,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{
                          rotate: 5,
                          scale: 1.08,
                          transition: {
                            duration: 0.3,
                            ease: "easeOut",
                          },
                        }}
                        animate={{
                          y: [0, -3, 0],
                        }}
                        className="
                          flex
                          h-14
                          w-14
                          items-center
                          justify-center
                          rounded-full
                          bg-[#FCECEF]
                          text-[#A95770]
                          will-change-transform
                        "
                      >
                        <Icon size={24} strokeWidth={1.3} />
                      </motion.div>

                      {/* LABEL */}

                      <motion.p
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.12 + 0.25,
                        }}
                        className="
                          mt-7
                          text-[10px]
                          font-medium
                          uppercase
                          tracking-[0.35em]
                          text-[#A95770]
                        "
                      >
                        {detail.label}
                      </motion.p>

                      {/* MAIN VALUE */}

                      <motion.h3
                        initial={{
                          opacity: 0,
                          y: 12,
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
                          delay: index * 0.12 + 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                          mt-4
                          font-serif
                          text-2xl
                          font-light
                          text-[#332B2E]
                          sm:text-3xl
                        "
                      >
                        {detail.value}
                      </motion.h3>

                      {/* SECONDARY VALUE */}

                      <motion.p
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
                          duration: 0.5,
                          delay: index * 0.12 + 0.4,
                        }}
                        className="
                          mt-2
                          text-sm
                          text-[#806B70]
                        "
                      >
                        {detail.subValue}
                      </motion.p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* =========================================
            BOTTOM MESSAGE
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
            amount: 0.4,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-12
            text-center
            sm:mt-16
            will-change-transform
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
            We can't wait to celebrate with you.
          </p>

          <motion.div
            initial={{
              opacity: 0,
              scaleX: 0.7,
            }}
            whileInView={{
              opacity: 1,
              scaleX: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
            className="
              mt-5
              flex
              items-center
              justify-center
              gap-2
              will-change-transform
            "
          >
            <span className="h-px w-8 bg-[#E2BDC8]" />

            <motion.span
              animate={{
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-xs text-[#C9A86A]"
            >
              ♡
            </motion.span>

            <span className="h-px w-8 bg-[#E2BDC8]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default WeddingDetails;
