import {
  FaSearch,
  FaUsers,
  FaTools,
  FaHandshake,
  FaCheckCircle,
} from "react-icons/fa";

function About() {
  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      {/* Hero Section */}
      <section className="bg-[#245747] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F4E8D5]">
            SEWAX Marketplace
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-5xl">About SEWAX</h1>

          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/80">
            SEWAX is a service marketplace platform that connects customers with
            vendors and service providers in a simple and convenient way.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-wider text-[#B45F43]">
              Who We Are
            </p>

            <h2 className="mb-5 text-3xl font-bold text-[#245747]">
              What is SEWAX?
            </h2>

            <p className="mb-4 leading-7 text-gray-600">
              SEWAX is an online platform designed to make it easier for
              customers to find and connect with service providers. Users can
              explore different services, view vendors, and find the information
              they need before contacting a service provider.
            </p>

            <p className="leading-7 text-gray-600">
              The platform provides a convenient digital environment where
              service providers can present their services and customers can
              discover suitable services according to their needs.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E7E2D7] bg-white p-8 shadow-sm">
            <h3 className="mb-5 text-2xl font-bold text-[#245747]">
              Our Purpose
            </h3>

            <ul className="space-y-4">
              <li className="flex gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-[#245747]" />
                <span className="text-gray-600">
                  Make service discovery easier for customers.
                </span>
              </li>

              <li className="flex gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-[#245747]" />
                <span className="text-gray-600">
                  Help vendors present their services online.
                </span>
              </li>

              <li className="flex gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-[#245747]" />
                <span className="text-gray-600">
                  Provide useful vendor and service information.
                </span>
              </li>

              <li className="flex gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-[#245747]" />
                <span className="text-gray-600">
                  Create a simple and user-friendly service marketplace.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="font-semibold tracking-wider text-[#B45F43]">
              OUR SERVICES
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#245747]">
              What We Do
            </h2>

            <p className="mt-3 text-gray-500">
              SEWAX provides a simple platform for discovering and managing
              service-related information.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Find Services */}
            <div className="rounded-2xl border border-[#E7E2D7] bg-[#F7F5EF] p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
              <FaSearch className="mx-auto mb-5 text-4xl text-[#245747]" />

              <h3 className="mb-3 text-xl font-bold text-[#245747]">
                Find Services
              </h3>

              <p className="leading-6 text-gray-600">
                Customers can browse available services and search for services
                that match their requirements.
              </p>
            </div>

            {/* Discover Vendors */}
            <div className="rounded-2xl border border-[#E7E2D7] bg-[#F7F5EF] p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
              <FaUsers className="mx-auto mb-5 text-4xl text-[#245747]" />

              <h3 className="mb-3 text-xl font-bold text-[#245747]">
                Discover Vendors
              </h3>

              <p className="leading-6 text-gray-600">
                Customers can view vendor information such as name, location,
                and contact details.
              </p>
            </div>

            {/* Manage Services */}
            <div className="rounded-2xl border border-[#E7E2D7] bg-[#F7F5EF] p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
              <FaTools className="mx-auto mb-5 text-4xl text-[#245747]" />

              <h3 className="mb-3 text-xl font-bold text-[#245747]">
                Manage Services
              </h3>

              <p className="leading-6 text-gray-600">
                Service providers can manage their services and make their
                offerings easier for customers to discover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-[#E7E2D7] bg-[#E7EDE7] p-10 text-center md:p-14">
          <FaHandshake className="mx-auto mb-5 text-5xl text-[#245747]" />

          <h2 className="mb-5 text-3xl font-bold text-[#245747]">
            Our Mission
          </h2>

          <p className="mx-auto max-w-3xl text-lg leading-7 text-gray-600">
            Our mission is to make the process of finding and connecting with
            service providers simpler, faster, and more convenient through
            technology.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="font-semibold tracking-wider text-[#B45F43]">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#245747]">
              How SEWAX Works
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#245747] text-xl font-bold text-white">
                1
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#245747]">Explore</h3>

              <p className="text-gray-600">
                Browse the services available on the platform.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#245747] text-xl font-bold text-white">
                2
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#245747]">
                Find a Vendor
              </h3>

              <p className="text-gray-600">
                View vendor information and select a suitable service provider.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#245747] text-xl font-bold text-white">
                3
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#245747]">Connect</h3>

              <p className="text-gray-600">
                Use the available information to contact or connect with the
                service provider.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#245747] py-16 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Find the Service You Need
          </h2>

          <p className="text-lg leading-7 text-white/80">
            Explore SEWAX and discover services and vendors that match your
            requirements.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
