const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");

// Import route modules
const authRoutes = require("./modules/auth/auth.routes");
const catalogRoutes = require("./modules/catalog/catalog.routes");
const transportRoutes = require("./modules/transport/transport.routes");
const paymentRoutes = require("./modules/payment/payment.routes");
const reviewRoutes = require("./modules/reviews/review.routes");
const supportRoutes = require("./modules/support/support.routes");
const userRoutes = require("./modules/users/user.routes");
const notificationRoutes = require("./modules/notifications/notification.routes");
const rentalRoutes = require("./modules/rentals/rental.routes");
const favoritesRoutes = require("./modules/favorites/favorites.routes");
const adminRoutes = require("./modules/admin/admin.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/catalog", catalogRoutes);
app.use("/api/transport", transportRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/support", supportRoutes);
app.use("/api/users", userRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/rentals", rentalRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/admin", adminRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler middleware (must be last)
app.use(errorHandler);

module.exports = app;
