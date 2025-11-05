const { pool } = require("../config/db.postgres");

class Book {
  // récupérer les livres
  static async findAll() {
    const result = await pool.query(
      "SELECT id, title, author, available, created_at FROM books ORDER BY id"
    );
    return result.rows;
  }

  // récupérer livre par ID
  static async findById(id) {
    const result = await pool.query(
      "SELECT id, title, author, available, created_at FROM books WHERE id = $1",
      [id]
    );
    return result.rows[0] || null;
  }

  // créer livre
  static async create({ title, author, available = true }) {
    const result = await pool.query(
      "INSERT INTO books (title, author, available) VALUES ($1, $2, $3) RETURNING *",
      [title, author, available]
    );
    return result.rows[0];
  }

  // màj livre
  static async update(id, { title, author, available }) {
    const fields = [];
    const values = [];
    let index = 1;

    if (title !== undefined) {
      fields.push(`title = $${index++}`);
      values.push(title);
    }
    if (author !== undefined) {
      fields.push(`author = $${index++}`);
      values.push(author);
    }
    if (available !== undefined) {
      fields.push(`available = $${index++}`);
      values.push(available);
    }

    if (fields.length === 0) return null;

    values.push(id);
    const result = await pool.query(
      `UPDATE books SET ${fields.join(", ")} WHERE id = $${index} RETURNING *`,
      values
    );
    return result.rows[0] || null;
  }

  // supp livre
  static async delete(id) {
    const result = await pool.query(
      "DELETE FROM books WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = Book;
