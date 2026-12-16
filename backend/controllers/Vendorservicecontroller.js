import {
  createvendorserviceservices,
  deletevendorserviceservcies,
  getmyvendorserviceservices,
  getvendorservicebyidservices,
  getvendorservicebyslugservices,
  getvendorserviceservices,
  updatevendorserviceservices,
} from "../services/Vendorserviceservices.js";
import { generateSlug } from "../utils/sluggenerator.js";

export const createvendorservice = async (req, res) => {
  try {
    if (req.user.role !== "vendor") {
      return res.status(403).json({
        message: "Only vendors can create services",
      });
    }

    const { title, description, location, price } = req.body || {};

    if (
      !title?.trim() ||
      !description?.trim() ||
      !location?.trim() ||
      price === undefined ||
      price === null ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      return res.status(400).json({
        message: "Please provide valid service details",
      });
    }

    const user_id = Number(req.user.id);
    const slug = generateSlug(title);

    const result = await createvendorserviceservices(
      user_id,
      slug,
      title,
      description,
      location,
      Number(price),
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Vendor account not found",
      });
    }

    return res.status(201).json({
      message: "Vendor service created successfully",
    });
  } catch (error) {
    console.error("CREATE VENDOR SERVICE ERROR:", error);

    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
      code: error.code,
    });
  }
};

//deletevendorservices

export const deletevendorservice = async (req, res) => {
  try {
    if (req.user.role !== "vendor") {
      return res.status(403).json({
        message: "Only vendors can delete services",
      });
    }

    const id = Number(req.params.id);
    const user_id = Number(req.user.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid service ID",
      });
    }

    const result = await deletevendorserviceservcies(id, user_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Service not found or you do not own this service",
      });
    }

    return res.status(200).json({
      message: "Vendor service deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

//updatevendorservice

export const updatevendorservice = async (req, res) => {
  try {
    if (req.user.role !== "vendor") {
      return res.status(403).json({
        message: "Only vendors can update services",
      });
    }

    const id = Number(req.params.id);
    const { title, description, location, price } = req.body || {};

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid service ID",
      });
    }

    if (
      !title?.trim() ||
      !description?.trim() ||
      !location?.trim() ||
      price === undefined ||
      price === null ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      return res.status(400).json({
        message: "Please provide valid service details",
      });
    }

    const user_id = Number(req.user.id);
    const slug = generateSlug(title);

    const result = await updatevendorserviceservices(
      user_id,
      slug,
      title,
      description,
      location,
      Number(price),
      id,
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Service not found or no changes made",
      });
    }

    return res.status(200).json({
      message: "Vendor service updated successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

//getvendorservice3byid,getmyvendorservice,getvendorservice
export const getvendorservicebyid = async (req, res) => {
  try {
    const vendorserviceid = Number(req.params.id);
    const result = await getvendorservicebyidservices(vendorserviceid);
    if (result.length === 0) {
      return res.status(404).json({ message: "vendor service not found" });
    }
    return res.status(200).json({
      message: "vendor services fetched successfully",
      vendorservice: result[0],
    });
  } catch (error) {
    return res.status(500).json({ message: "something went wrong" });
  }
};

export const getvendorservicebyslug = async (req, res) => {
  try {
    const { slug } = req.params;

    console.log("Slug received:", slug);

    const result = await getvendorservicebyslugservices(slug);

    console.log("Database result:", result);

    if (result.length === 0) {
      return res.status(404).json({
        message: "Vendor service not found",
      });
    }

    return res.status(200).json({
      message: "Vendor services fetched successfully",
      vendorservice: result[0],
    });
  } catch (error) {
    console.log("Error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const getvendorservice = async (req, res) => {
  try {
    const result = await getvendorserviceservices();

    if (result.length === 0) {
      return res.status(200).json({
        message: "No vendor services found",
        vendorservices: [],
      });
    }

    res.status(200).json({
      message: "Vendor services fetched successfully",
      vendorservices: result,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
export const getmyvendorservice = async (req, res) => {
  try {
    console.log("Logged in user:", req.user);
    console.log("User ID:", req.user.id);
    console.log("Role:", req.user.role);

    const user_id = Number(req.user.id);

    const result = await getmyvendorserviceservices(user_id);
    console.log("Services found:", result);

    return res.status(200).json({
      message: "My vendor services fetched successfully",
      vendorservices: result,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
