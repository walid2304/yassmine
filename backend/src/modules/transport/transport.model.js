// Transport model
class Transport {
  static getTableName() {
    return 'transport_bookings';
  }

  static getColumns() {
    return [
      'id',
      'userId',
      'pickupLocation',
      'dropoffLocation',
      'pickupTime',
      'vehicleType',
      'status',
      'estimatedPrice',
      'finalPrice',
      'driverId',
      'createdAt',
      'updatedAt',
    ];
  }

  static async create(data, db) {
    const { userId, pickupLocation, dropoffLocation, pickupTime, vehicleType, estimatedPrice } = data;

    const query = `
      INSERT INTO transport_bookings 
      (userId, pickupLocation, dropoffLocation, pickupTime, vehicleType, status, estimatedPrice, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, 'pending', ?, NOW(), NOW())
    `;

    return new Promise((resolve, reject) => {
      db.query(query, [userId, pickupLocation, dropoffLocation, pickupTime, vehicleType, estimatedPrice], (err, result) => {
        if (err) reject(err);
        resolve({ id: result.insertId, ...data, status: 'pending' });
      });
    });
  }

  static async findById(id, db) {
    const query = `SELECT * FROM transport_bookings WHERE id = ?`;

    return new Promise((resolve, reject) => {
      db.query(query, [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  }

  static async findByUserId(userId, db) {
    const query = `SELECT * FROM transport_bookings WHERE userId = ? ORDER BY createdAt DESC`;

    return new Promise((resolve, reject) => {
      db.query(query, [userId], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static async updateStatus(id, status, db) {
    const query = `UPDATE transport_bookings SET status = ?, updatedAt = NOW() WHERE id = ?`;

    return new Promise((resolve, reject) => {
      db.query(query, [status, id], (err) => {
        if (err) reject(err);
        resolve({ id, status });
      });
    });
  }
}

module.exports = Transport;
