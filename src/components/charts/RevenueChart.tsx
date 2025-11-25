import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { ChartData } from '../../types/dashboard';

interface RevenueChartProps {
    data: ChartData[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="pro-card rounded-2xl p-6 shadow-sm"
        >
            <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Revenue Overview</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Weekly performance metrics</p>
            </div>

            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="ticketsGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.05} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-slate-700" opacity={0.5} />
                    <XAxis
                        dataKey="name"
                        stroke="#6b7280"
                        className="dark:stroke-gray-400"
                        style={{ fontSize: '12px' }}
                    />
                    {/* Left Y-Axis for Revenue */}
                    <YAxis
                        yAxisId="left"
                        stroke="#10b981"
                        style={{ fontSize: '12px' }}
                        tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                    />
                    {/* Right Y-Axis for Tickets */}
                    <YAxis
                        yAxisId="right"
                        orientation="right"
                        stroke="#06b6d4"
                        style={{ fontSize: '12px' }}
                        tickFormatter={(value) => `${value}`}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            borderRadius: '12px',
                        }}
                        labelStyle={{ color: '#111827', fontWeight: 'bold' }}
                        itemStyle={{ color: '#374151' }}
                        formatter={(value: number, name: string) => {
                            if (name === 'Revenue (₹)') {
                                return [`₹${value.toLocaleString()}`, name];
                            }
                            return [value, name];
                        }}
                    />
                    <Legend
                        wrapperStyle={{ paddingTop: '20px' }}
                        iconType="circle"
                    />
                    {/* Area chart for Revenue */}
                    <Area
                        yAxisId="left"
                        type="monotone"
                        dataKey="revenue"
                        stroke="#10b981"
                        strokeWidth={3}
                        fill="url(#revenueGradient)"
                        name="Revenue (₹)"
                    />
                    {/* Area chart for Tickets */}
                    <Area
                        yAxisId="right"
                        type="monotone"
                        dataKey="tickets"
                        stroke="#06b6d4"
                        strokeWidth={2}
                        fill="url(#ticketsGradient)"
                        name="Tickets Sold"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </motion.div>
    );
}
