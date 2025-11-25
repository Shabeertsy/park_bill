import { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Ticket, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatNumber } from '../lib/utils';

export default function Analytics() {
    const [dateRange, setDateRange] = useState('7days');

    const revenueTrend = [
        { date: 'Mon', revenue: 12500, tickets: 145, visitors: 342 },
        { date: 'Tue', revenue: 15200, tickets: 178, visitors: 412 },
        { date: 'Wed', revenue: 18900, tickets: 215, visitors: 489 },
        { date: 'Thu', revenue: 14300, tickets: 162, visitors: 378 },
        { date: 'Fri', revenue: 22100, tickets: 256, visitors: 598 },
        { date: 'Sat', revenue: 28500, tickets: 334, visitors: 782 },
        { date: 'Sun', revenue: 26800, tickets: 312, visitors: 721 },
    ];

    const ticketTypes = [
        { name: 'Adult', value: 1245, color: '#3b82f6' },
        { name: 'Child', value: 892, color: '#8b5cf6' },
        { name: 'Senior', value: 234, color: '#10b981' },
        { name: 'Group', value: 156, color: '#f59e0b' },
        { name: 'VIP', value: 89, color: '#ef4444' },
    ];

    const peakHours = [
        { hour: '9AM', visitors: 45 }, { hour: '10AM', visitors: 123 },
        { hour: '11AM', visitors: 289 }, { hour: '12PM', visitors: 412 },
        { hour: '1PM', visitors: 495 }, { hour: '2PM', visitors: 523 },
        { hour: '3PM', visitors: 478 }, { hour: '4PM', visitors: 392 },
        { hour: '5PM', visitors: 301 }, { hour: '6PM', visitors: 189 },
    ];

    const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${trend === 'up' ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                    <Icon className={`w-6 h-6 ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {change}%
                </div>
            </div>
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">{title}</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics & Reports</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Comprehensive insights and performance metrics</p>
                </div>
                <div className="flex gap-2">
                    <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}
                        className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm">
                        <option value="today">Today</option>
                        <option value="7days">Last 7 Days</option>
                        <option value="30days">Last 30 Days</option>
                    </select>
                    <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600">
                        <Download className="w-4 h-4" /> Export
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Revenue" value={`$${formatNumber(138400)}`} change={12.5} icon={DollarSign} trend="up" />
                <StatCard title="Total Visitors" value={formatNumber(3722)} change={8.3} icon={Users} trend="up" />
                <StatCard title="Tickets Sold" value={formatNumber(2616)} change={15.2} icon={Ticket} trend="up" />
                <StatCard title="Avg Transaction" value={`$${formatNumber(52.9)}`} change={-3.1} icon={ShoppingCart} trend="down" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Revenue Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={revenueTrend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                            <XAxis dataKey="date" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                            <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Ticket Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={ticketTypes} cx="50%" cy="50%" outerRadius={100} dataKey="value"
                                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}>
                                {ticketTypes.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Peak Hours</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={peakHours}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                            <XAxis dataKey="hour" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                            <Bar dataKey="visitors" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
