import { FaSignOutAlt, FaTimes } from "react-icons/fa";

const LogoutModal = ({ onCancel, onLogout, isLoggingOut = false }) => {
  return (
    <div
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#E7E2D7] bg-white p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F6E5DE]">
            <FaSignOutAlt className="text-xl text-[#B45F43]" />
          </div>

          <h2 className="text-xl font-bold text-[#245747]">Confirm Logout</h2>
        </div>

        {/* Message */}
        <p className="leading-6 text-[#6B7280]">
          Are you sure you want to log out of your SEWAX account?
        </p>

        {/* Buttons */}
        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoggingOut}
            className="flex items-center gap-2 rounded-lg border border-[#E7E2D7] bg-[#F7F5EF] px-5 py-2.5 font-medium text-[#245747] transition hover:bg-[#E5EDE7] disabled:opacity-50"
          >
            <FaTimes />
            Cancel
          </button>

          <button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            className="flex items-center gap-2 rounded-lg bg-[#B45F43] px-5 py-2.5 font-medium text-white transition hover:bg-[#984B34] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FaSignOutAlt />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
