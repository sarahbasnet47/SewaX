import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaSearch,
  FaUser,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaUserCircle,
  FaChevronDown,
  FaClipboardList,
} from "react-icons/fa";
import { useState } from "react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Vendors", path: "/vendor" },
  { name: "Vendor Services", path: "/vendor-services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  };

  const user = getUser();

  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    closeMenus();
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  const navClass = (path) =>
    `whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300 ${
      isActive(path)
        ? "bg-[#245747] text-white shadow-md shadow-[#245747]/20"
        : "text-gray-600 hover:bg-[#E5EDE7] hover:text-[#245747]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7E2D7] bg-[#F7F5EF]/95 shadow-sm backdrop-blur-xl">
      {/* TOP ACCENT */}
      <div className="h-1 bg-linear-to-r from-[#245747] via-[#4EB348] to-[#FACC09]" />

      <div className="mx-auto max-w-362.5 px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-22 items-center justify-between gap-4">
          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenus}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#245747] text-white shadow-lg shadow-[#245747]/20 transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
              <span className="text-2xl font-black">S</span>
            </div>

            <div>
              <h1 className="text-[28px] font-black leading-none tracking-tight text-[#245747]">
                SEW<span className="text-[#4EB348]">AX</span>
              </h1>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[2px] text-gray-400">
                Services Made Simple
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-1 rounded-2xl border border-[#E7E2D7] bg-white p-1.5 shadow-sm lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={navClass(link.path)}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* RIGHT SECTION */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              aria-label="Search"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E2D7] bg-white text-[#245747] transition hover:border-[#4EB348] hover:bg-[#E5EDE7]"
            >
              <FaSearch />
            </button>

            {!user ? (
              <>
                {/* LOGIN */}
                <Link
                  to="/login"
                  className="flex items-center gap-2 rounded-xl border border-[#245747] px-4 py-3 text-sm font-bold text-[#245747] transition hover:bg-[#E5EDE7]"
                >
                  <FaUser />
                  Login
                </Link>

                {/* REGISTER */}
                <Link
                  to="/register"
                  className="flex items-center gap-2 rounded-xl bg-[#245747] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#194334] hover:shadow-lg"
                >
                  Get Started
                  <span className="text-[#FACC09]">→</span>
                </Link>
              </>
            ) : (
              <>
                {/* MY ORDERS */}
                {user.role === "user" && (
                  <Link
                    to="/my-orders"
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-[#245747] transition hover:bg-[#E5EDE7]"
                  >
                    <FaClipboardList />
                    My Orders
                  </Link>
                )}

                {/* PROFILE */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setProfileOpen(!profileOpen)}
                    aria-expanded={profileOpen}
                    className={`flex items-center gap-2 rounded-2xl border p-2 pr-3 transition ${
                      profileOpen
                        ? "border-[#4EB348] bg-[#E5EDE7]"
                        : "border-[#E7E2D7] bg-white hover:border-[#4EB348]"
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EDE7]">
                      <FaUserCircle className="text-2xl text-[#245747]" />
                    </div>

                    <div className="max-w-24 text-left">
                      <p className="truncate text-sm font-bold text-[#245747]">
                        {user.username || user.name || user.email || "Account"}
                      </p>
                      <p className="text-[10px] font-semibold capitalize text-gray-400">
                        {user.role}
                      </p>
                    </div>

                    <FaChevronDown
                      className={`text-xs text-[#245747] transition-transform ${
                        profileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-[#E7E2D7] bg-white shadow-xl">
                      <div className="bg-[#E5EDE7] p-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white">
                            <FaUserCircle className="text-3xl text-[#245747]" />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-bold text-[#245747]">
                              {user.username || user.name || "User"}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {user.email || ""}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-2">
                        <Link
                          to="/profile"
                          onClick={closeMenus}
                          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-[#E5EDE7] hover:text-[#245747]"
                        >
                          <FaUserCircle className="text-lg" />
                          My Profile
                        </Link>

                        <div className="my-1 border-t border-gray-100" />

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          <FaSignOutAlt className="text-lg" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E2D7] bg-white text-xl text-[#245747] transition hover:bg-[#E5EDE7] md:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="border-t border-[#E7E2D7] py-5 md:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenus}
                  className={navClass(link.path)}
                >
                  {link.name}
                </Link>
              ))}

              <div className="my-3 border-t border-[#E7E2D7]" />

              {!user ? (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenus}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#245747] py-3 font-bold text-[#245747] transition hover:bg-[#E5EDE7]"
                  >
                    <FaUser />
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenus}
                    className="rounded-xl bg-[#245747] py-3 text-center font-bold text-white transition hover:bg-[#194334]"
                  >
                    Get Started →
                  </Link>
                </>
              ) : (
                <>
                  {user.role === "user" && (
                    <Link
                      to="/my-orders"
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold text-[#245747] hover:bg-[#E5EDE7]"
                    >
                      <FaClipboardList />
                      My Orders
                    </Link>
                  )}

                  <div className="my-2 flex items-center gap-3 rounded-2xl bg-[#E5EDE7] p-4">
                    <FaUserCircle className="text-3xl text-[#245747]" />
                    <div className="min-w-0">
                      <p className="truncate font-bold text-[#245747]">
                        {user.username || user.name || "User"}
                      </p>
                      <p className="truncate text-sm text-gray-500">
                        {user.email || ""}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/profile"
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold text-[#245747] hover:bg-[#E5EDE7]"
                  >
                    <FaUserCircle />
                    My Profile
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-left font-semibold text-red-600 hover:bg-red-50"
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
