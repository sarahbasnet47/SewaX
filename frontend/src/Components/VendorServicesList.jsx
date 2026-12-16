
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaArrowRight,
  FaTools,
  FaMoneyBillWave,
} from "react-icons/fa";

import { useGetVendorServicesQuery } from "../../redux/features/VendorserviceSlice";

function VendorServiceList() {
  const { data, isLoading, isError, error } =
    useGetVendorServicesQuery();

  const vendorservices = (data?.vendorservices || []).filter(
    (service) => service.status === "active"
  );

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F5EF] flex items-center justify-center">
        <p className="text-lg font-semibold text-[#245747]">
          Loading vendor services...
        </p>
      </div>
    );
  }

  // Error state
  if (isError) {
    console.log(error);

    return (
      <div className="min-h-screen bg-[#F7F5EF] flex items-center justify-center px-4">
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
          <h2 className="text-xl font-bold text-red-600">
            Failed to load vendor services
          </h2>
          <p className="mt-2 text-gray-500">
            Please try again later.
          </p>
        </div>
      </div>
    );
  }

  // Empty state
  if (vendorservices.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F5EF] flex items-center justify-center px-4">
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
          <FaTools className="mx-auto mb-4 text-4xl text-[#245747]" />

          <h2 className="text-2xl font-bold text-[#245747]">
            No Services Available
          </h2>

          <p className="mt-3 text-gray-500">
            There are currently no active vendor services.
            Please check back later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F5EF] px-4 py-12 text-[#343830] sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B45F43]">
            SEWAX Services
          </p>

          <h1 className="mb-4 text-4xl font-bold text-[#245747] sm:text-5xl">
            Explore Vendor Services
          </h1>

          <p className="mx-auto max-w-2xl leading-7 text-gray-600">
            Discover trusted professionals and quality services.
            Find the right service for your needs and book with confidence.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {vendorservices.map((service) => (

            <div
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E2D7] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Card Header */}
              <div className="flex h-24 items-center justify-center bg-[#245747]">
                <FaTools className="text-4xl text-[#F4E8D5]" />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-7">

                <span className="mb-3 w-fit rounded-full bg-[#E5EDE7] px-3 py-1 text-xs font-semibold text-[#245747]">
                  Active Service
                </span>

                <h2 className="mb-3 text-xl font-bold text-[#245747]">
                  {service.title}
                </h2>

                <p className="mb-6 flex-1 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>

                {/* Service Information */}
                <div className="space-y-4 border-t border-[#E7E2D7] pt-5">

                  {/* Location */}
                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="shrink-0 text-[#B45F43]" />

                    <div>
                      <p className="text-xs text-gray-400">
                        Location
                      </p>
                      <p className="text-sm font-medium text-gray-700">
                        {service.location}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3">
                    <FaMoneyBillWave className="shrink-0 text-[#B45F43]" />

                    <div>
                      <p className="text-xs text-gray-400">
                        Service Price
                      </p>
                      <p className="text-lg font-bold text-[#245747]">
                        Rs. {Number(service.price).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Book Now Button */}
                <Link
                  to={`/create-order/${service.slug}`}
                  className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-[#245747] px-5 py-3.5 font-semibold text-white transition hover:bg-[#193F33]"
                >
                  Book Now
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}

export default VendorServiceList;
