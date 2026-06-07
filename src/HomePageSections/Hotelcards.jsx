import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-[#111827] border border-white/10"
    >
      {/* Image */}
      <div className="overflow-hidden h-[280px]">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-[#D4AF37] text-sm uppercase tracking-[3px]">
          {hotel.location}
        </p>

        <h3 className="text-white text-2xl font-semibold mt-3">
          {hotel.name}
        </h3>

        <Link to={hotel.slug}   className="mt-6 text-[#D4AF37] font-medium flex items-center gap-2 group-hover:gap-4 transition-all"
  >
    Explore Hotel →
  
</Link>
      </div>
    </motion.div>
  );
};

export default HotelCard;