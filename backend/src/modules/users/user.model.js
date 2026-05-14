// User model
class User {
  static async findByEmail(email, db) {
    const query = `SELECT * FROM users WHERE email = ?`;
    return new Promise((resolve, reject) => {
      db.query(query, [email], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  }

  static async findById(id, db) {
    const query = `SELECT id, email, firstName, lastName, role, preferredLanguage, createdAt FROM users WHERE id = ?`;
    return new Promise((resolve, reject) => {
      db.query(query, [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  }

  static async updateProfile(id, data, db) {
    const { firstName, lastName, preferredLanguage } = data;
    const query = `
      UPDATE users SET firstName = ?, lastName = ?, preferredLanguage = ?, updatedAt = NOW()
      WHERE id = ?
    `;
    return new Promise((resolve, reject) => {
      db.query(query, [firstName, lastName, preferredLanguage, id], (err) => {
        if (err) reject(err);
        resolve({ id, ...data });
      });
    });
  }
}

module.exports = User;
