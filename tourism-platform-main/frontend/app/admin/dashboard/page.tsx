'use client';

import { useEffect, useState } from 'react';
import { adminApi } from '../../../lib/api';

type DashboardStats = {
  totalUsers: number;
  totalBookings: number;
  totalRevenue: number;
  pendingTickets: number;
  monthlyGrowth: number;
  activeUsers: number;
};

type AdminUser = {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  createdAt: string;
};

type AdminBooking = {
  id: number;
  email?: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  vehicleType?: string;
  status: string;
  amount: number;
  createdAt: string;
};

type AdminPayment = {
  id: number;
  bookingId?: number;
  amount: number;
  method: string;
  status: string;
  createdAt: string;
};

type Ticket = {
  id: number;
  email?: string;
  subject: string;
  priority: string;
  status: string;
  createdAt: string;
};

type UserAnalytics = {
  activeUsers: number;
  newUsersThisMonth: number;
  churnRate: number;
  avgBookingsPerUser: number;
};

const emptyStats: DashboardStats = {
  totalUsers: 0,
  totalBookings: 0,
  totalRevenue: 0,
  pendingTickets: 0,
  monthlyGrowth: 0,
  activeUsers: 0,
};

const formatMoney = (value: number) =>
  new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    maximumFractionDigits: 0,
  }).format(value || 0);

