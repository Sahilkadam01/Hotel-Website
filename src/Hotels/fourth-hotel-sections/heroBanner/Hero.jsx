import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaStar,
  FaBed,
  FaUsers,
  FaAward,
} from "react-icons/fa";

import hero1 from "../../../assets/images/hero1.jpg";
import hero2 from "../../../assets/images/hero2.jpg";
import hero3 from "../../../assets/images/hero3.jpg";

const slides = [hero1, hero2, hero3];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentSlide(
        (prev) => (prev + 1) % slides.length
      );
    }, 5000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[700px] overflow-hidden"
    >
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1 }}
          animate={{
            opacity: 1,
            scale: 1.12,
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 6,
            ease: "easeOut",
          }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide]}
            alt="Luxury Hotel"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />

      {/* Decorative Blur */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-yellow-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 left-10 w-60 h-60 bg-white/10 rounded-full blur-[100px]" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="max-w-4xl">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full mb-6"
            >
              <FaStar className="text-yellow-500" />
              <span className="text-white text-sm tracking-widest uppercase">
                Luxury Hotel & Resort
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="
                text-white
                font-bold
                leading-tight
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                xl:text-8xl
              "
            >
              Experience Luxury
              <span className="block text-yellow-500">
                Beyond Expectations
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.5,
              }}
              className="
                text-gray-300
                mt-6
                max-w-2xl
                text-base
                md:text-lg
                leading-relaxed
              "
            >
              Discover world-class hospitality,
              breathtaking rooms, premium
              services, and unforgettable
              experiences designed for your
              perfect stay.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.7,
              }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <button
                className="
                  bg-yellow-500
                  text-black
                  px-8
                  py-4
                  rounded-full
                  font-semibold
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:shadow-[0_0_30px_rgba(234,179,8,.5)]
                "
              >
                Reserve Your Stay
              </button>

              <a
                href="#rooms"
                className="
                  border
                  border-white
                  text-white
                  px-8
                  py-4
                  rounded-full
                  backdrop-blur-md
                  hover:bg-white
                  hover:text-black
                  transition-all
                  duration-300
                "
              >
                Explore Rooms
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 1,
              }}
              className="
                mt-12
                grid
                grid-cols-2
                md:grid-cols-4
                gap-4
              "
            >
              {[
                {
                  icon: <FaBed />,
                  value: "50+",
                  label: "Luxury Rooms",
                },
                {
                  icon: <FaUsers />,
                  value: "1000+",
                  label: "Guests",
                },
                {
                  icon: <FaAward />,
                  value: "15+",
                  label: "Years",
                },
                {
                  icon: <FaStar />,
                  value: "4.9",
                  label: "Rating",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="
                    bg-white/10
                    backdrop-blur-lg
                    border
                    border-white/10
                    rounded-2xl
                    p-4
                    text-center
                  "
                >
                  <div className="text-yellow-500 text-2xl flex justify-center mb-2">
                    {item.icon}
                  </div>

                  <h3 className="text-white text-2xl font-bold">
                    {item.value}
                  </h3>

                  <p className="text-gray-300 text-sm">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Down */}
      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="
          absolute
          bottom-8
          left-1/2
          -translate-x-1/2
          text-white
          text-3xl
        "
      >
        ↓
      </motion.div>
    </section>
  );
}





