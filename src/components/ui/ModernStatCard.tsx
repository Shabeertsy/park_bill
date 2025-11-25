import { motion } from 'framer-motion';
import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

interface ModernStatCardProps {
    title: string;
    value: string | number;
    change: number;
    icon: LucideIcon;
    gradient: string;
    delay?: number;
}

export default function ModernStatCard({
    title,
    value,
    change,
    icon: Icon,
    gradient,
    delay = 0
}: ModernStatCardProps) {
    const isPositive = change >= 0;
    const formattedValue = typeof value === 'number' ? formatCurrency(value) : value;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className="pro-card pro-card-hover rounded-xl p-6"
        >
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${gradient}`}>
                    <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>

                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${isPositive ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                    }`}>
                    {isPositive ? (
                        <TrendingUp className="w-3 h-3" />
                    ) : (
                        <TrendingDown className="w-3 h-3" />
                    )}
                    <span className="text-xs font-semibold">
                        {Math.abs(change)}%
                    </span>
                </div>
            </div>

            <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                    {formattedValue}
                </h3>
            </div>
        </motion.div>
    );
}
