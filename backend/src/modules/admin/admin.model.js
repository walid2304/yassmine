// Admin Model
class AdminModel {
  async getDashboardStats() {
    return {
      totalUsers: 1250,
      totalBookings: 5430,
      totalRevenue: 250000,
      pendingTickets: 45,
      monthlyGrowth: 12.5,
      stats: {
        transport: 3200,
        rentals: 1500,
        catalog: 730,
      },
    };
  }

  async getUsers(filters = {}) {
    return {
      users: [
        { id: 1, email: 'user1@example.com', role: 'traveler', createdAt: '2024-01-10' },
        { id: 2, email: 'provider@example.com', role: 'provider', createdAt: '2024-01-12' },
      ],
      total: 1250,
      page: filters.page || 1,
    };
  }

  async getBookings(filters = {}) {
    return {
      bookings: [
        { id: 1, type: 'transport', status: 'completed', amount: 95.50 },
        { id: 2, type: 'rental', status: 'pending', amount: 250 },
      ],
      total: 5430,
    };
  }

  async getPayments() {
    return {
      payments: [
        { id: 1, bookingId: 1, amount: 95.50, method: 'stripe', status: 'completed' },
        { id: 2, bookingId: 2, amount: 250, method: 'paypal', status: 'completed' },
      ],
      totalRevenue: 250000,
      totalTransactions: 5000,
    };
  }

  async getSupportTickets() {
    return {
      tickets: [
        { id: 1, subject: 'Payment Issue', status: 'open', priority: 'high' },
        { id: 2, subject: 'Booking Cancel', status: 'resolved', priority: 'medium' },
      ],
      openTickets: 45,
    };
  }

  async approveContent(contentId, contentType) {
    return { contentId, contentType, status: 'approved' };
  }

  async rejectContent(contentId, contentType, reason) {
    return { contentId, contentType, status: 'rejected', reason };
  }

  async getSecurityLogs() {
    return {
      logs: [
        { timestamp: new Date(), action: 'login', userId: 1, ip: '192.168.1.1' },
        { timestamp: new Date(), action: 'payment', userId: 2, ip: '192.168.1.2' },
      ],
    };
  }

  async getUserAnalytics() {
    return {
      activeUsers: 850,
      newUsersThisMonth: 150,
      churnRate: 2.3,
      avgBookingsPerUser: 4.3,
    };
  }
}

module.exports = new AdminModel();
