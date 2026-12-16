import { useGetMyCustomerOrdersQuery } from "../../redux/features/orderslice";


function CustomerOrderHistory() {
  const { data, isLoading, isError, error } = useGetMyCustomerOrdersQuery();

  const orders = data?.orders || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#245747] font-semibold">Loading your orders...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">
          {error?.data?.message || "Failed to load your orders"}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 py-10 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#245747]">My Orders</h1>
          <p className="text-gray-600 mt-2">
            View and track your booked services.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-[#245747]">
              No orders yet
            </h2>
            <p className="text-gray-500 mt-2">
              You haven't booked any services yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl shadow-sm border border-[#E5EDE7] p-6"
              >
                <div className="flex justify-between items-start gap-3 mb-4">
                  <h2 className="text-lg font-bold text-[#245747]">
                    {order.service_title}
                  </h2>

                  <span className="bg-[#E5EDE7] text-[#245747] px-3 py-1 rounded-full text-xs font-semibold capitalize">
                    {order.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    <strong>Vendor:</strong> {order.vendor_name}
                  </p>

                  <p>
                    <strong>Quantity:</strong> {order.quantity}
                  </p>

                  <p>
                    <strong>Price:</strong> Rs.{" "}
                    {Number(order.price).toLocaleString()}
                  </p>

                  <p>
                    <strong>Total:</strong> Rs.{" "}
                    {Number(order.total_price).toLocaleString()}
                  </p>

                  <p>
                    <strong>Location:</strong> {order.location}
                  </p>

                  <p>
                    <strong>Order ID:</strong> #{order.id}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomerOrderHistory;
