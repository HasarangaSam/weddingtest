import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Check } from "lucide-react";
import { useState } from "react";

function RSVP() {
  const [formData, setFormData] = useState({
    fullName: "",
    telephone: "",
    attending: "yes",
    guests: "1",
  });

  // Controls whether the RSVP form is visible
  const [isFormVisible, setIsFormVisible] = useState(false);

  // Controls whether the thank-you message is visible
  const [isSubmitted, setIsSubmitted] = useState(false);

  /* =========================================
      HANDLE INPUT CHANGE
  ========================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =========================================
      HANDLE SUBMIT
  ========================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    // Later, connect this to your backend API
    setIsSubmitted(true);
  };

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#FCECEF]
        px-4
        py-24
        sm:px-6
        sm:py-32
        lg:py-40
      "
    >
      {/* =========================================
          BACKGROUND DECORATION
      ========================================== */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.45, 0.6, 0.45],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[550px]
          w-[550px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white/60
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-20
          h-80
          w-80
          rounded-full
          bg-white/40
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          bottom-10
          h-96
          w-96
          rounded-full
          bg-[#F6DDE3]/70
          blur-3xl
        "
      />

      {/* =========================================
          MAIN CONTAINER
      ========================================== */}

      <div className="relative mx-auto max-w-5xl">
        {/* =========================================
            OUTER CARD
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            rounded-[2.75rem]
            border
            border-white/80
            bg-white/50
            p-2
            shadow-[0_30px_100px_rgba(169,87,112,0.1)]
            backdrop-blur-xl
            sm:p-4
            lg:p-5
          "
        >
          {/* =========================================
              INNER CARD
          ========================================== */}

          <div
            className="
              relative
              overflow-hidden
              rounded-[2.25rem]
              border
              border-white/90
              bg-[#FFFDFB]/85
              px-6
              py-16
              text-center
              backdrop-blur-xl
              sm:px-10
              sm:py-24
              lg:px-16
              lg:py-28
            "
          >
            {/* =========================================
                DECORATIVE CIRCLES
            ========================================== */}

            <div
              className="
                pointer-events-none
                absolute
                -right-24
                -top-24
                h-56
                w-56
                rounded-full
                border
                border-[#F0DDE2]/70
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                -left-24
                -bottom-24
                h-56
                w-56
                rounded-full
                border
                border-[#F0DDE2]/70
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-0
                h-px
                w-32
                -translate-x-1/2
                bg-gradient-to-r
                from-transparent
                via-[#E2BDC8]
                to-transparent
              "
            />

            {/* =========================================
                CONTENT
            ========================================== */}

            <div className="relative z-10">
              {/* =========================================
                  DECORATIVE DIVIDER
              ========================================== */}

              <motion.div
                initial={{
                  opacity: 0,
                  scaleX: 0,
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
                }}
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                "
              >
                <span className="h-px w-10 bg-[#C98296]" />

                <span className="text-xs text-[#C9A86A]">✦</span>

                <span className="h-px w-10 bg-[#C98296]" />
              </motion.div>

              {/* =========================================
                  HEART ICON
              ========================================== */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.6,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.08,
                }}
                className="
                  mx-auto
                  mt-8
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#F0DDE2]
                  bg-[#FCECEF]
                  text-[#A95770]
                  shadow-[0_10px_30px_rgba(169,87,112,0.08)]
                "
              >
                <Heart
                  size={26}
                  strokeWidth={1.2}
                  fill="currentColor"
                  fillOpacity={0.1}
                />
              </motion.div>

              {/* =========================================
                  LABEL
              ========================================== */}

              <motion.p
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.15,
                }}
                className="
                  mt-7
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.45em]
                  text-[#A95770]
                "
              >
                Kindly Reply
              </motion.p>

              {/* =========================================
                  MAIN HEADING
              ========================================== */}

              <motion.h2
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
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                }}
                className="
                  mx-auto
                  mt-5
                  max-w-2xl
                  font-serif
                  text-4xl
                  font-light
                  leading-[1.15]
                  text-[#332B2E]
                  sm:text-5xl
                  lg:text-6xl
                "
              >
                We'd love to
                <br />
                celebrate with you.
              </motion.h2>

              {/* =========================================
                  DESCRIPTION
              ========================================== */}

              <motion.p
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
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.25,
                }}
                className="
                  mx-auto
                  mt-6
                  max-w-xl
                  text-sm
                  leading-7
                  text-[#806B70]
                  sm:text-base
                  sm:leading-8
                "
              >
                Your presence would mean the world to us. Please let us know if
                you can join us as we celebrate the beginning of our forever.
              </motion.p>

              {/* =========================================
                  RSVP CONTENT
                  
                  STATE 1:
                  RSVP BUTTON

                  STATE 2:
                  RSVP FORM

                  STATE 3:
                  THANK YOU MESSAGE
              ========================================== */}

              <AnimatePresence mode="wait">
                {/* =========================================
                    STATE 1 — RSVP BUTTON
                ========================================== */}

                {!isFormVisible ? (
                  <motion.button
                    key="rsvp-button"
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -15,
                    }}
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{
                      y: -4,
                      boxShadow: "0 20px 45px rgba(169,87,112,0.28)",
                    }}
                    whileTap={{
                      scale: 0.97,
                    }}
                    type="button"
                    onClick={() => setIsFormVisible(true)}
                    className="
                      mt-10
                      inline-flex
                      items-center
                      justify-center
                      gap-3
                      rounded-full
                      bg-[#A95770]
                      px-10
                      py-4
                      text-xs
                      font-medium
                      uppercase
                      tracking-[0.25em]
                      text-white
                      shadow-[0_15px_35px_rgba(169,87,112,0.2)]
                      transition-colors
                      duration-300
                      hover:bg-[#91485F]
                      sm:px-14
                    "
                  >
                    RSVP Now
                    <Sparkles size={14} strokeWidth={1.5} />
                  </motion.button>
                ) : !isSubmitted ? (
                  /* =========================================
                      STATE 2 — RSVP FORM
                  ========================================== */

                  <motion.form
                    key="rsvp-form"
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -15,
                    }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onSubmit={handleSubmit}
                    className="
                      mx-auto
                      mt-12
                      max-w-xl
                      text-left
                    "
                  >
                    {/* =================================
                        FULL NAME
                    ================================== */}

                    <div>
                      <label
                        htmlFor="fullName"
                        className="
                          mb-2
                          block
                          text-[10px]
                          font-medium
                          uppercase
                          tracking-[0.2em]
                          text-[#806B70]
                        "
                      >
                        Full Name
                      </label>

                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="
                          w-full
                          rounded-2xl
                          border
                          border-[#F0DDE2]
                          bg-white
                          px-5
                          py-4
                          text-sm
                          text-[#332B2E]
                          outline-none
                          placeholder:text-[#B8A7AC]
                          transition
                          focus:border-[#C98296]
                          focus:ring-4
                          focus:ring-[#FCECEF]
                        "
                      />
                    </div>

                    {/* =================================
                        TELEPHONE
                    ================================== */}

                    <div className="mt-5">
                      <label
                        htmlFor="telephone"
                        className="
                          mb-2
                          block
                          text-[10px]
                          font-medium
                          uppercase
                          tracking-[0.2em]
                          text-[#806B70]
                        "
                      >
                        Telephone
                      </label>

                      <input
                        id="telephone"
                        name="telephone"
                        type="tel"
                        required
                        value={formData.telephone}
                        onChange={handleChange}
                        placeholder="+94 7X XXX XXXX"
                        className="
                          w-full
                          rounded-2xl
                          border
                          border-[#F0DDE2]
                          bg-white
                          px-5
                          py-4
                          text-sm
                          text-[#332B2E]
                          outline-none
                          placeholder:text-[#B8A7AC]
                          transition
                          focus:border-[#C98296]
                          focus:ring-4
                          focus:ring-[#FCECEF]
                        "
                      />
                    </div>

                    {/* =================================
                        ATTENDANCE
                    ================================== */}

                    <div className="mt-7">
                      <p
                        className="
                          mb-3
                          text-[10px]
                          font-medium
                          uppercase
                          tracking-[0.2em]
                          text-[#806B70]
                        "
                      >
                        Will you be joining us?
                      </p>

                      <div
                        className="
                          grid
                          gap-3
                          sm:grid-cols-2
                        "
                      >
                        {/* YES */}

                        <label
                          className={`
                            flex
                            cursor-pointer
                            items-center
                            gap-3
                            rounded-2xl
                            border
                            p-4
                            transition
                            ${
                              formData.attending === "yes"
                                ? "border-[#C98296] bg-[#FCECEF]"
                                : "border-[#F0DDE2] bg-white"
                            }
                          `}
                        >
                          <input
                            type="radio"
                            name="attending"
                            value="yes"
                            checked={formData.attending === "yes"}
                            onChange={handleChange}
                            className="
                              h-4
                              w-4
                              accent-[#A95770]
                            "
                          />

                          <span
                            className="
                              text-sm
                              text-[#332B2E]
                            "
                          >
                            Yes, I'll be there
                          </span>
                        </label>

                        {/* NO */}

                        <label
                          className={`
                            flex
                            cursor-pointer
                            items-center
                            gap-3
                            rounded-2xl
                            border
                            p-4
                            transition
                            ${
                              formData.attending === "no"
                                ? "border-[#C98296] bg-[#FCECEF]"
                                : "border-[#F0DDE2] bg-white"
                            }
                          `}
                        >
                          <input
                            type="radio"
                            name="attending"
                            value="no"
                            checked={formData.attending === "no"}
                            onChange={handleChange}
                            className="
                              h-4
                              w-4
                              accent-[#A95770]
                            "
                          />

                          <span
                            className="
                              text-sm
                              text-[#332B2E]
                            "
                          >
                            Sorry, can't make it
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* =================================
                        GUEST COUNT
                        ONLY SHOWN IF ATTENDING
                    ================================== */}

                    <AnimatePresence initial={false}>
                      {formData.attending === "yes" && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            height: 0,
                            marginTop: 0,
                          }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                            marginTop: 20,
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                            marginTop: 0,
                          }}
                          transition={{
                            duration: 0.3,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <label
                            htmlFor="guests"
                            className="
                              mb-2
                              block
                              text-[10px]
                              font-medium
                              uppercase
                              tracking-[0.2em]
                              text-[#806B70]
                            "
                          >
                            Number of Guests
                          </label>

                          <select
                            id="guests"
                            name="guests"
                            value={formData.guests}
                            onChange={handleChange}
                            className="
                              w-full
                              appearance-none
                              rounded-2xl
                              border
                              border-[#F0DDE2]
                              bg-white
                              px-5
                              py-4
                              text-sm
                              text-[#332B2E]
                              outline-none
                              transition
                              focus:border-[#C98296]
                              focus:ring-4
                              focus:ring-[#FCECEF]
                            "
                          >
                            <option value="1">1 Guest</option>

                            <option value="2">2 Guests</option>

                            <option value="3">3 Guests</option>

                            <option value="4">4 Guests</option>

                            <option value="5">5 Guests</option>

                            <option value="6">6 Guests</option>
                          </select>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* =================================
                        SUBMIT BUTTON
                    ================================== */}

                    <motion.button
                      type="submit"
                      whileHover={{
                        y: -3,
                        boxShadow: "0 20px 45px rgba(169,87,112,0.28)",
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      className="
                        mt-8
                        flex
                        w-full
                        items-center
                        justify-center
                        gap-3
                        rounded-full
                        bg-[#A95770]
                        px-6
                        py-4
                        text-xs
                        font-medium
                        uppercase
                        tracking-[0.25em]
                        text-white
                        shadow-[0_15px_35px_rgba(169,87,112,0.2)]
                        transition-colors
                        duration-300
                        hover:bg-[#91485F]
                      "
                    >
                      Send RSVP
                      <Sparkles size={14} strokeWidth={1.5} />
                    </motion.button>
                  </motion.form>
                ) : (
                  /* =========================================
                      STATE 3 — THANK YOU MESSAGE
                  ========================================== */

                  <motion.div
                    key="success"
                    initial={{
                      opacity: 0,
                      y: 20,
                      scale: 0.98,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                      mx-auto
                      flex
                      max-w-xl
                      flex-col
                      items-center
                      px-4
                      py-12
                      text-center
                    "
                  >
                    {/* SUCCESS ICON */}

                    <div
                      className="
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-full
                        bg-[#FCECEF]
                        text-[#A95770]
                        shadow-[0_10px_30px_rgba(169,87,112,0.08)]
                      "
                    >
                      <Check size={28} strokeWidth={1.5} />
                    </div>

                    {/* THANK YOU TITLE */}

                    <h3
                      className="
                        mt-7
                        font-serif
                        text-3xl
                        font-light
                        text-[#332B2E]
                        sm:text-4xl
                      "
                    >
                      Thank you, {formData.fullName}!
                    </h3>

                    {/* THANK YOU MESSAGE */}

                    <p
                      className="
                        mt-4
                        max-w-md
                        text-sm
                        leading-7
                        text-[#806B70]
                        sm:text-base
                      "
                    >
                      {formData.attending === "yes"
                        ? `We're so happy you'll be joining us with ${
                            formData.guests
                          } ${
                            formData.guests === "1" ? "guest" : "guests"
                          }. We can't wait to celebrate this special day with you.`
                        : "We're sorry you won't be able to join us, but thank you for letting us know."}
                    </p>

                    {/* DECORATIVE DIVIDER */}

                    <div
                      className="
                        mt-8
                        flex
                        items-center
                        gap-3
                      "
                    >
                      <span className="h-px w-10 bg-[#E2BDC8]" />

                      <Heart
                        size={14}
                        className="text-[#C98296]"
                        fill="currentColor"
                        fillOpacity={0.2}
                      />

                      <span className="h-px w-10 bg-[#E2BDC8]" />
                    </div>

                    {/* COUPLE NAME */}

                    <p
                      className="
                        mt-5
                        font-serif
                        text-base
                        italic
                        text-[#A95770]
                        sm:text-lg
                      "
                    >
                      Binura & Upeksha
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* =========================================
                  BOTTOM DECORATION
                  ONLY SHOWN BEFORE SUBMISSION
              ========================================== */}

              {!isSubmitted && (
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  whileInView={{
                    opacity: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5,
                  }}
                  className="mt-12"
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-center
                      gap-3
                    "
                  >
                    <span className="h-px w-10 bg-[#E2BDC8]" />

                    <span className="text-xs text-[#C9A86A]">♡</span>

                    <span className="h-px w-10 bg-[#E2BDC8]" />
                  </div>

                  <p
                    className="
                      mt-5
                      font-serif
                      text-base
                      italic
                      text-[#A95770]
                      sm:text-lg
                    "
                  >
                    Binura & Upeksha
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RSVP;
