const User = require('./user.model');

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId, req.db);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { firstName, lastName, preferredLanguage } = req.body;

    const user = await User.updateProfile(userId, { firstName, lastName, preferredLanguage }, req.db);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBookingHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const query = `
      SELECT tb.*, p.amount as paymentAmount, p.status as paymentStatus 
      FROM transport_bookings tb
      LEFT JOIN payments p ON tb.id = p.bookingId
      WHERE tb.userId = ? ORDER BY tb.createdAt DESC
    `;

    req.db.query(query, [userId], (err, results) => {
      if (err) {
        return res.status(500).json({ message: error.message });
      }
      res.json(results);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getInvoices = async (req, res) => {
  try {
    const userId = req.user.id;
    const query = `SELECT * FROM payments WHERE userId = ? ORDER BY createdAt DESC`;

    req.db.query(query, [userId], (err, results) => {
      if (err) {
        return res.status(500).json({ message: error.message });
      }
      res.json(results);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPreferences = async (req, res) => {
  try {
    const userId = req.user.id;
    const query = `SELECT preferredLanguage FROM users WHERE id = ?`;

    req.db.query(query, [userId], (err, results) => {
      if (err) {
        return res.status(500).json({ message: error.message });
      }
      res.json(results[0] || { preferredLanguage: 'en' });
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePreferences = async (req, res) => {
  try {
    const userId = req.user.id;
    const { preferredLanguage, notificationPreferences } = req.body;

    const query = `UPDATE users SET preferredLanguage = ? WHERE id = ?`;

    req.db.query(query, [preferredLanguage, userId], (err) => {
      if (err) {
        return res.status(500).json({ message: error.message });
      }

      res.json({
        userId,
        preferredLanguage,
        notificationPreferences: notificationPreferences || {},
      });
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.user.id;

    // Archive user data instead of hard delete (GDPR compliance)
    const query = `UPDATE users SET isDeleted = true, deletedAt = NOW() WHERE id = ?`;

    req.db.query(query, [userId], (err) => {
      if (err) {
        return res.status(500).json({ message: error.message });
      }
      res.json({ message: 'Account deleted successfully' });
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
