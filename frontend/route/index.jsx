import { createBrowserRouter } from "react-router-dom";
import { PrivateRoutes, VendorRoutes } from "./Privateroute";
import { PublicRoutes } from "./Publicroute";


const router = createBrowserRouter([PublicRoutes, PrivateRoutes,VendorRoutes]);
export default router;
