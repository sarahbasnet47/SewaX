import { useState } from "react";

import {
  useGetOrdersQuery,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
} from "../../redux/features/orderslice";

import {
  FaShoppingCart,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSave,
  FaMapMarkerAlt,
  FaUser,
  FaUserTie,
  FaTools,
  FaMoneyBillWave,
} from "react-icons/fa";

import DeleteModal from "../Components/shared.jsx/DeleteModal";

const AdminOrders = () => {
  // Fetch all orders
  const { data, isLoading, isError, error, refetch } = useGetOrdersQuery();

  // Update order
  const [updateOrder, { isLoading: isUpdating }] = useUpdateOrderMutation();

  // Delete order
  const [deleteOrder, { isLoading: isDeleting }] = useDeleteOrderMutation();

  // Edit modal
  const [editingOrder, setEditingOrder] = useState(null);

  // Delete modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Get orders
  const orders = Array.isArray(data) ? data : data?.orders || [];

  // Update order
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editingOrder?.id) {
      alert("Order ID is missing.");
      return;
    }

    const quantity = Number(editingOrder.quantity);
    const price = Number(editingOrder.price);

    if (!Number.isInteger(quantity) || quantity < 1) {
      alert("Quantity must be a positive whole number.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      alert("Please enter a valid price.");
      return;
    }

    try {
      await updateOrder({
        id: editingOrder.id,
        data: {
          // Preserve existing order ownership and service
          vendor_id: editingOrder.vendor_id,
          vendor_service_id: editingOrder.vendor_service_id,

          quantity,
          price,
          total_price: quantity * price,
          location: editingOrder.location.trim(),
          status: editingOrder.status,
        },
      }).unwrap();

      setEditingOrder(null);
      await refetch();

      alert("Order updated successfully.");
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      alert(err?.data?.message || "Failed to update order.");
    }
  };

  // Open delete modal
  const openDeleteModal = (order) => {
    setSelectedOrder(order);
    setShowDeleteModal(true);
  };

  // Close delete modal
  const closeDeleteModal = () => {
    if (isDeleting) return;

    setShowDeleteModal(false);
    setSelectedOrder(null);
  };

  // Delete order
  const handleDelete = async () => {
    if (!selectedOrder?.id) {
      alert("Order ID is missing.");
      return;
    }

    try {
      await deleteOrder(selectedOrder.id).unwrap();

      setShowDeleteModal(false);
      setSelectedOrder(null);

      if (editingOrder?.id === selectedOrder.id) {
        setEditingOrder(null);
      }

      await refetch();

      alert("Order deleted successfully.");
    } catch (err) {
      console.error("DELETE ERROR:", err);
      alert(err?.data?.message || "Failed to delete order.");
    }
  };

  // Status colors
  const getStatusClass = (status) => {
    switch (status) {
      case "completed":
        return "bg-[#E5EDE7] text-[#245747]";

      case "pending":
        return "bg-[#F4E8D5] text-[#91672D]";

      case "rejected":
        return "bg-[#F6E5DE] text-[#B45F43]";

      case "accepted":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // Loading
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#E5EDE7] border-t-[#245747]" />

          <p className="font-semibold text-[#245747]">Loading orders...</p>
        </div>
      </div>
    );
  }

  // Error
  if (isError) {
    return (
      <div className="min-h-screen bg-[#F7F5EF] p-6">
        <div className="rounded-2xl border border-[#E7E2D7] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#B45F43]">
            {error?.data?.message || "Failed to load orders."}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please check your API endpoint and backend server.
          </p>

          <button
            type="button"
            onClick={refetch}
            className="mt-5 rounded-lg bg-[#245747] px-5 py-2.5 font-semibold text-white hover:bg-[#193F34]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Summary counts
  const pendingOrders = orders.filter(
    (order) => order.status === "pending",
  ).length;

  const acceptedOrders = orders.filter(
    (order) => order.status === "accepted",
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "completed",
  ).length;

  const rejectedOrders = orders.filter(
    (order) => order.status === "rejected",
  ).length;

  return (
    <div className="min-h-screen bg-[#F7F5EF] p-4 text-[#343830] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-xl bg-[#245747] p-3 text-white">
              <FaShoppingCart size={22} />
            </div>

            <h1 className="text-2xl font-bold text-[#245747] sm:text-3xl">
              Admin Orders
            </h1>
          </div>

          <p className="text-sm text-gray-500">
            View and manage orders placed through SEWAX.
          </p>
        </div>

        <div className="rounded-xl border border-[#E7E2D7] bg-white px-5 py-3 shadow-sm">
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="text-2xl font-bold text-[#245747]">{orders.length}</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-2xl border border-[#E7E2D7] bg-white p-5 shadow-sm">
          <FaShoppingCart className="mb-3 text-2xl text-[#245747]" />
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="mt-1 text-2xl font-bold text-[#245747]">
            {orders.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E2D7] bg-white p-5 shadow-sm">
          <FaTools className="mb-3 text-2xl text-yellow-600" />
          <p className="text-sm text-gray-500">Pending</p>
          <p className="mt-1 text-2xl font-bold text-yellow-600">
            {pendingOrders}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E2D7] bg-white p-5 shadow-sm">
          <FaUserTie className="mb-3 text-2xl text-blue-600" />
          <p className="text-sm text-gray-500">Accepted</p>
          <p className="mt-1 text-2xl font-bold text-blue-600">
            {acceptedOrders}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E2D7] bg-white p-5 shadow-sm">
          <FaMoneyBillWave className="mb-3 text-2xl text-green-700" />
          <p className="text-sm text-gray-500">Completed</p>
          <p className="mt-1 text-2xl font-bold text-green-700">
            {completedOrders}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E2D7] bg-white p-5 shadow-sm">
          <FaTimes className="mb-3 text-2xl text-red-600" />
          <p className="text-sm text-gray-500">Rejected</p>
          <p className="mt-1 text-2xl font-bold text-red-600">
            {rejectedOrders}
          </p>
        </div>
      </div>

      {/* Orders table */}
      <div className="overflow-hidden rounded-2xl border border-[#E7E2D7] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#E7E2D7] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[#245747]">All Orders</h2>

            <p className="mt-1 text-sm text-gray-500">
              Review order details, status, and pricing.
            </p>
          </div>

          <button
            type="button"
            onClick={refetch}
            className="self-start rounded-lg bg-[#E5EDE7] px-4 py-2 text-sm font-semibold text-[#245747] hover:bg-[#D1E2D5] sm:self-auto"
          >
            Refresh List
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-300 text-left">
            <thead className="bg-[#245747] text-white">
              <tr>
                <th className="px-5 py-4">Order ID</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Vendor</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Quantity</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-[#E7E2D7] hover:bg-[#F7F5EF]"
                  >
                    <td className="px-5 py-4 font-semibold">#{order.id}</td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E5EDE7] text-[#245747]">
                          <FaUser />
                        </div>
                        <span className="font-medium">
                          {order.username || "Unknown user"}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <FaUserTie className="shrink-0 text-[#245747]" />
                        {order.vendor_name || "Unknown vendor"}
                      </div>
                    </td>

                    <td className="px-5 py-4 font-medium">
                      {order.service_title || "Unknown service"}
                    </td>

                    <td className="px-5 py-4">{order.quantity ?? "—"}</td>

                    <td className="whitespace-nowrap px-5 py-4">
                      Rs. {order.price ?? "—"}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="rounded-lg bg-[#F4E8D5] px-3 py-2 font-semibold text-[#91672D]">
                        Rs. {order.total_price ?? "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="shrink-0 text-[#245747]" />
                        {order.location || "Not provided"}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusClass(
                          order.status,
                        )}`}
                      >
                        {order.status || "unknown"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingOrder({ ...order })}
                          className="flex items-center gap-2 rounded-lg bg-[#E5EDE7] px-3 py-2 text-sm font-semibold text-[#245747] hover:bg-[#D1E2D5]"
                        >
                          <FaEdit />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => openDeleteModal(order)}
                          disabled={isDeleting}
                          className="flex items-center gap-2 rounded-lg bg-[#F6E5DE] px-3 py-2 text-sm font-semibold text-[#B45F43] hover:bg-[#EFD2C6] disabled:opacity-50"
                        >
                          <FaTrash />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="px-5 py-12 text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5EDE7] text-[#245747]">
                      <FaShoppingCart size={24} />
                    </div>

                    <p className="font-semibold text-gray-700">
                      No orders found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      No order records were returned by the API.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 bg-[#FCFBF8] px-5 py-4 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Showing {orders.length} order
            {orders.length === 1 ? "" : "s"}
          </p>
          <p className="text-xs">SEWAX Admin Dashboard</p>
        </div>
      </div>

      {/* Edit order modal */}
      {editingOrder && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isUpdating) {
              setEditingOrder(null);
            }
          }}
        >
          <div className="my-auto w-full max-w-2xl rounded-2xl border border-[#E7E2D7] bg-[#F7F5EF] shadow-2xl">
            <div className="flex items-center justify-between rounded-t-2xl bg-[#245747] px-6 py-5 text-white">
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">
                  Edit Order #{editingOrder.id}
                </h2>

                <p className="mt-1 text-sm text-white/75">
                  Update quantity, price, location, and status.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                disabled={isUpdating}
                className="rounded-lg p-2 hover:bg-white/15 disabled:opacity-50"
                aria-label="Close edit form"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="p-6 sm:p-8">
              <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Quantity */}
                <div>
                  <label
                    htmlFor="order-quantity"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Quantity
                  </label>

                  <input
                    id="order-quantity"
                    type="number"
                    min="1"
                    step="1"
                    value={editingOrder.quantity ?? ""}
                    onChange={(e) =>
                      setEditingOrder({
                        ...editingOrder,
                        quantity: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-[#E7E2D7] bg-white px-4 py-3 outline-none focus:border-[#245747]"
                  />
                </div>

                {/* Price */}
                <div>
                  <label
                    htmlFor="order-price"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Price
                  </label>

                  <input
                    id="order-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={editingOrder.price ?? ""}
                    onChange={(e) =>
                      setEditingOrder({
                        ...editingOrder,
                        price: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-[#E7E2D7] bg-white px-4 py-3 outline-none focus:border-[#245747]"
                  />
                </div>

                {/* Location */}
                <div>
                  <label
                    htmlFor="order-location"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Location
                  </label>

                  <input
                    id="order-location"
                    type="text"
                    value={editingOrder.location || ""}
                    onChange={(e) =>
                      setEditingOrder({
                        ...editingOrder,
                        location: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-[#E7E2D7] bg-white px-4 py-3 outline-none focus:border-[#245747]"
                  />
                </div>

                {/* Status */}
                <div>
                  <label
                    htmlFor="order-status"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Order Status
                  </label>

                  <select
                    id="order-status"
                    value={editingOrder.status || "pending"}
                    onChange={(e) =>
                      setEditingOrder({
                        ...editingOrder,
                        status: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-[#E7E2D7] bg-white px-4 py-3 outline-none focus:border-[#245747]"
                  >
                    <option value="pending">Pending</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Total preview */}
              <div className="mb-6 rounded-lg bg-[#E5EDE7] p-4">
                <p className="text-sm text-gray-600">Updated Total Price</p>

                <p className="mt-1 text-xl font-bold text-[#245747]">
                  Rs.{" "}
                  {(
                    Number(editingOrder.quantity || 0) *
                    Number(editingOrder.price || 0)
                  ).toLocaleString()}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#E7E2D7] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  disabled={isUpdating}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#E7E2D7] bg-white px-5 py-3 font-semibold hover:bg-[#E7E2D7] disabled:opacity-50"
                >
                  <FaTimes />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#245747] px-5 py-3 font-semibold text-white hover:bg-[#193F34] disabled:opacity-50"
                >
                  <FaSave />
                  {isUpdating ? "Updating..." : "Update Order"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {showDeleteModal && selectedOrder && (
        <div className="relative z-50">
          <DeleteModal onCancel={closeDeleteModal} onDelete={handleDelete} />
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
