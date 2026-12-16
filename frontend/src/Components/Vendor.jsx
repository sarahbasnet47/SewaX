import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaPhone,
  FaArrowRight,
  FaStore,
} from "react-icons/fa";

import { useGetVendorsQuery } from "../../redux/features/VendorSlice";

function Vendor() {
  const { data, isLoading, isError, error } = useGetVendorsQuery();

  const [search, setSearch] = useState("");

  // Get vendors from backend response
  const vendors = data || [];

  // Search vendors
  const filteredVendors = vendors.filter((vendor) => {
    const searchText = search.toLowerCase();

    return (
      vendor.name?.toLowerCase().includes(searchText) ||
      vendor.address?.toLowerCase().includes(searchText) ||
      vendor.number?.toString().includes(searchText)
    );
  });

  // Loading
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#245747] border-t-transparent"></div>

          <p className="mt-4 text-lg text-gray-600">Loading vendors...</p>
        </div>
      </div>
    );
  }

  // Error
  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5EF] px-4">
        <div className="max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <h2 className="mb-2 text-xl font-bold text-red-600">
            Failed to load vendors
          </h2>

          <p className="text-gray-600">
            {error?.data?.message || "Something went wrong."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      {/* Hero Section */}
      <section className="bg-[#245747] py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-white/10 p-4">
              <FaStore className="text-4xl text-[#F4E8D5]" />
            </div>
          </div>

          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Find a Vendor</h1>

          <p className="mx-auto max-w-2xl text-lg leading-7 text-white/80">
            Find trusted vendors and explore the services they provide.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        {/* Search Box */}
        <div className="mx-auto mb-10 max-w-2xl">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#245747]" />

            <input
              type="text"
              placeholder="Search vendor by name, address or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[#E7E2D7] bg-white py-4 pl-12 pr-5 shadow-sm outline-none transition focus:border-[#245747] focus:ring-2 focus:ring-[#245747]/10"
            />
          </div>
        </div>

        {/* Vendor Count */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#245747]">
            Available Vendors
          </h2>

          <p className="mt-1 text-gray-500">
            {filteredVendors.length} vendor
            {filteredVendors.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* No Vendors */}
        {filteredVendors.length === 0 ? (
          <div className="rounded-2xl border border-[#E7E2D7] bg-white p-12 text-center shadow-sm">
            <FaStore className="mx-auto mb-4 text-5xl text-[#E7E2D7]" />

            <h3 className="text-xl font-semibold text-[#245747]">
              No vendors found
            </h3>

            <p className="mt-2 text-gray-500">
              Try searching with a different name or location.
            </p>
          </div>
        ) : (
          /* Vendor Cards */
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredVendors.map((vendor) => (
              <div
                key={vendor.id}
                className="rounded-2xl border border-[#E7E2D7] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Vendor Icon */}
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E7EDE7] text-[#245747]">
                    <FaStore className="text-2xl" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#245747]">
                      {vendor.name}
                    </h3>

                    <p className="text-sm text-gray-400">
                      Vendor ID: {vendor.id}
                    </p>
                  </div>
                </div>

                {/* Vendor Information */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center gap-3 text-gray-600">
                    <FaMapMarkerAlt className="shrink-0 text-[#B45F43]" />

                    <span>{vendor.address || "Address not available"}</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <FaPhone className="shrink-0 text-[#B45F43]" />

                    <span>{vendor.number || "Phone not available"}</span>
                  </div>
                </div>

                {/* View Vendor Button */}
                <Link
                  to={`/vendor/${vendor.id}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#245747] px-5 py-3 font-semibold text-white transition hover:bg-[#193F33]"
                >
                  View Vendor
                  <FaArrowRight className="text-sm" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Vendor;
