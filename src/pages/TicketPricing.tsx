import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Edit, Save, X } from 'lucide-react';

interface TicketPrice {
    id: string;
    type: string;
    price: number;
    description: string;
}

export default function TicketPricing() {
    const [editing, setEditing] = useState<string | null>(null);
    const [prices, setPrices] = useState<TicketPrice[]>([
        { id: '1', type: 'Adult', price: 500, description: 'Ages 13 and above' },
        { id: '2', type: 'Child', price: 300, description: 'Ages 3-12' },
        { id: '3', type: 'Senior', price: 350, description: 'Ages 60 and above' },
        { id: '4', type: 'Group', price: 400, description: 'Groups of 10 or more' },
    ]);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Ticket Pricing</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Manage ticket prices for different categories</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {prices.map((ticket) => (
                    <motion.div
                        key={ticket.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                                    <DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{ticket.type}</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{ticket.description}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setEditing(editing === ticket.id ? null : ticket.id)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            >
                                {editing === ticket.id ? (
                                    <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                ) : (
                                    <Edit className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                )}
                            </button>
                        </div>

                        {editing === ticket.id ? (
                            <div className="space-y-3">
                                <input
                                    type="number"
                                    defaultValue={ticket.price}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 text-2xl font-bold"
                                />
                                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg transition-all">
                                    <Save className="w-5 h-5" />
                                    Save Changes
                                </button>
                            </div>
                        ) : (
                            <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">
                                ₹{ticket.price.toLocaleString()}
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
