import { motion } from "framer-motion";
import {
  FaWifi,
  FaSwimmingPool,
  FaCoffee,
  FaUsers,
} from "react-icons/fa";

import room1 from "../../../assets/images/rooms/room1.jpeg";
import room2 from "../../../assets/images/rooms/room2.jpeg";
import room3 from "../../../assets/images/rooms/room3.jpeg";
// import room4 from "../../../assets/images/rooms/room4.jpeg";
// import room5 from "../../../assets/images/rooms/room5.jpeg";
// import room6 from "../../../assets/images/rooms/room6.jpeg";
// import room7 from "../../../assets/images/rooms/room7.jpeg";




const rooms = [
  {
    image: room1,
    title: "Deluxe Room",
    price: "₹4,999",
    guests: "2 Guests",
  },
  {
    image: room2,
    title: "Executive Suite",
    price: "₹7,999",
    guests: "4 Guests",
  },
  {
    image: room3,
    title: "Presidential Suite",
    price: "₹12,999",
    guests: "6 Guests",
  },

 
];

export default function RoomsSection() {
  const handleInquiry = (room) => {
    const message = `Hello, I would like to inquire about the ${room}.`;

    window.open(
      `https://wa.me/919999999999?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <section
      id="rooms"
      className="
        py-[64px]
        px-[30px]
        bg-[#0b1628]
        overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
          className="text-center"
        >
          <span
            className="
              text-yellow-500
              uppercase
              tracking-[4px]
              text-sm
            "
          >
            Luxury Accommodation
          </span>

          <h2
            className="
              text-white
              text-4xl
              md:text-5xl
              font-bold
              mt-4
            "
          >
            Explore Our Rooms
          </h2>

          <p
            className="
              text-gray-400
              max-w-2xl
              mx-auto
              mt-5
            "
          >
            Experience exceptional comfort,
            elegant interiors, and premium
            hospitality designed for every
            type of traveler.
          </p>
        </motion.div>

        {/* Room Cards */}
        <div
          className="
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
            mt-16
          "
        >
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.2,
                duration: 0.8,
              }}
              className="
                group
                bg-white/5
                border
                border-white/10
                rounded-[28px]
                overflow-hidden
                backdrop-blur-md
              "
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="
                    h-[300px]
                    w-full
                    object-cover
                    group-hover:scale-110
                    duration-700
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/80
                    via-black/20
                    to-transparent
                  "
                />

                <div
                  className="
                    absolute
                    top-5
                    right-5
                    bg-yellow-500
                    text-black
                    px-4
                    py-2
                    rounded-full
                    font-bold
                  "
                >
                  {room.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="
                    text-white
                    text-2xl
                    font-bold
                  "
                >
                  {room.title}
                </h3>

                <p
                  className="
                    text-gray-400
                    mt-2
                  "
                >
                  {room.guests}
                </p>

                {/* Amenities */}
                <div
                  className="
                    flex
                    flex-wrap
                    gap-4
                    mt-6
                  "
                >
                  <div className="flex items-center gap-2 text-gray-300">
                    <FaWifi />
                    WiFi
                  </div>

                  <div className="flex items-center gap-2 text-gray-300">
                    <FaSwimmingPool />
                    Pool
                  </div>

                  <div className="flex items-center gap-2 text-gray-300">
                    <FaCoffee />
                    Breakfast
                  </div>

                  <div className="flex items-center gap-2 text-gray-300">
                    <FaUsers />
                    Family
                  </div>
                </div>

                {/* Buttons */}
                <div
                  className="
                    flex
                    gap-3
                    mt-8
                  "
                >
                  <button
                    className="
                      flex-1
                      border
                      border-white/20
                      text-white
                      py-3
                      rounded-xl
                      hover:bg-white
                      hover:text-black
                      duration-300
                    "
                  >
                    View Details
                  </button>

                  <button
                    onClick={() =>
                      handleInquiry(room.title)
                    }
                    className="
                      flex-1
                      bg-yellow-500
                      text-black
                      py-3
                      rounded-xl
                      font-semibold
                      hover:scale-105
                      duration-300
                    "
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}