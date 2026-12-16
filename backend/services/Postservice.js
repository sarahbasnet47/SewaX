import db from "../config/db.js";

// CREATE POST
export const addpostservice = async (
  slug,
  user_id,
  title,
  description,
  location,
  budget,
) => {
  const query = `
    INSERT INTO service_posts
    (slug, user_id, title, description, location, budget)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const [result] = await db.execute(query, [
    slug,
    user_id,
    title,
    description,
    location,
    budget,
  ]);

  return result;
};

// GET ALL POSTS
export const getgetallservicesservice = async () => {
  const [rows] = await db.query("SELECT * FROM service_posts ORDER BY id DESC");

  return rows;
};

// GET MY POSTS
export const getmypostservices = async (userid) => {
  const query = `
    SELECT * FROM service_posts
    WHERE user_id = ?
    ORDER BY id DESC
  `;

  const [result] = await db.execute(query, [userid]);

  return result;
};

// DELETE MY POST ONLY
export const deleteallservices = async (postid, userid) => {
  const query = `
    DELETE FROM service_posts
    WHERE id = ? AND user_id = ?
  `;

  const [result] = await db.execute(query, [postid, userid]);

  return result;
};

// UPDATE MY POST ONLY
export const updatepostservices = async (
  title,
  description,
  location,
  budget,
  postid,
  userid,
) => {
  const query = `
    UPDATE service_posts
    SET title = ?, description = ?, location = ?, budget = ?
    WHERE id = ? AND user_id = ?
  `;

  const [result] = await db.execute(query, [
    title,
    description,
    location,
    budget,
    postid,
    userid,
  ]);

  return result;
};

// GET POST BY ID
export const getpostbyidservices = async (postid) => {
  const query = "SELECT * FROM service_posts WHERE id = ?";

  const [result] = await db.execute(query, [postid]);

  return result;
};

// GET POST BY SLUG
export const getpostbyslugservices = async (slug) => {
  const query = "SELECT * FROM service_posts WHERE slug = ?";

  const [result] = await db.execute(query, [slug]);

  return result;
};

// GET ALL POSTS WITH OWNER NAME
export const getallpostservice = async () => {
  const query = `
    SELECT
      sp.*,
      u.username AS owner_name
    FROM service_posts AS sp
    LEFT JOIN users AS u ON sp.user_id = u.id
    ORDER BY sp.id DESC
  `;

  const [rows] = await db.execute(query);

  return rows;
};
