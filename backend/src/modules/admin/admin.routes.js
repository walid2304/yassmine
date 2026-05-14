const express = require('express');
const router = express.Router();
const adminController = require('./admin.controller');

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// User Management
router.get('/users', adminController.getUsers);

// Booking Management
router.get('/bookings', adminController.getBookings);

// Payment Reconciliation
router.get('/payments', adminController.getPayments);

// Support Management
router.get('/support/tickets', adminController.getSupportTickets);

// Content Moderation
router.post('/content/approve', adminController.approveContent);
router.post('/content/reject', adminController.rejectContent);

// Security & Audit
router.get('/security/logs', adminController.getSecurityLogs);

// Analytics
router.get('/analytics/users', adminController.getUserAnalytics);

module.exports = router;
