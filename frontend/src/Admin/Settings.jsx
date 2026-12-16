import { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUserCircle,
  FaSave,
  FaCog,
  FaShieldAlt,
} from "react-icons/fa";

import {
  useGetCurrentUserQuery,
  useUpdateUserMutation,
} from "../../redux/features/UserSlice";

const Settings = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
  });

  const {
    data,
    isLoading: isUserLoading,
    isError: isUserError,
  } = useGetCurrentUserQuery();

  const user = data?.user;

  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

  useEffect(() => {
    if (user) {
      setForm({
        username: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.id) {
      alert("User information not found");
      return;
    }

    try {
      await updateUser({
        id: user.id,
        data: form,
      }).unwrap();

      alert("Profile updated successfully");
    } catch (error) {
      console.log("UPDATE PROFILE ERROR:", error);
      console.log("ERROR DATA:", error?.data);

      alert("Failed to update profile");
    }
  };

  if (isUserLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#E5EDE7] border-t-[#245747]" />
          <p className="font-medium text-gray-500">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (isUserError) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-600">Failed to load profile.</p>
          <p className="mt-2 text-sm text-gray-500">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#245747]">
            <FaCog />
            Admin Dashboard
            <span className="text-gray-400">/</span>
            Settings
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#245747] sm:text-4xl">
            Account Settings
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your personal information and account details.
          </p>
        </div>

        {/* PROFILE BANNER */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-[#245747] p-6 shadow-lg sm:p-8">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative flex flex-col items-center gap-5 sm:flex-row">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white/20 bg-white/10">
              <FaUserCircle className="text-6xl text-white" />
            </div>

            <div className="text-center sm:text-left">
              <p className="mb-1 text-sm font-medium text-white/70">
                Welcome back
              </p>

              <h2 className="text-2xl font-bold text-white">
                {user?.username || "Administrator"}
              </h2>

              <p className="mt-1 text-sm text-white/70">
                {user?.email || "Admin Account"}
              </p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
                <FaShieldAlt className="text-[#FACC09]" />
                {user?.role || "Admin"} Account
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* LEFT INFORMATION CARD */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#E7E2D7] bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5EDE7] text-[#245747]">
                  <FaUser className="text-lg" />
                </div>

                <div>
                  <h3 className="font-bold text-[#245747]">Personal Profile</h3>
                  <p className="text-xs text-gray-400">Account information</p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-500">Account type</span>
                  <span className="font-semibold capitalize text-[#245747]">
                    {user?.role || "Admin"}
                  </span>
                </div>

                <div className="border-t border-gray-100" />

                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-500">Username</span>
                  <span className="max-w-32 truncate font-semibold text-gray-700">
                    {user?.username || "N/A"}
                  </span>
                </div>

                <div className="border-t border-gray-100" />

                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-500">Email</span>
                  <span className="max-w-32 truncate font-semibold text-gray-700">
                    {user?.email || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E7E2D7] bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <FaShieldAlt className="text-xl text-[#245747]" />
                <h3 className="font-bold text-[#245747]">Account Security</h3>
              </div>

              <p className="text-sm leading-6 text-gray-500">
                Keep your account information accurate and up to date. Only
                update details that belong to your account.
              </p>
            </div>
          </div>

          {/* RIGHT EDIT FORM */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-[#E7E2D7] bg-white shadow-sm">
              <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
                <h2 className="text-xl font-bold text-[#245747]">
                  Edit Profile
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Update your personal information below.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
                {/* USERNAME */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Username
                  </label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#245747]" />

                    <input
                      type="text"
                      name="username"
                      value={form.username}
                      onChange={handleChange}
                      placeholder="Enter your username"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#245747] focus:bg-white focus:ring-4 focus:ring-[#245747]/10"
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Email Address
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#245747]" />

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#245747] focus:bg-white focus:ring-4 focus:ring-[#245747]/10"
                      required
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Phone Number
                  </label>

                  <div className="relative">
                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#245747]" />

                    <input
                      type="text"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#245747] focus:bg-white focus:ring-4 focus:ring-[#245747]/10"
                      required
                    />
                  </div>
                </div>

                {/* FORM FOOTER */}
                <div className="border-t border-gray-100 pt-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-gray-400">
                      Make sure your information is correct.
                    </p>

                    <button
                      type="submit"
                      disabled={isUpdating}
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#245747] px-7 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#194334] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FaSave />
                      {isUpdating ? "Saving Changes..." : "Save Changes"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
