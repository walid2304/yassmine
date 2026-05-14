'use client';

import { useState } from 'react';

const mockStats = {
  totalUsers: 1250,
  totalBookings: 5430,
  totalRevenue: 250000,
  pendingTickets: 45,
  monthlyGrowth: 12.5,
  activeUsers: 850,
};

export default function AdminDashboardPage() {
  const [stats] = useState(mockStats);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-300">Platform Management</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.totalUsers.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Bookings</h3>
            <p className="text-3xl font-bold text-green-600">{stats.totalBookings.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Revenue</h3>
            <p className="text-3xl font-bold text-purple-600">€{(stats.totalRevenue / 1000).toFixed(0)}K</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Active Users</h3>
            <p className="text-3xl font-bold text-orange-600">{stats.activeUsers.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Open Tickets</h3>
            <p className="text-3xl font-bold text-red-600">{stats.pendingTickets}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Growth</h3>
            <p className="text-3xl font-bold text-green-600">+{stats.monthlyGrowth}%</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b flex">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'overview'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'users'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'bookings'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Bookings
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'payments'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Payments
            </button>
            <button
              onClick={() => setActiveTab('tickets')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'tickets'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600'
              }`}
            >
              Support Tickets
            </button>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Platform Statistics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2">Total Revenue</p>
                      <p className="text-2xl font-bold text-blue-600">€{stats.totalRevenue.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">All time</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2">Monthly Growth</p>
                      <p className="text-2xl font-bold text-green-600">+{stats.monthlyGrowth}%</p>
                      <p className="text-sm text-gray-600">Compared to last month</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">User Management</h3>
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="px-4 py-2 text-left">ID</th>
                      <th className="px-4 py-2 text-left">Email</th>
                      <th className="px-4 py-2 text-left">Role</th>
                      <th className="px-4 py-2 text-left">Status</th>
                      <th className="px-4 py-2 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2">1</td>
                      <td className="px-4 py-2">user1@example.com</td>
                      <td className="px-4 py-2"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Traveler</span></td>
                      <td className="px-4 py-2"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Active</span></td>
                      <td className="px-4 py-2"><button className="text-blue-600 hover:underline">View</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Recent Bookings</h3>
                <div className="space-y-3">
                  <div className="border rounded p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Transport Booking #1001</p>
                      <p className="text-sm text-gray-600">Paris → Lyon</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-blue-600">€95.50</p>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Completed</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Payments Tab */}
            {activeTab === 'payments' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Payment Reconciliation</h3>
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <p className="text-gray-700 mb-2">Total Revenue: <span className="font-bold text-lg">€{stats.totalRevenue.toLocaleString()}</span></p>
                  <p className="text-gray-700">Transactions: 5,000</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Payment Methods:</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="text-sm text-gray-600">Stripe</p>
                      <p className="font-bold">€{(stats.totalRevenue * 0.4).toLocaleString()}</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="text-sm text-gray-600">PayPal</p>
                      <p className="font-bold">€{(stats.totalRevenue * 0.35).toLocaleString()}</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="text-sm text-gray-600">CMI</p>
                      <p className="font-bold">€{(stats.totalRevenue * 0.25).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tickets Tab */}
            {activeTab === 'tickets' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Support Tickets</h3>
                <div className="space-y-3">
                  <div className="border rounded p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Payment Issue</p>
                      <p className="text-sm text-gray-600">User reported double charge</p>
                    </div>
                    <div className="text-right">
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">High</span>
                      <p className="text-sm text-gray-600 mt-1">Open</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
