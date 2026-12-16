import express from "express";

import {
  createorder,
  deleteorder,
  getallorders,
  getmyorders,
  getmyvendororders,
  getorderbyid,
  updateorder,
  updatevendororderstatus,
} from "../controllers/Ordercontroller.js";

import { islogin, isAdmin, isVendor, isUser } from "../middleware/islogin.js";

const OrderRouter = express.Router();

// CUSTOMER ROUTES

// Customer creates an order
OrderRouter.post("/", islogin, isUser, createorder);

// Customer views their own orders
OrderRouter.get("/customer/my-orders", islogin, isUser, getmyorders);

// VENDOR ROUTES

// Vendor views their own orders
OrderRouter.get("/my-orders", islogin, isVendor, getmyvendororders);

// Vendor updates order status
OrderRouter.patch(
  "/vendor/status/:id",
  islogin,
  isVendor,
  updatevendororderstatus,
);

// ADMIN ROUTES

// Admin views all orders
OrderRouter.get("/get", islogin, isAdmin, getallorders);

// Admin views order by ID
OrderRouter.get("/getbyid/:id", islogin, isAdmin, getorderbyid);

// Admin updates order
OrderRouter.put("/update/:id", islogin, isAdmin, updateorder);

// Admin deletes order
OrderRouter.delete("/delete/:id", islogin, isAdmin, deleteorder);

export default OrderRouter;
