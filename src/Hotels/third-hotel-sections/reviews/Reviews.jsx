import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const testimonials = [
  {
    id: 1,
    name: "John Anderson",
    country: "United Kingdom",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Absolutely stunning experience. The rooms were luxurious, staff was professional and the overall hospitality exceeded expectations.",
  },

  {
    id: 2,
    name: "Sophia Wilson",
    country: "Australia",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Beautiful property with amazing facilities. The food, pool and service were exceptional.",
  },

  {
    id: 3,
    name: "Michael Lee",
    country: "Singapore",
    image:
      "https://randomuser.me/api/portraits/men/55.jpg",
    review:
      "One of the best luxury hotels I've visited. Everything was perfectly managed.",
  },

  {
    id: 4,
    name: "Emma Brown",
    country: "Canada",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "The rooms were immaculate and the atmosphere was relaxing. Highly recommended.",
  },

  {
    id: 5,
    name: "David Smith",
    country: "USA",
    image:
      "https://randomuser.me/api/portraits/men/78.jpg",
    review:
      "Exceptional hospitality and premium experience. Will definitely visit again.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="
        py-[80px]
        md:py-[100px]
        lg:py-[120px]
        px-[30px]
        bg-[#0d1728]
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
            duration: 0.7,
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
            Guest Reviews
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
            What Our Guests Say
          </h2>

          <p
            className="
              text-gray-400
              max-w-2xl
              mx-auto
              mt-5
            "
          >
            Real experiences shared by our
            valued guests from around the world.
          </p>
        </motion.div>

        {/* Slider */}
        <div className="mt-16">
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            spaceBetween={25}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <motion.div
                  whileHover={{
                    y: -10,
                  }}
                  className="
                    bg-white/5
                    backdrop-blur-lg
                    border
                    border-white/10
                    rounded-[30px]
                    p-8
                    h-full
                  "
                >
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map(
                      (_, index) => (
                        <FaStar
                          key={index}
                          className="
                            text-yellow-500
                          "
                        />
                      )
                    )}
                  </div>

                  {/* Review */}
                  <p
                    className="
                      text-gray-300
                      mt-6
                      leading-relaxed
                    "
                  >
                    "{item.review}"
                  </p>

                  {/* User */}
                  <div
                    className="
                      flex
                      items-center
                      gap-4
                      mt-8
                    "
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="
                        w-14
                        h-14
                        rounded-full
                        object-cover
                      "
                    />

                    <div>
                      <h4
                        className="
                          text-white
                          font-semibold
                        "
                      >
                        {item.name}
                      </h4>

                      <span
                        className="
                          text-gray-400
                          text-sm
                        "
                      >
                        {item.country}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Review Stats */}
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
            duration: 0.7,
          }}
          className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-8
            mt-20
          "
        >
          {[
            {
              number: "500+",
              label: "Happy Guests",
            },
            {
              number: "4.9",
              label: "Average Rating",
            },
            {
              number: "100%",
              label: "Satisfaction",
            },
            {
              number: "24/7",
              label: "Support",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="
                text-center
              "
            >
              <h3
                className="
                  text-yellow-500
                  text-4xl
                  font-bold
                "
              >
                {item.number}
              </h3>

              <p
                className="
                  text-gray-400
                  mt-2
                "
              >
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}