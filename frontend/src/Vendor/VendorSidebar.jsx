import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBriefcase,
  FaShoppingBag,
  FaSignOutAlt,
} from "react-icons/fa";

const VendorSidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/vendor/dashboard",
      icon: <FaHome />,
    },
    {
      name: "My Services",
      path: "/vendor/services",
      icon: <FaBriefcase />,
    },
    {
      name: "Orders",
      path: "/vendor/orders",
      icon: <FaShoppingBag />,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();

    navigate("/login");
  };

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#245747] p-5 text-white">
      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold tracking-wide">SEWAX</h1>
        <p className="mt-1 text-sm text-[#E5EDE7]">Vendor Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/vendor/dashboard"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-[#4EB348] text-white shadow-md"
                  : "text-gray-200 hover:bg-white/10"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout at Bottom */}
      <div className="mt-auto border-t border-white/20 pt-5">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-200 transition hover:bg-red-500 hover:text-white"
        >
          <FaSignOutAlt className="text-lg" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default VendorSidebar;
