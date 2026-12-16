import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useCreateOrderMutation } from "../redux/features/orderslice";
import { useGetVendorServiceBySlugQuery } from "../redux/features/VendorserviceSlice";

const CreateOrder = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useGetVendorServiceBySlugQuery(slug);

  const [createOrder, { isLoading: isCreating }] = useCreateOrderMutation();

  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState("");

  const service = data?.vendorservice;
  const price = Number(service?.price || 0);
  const totalPrice = price * quantity;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!service) return;

    try {
      await createOrder({
        vendor_service_id: service.id,
        quantity: Number(quantity),
        location,
      }).unwrap();

      alert("Order placed successfully!");
      navigate("/my-orders");
    } catch (error) {
      console.log("Order error:", error);
      alert(error?.data?.message || "Unable to place order");
    }
  };

  if (isLoading) return <p>Loading service...</p>;

  if (isError || !service) {
    return <p>Unable to find this vendor service.</p>;
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] p-6">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
        <h1 className="mb-6 text-2xl font-bold text-[#245747]">
          Book a Service
        </h1>

        <h2 className="text-xl font-semibold">{service.title}</h2>

        <p className="my-3 text-gray-600">{service.description}</p>

        <p className="font-semibold">Price: Rs. {price}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label>Quantity</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full rounded-lg border p-3"
              required
            />
          </div>

          <div>
            <label>Booking Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your location"
              className="mt-1 w-full rounded-lg border p-3"
              required
            />
          </div>

          <div className="rounded-lg bg-[#E5EDE7] p-4">
            <p>Price: Rs. {price}</p>
            <p>Quantity: {quantity}</p>
            <h3 className="mt-2 text-xl font-bold text-[#245747]">
              Total: Rs. {totalPrice}
            </h3>
          </div>

          <button
            type="submit"
            disabled={isCreating}
            className="w-full rounded-lg bg-[#245747] p-3 font-semibold text-white disabled:opacity-50"
          >
            {isCreating ? "Placing Order..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateOrder;
