const pool = require("../models/db");

exports.getItems = async (req, res) => {
  const result = await pool.query("SELECT * FROM items WHERE user_id = $1", [
    req.user.userId,
  ]);
  res.json(result.rows);
};

exports.createItem = async (req, res) => {
  const { title, description } = req.body;
  await pool.query(
    "INSERT INTO items (title, description, user_id) VALUES ($1, $2, $3)",
    [title, description, req.user.userId]
  );
  res.status(201).json({ message: "Item created" });
};

exports.updateItem = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  await pool.query(
    "INSERT INTO items (title, description, user_id) VALUES ($1, $2, $3)",
    [title, description, req.user.userId]
  );
  res.json({ message: "Item updated" });
};

exports.deleteItem = async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM items WHERE id = $1 AND user_id = $2", [
    id,
    req.user.userId,
  ]);
  res.json({ message: "Item deleted" });
};
