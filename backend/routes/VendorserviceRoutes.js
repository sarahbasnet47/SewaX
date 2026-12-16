import express from "express";

import {
  createvendorservice,
  deletevendorservice,
  getmyvendorservice,
  getvendorservice,
  getvendorservicebyid,
  getvendorservicebyslug,
  updatevendorservice,
} from "../controllers/Vendorservicecontroller.js";

import { islogin, isVendor } from "../middleware/islogin.js";

const VendorserviceRouter = express.Router();

// VENDOR ONLY ROUTES

VendorserviceRouter.post("/", islogin, isVendor, createvendorservice);

VendorserviceRouter.delete(
  "/delete/:id",
  islogin,
  isVendor,
  deletevendorservice,
);

VendorserviceRouter.put("/update/:id", islogin, isVendor, updatevendorservice);

VendorserviceRouter.get("/getmyvendor", islogin, isVendor, getmyvendorservice);

// PUBLIC ROUTES

VendorserviceRouter.get("/getservice/id/:id", getvendorservicebyid);

VendorserviceRouter.get("/getservice/slug/:slug", getvendorservicebyslug);

VendorserviceRouter.get("/getall", getvendorservice);

export default VendorserviceRouter;
