import express from "express";

import {
  createVendor,
  deletevendor,
  getvendor,
  getvendorbyid,
  getvendorbyslug,
  updatevendor,
} from "../controllers/Vendorcontroller.js";
import { islogin } from "../middleware/islogin.js";
import { isAdmin } from "../middleware/isAdmin.js";



const vendorRouter = express.Router();

// ADMIN ONLY ROUTES

// Create vendor
vendorRouter.post("/", islogin, isAdmin, createVendor);

// Update vendor
vendorRouter.put("/update/:id", islogin, isAdmin, updatevendor);

// Delete vendor
vendorRouter.delete("/delete/:id", islogin, isAdmin, deletevendor);

// PUBLIC ROUTES

// Get all vendors
vendorRouter.get("/get", getvendor);

// Get vendor by ID
vendorRouter.get("/get/:id", getvendorbyid);

// Get vendor by slug
vendorRouter.get("/getbyslug/:slug", getvendorbyslug);

export default vendorRouter;