const formatDate = (value?: string) => {
  if (!value) {
    return 'N/A';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'N/A';
  }

  return new Intl.DateTimeFormat('fr-MA', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

const statusClasses: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  completed: 'bg-green-100 text-green-700',
  confirmed: 'bg-sky-100 text-sky-700',
  pending: 'bg-amber-100 text-amber-700',
  open: 'bg-amber-100 text-amber-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  refunded: 'bg-rose-100 text-rose-700',
  failed: 'bg-rose-100 text-rose-700',
  closed: 'bg-slate-200 text-slate-700',
  resolved: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-slate-200 text-slate-700',
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>(emptyStats);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [payments, setPayments] = useState<AdminPayment[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [analytics, setAnalytics] = useState<UserAnalytics>({
    activeUsers: 0,
    newUsersThisMonth: 0,
    churnRate: 0,
    avgBookingsPerUser: 0,
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError('');

        const [
          dashboardResponse,
          usersResponse,
          bookingsResponse,
          paymentsResponse,
          ticketsResponse,
          analyticsResponse,
        ] = await Promise.all([
          adminApi.getDashboard(),
          adminApi.getUsers(),
          adminApi.getBookings(),
          adminApi.getPayments(),
          adminApi.getSupportTickets(),
          adminApi.getUserAnalytics(),
        ]);

        if (cancelled) {
          return;
        }

        setStats({
          totalUsers: dashboardResponse.totalUsers || 0,
          totalBookings: dashboardResponse.totalBookings || 0,
          totalRevenue: dashboardResponse.totalRevenue || 0,
          pendingTickets: dashboardResponse.pendingTickets || 0,
          monthlyGrowth: dashboardResponse.monthlyGrowth || 0,
          activeUsers:
            dashboardResponse.activeUsers || analyticsResponse.activeUsers || 0,
        });
        setUsers(usersResponse.users || []);
        setBookings(bookingsResponse.bookings || []);
        setPayments(paymentsResponse.payments || []);
        setTickets(ticketsResponse.tickets || []);
        setAnalytics({
          activeUsers: analyticsResponse.activeUsers || 0,
          newUsersThisMonth: analyticsResponse.newUsersThisMonth || 0,
          churnRate: analyticsResponse.churnRate || 0,
          avgBookingsPerUser: analyticsResponse.avgBookingsPerUser || 0,
        });
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Unable to load admin data.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  const renderBadge = (value: string) => (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        statusClasses[value] || 'bg-slate-100 text-slate-700'
      }`}
    >
      {value}
    </span>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-slate-950 py-8 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Control Center
          </p>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Real-time overview of platform activity, revenue, bookings, and support.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {error && (
          <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-6">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">Users</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {loading ? '...' : stats.totalUsers.toLocaleString('fr-MA')}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">Bookings</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {loading ? '...' : stats.totalBookings.toLocaleString('fr-MA')}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">Revenue</p>
            <p className="mt-3 text-3xl font-bold text-emerald-600">
              {loading ? '...' : formatMoney(stats.totalRevenue)}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">Active Users</p>
            <p className="mt-3 text-3xl font-bold text-cyan-700">
              {loading ? '...' : stats.activeUsers.toLocaleString('fr-MA')}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">Open Tickets</p>
            <p className="mt-3 text-3xl font-bold text-amber-600">
              {loading ? '...' : stats.pendingTickets.toLocaleString('fr-MA')}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">Monthly Growth</p>
            <p className="mt-3 text-3xl font-bold text-violet-700">
              {loading ? '...' : `${stats.monthlyGrowth}%`}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-wrap gap-2 border-b border-slate-200 p-3">
            {['overview', 'users', 'bookings', 'payments', 'tickets'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                  activeTab === tab
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Platform Snapshot
                  </h3>
                  <div className="mt-4 space-y-3 text-sm text-slate-600">
                    <div className="flex items-center justify-between">
                      <span>New users this month</span>
                      <strong className="text-slate-900">
                        {analytics.newUsersThisMonth.toLocaleString('fr-MA')}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Average bookings per active customer</span>
                      <strong className="text-slate-900">
                        {analytics.avgBookingsPerUser}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Churn rate</span>
                      <strong className="text-slate-900">{analytics.churnRate}%</strong>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950 p-5 text-white">
                  <h3 className="text-lg font-semibold">Revenue Focus</h3>
                  <p className="mt-4 text-3xl font-bold">
                    {formatMoney(stats.totalRevenue)}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Based on completed payments stored in the backend.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="border-b border-slate-200 text-left text-slate-500">
                    <tr>
                      <th className="px-4 py-3">User</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td className="px-4 py-6 text-slate-500" colSpan={3}>
                          No users found.
                        </td>
                      </tr>
                    ) : (
                      users.map((user) => (
                        <tr key={user.id} className="border-b border-slate-100">
                          <td className="px-4 py-4">
                            <div className="font-semibold text-slate-900">
                              {user.firstName || user.lastName
                                ? `${user.firstName || ''} ${user.lastName || ''}`.trim()
                                : user.email}
                            </div>
                            <div className="text-slate-500">{user.email}</div>
                          </td>
                          <td className="px-4 py-4">{renderBadge(user.role)}</td>
                          <td className="px-4 py-4 text-slate-600">
                            {formatDate(user.createdAt)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-3">
                {bookings.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
                    No bookings found.
                  </div>
                ) : (
                  bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          Booking #{booking.id}
                        </p>
                        <p className="text-sm text-slate-500">
                          {(booking.pickupLocation || 'Unknown origin') +
                            ' -> ' +
                            (booking.dropoffLocation || 'Unknown destination')}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                          {booking.vehicleType || 'transport'} | {booking.email || 'Unknown user'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900">
                          {formatMoney(booking.amount)}
                        </p>
                        <div className="mt-2">{renderBadge(booking.status)}</div>
                        <p className="mt-2 text-xs text-slate-400">
                          {formatDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="space-y-3">
                {payments.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
                    No payments found.
                  </div>
                ) : (
                  payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          Payment #{payment.id}
                        </p>
                        <p className="text-sm text-slate-500">
                          Method: {payment.method}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Booking #{payment.bookingId || 'N/A'} | {formatDate(payment.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-emerald-600">
                          {formatMoney(payment.amount)}
                        </p>
                        <div className="mt-2">{renderBadge(payment.status)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'tickets' && (
              <div className="space-y-3">
                {tickets.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
                    No support tickets found.
                  </div>
                ) : (
                  tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">{ticket.subject}</p>
                        <p className="text-sm text-slate-500">
                          {ticket.email || 'Unknown user'}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {formatDate(ticket.createdAt)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {renderBadge(ticket.priority)}
                        {renderBadge(ticket.status)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
