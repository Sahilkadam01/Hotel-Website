import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home_Page" className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center h-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="uppercase tracking-[4px] text-[#D4AF37] text-sm"
          >
            Luxury Hotel Collection
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-white font-bold leading-tight
            text-5xl sm:text-6xl lg:text-8xl"
          >
            Luxury Stays.
            <br />
            Exceptional Experiences.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 max-w-2xl text-gray-300
            text-base sm:text-lg lg:text-xl"
          >
            Discover our collection of premium hotels designed for
            unforgettable stays, luxury comfort, and world-class hospitality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <button
              className="bg-[#D4AF37] text-black px-8 py-4 rounded-full
              font-semibold hover:scale-105 transition"
            >
              Explore Hotels
            </button>

            <button
              className="border border-white text-white px-8 py-4
              rounded-full hover:bg-white hover:text-black transition"
            >
              Book Your Stay
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="h-12 w-7 border border-white rounded-full flex justify-center">
          <div className="h-3 w-1 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;