import { motion } from 'framer-motion';
import { Ticket, UtensilsCrossed, ShoppingBag, CheckCircle2, XCircle, Clock } from 'lucide-react';
import type { RecentTransaction } from '../../types/dashboard';
import { formatCurrency, cn } from '../../lib/utils';

interface RecentTransactionsProps {
    transactions: RecentTransaction[];
}

const typeIcons = {
    ticket: Ticket,
    food: UtensilsCrossed,
    shop: ShoppingBag,
};

const typeColors = {
    ticket: 'bg-emerald-500/20 text-emerald-400',
    food: 'bg-cyan-500/20 text-cyan-400',
    shop: 'bg-teal-500/20 text-teal-400',
};

const statusIcons = {
    completed: CheckCircle2,
    pending: Clock,
    refunded: XCircle,
};

const statusColors = {
    completed: 'text-green-400',
    pending: 'text-yellow-400',
    refunded: 'text-red-400',
};

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="pro-card rounded-2xl p-6 shadow-sm"
        >
            <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">Recent Transactions</h3>
                <p className="text-sm text-gray-400">Latest billing activity</p>
            </div>

            <div className="space-y-4 custom-scrollbar max-h-[400px] overflow-y-auto pr-2">
                {transactions.map((transaction, index) => {
                    const TypeIcon = typeIcons[transaction.type];
                    const StatusIcon = statusIcons[transaction.status];

                    return (
                        <motion.div
                            key={transaction.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="glass-dark rounded-xl p-4 hover:bg-white/5 transition-colors"
                        >
                            <div className="flex items-start gap-4">
                                <div className={cn('p-3 rounded-xl', typeColors[transaction.type])}>
                                    <TypeIcon className="w-5 h-5" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <p className="text-sm font-semibold text-white truncate">
                                            {transaction.description}
                                        </p>
                                        <StatusIcon className={cn('w-4 h-4 flex-shrink-0', statusColors[transaction.status])} />
                                    </div>

                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-xs text-gray-400">{transaction.id} • {transaction.time}</p>
                                        <p className={cn(
                                            'text-sm font-bold',
                                            transaction.status === 'refunded' ? 'text-red-400' : 'text-green-400'
                                        )}>
                                            {transaction.status === 'refunded' ? '-' : '+'}{formatCurrency(transaction.amount)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
