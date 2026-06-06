import { motion } from "framer-motion";
import { useState } from "react";

export default function BookingSection() {
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "",
    roomType: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleInquiry = () => {
    const message = `
🏨 Hotel Inquiry

Check-In: ${formData.checkIn}
Check-Out: ${formData.checkOut}
Guests: ${formData.guests}
Room Type: ${formData.roomType}
`;

    window.open(
      `https://wa.me/919999999999?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <section
      id="booking"
      className="
        relative
        z-20
        -mt-20
        px-[30px]
        py-[64px]
        md:px-10
        lg:px-6
      "
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 100,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
          className="
            bg-white/10
            backdrop-blur-xl
            border
            border-white/10
            shadow-2xl
            rounded-[30px]
            p-6
            md:p-8
            lg:p-10
            overflow-hidden
            relative
          "
        >
          {/* Decorative Blur */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-500/20 blur-[90px]" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 blur-[80px]" />

          {/* Heading */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
            }}
            className="text-center mb-10"
          >
            <span className="text-yellow-500 uppercase tracking-[4px] text-sm">
              Quick Reservation
            </span>

            <h2 className="text-white text-3xl md:text-4xl font-bold mt-3">
              Book Your Luxury Stay
            </h2>

            <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
              Select your dates and preferences
              to inquire about room availability.
            </p>
          </motion.div>

          {/* Form */}
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              lg:grid-cols-5
              gap-5
            "
          >
            {/* Check In */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Check In
              </label>

              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-4
                  text-white
                  outline-none
                  focus:border-yellow-500
                  transition
                "
              />
            </div>

            {/* Check Out */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Check Out
              </label>

              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-4
                  text-white
                  outline-none
                  focus:border-yellow-500
                  transition
                "
              />
            </div>

            {/* Guests */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Guests
              </label>

              <input
                type="number"
                placeholder="Guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-4
                  text-white
                  outline-none
                  focus:border-yellow-500
                  transition
                "
              />
            </div>

            {/* Room Type */}
            <div>
              <label className="text-gray-300 text-sm block mb-2">
                Room Type
              </label>

              <select
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-4
                  text-white
                  outline-none
                  focus:border-yellow-500
                  transition
                "
              >
                <option value="">
                  Select Room
                </option>

                <option value="Deluxe">
                  Deluxe Room
                </option>

                <option value="Executive">
                  Executive Room
                </option>

                <option value="Suite">
                  Luxury Suite
                </option>
              </select>
            </div>

            {/* Button */}
            <div className="flex items-end">
              <button
                onClick={handleInquiry}
                className="
                  w-full
                  bg-yellow-500
                  text-black
                  py-4
                  rounded-xl
                  font-semibold
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:shadow-[0_0_30px_rgba(234,179,8,.5)]
                "
              >
                Check Availability
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}