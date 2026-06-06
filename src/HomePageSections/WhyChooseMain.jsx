import { motion } from "framer-motion";
import WhyChooseCard from "./WhyChooseCard";
import CounterCard from "../data/whyChooseUs/CounterCard";
import whyChooseUs from "../data/whyChooseUs/WhyChooseUs";

const WhyChooseMain = () => {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="uppercase tracking-[4px] text-[#D4AF37] text-sm">
            Why Choose Us
          </span>

          <h2
            className="
            mt-4
            text-white
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-bold"
          >
            Luxury Beyond Expectations
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-400">
            Experience unmatched hospitality, world-class
            service, and unforgettable stays across our
            luxury hotel collection.
          </p>
        </motion.div>

        {/* Features */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-8"
        >
          {whyChooseUs.map((item, index) => (
            <WhyChooseCard
              key={index}
              item={item}
            />
          ))}
        </div>

        {/* Counters */}

        <div
          className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-6
          mt-20"
        >
          <CounterCard
            end={20}
            suffix="+"
            title="Years Experience"
          />

          <CounterCard
            end={15000}
            suffix="+"
            title="Happy Guests"
          />

          <CounterCard
            end={500}
            suffix="+"
            title="Luxury Rooms"
          />

          <CounterCard
            end={4}
            suffix=""
            title="Premium Destinations"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMain;