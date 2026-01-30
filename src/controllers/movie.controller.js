const db = require("../config/db");

exports.getMovies = async (req, res) => {
  try {
    const { search, genre, year, sort, order } = req.query;

    let query = "SELECT * FROM movies WHERE 1=1";
    const values = [];

    if (search) {
      query += " AND title LIKE ?";
      values.push(`%${search}%`);
    }

    if (genre) {
      query += " AND genre = ?";
      values.push(genre);
    }

    if (year) {
      query += " AND year = ?";
      values.push(year);
    }

    if (sort) {
      const allowedSort = ["title", "year", "created_at"];
      const allowedOrder = ["asc", "desc"];

      if (allowedSort.includes(sort)) {
        query += ` ORDER BY ${sort} ${
          allowedOrder.includes(order?.toLowerCase()) ? order : "asc"
        }`;
      }
    }

    const [rows] = await db.query(query, values);

    res.json({
      total: rows.length,
      data: rows,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
