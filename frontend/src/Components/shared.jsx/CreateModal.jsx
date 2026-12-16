import { FaTimes, FaUserTie } from "react-icons/fa";

const CreateVendorModal = ({
  onCancel,
  onSubmit,
  users = [],
  services = [],
  isCreating = false,
}) => {
  // Show only users whose role is not admin
  const normalUsers = users.filter(
    (user) => user.role?.toLowerCase() !== "admin",
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-indigo-600 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/20 p-3">
              <FaUserTie size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Create Vendor</h2>
              <p className="text-sm text-indigo-100">
                Add a new vendor to SEWAX
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isCreating}
            className="rounded-lg p-2 transition hover:bg-white/20 disabled:opacity-50"
            aria-label="Close modal"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-5 p-6">
          {/* Vendor Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Vendor Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter vendor name"
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Address */}
          <div>
            <label
              htmlFor="address"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Address
            </label>

            <input
              id="address"
              type="text"
              name="address"
              placeholder="Enter vendor address"
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="number"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Phone Number
            </label>

            <input
              id="number"
              type="tel"
              name="number"
              placeholder="Enter phone number"
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Select User */}
          <div>
            <label
              htmlFor="user_id"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Select User
            </label>

            <select
              id="user_id"
              name="user_id"
              required
              defaultValue=""
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="" disabled>
                Choose a user
              </option>

              {normalUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.username || user.name || user.email} (ID: {user.id})
                </option>
              ))}
            </select>

            {normalUsers.length === 0 && (
              <p className="mt-2 text-sm text-amber-600">
                No regular users available.
              </p>
            )}
          </div>

          {/* Select Service */}
          <div>
            <label
              htmlFor="service_id"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Select Service
            </label>

            <select
              id="service_id"
              name="service_id"
              required
              defaultValue=""
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="" disabled>
                Choose a service
              </option>

              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title || service.name} (ID: {service.id})
                </option>
              ))}
            </select>

            {services.length === 0 && (
              <p className="mt-2 text-sm text-amber-600">
                No services available.
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={onCancel}
              disabled={isCreating}
              className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                isCreating || normalUsers.length === 0 || services.length === 0
              }
              className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCreating ? "Creating..." : "Create Vendor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateVendorModal;
