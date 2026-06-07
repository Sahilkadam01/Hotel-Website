import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        bg-[#050d18]
        border-t
        border-white/10
        overflow-hidden
      "
    >
      {/* Main Footer */}
      <div
        className="
          max-w-7xl
          mx-auto
          px-[30px]
          py-[80px]
        "
      >
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-12
          "
        >
          {/* Column 1 */}
          <div>
            <h2
              className="
                text-white
                text-3xl
                font-bold
              "
            >
              Royal<span className="text-yellow-500">Stay</span>
            </h2>

            <p
              className="
                text-gray-400
                mt-5
                leading-relaxed
              "
            >
              Experience luxury,
              comfort and exceptional
              hospitality in every stay.
              Designed for memorable
              moments and unforgettable
              experiences.
            </p>

            {/* Social */}
            <div
              className="
                flex
                gap-4
                mt-6
              "
            >
              {[
                FaFacebookF,
                FaInstagram,
                FaTwitter,
                FaLinkedinIn,
              ].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="
                    w-11
                    h-11
                    rounded-full
                    bg-white/5
                    border
                    border-white/10
                    flex
                    items-center
                    justify-center
                    text-white
                    hover:bg-yellow-500
                    hover:text-black
                    duration-300
                  "
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3
              className="
                text-white
                text-xl
                font-semibold
                mb-6
              "
            >
              Quick Links
            </h3>

            <ul className="space-y-4">
              {[
                "Home",
                "About",
                "Rooms",
                "Gallery",
                "Amenities",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="
                      text-gray-400
                      hover:text-yellow-500
                      duration-300
                    "
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3
              className="
                text-white
                text-xl
                font-semibold
                mb-6
              "
            >
              Contact Info
            </h3>

            <div className="space-y-5">
              <div
                className="
                  flex
                  items-start
                  gap-4
                "
              >
                <FaMapMarkerAlt
                  className="
                    text-yellow-500
                    mt-1
                  "
                />
                <p className="text-gray-400">
                  Hotel Address,
                  New Delhi,
                  India
                </p>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-4
                "
              >
                <FaPhoneAlt
                  className="
                    text-yellow-500
                  "
                />
                <p className="text-gray-400">
                  +91 98765 43210
                </p>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-4
                "
              >
                <FaEnvelope
                  className="
                    text-yellow-500
                  "
                />
                <p className="text-gray-400">
                  info@hotel.com
                </p>
              </div>
            </div>
          </div>

          {/* Column 4 */}
          <div>
            <h3
              className="
                text-white
                text-xl
                font-semibold
                mb-6
              "
            >
              Newsletter
            </h3>

            <p
              className="
                text-gray-400
                mb-5
              "
            >
              Subscribe to receive
              special offers and updates.
            </p>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Your Email"
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-full
                  px-5
                  py-3
                  text-white
                  outline-none
                "
              />

              <button
                className="
                  w-full
                  bg-gradient-to-r
                  from-yellow-400
                  via-yellow-500
                  to-yellow-600
                  text-black
                  font-semibold
                  py-3
                  rounded-full
                  hover:scale-[1.02]
                  duration-300
                "
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div
        className="
          border-t
          border-white/10
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-[30px]
            py-6
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-4
          "
        >
          <p className="text-gray-500 text-center">
            © {new Date().getFullYear()} RoyalStay Hotel.
            All Rights Reserved.
          </p>

          <div
            className="
              flex
              gap-6
              text-gray-500
            "
          >
            <a
              href="#"
              className="
                hover:text-yellow-500
                duration-300
              "
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="
                hover:text-yellow-500
                duration-300
              "
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}