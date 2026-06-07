import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWhatsapp,
  FaSearchPlus,
  FaTimes,
  FaHotel,
  FaBed,
  FaUtensils,
  FaSwimmingPool,
  FaBuilding,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import gallery1 from "../../../assets/images/gallery/img1.jpeg";
import gallery2 from "../../../assets/images/gallery/img2.jpeg";
import gallery3 from "../../../assets/images/gallery/img3.jpeg";
import gallery4 from "../../../assets/images/gallery/img4.jpeg";
import gallery5 from "../../../assets/images/gallery/img5.jpeg";
import gallery6 from "../../../assets/images/gallery/img6.jpeg";
import gallery7 from "../../../assets/images/gallery/img7.jpeg";


const galleryItems = [
  { id: 1, category: "Rooms", image: gallery1 },
  { id: 2, category: "Suites", image: gallery2 },
  { id: 3, category: "Dining", image: gallery3 },
  { id: 4, category: "Pool", image: gallery4 },
  { id: 5, category: "Rooms", image: gallery5 },
  { id: 6, category: "Lobby", image: gallery6 },
  { id: 7, category: "Dining", image: gallery7 },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] =useState("All");

  const handleInquiry = () => {
    window.open(
      "https://wa.me/919999999999",
      "_blank"
    );
  };

const filters = [
  {
    name: "All",
    icon: <FaHotel />,
  },
  {
    name: "Rooms",
    icon: <FaBed />,
  },
  {
    name: "Suites",
    icon: <FaBuilding />,
  },
  {
    name: "Dining",
    icon: <FaUtensils />,
  },
  {
    name: "Pool",
    icon: <FaSwimmingPool />,
  },
  {
    name: "Lobby",
    icon: <FaHotel />,
  },
];

const filteredItems =
  activeFilter === "All"
    ? galleryItems
    : galleryItems.filter(
        (item) =>
          item.category === activeFilter
      );

  return (
    <section
      id="gallery"
      className="
        py-[80px]
        md:py-[100px]
        lg:py-[120px]
        px-[30px]
        bg-[#08111f]
        overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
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
              tracking-[5px]
              text-sm
            "
          >
            Luxury Gallery
          </span>

          <h2
            className="
              text-white
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-bold
              mt-4
            "
          >
            Discover Extraordinary Spaces
          </h2>

          <p
            className="
              text-gray-400
              max-w-3xl
              mx-auto
              mt-6
            "
          >
            Explore our luxury rooms,
            premium amenities,
            elegant interiors,
            and unforgettable experiences.
          </p>
        </motion.div>

        {/* Featured Slider */}
        <div className="mt-20">
          <Swiper
            modules={[
              Autoplay,
              Pagination,
            ]}
            autoplay={{
              delay: 3500,
            }}
            pagination={{
              clickable: true,
            }}
            loop
            spaceBetween={20}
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
            {galleryItems.map(
              (item) => (
                <SwiperSlide
                  key={item.id}
                >
                  <div
                    className="
                      group
                      relative
                      overflow-hidden
                      rounded-[30px]
                    "
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="
                        h-[500px]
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
                        from-black
                        via-black/20
                        to-transparent
                      "
                    />

                    <div
                      className="
                        absolute
                        bottom-8
                        left-8
                      "
                    >
                      <span
                        className="
                          bg-yellow-500
                          text-black
                          px-4
                          py-2
                          rounded-full
                          font-semibold
                        "
                      >
                        {item.category}
                      </span>

                      <h3
                        className="
                          text-white
                          text-2xl
                          font-bold
                          mt-4
                        "
                      >
                        Luxury Experience
                      </h3>
                    </div>
                  </div>
                </SwiperSlide>
              )
            )}
          </Swiper>
        </div>

        {/* Masonry Gallery */}
        <div
          className="
            columns-1
            md:columns-2
            lg:columns-3
            gap-6
            mt-20
          "
        >
          {galleryItems.map(
            (item, index) => (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay:
                    index * 0.1,
                }}
                className="
                  mb-6
                  break-inside-avoid
                "
              >
                <div
                  onClick={() =>
                    setSelectedImage(
                      item.image
                    )
                  }
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-[28px]
                    cursor-pointer
                  "
                >
                  <img
                    src={item.image}
                    alt=""
                    className={`
                      w-full
                      object-cover
                      duration-700
                      group-hover:scale-110
                      ${
                        index % 3 ===
                        0
                          ? "h-[520px]"
                          : index %
                              2 ===
                            0
                          ? "h-[350px]"
                          : "h-[430px]"
                      }
                    `}
                  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-black/50
                      opacity-0
                      group-hover:opacity-100
                      duration-300
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <FaSearchPlus
                      className="
                        text-white
                        text-5xl
                      "
                    />
                  </div>
                </div>
              </motion.div>
            )
          )}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              bg-black/95
              z-[9999]
              flex
              items-center
              justify-center
              p-5
            "
            onClick={() =>
              setSelectedImage(null)
            }
          >
            <div
              className="
                max-w-6xl
                w-full
                relative
              "
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              {/* Close */}
              <button
                onClick={() =>
                  setSelectedImage(
                    null
                  )
                }
                className="
                  absolute
                  -top-14
                  right-0
                  text-white
                  text-3xl
                "
              >
                <FaTimes />
              </button>

              <motion.img
                initial={{
                  scale: 0.8,
                }}
                animate={{
                  scale: 1,
                }}
                src={selectedImage}
                alt=""
                className="
                  w-full
                  max-h-[80vh]
                  object-cover
                  rounded-[30px]
                "
              />

              {/* CTA */}
              <div
                className="
                  flex
                  justify-center
                "
              >
                <button
                  onClick={
                    handleInquiry
                  }
                  className="
                    group
                    mt-8
                    relative
                    overflow-hidden
                    bg-gradient-to-r
                    from-yellow-400
                    via-yellow-500
                    to-yellow-600
                    text-black
                    px-8
                    py-4
                    rounded-full
                    flex
                    items-center
                    gap-3
                    font-semibold
                    shadow-[0_15px_40px_rgba(234,179,8,.4)]
                    hover:scale-105
                    duration-500
                  "
                >
                  <FaWhatsapp />

                  Enquire About This Room
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}