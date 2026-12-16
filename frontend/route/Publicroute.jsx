import Publiclayout from "../layout/Publiclayout";
import CreateOrder from "../order details/createorder";
import About from "../src/Components/About";
import Contact from "../src/Components/Contact";
import CustomerOrderHistory from "../src/Components/CustomerOrderHistory";
import Hero from "../src/Components/Hero";
import Login from "../src/Components/Login";
import Qna from "../src/Components/Qna";
import Register from "../src/Components/Register";
import ServiceDetails from "../src/Components/Servicedetails";
import Services from "../src/Components/Services";
import UserPosts from "../src/Components/Userpost";
import Vendor from "../src/Components/Vendor";
import VendorDetails from "../src/Components/Vendordetails";
import VendorServiceList from "../src/Components/VendorServicesList";
import Profile from "../src/Profile";
import VendorOrders from "../src/Vendor/VendorOrders";
import VendorServices from "../src/Vendor/VendorServices";
import Guard from "./guard";

const Landing = () => {
  return (
    <div>
      <Hero />
      <Qna />
    </div>
  );
};
export const PublicRoutes = {
  element: <Publiclayout />,
  children: [
    {
      path: "/",
      element: <Guard allowedRoles={["admin", "vendor", "user"]} />,
      children: [
        {
          index: true,
          element: <Landing />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },

    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/services",
      element: <Services />,
    },
    {
      path: "/vendor",
      element: <Vendor />,
    },
    {
      path: "/services/:slug",
      element: <ServiceDetails />,
    },
    {
      path: "/vendor/:id",
      element: <VendorDetails />,
    },
    {
      path: "/vendor-services",
      element: <VendorServiceList />,
    },
    {
      path: "/about",
      element: <About />,
    },
    {
      path: "/post",
      element: <UserPosts />,
    },
    {
      path: "/posts",
      element: <UserPosts />,
    },
    {
      path: "/contact",
      element: <Contact />,
    },
    {
    path:"/profile", element:<Profile/>,
    },
    {
      path: "/create-order/:slug",
      element: <Guard allowedRoles={["user"]} />,
      children: [
        {
          index: true,
          element: <CreateOrder />,
        },
      ],
    },
    {
      path: "/my-orders",
      element: <Guard allowedRoles={["user"]} />,
      children: [
        {
          index: true,
          element: <CustomerOrderHistory />,
        },
      ],
    },
  ],
};
