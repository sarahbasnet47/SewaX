import db from "../config/db.js";

// CREATE ORDER
export const createorderservice = async (
  user_id,
  vendor_service_id,
  quantity,
  location,
) => {
  const query = `
    INSERT INTO orders
    (
      user_id,
      vendor_id,
      vendor_service_id,
      quantity,
      price,
      total_price,
      location
    )
    SELECT
      ?,
      vsp.vendor_id,
      vsp.id,
      ?,
      vsp.price,
      (vsp.price * ?),
      ?
    FROM vendor_service_posts AS vsp
    WHERE vsp.id = ?
      AND vsp.status = 'active'
  `;

  const [result] = await db.execute(query, [
    user_id,
    quantity,
    quantity,
    location,
    vendor_service_id,
  ]);

  return result;
};

// GET ALL ORDERS (ADMIN)
export const getallorderservice = async () => {
  const query = `
    SELECT
      o.id,
      o.user_id,
      o.vendor_id,
      o.vendor_service_id,
      o.quantity,
      o.price,
      o.total_price,
      o.location,
      o.status,
      o.created_at,
      o.updated_at,
      u.username,
      v.name AS vendor_name,
      vsp.title AS service_title
    FROM orders AS o
    JOIN users AS u ON o.user_id = u.id
    JOIN vendors AS v ON o.vendor_id = v.id
    JOIN vendor_service_posts AS vsp
      ON o.vendor_service_id = vsp.id
    ORDER BY o.id DESC
  `;

  const [result] = await db.execute(query);

  return result;
};

// GET ORDER BY ID
export const getorderbyidservice = async (id) => {
  const query = `
    SELECT
      o.*,
      u.username,
      v.name AS vendor_name,
      vsp.title AS service_title
    FROM orders AS o
    JOIN users AS u ON o.user_id = u.id
    JOIN vendors AS v ON o.vendor_id = v.id
    JOIN vendor_service_posts AS vsp
      ON o.vendor_service_id = vsp.id
    WHERE o.id = ?
  `;

  const [result] = await db.execute(query, [id]);

  return result;
};

// UPDATE ORDER (ADMIN)

// UPDATE ORDER (ADMIN)
export const updateorderservice = async (
  vendor_service_id,
  quantity,
  location,
  status,
  id,
) => {
  const query = `
    UPDATE orders AS o
    INNER JOIN vendor_service_posts AS vsp
      ON vsp.id = ?
    SET
      o.vendor_id = vsp.vendor_id,
      o.vendor_service_id = vsp.id,
      o.quantity = ?,
      o.price = vsp.price,
      o.total_price = (vsp.price * ?),
      o.location = ?,
      o.status = ?
    WHERE o.id = ?
      AND vsp.status = 'active'
  `;

  const [result] = await db.execute(query, [
    vendor_service_id,
    quantity,
    quantity,
    location,
    status,
    id,
  ]);

  return result;
};

// DELETE ORDER (ADMIN)
export const deleteorderservice = async (id) => {
  const query = `
    DELETE FROM orders
    WHERE id = ?
  `;

  const [result] = await db.execute(query, [id]);

  return result;
};

// GET ORDERS FOR LOGGED-IN VENDOR
export const getmyvendororderservice = async (user_id) => {
  const query = `
    SELECT
      o.id,
      o.user_id,
      o.vendor_id,
      o.vendor_service_id,
      o.quantity,
      o.price,
      o.total_price,
      o.location,
      o.status,
      o.created_at,
      u.username,
      v.name AS vendor_name,
      vsp.title AS service_title
    FROM orders AS o
    JOIN users AS u ON o.user_id = u.id
    JOIN vendors AS v ON o.vendor_id = v.id
    JOIN vendor_service_posts AS vsp
      ON o.vendor_service_id = vsp.id
    WHERE v.user_id = ?
    ORDER BY o.id DESC
  `;

  const [result] = await db.execute(query, [user_id]);

  return result;
};

// GET SERVICE DETAILS FOR ORDER
export const getvendorservicefororderservice = async (id) => {
  const query = `
    SELECT
      id,
      vendor_id,
      price
    FROM vendor_service_posts
    WHERE id = ?
      AND status = 'active'
  `;

  const [result] = await db.execute(query, [id]);

  return result;
};

// GET ORDERS PLACED BY A PARTICULAR CUSTOMER
export const getmyorderservice = async (user_id) => {
  const query = `
    SELECT
      o.id,
      o.user_id,
      o.vendor_id,
      o.vendor_service_id,
      o.quantity,
      o.price,
      o.total_price,
      o.location,
      o.status,
      o.created_at,
      v.name AS vendor_name,
      vsp.title AS service_title
    FROM orders AS o
    JOIN vendors AS v ON o.vendor_id = v.id
    JOIN vendor_service_posts AS vsp
      ON o.vendor_service_id = vsp.id
    WHERE o.user_id = ?
    ORDER BY o.id DESC
  `;

  const [result] = await db.execute(query, [user_id]);

  return result;
};

// UPDATE ORDER STATUS BY VENDOR
export const updatevendororderstatusservice = async (
  order_id,
  user_id,
  new_status,
  current_status,
) => {
  const query = `
    UPDATE orders AS o
    INNER JOIN vendors AS v
      ON o.vendor_id = v.id
    SET o.status = ?
    WHERE o.id = ?
      AND v.user_id = ?
      AND o.status = ?
  `;

  const [result] = await db.execute(query, [
    new_status,
    order_id,
    user_id,
    current_status,
  ]);

  return result;
};
