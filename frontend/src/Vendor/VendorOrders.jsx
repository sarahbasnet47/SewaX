import {
  useGetMyVendorOrdersQuery,
  useUpdateVendorOrderStatusMutation,
} from "../../redux/features/orderslice";

function VendorOrders() {
  const { data, isLoading, isError, error, refetch } =
    useGetMyVendorOrdersQuery();

  const [updateOrderStatus, { isLoading: isUpdating }] =
    useUpdateVendorOrderStatusMutation();

  const orders = data?.orders || [];

  // Update order status
  const handleStatusUpdate = async (id, status) => {
    try {
      await updateOrderStatus({ id, status }).unwrap();

      alert(`Order ${status.replace("_", " ")} successfully!`);

      refetch();
    } catch (error) {
      console.log("Status update error:", error);

      alert(error?.data?.message || "Unable to update order");
    }
  };

  // Status badge colors
  const getStatusStyle = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";

      case "accepted":
        return "bg-blue-100 text-blue-800";

      case "in_progress":
        return "bg-purple-100 text-purple-800";

      case "completed":
        return "bg-green-100 text-green-800";

      case "cancelled":
        return "bg-red-100 text-red-800";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5EF]">
        <p className="text-lg font-semibold text-[#245747]">
          Loading your orders...
        </p>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="min-h-screen bg-[#F7F5EF] p-6">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-red-600">
            Failed to load orders
          </h2>

          <p className="mt-2 text-gray-600">
            {error?.data?.message || "Something went wrong."}
          </p>

          <button
            onClick={refetch}
            className="mt-5 rounded-lg bg-[#245747] px-5 py-2 text-white hover:bg-[#4EB348]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#245747]">
              Customer Orders
            </h1>

            <p className="mt-2 text-gray-600">
              Manage orders received for your services.
            </p>
          </div>

          <button
            onClick={refetch}
            className="rounded-lg bg-[#245747] px-5 py-2 font-medium text-white transition hover:bg-[#4EB348]"
          >
            Refresh Orders
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {/* Total */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Orders</p>

            <h2 className="mt-2 text-3xl font-bold text-[#245747]">
              {orders.length}
            </h2>
          </div>

          {/* Pending */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending</p>

            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {orders.filter((o) => o.status === "pending").length}
            </h2>
          </div>

          {/* Accepted */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Accepted</p>

            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {orders.filter((o) => o.status === "accepted").length}
            </h2>
          </div>

          {/* In Progress */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">In Progress</p>

            <h2 className="mt-2 text-3xl font-bold text-purple-600">
              {orders.filter((o) => o.status === "in_progress").length}
            </h2>
          </div>

          {/* Completed */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Completed</p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {orders.filter((o) => o.status === "completed").length}
            </h2>
          </div>
        </div>

        {/* Orders Table */}
        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-[#245747]">
              No orders yet
            </h2>

            <p className="mt-2 text-gray-500">
              Customer orders will appear here when someone books your service.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="w-full min-w-275 text-left">
              <thead className="bg-[#E5EDE7] text-[#245747]">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Total Price</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-gray-100 transition hover:bg-gray-50"
                  >
                    {/* Order ID */}
                    <td className="p-4 font-semibold text-[#245747]">
                      #{order.id}
                    </td>

                    {/* Customer */}
                    <td className="p-4">{order.username || "Unknown"}</td>

                    {/* Service */}
                    <td className="p-4">
                      {order.service_title || "Unknown service"}
                    </td>

                    {/* Quantity */}
                    <td className="p-4">{order.quantity}</td>

                    {/* Total Price */}
                    <td className="p-4 font-semibold">
                      Rs. {Number(order.total_price).toLocaleString()}
                    </td>

                    {/* Location */}
                    <td className="p-4">{order.location || "Not provided"}</td>

                    {/* Status */}
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium capitalize ${getStatusStyle(
                          order.status,
                        )}`}
                      >
                        {order.status?.replace("_", " ") || "pending"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      {order.status === "pending" && (
                        <div className="flex flex-wrap gap-2">
                          <button
                            disabled={isUpdating}
                            onClick={() =>
                              handleStatusUpdate(order.id, "accepted")
                            }
                            className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700 disabled:opacity-50"
                          >
                            Accept
                          </button>

                          <button
                            disabled={isUpdating}
                            onClick={() =>
                              handleStatusUpdate(order.id, "cancelled")
                            }
                            className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                      {order.status === "accepted" && (
                        <button
                          disabled={isUpdating}
                          onClick={() =>
                            handleStatusUpdate(order.id, "in_progress")
                          }
                          className="rounded-lg bg-purple-600 px-3 py-2 text-sm text-white hover:bg-purple-700 disabled:opacity-50"
                        >
                          Start Work
                        </button>
                      )}

                      {order.status === "in_progress" && (
                        <button
                          disabled={isUpdating}
                          onClick={() =>
                            handleStatusUpdate(order.id, "completed")
                          }
                          className="rounded-lg bg-[#245747] px-3 py-2 text-sm text-white hover:bg-[#4EB348] disabled:opacity-50"
                        >
                          Complete
                        </button>
                      )}

                      {(order.status === "completed" ||
                        order.status === "cancelled") && (
                        <span className="text-sm text-gray-500">
                          No actions available
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default VendorOrders;
