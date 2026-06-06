import { motion } from "framer-motion";
import HotelCard from "../HomePageSections/Hotelcards";
import hotels from "../data/hoteldata/Hotels";

const FeaturedHotels = () => {
  return (
    <section
      id="hotels"
      className="py-16 md:py-24 lg:py-32 bg-[#0F172A]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="uppercase tracking-[4px] text-[#D4AF37] text-sm">
            Our Collection
          </span>

          <h2
            className="mt-4 text-white font-bold
            text-4xl md:text-5xl lg:text-6xl"
          >
            Featured Hotels
          </h2>

          <p className="max-w-2xl mx-auto mt-6 text-gray-400">
            Explore our handpicked collection of luxury hotels
            designed to deliver unforgettable experiences.
          </p>
        </motion.div>

        {/* Grid */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-8"
        >
          {hotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              viewport={{ once: true }}
            >
              <HotelCard hotel={hotel} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedHotels;