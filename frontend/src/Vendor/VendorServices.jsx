import { useState } from "react";

import {
  useGetMyVendorServicesQuery,
  useDeleteVendorServiceMutation,
  useUpdateVendorServiceMutation,
  useCreateVendorServiceMutation,
} from "../../redux/features/VendorserviceSlice";

import DeleteModal from "../Components/shared.jsx/DeleteModal";

function VendorServices() {
  // DELETE STATE
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  // EDIT STATE
  const [editService, setEditService] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
  });

  // ADD SERVICE STATE
  const [showAddModal, setShowAddModal] = useState(false);

  const [addFormData, setAddFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
  });

  // GET MY SERVICES
  const { data, isLoading, isError, error, refetch } =
    useGetMyVendorServicesQuery();

  const services = data?.vendorservices || [];

  // MUTATIONS
  const [deleteVendorService, { isLoading: isDeleting }] =
    useDeleteVendorServiceMutation();

  const [updateVendorService, { isLoading: isUpdating }] =
    useUpdateVendorServiceMutation();

  const [createVendorService, { isLoading: isCreating }] =
    useCreateVendorServiceMutation();

  // =========================
  // ADD SERVICE FUNCTIONALITY
  // =========================

  const handleAddChange = (e) => {
    const { name, value } = e.target;

    setAddFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancelAdd = () => {
    setShowAddModal(false);

    setAddFormData({
      title: "",
      description: "",
      location: "",
      price: "",
    });
  };

  const handleAddService = async (e) => {
    e.preventDefault();

    try {
      await createVendorService({
        ...addFormData,
        price: Number(addFormData.price),
      }).unwrap();

      handleCancelAdd();

      await refetch();

      alert("Service created successfully!");
    } catch (error) {
      console.log("Create service error:", error);

      alert(error?.data?.message || "Failed to create service");
    }
  };

  // =========================
  // DELETE FUNCTIONALITY
  // =========================

  const handleDeleteClick = (id) => {
    setSelectedServiceId(id);
    setShowDeleteModal(true);
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setSelectedServiceId(null);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteVendorService(selectedServiceId).unwrap();

      setShowDeleteModal(false);
      setSelectedServiceId(null);

      await refetch();

      alert("Vendor service deleted successfully!");
    } catch (error) {
      console.log("Delete error:", error);

      alert(error?.data?.message || "Failed to delete vendor service");
    }
  };

  // =========================
  // EDIT FUNCTIONALITY
  // =========================

  const handleEditClick = (service) => {
    setEditService(service);

    setFormData({
      title: service.title || "",
      description: service.description || "",
      location: service.location || "",
      price: service.price ?? "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancelEdit = () => {
    setEditService(null);

    setFormData({
      title: "",
      description: "",
      location: "",
      price: "",
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editService) return;

    try {
      await updateVendorService({
        id: editService.id,
        data: {
          ...formData,
          price: Number(formData.price),
        },
      }).unwrap();

      handleCancelEdit();

      await refetch();

      alert("Vendor service updated successfully!");
    } catch (error) {
      console.log("Update error:", error);

      alert(error?.data?.message || "Failed to update vendor service");
    }
  };

  // =========================
  // LOADING STATE
  // =========================

  if (isLoading) {
    return <div className="p-6 text-center">Loading your services...</div>;
  }

  // =========================
  // ERROR STATE
  // =========================

  if (isError) {
    return (
      <div className="p-6 text-center text-red-600">
        <p>Failed to load your services.</p>

        <p className="text-sm mt-2">
          {error?.data?.message || "Something went wrong"}
        </p>

        <button
          onClick={refetch}
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  // =========================
  // MAIN UI
  // =========================

  return (
    <div className="min-h-screen p-6 bg-[#F7F5EF]">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#245747]">My Services</h1>

          <p className="text-gray-600 mt-2">Manage the services you provide.</p>
        </div>

        <button
          className="bg-[#4EB348] text-white px-5 py-3 rounded-lg hover:bg-green-700 transition"
          onClick={() => setShowAddModal(true)}
        >
          + Add Service
        </button>
      </div>

      {/* SERVICE COUNT */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
        <p className="text-gray-500">Total Services</p>

        <h2 className="text-3xl font-bold text-[#245747] mt-2">
          {services.length}
        </h2>
      </div>

      {/* SERVICES LIST */}
      {services.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-10 text-center">
          <h2 className="text-xl font-semibold text-[#245747]">
            No Services Found
          </h2>

          <p className="text-gray-500 mt-2">
            You haven't added any services yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition"
            >
              <h2 className="text-xl font-bold text-[#245747] mb-3">
                {service.title}
              </h2>

              <p className="text-gray-600 text-sm mb-4">
                {service.description}
              </p>

              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Location:</span>{" "}
                  {service.location}
                </p>

                <p className="text-lg font-bold text-[#4EB348]">
                  Rs. {service.price}
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-3 mt-6">
                <button
                  className="flex-1 bg-[#245747] text-white py-2 rounded-lg hover:bg-[#183d31] transition"
                  onClick={() => handleEditClick(service)}
                >
                  Edit
                </button>

                <button
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                  onClick={() => handleDeleteClick(service.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================
          ADD SERVICE MODAL
      ========================= */}

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleAddService}
            className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-[#245747] mb-6">
              Add New Service
            </h2>

            <div className="space-y-4">
              {/* TITLE */}
              <div>
                <label className="block font-medium mb-2">Service Title</label>

                <input
                  type="text"
                  name="title"
                  value={addFormData.title}
                  onChange={handleAddChange}
                  placeholder="Example: Home Electrical Repair"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="block font-medium mb-2">Description</label>

                <textarea
                  name="description"
                  value={addFormData.description}
                  onChange={handleAddChange}
                  placeholder="Describe your service..."
                  required
                  rows="4"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>

              {/* LOCATION */}
              <div>
                <label className="block font-medium mb-2">Location</label>

                <input
                  type="text"
                  name="location"
                  value={addFormData.location}
                  onChange={handleAddChange}
                  placeholder="Example: Dhangadhi"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>

              {/* PRICE */}
              <div>
                <label className="block font-medium mb-2">Price (Rs.)</label>

                <input
                  type="number"
                  name="price"
                  value={addFormData.price}
                  onChange={handleAddChange}
                  placeholder="Enter price"
                  min="0.01"
                  step="0.01"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3 mt-7">
              <button
                type="button"
                onClick={handleCancelAdd}
                disabled={isCreating}
                className="px-5 py-2.5 rounded-lg bg-[#F7F5EF] text-[#245747] hover:bg-[#E5EDE7] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isCreating}
                className="px-5 py-2.5 rounded-lg bg-[#4EB348] text-white hover:bg-green-700 disabled:opacity-50"
              >
                {isCreating ? "Creating..." : "Create Service"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =========================
          EDIT SERVICE MODAL
      ========================= */}

      {editService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-[#245747] mb-6">
              Edit Service
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block font-medium mb-2">Service Title</label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Description</label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Location</label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Price</label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0.01"
                  step="0.01"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-[#4EB348]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-7">
              <button
                type="button"
                onClick={handleCancelEdit}
                disabled={isUpdating}
                className="px-5 py-2.5 rounded-lg bg-[#F7F5EF] text-[#245747] hover:bg-[#E5EDE7] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isUpdating}
                className="px-5 py-2.5 rounded-lg bg-[#4EB348] text-white hover:bg-green-700 disabled:opacity-50"
              >
                {isUpdating ? "Updating..." : "Update Service"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE SERVICE MODAL */}
      {showDeleteModal && (
        <DeleteModal
          onCancel={handleCancelDelete}
          onDelete={handleConfirmDelete}
        />
      )}

      {/* DELETE LOADING INDICATOR */}
      {isDeleting && (
        <div className="fixed bottom-5 right-5 bg-[#245747] text-white px-5 py-3 rounded-lg shadow-lg">
          Deleting service...
        </div>
      )}
    </div>
  );
}

export default VendorServices;
