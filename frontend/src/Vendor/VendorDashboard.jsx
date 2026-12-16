import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaShoppingBag,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

const VendorDashboard = () => {
  const cards = [
    {
      title: "My Services",
      description: "Manage the services you provide.",
      icon: <FaBriefcase />,
      path: "/vendor/services",
    },
    {
      title: "Customer Orders",
      description: "View and manage customer bookings.",
      icon: <FaShoppingBag />,
      path: "/vendor/orders",
    },
    {
      title: "Pending Orders",
      description: "Review orders waiting for your response.",
      icon: <FaClock />,
      path: "/vendor/orders",
    },
    {
      title: "Completed Orders",
      description: "View your completed bookings.",
      icon: <FaCheckCircle />,
      path: "/vendor/orders",
    },
  ];

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#245747]">Vendor Dashboard</h1>

        <p className="mt-2 text-gray-600">
          Welcome to your SEWAX vendor panel. Manage your services and customer
          orders here.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.path}
            className="rounded-xl border border-[#E7E2D7] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#E5EDE7] text-xl text-[#245747]">
              {card.icon}
            </div>

            <h2 className="text-xl font-bold text-[#245747]">{card.title}</h2>

            <p className="mt-2 text-sm text-gray-500">{card.description}</p>

            <p className="mt-4 font-semibold text-[#4EB348]">View details →</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default VendorDashboard;
