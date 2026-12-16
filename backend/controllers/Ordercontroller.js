import {
  createorderservice,
  deleteorderservice,
  getallorderservice,
  getmyorderservice,
  getmyvendororderservice,
  getorderbyidservice,
  getvendorservicefororderservice,
  updateorderservice,
  updatevendororderstatusservice,
} from "../services/Orderservices.js";

// ========================================
// CREATE ORDER (CUSTOMER)
// ========================================
export const createorder = async (req, res) => {
  try {
    const user_id = Number(req.user.id);

    const { vendor_service_id, quantity, location } = req.body || {};

    const serviceId = Number(vendor_service_id);
    const orderQuantity = Number(quantity);

    // Validate input
    if (
      !Number.isInteger(serviceId) ||
      serviceId <= 0 ||
      !Number.isInteger(orderQuantity) ||
      orderQuantity <= 0 ||
      typeof location !== "string" ||
      !location.trim()
    ) {
      return res.status(400).json({
        message: "Please provide a valid service, quantity and location",
      });
    }

    // Check whether service exists and is active
    const serviceResult = await getvendorservicefororderservice(serviceId);

    if (serviceResult.length === 0) {
      return res.status(404).json({
        message: "Vendor service not found or inactive",
      });
    }

    // Create order using database price
    const result = await createorderservice(
      user_id,
      serviceId,
      orderQuantity,
      location.trim(),
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({
        message: "Service unavailable or unable to create order",
      });
    }

    // Fetch actual saved order total
    const createdOrder = await getorderbyidservice(result.insertId);

    return res.status(201).json({
      message: "Order created successfully",
      orderId: result.insertId,
      total_price: createdOrder[0].total_price,
    });
  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: "Something went wrong while creating order",
    });
  }
};

// ========================================
// GET ALL ORDERS (ADMIN)
// ========================================
export const getallorders = async (req, res) => {
  try {
    const result = await getallorderservice();

    return res.status(200).json({
      message:
        result.length === 0 ? "No orders found" : "Orders fetched successfully",
      orders: result,
    });
  } catch (error) {
    console.error("Get all orders error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

// ========================================
// GET ORDER BY ID (ADMIN)
// ========================================
export const getorderbyid = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }

    const result = await getorderbyidservice(id);

    if (result.length === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    return res.status(200).json({
      message: "Order fetched successfully",
      order: result[0],
    });
  } catch (error) {
    console.error("Get order by ID error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

// ========================================
// UPDATE ORDER (ADMIN)
// ========================================
export const updateorder = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const { vendor_service_id, quantity, location, status } = req.body || {};

    const serviceId = Number(vendor_service_id);
    const orderQuantity = Number(quantity);

    const allowedStatuses = [
      "pending",
      "accepted",
      "in_progress",
      "completed",
      "cancelled",
    ];

    // Validate input
    if (
      !Number.isInteger(id) ||
      id <= 0 ||
      !Number.isInteger(serviceId) ||
      serviceId <= 0 ||
      !Number.isInteger(orderQuantity) ||
      orderQuantity <= 0 ||
      !allowedStatuses.includes(status) ||
      typeof location !== "string" ||
      !location.trim()
    ) {
      return res.status(400).json({
        message: "Please provide valid order information",
      });
    }

    const result = await updateorderservice(
      serviceId,
      orderQuantity,
      location.trim(),
      status,
      id,
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Order not found, service inactive, or no changes made",
      });
    }

    return res.status(200).json({
      message: "Order updated successfully",
    });
  } catch (error) {
    console.error("Update order error:", error);

    return res.status(500).json({
      message: "Unable to update order",
    });
  }
};

// ========================================
// DELETE ORDER (ADMIN)
// ========================================
export const deleteorder = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }

    const result = await deleteorderservice(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    return res.status(200).json({
      message: "Order deleted successfully",
    });
  } catch (error) {
    console.error("Delete order error:", error);

    return res.status(500).json({
      message: "Something went wrong while deleting order",
    });
  }
};

// ========================================
// GET MY VENDOR ORDERS (VENDOR)
// ========================================
export const getmyvendororders = async (req, res) => {
  try {
    const user_id = Number(req.user.id);

    const result = await getmyvendororderservice(user_id);

    return res.status(200).json({
      message: "Vendor orders fetched successfully",
      orders: result,
    });
  } catch (error) {
    console.error("Get vendor orders error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

// ========================================
// GET MY CUSTOMER ORDERS (CUSTOMER)
// ========================================
export const getmyorders = async (req, res) => {
  try {
    const user_id = Number(req.user.id);

    const orders = await getmyorderservice(user_id);

    return res.status(200).json({
      message: "Customer orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("Get customer orders error:", error);

    return res.status(500).json({
      message: "Failed to fetch customer orders",
    });
  }
};

// ========================================
// UPDATE ORDER STATUS (VENDOR)
// ========================================
export const updatevendororderstatus = async (req, res) => {
  try {
    const order_id = Number(req.params.id);
    const user_id = Number(req.user.id);

    const { status } = req.body || {};

    // Validate order ID
    if (!Number.isInteger(order_id) || order_id <= 0) {
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }

    // Allowed status transitions
    const transitions = {
      accepted: "pending",
      cancelled: "pending",
      in_progress: "accepted",
      completed: "in_progress",
    };

    const current_status = transitions[status];

    if (!current_status) {
      return res.status(400).json({
        message: "Invalid status transition",
      });
    }

    // Update only the logged-in vendor's order
    const result = await updatevendororderstatusservice(
      order_id,
      user_id,
      status,
      current_status,
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({
        message:
          "Order not found, not assigned to you, or status transition is not allowed",
      });
    }

    return res.status(200).json({
      message: `Order ${status} successfully`,
    });
  } catch (error) {
    console.error("Vendor order status error:", error);

    return res.status(500).json({
      message: "Failed to update order status",
    });
  }
};
