import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { TicketType } from '../../types/dashboard';
import { formatCurrency, formatNumber } from '../../lib/utils';

interface TicketDistributionProps {
    data: TicketType[];
}

export default function TicketDistribution({ data }: TicketDistributionProps) {
    const chartData = data.map(item => ({
        name: item.name,
        value: item.count,
        revenue: item.revenue,
        color: item.color,
    }));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pro-card rounded-2xl p-6 shadow-sm"
        >
            <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">Ticket Distribution</h3>
                <p className="text-sm text-gray-400">By ticket type</p>
            </div>

            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(15, 23, 42, 0.95)',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            borderRadius: '12px',
                            backdropFilter: 'blur(12px)',
                        }}
                        formatter={(value: number, name: string, props: any) => [
                            `${formatNumber(value)} tickets (${formatCurrency(props.payload.revenue)})`,
                            name
                        ]}
                    />
                </PieChart>
            </ResponsiveContainer>

            <div className="mt-6 grid grid-cols-2 gap-4">
                {data.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                        <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: item.color }}
                        />
                        <div className="flex-1">
                            <p className="text-sm font-medium text-white">{item.name}</p>
                            <p className="text-xs text-gray-400">{formatNumber(item.count)} tickets</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
