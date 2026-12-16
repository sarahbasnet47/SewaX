import { Link } from "react-router-dom";
import { FaArrowRight, FaSearch, FaCheckCircle, FaTools } from "react-icons/fa";

function Hero() {
  return (
    <section className="overflow-hidden bg-[#F7F5EF]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-2">
          {/* LEFT SIDE */}
          <div>
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#E7EDE7] px-4 py-2 text-sm font-semibold text-[#245747]">
              <FaCheckCircle />
              Trusted Service Marketplace
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-bold leading-tight text-[#343830] md:text-6xl">
              Find the right
              <span className="block text-[#245747]">service for you.</span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              SEWAX connects you with trusted service providers near you.
              Discover reliable professionals and get your work done with
              confidence.
            </p>

            {/* Search */}
            <div className="mt-8 max-w-xl">
              <div className="flex items-center rounded-xl border border-[#E7E2D7] bg-white p-2 shadow-sm">
                <FaSearch className="ml-4 text-[#245747]" />

                <input
                  type="text"
                  placeholder="What service are you looking for?"
                  className="flex-1 px-4 py-3 text-[#343830] outline-none placeholder:text-gray-400"
                />

                <button className="rounded-lg bg-[#245747] px-6 py-3 font-semibold text-white transition hover:bg-[#193F33]">
                  Search
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="flex items-center gap-3 rounded-lg bg-[#245747] px-6 py-3 font-semibold text-white transition hover:bg-[#193F33]"
              >
                Explore Services
                <FaArrowRight />
              </Link>

              <Link
                to="/register"
                className="rounded-lg border border-[#245747] px-6 py-3 font-semibold text-[#245747] transition hover:bg-[#245747] hover:text-white"
              >
                Become a Provider
              </Link>
            </div>

            {/* Trust */}
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-[#245747]" />
                Verified Providers
              </div>

              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-[#245747]" />
                Easy Booking
              </div>

              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-[#245747]" />
                Local Services
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="hidden lg:block">
            <div className="relative rounded-3xl bg-[#245747] p-12 shadow-xl">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white/10">
                  <FaTools className="text-5xl text-[#F4E8D5]" />
                </div>
              </div>

              <h2 className="mt-8 text-center text-4xl font-bold text-white">
                Everything you need,
              </h2>

              <h3 className="mt-2 text-center text-4xl font-bold text-[#F4E8D5]">
                in one place.
              </h3>

              <p className="mt-6 text-center leading-7 text-white/80">
                From home repairs to professional services, find the right
                provider for your needs.
              </p>

              {/* Provider Card */}
              <div className="mt-10 rounded-xl bg-white p-5 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E7EDE7]">
                    <FaCheckCircle className="text-xl text-[#245747]" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Service Status</p>

                    <p className="font-bold text-[#343830]">Provider Found</p>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-4 rounded-xl bg-white p-4 shadow-lg">
                <p className="text-sm text-gray-500">Trusted by users</p>

                <div className="mt-1 flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#343830]">4.9</span>

                  <span className="text-[#B45F43]">★★★★★</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
