import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { useGetAllServicesQuery } from "../../redux/features/ServiceSlice";

function Services() {
  const { data, isLoading, isError } = useGetAllServicesQuery();

  console.log("API DATA:", data);

  const services = data?.allServices || [];

  // Loading
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F5EF]">
        <p className="text-xl text-[#245747]">Loading services...</p>
      </div>
    );
  }

  // Error
  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F5EF]">
        <p className="text-xl text-red-600">Failed to load services.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      {/* Hero Section */}
      <section className="bg-[#245747] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F4E8D5]">
            SEWAX Services
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Find the right service for you
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-white/80">
            Discover trusted service providers and get the help you need for
            your home, office, and everyday needs.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="font-semibold tracking-wider text-[#B45F43]">
            OUR SERVICES
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#245747] md:text-4xl">
            Explore Our Services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Choose from a variety of professional services and find the right
            provider for your needs.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-xl border border-[#E7E2D7] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E7EDE7] text-2xl text-[#245747]">
                🔧
              </div>

              {/* Service Name */}
              <h3 className="mt-5 text-xl font-bold text-[#245747]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-3 leading-6 text-gray-600">
                {service.description}
              </p>

              {/* Location */}
              {service.location && (
                <p className="mt-3 text-sm text-gray-500">
                  📍 {service.location}
                </p>
              )}

              {/* View Service */}
              <Link
                to={`/services/${service.slug}`}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-[#245747] transition hover:text-[#B45F43]"
              >
                View Service
                <FaArrowRight />
              </Link>
            </div>
          ))}
        </div>

        {/* No Services */}
        {services.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-gray-500">No services available.</p>
          </div>
        )}
      </section>

      {/* Provider CTA */}
      <section className="bg-[#245747]">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-white">
            Are you a service provider?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/80">
            Join SEWAX and connect with customers looking for professional
            services.
          </p>

          <Link
            to="/register"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#F7F5EF] px-6 py-3 font-semibold text-[#245747] transition hover:bg-[#E7E2D7]"
          >
            Become a Provider
            <FaArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;
