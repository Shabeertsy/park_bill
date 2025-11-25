import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn, formatCurrency, formatPercentage } from '../../lib/utils';

interface StatCardProps {
    title: string;
    value: string | number;
    change: number;
    icon: LucideIcon;
    iconColor: string;
    iconBg: string;
}

export default function StatCard({ title, value, change, icon: Icon, iconColor, iconBg }: StatCardProps) {
    const isPositive = change >= 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 card-hover"
        >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm text-gray-300 font-medium mb-2">{title}</p>
                    <h3 className="text-3xl font-bold text-white mb-3">
                        {typeof value === 'number' ? formatCurrency(value) : value}
                    </h3>
                    <div className="flex items-center gap-2">
                        <span
                            className={cn(
                                'text-sm font-semibold px-2 py-1 rounded-full',
                                isPositive
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-red-500/20 text-red-400'
                            )}
                        >
                            {formatPercentage(change)}
                        </span>
                        <span className="text-xs text-gray-400">vs last week</span>
                    </div>
                </div>
                <div className={cn('p-4 rounded-2xl', iconBg)}>
                    <Icon className={cn('w-8 h-8', iconColor)} />
                </div>
            </div>
        </motion.div>
    );
}
