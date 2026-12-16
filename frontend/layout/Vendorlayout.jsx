import { Outlet } from "react-router-dom";
import VendorSidebar from "../src/Vendor/VendorSidebar";

const VendorLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Vendor Sidebar */}
      <VendorSidebar />

      {/* Vendor Pages */}
      <main className="min-w-0 flex-1 overflow-y-auto bg-[#F7F5EF]">
        <Outlet />
      </main>
    </div>
  );
};

export default VendorLayout;
