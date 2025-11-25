import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Calendar, CreditCard, Users, Baby, Minus, Plus } from 'lucide-react';
import { type Ticket } from '../../types/ticket';
import { ticketPrices, availableAttractions } from '../../data/ticketData';

interface CreateTicketModalProps {
    onClose: () => void;
    onSubmit: (ticket: Ticket) => void;
}

interface TicketCounts {
    adult: number;
    child: number;
}

export default function CreateTicketModal({ onClose, onSubmit }: CreateTicketModalProps) {
    const [customerName, setCustomerName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [ticketCounts, setTicketCounts] = useState<TicketCounts>({ adult: 1, child: 0 });
    const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi' | 'online'>('cash');
    const [selectedAttractions, setSelectedAttractions] = useState<string[]>([]);

    const updateTicketCount = (type: 'adult' | 'child', delta: number) => {
        setTicketCounts(prev => ({
            ...prev,
            [type]: Math.max(0, Math.min(50, prev[type] + delta))
        }));
    };

    const calculateTotal = () => {
        const adultTotal = ticketCounts.adult * ticketPrices.adult;
        const childTotal = ticketCounts.child * ticketPrices.child;
        return adultTotal + childTotal;
    };

    const totalTickets = ticketCounts.adult + ticketCounts.child;
    const totalAmount = calculateTotal();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (totalTickets === 0) {
            alert('Please select at least one ticket');
            return;
        }

        // Create ticket with the dominant type (more tickets)
        const ticketType = ticketCounts.adult >= ticketCounts.child ? 'adult' : 'child';
        const avgPrice = totalAmount / totalTickets;

        const newTicket: Ticket = {
            id: Date.now().toString(),
            ticketNumber: `TKT-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
            customerName,
            email,
            phone,
            ticketType,
            quantity: totalTickets,
            price: Math.round(avgPrice),
            totalAmount,
            purchaseDate: new Date().toISOString(),
            visitDate,
            status: 'active',
            paymentMethod,
            attractions: selectedAttractions,
        };

        onSubmit(newTicket);
    };

    const toggleAttraction = (attraction: string) => {
        setSelectedAttractions(prev =>
            prev.includes(attraction)
                ? prev.filter(a => a !== attraction)
                : [...prev, attraction]
        );
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar"
                >
                    {/* Header */}
                    <div className="sticky top-0 bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-5 flex items-center justify-between z-10">
                        <div>
                            <h3 className="text-2xl font-bold text-white">Create New Ticket</h3>
                            <p className="text-emerald-50 text-sm mt-1">Fill in the details to book tickets</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        {/* Customer Information */}
                        <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-5 space-y-4">
                            <div className="flex items-center gap-2 mb-4">
                                <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Customer Information</h4>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="Enter customer name"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                        placeholder="email@example.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Ticket Selection */}
                        <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-5 space-y-4">
                            <div className="flex items-center gap-2 mb-4">
                                <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Select Tickets</h4>
                            </div>

                            {/* Adult Tickets */}
                            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                                            <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white">Adult Ticket</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">₹{ticketPrices.adult} per person</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => updateTicketCount('adult', -1)}
                                            className="p-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            disabled={ticketCounts.adult === 0}
                                        >
                                            <Minus className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                                        </button>
                                        <span className="text-xl font-bold text-gray-900 dark:text-white w-8 text-center">
                                            {ticketCounts.adult}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => updateTicketCount('adult', 1)}
                                            className="p-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            disabled={ticketCounts.adult >= 50}
                                        >
                                            <Plus className="w-4 h-4 text-white" />
                                        </button>
                                    </div>
                                </div>
                                {ticketCounts.adult > 0 && (
                                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Subtotal: <span className="font-semibold text-gray-900 dark:text-white">
                                                ₹{(ticketCounts.adult * ticketPrices.adult).toLocaleString()}
                                            </span>
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Child Tickets */}
                            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                                            <Baby className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white">Child Ticket</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">₹{ticketPrices.child} per child</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => updateTicketCount('child', -1)}
                                            className="p-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            disabled={ticketCounts.child === 0}
                                        >
                                            <Minus className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                                        </button>
                                        <span className="text-xl font-bold text-gray-900 dark:text-white w-8 text-center">
                                            {ticketCounts.child}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => updateTicketCount('child', 1)}
                                            className="p-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            disabled={ticketCounts.child >= 50}
                                        >
                                            <Plus className="w-4 h-4 text-white" />
                                        </button>
                                    </div>
                                </div>
                                {ticketCounts.child > 0 && (
                                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Subtotal: <span className="font-semibold text-gray-900 dark:text-white">
                                                ₹{(ticketCounts.child * ticketPrices.child).toLocaleString()}
                                            </span>
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Visit Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    <Calendar className="w-4 h-4 inline mr-2" />
                                    Visit Date *
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={visitDate}
                                    onChange={(e) => setVisitDate(e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    <CreditCard className="w-4 h-4 inline mr-2" />
                                    Payment Method *
                                </label>
                                <select
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                >
                                    <option value="cash">Cash</option>
                                    <option value="card">Card</option>
                                    <option value="upi">UPI</option>
                                    <option value="online">Online</option>
                                </select>
                            </div>
                        </div>

                        {/* Attractions */}
                        <div className="space-y-3">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                                Select Attractions <span className="text-gray-500 dark:text-gray-400 font-normal">(Optional)</span>
                            </h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                {availableAttractions.map((attraction) => (
                                    <button
                                        key={attraction}
                                        type="button"
                                        onClick={() => toggleAttraction(attraction)}
                                        className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                                            selectedAttractions.includes(attraction)
                                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
                                                : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:border-emerald-300 dark:hover:border-emerald-700'
                                        }`}
                                    >
                                        {attraction}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Total Summary */}
                        <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20 rounded-xl p-5 border-2 border-emerald-200 dark:border-emerald-800">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-gray-700 dark:text-gray-300">Total Tickets:</span>
                                <span className="text-lg font-semibold text-gray-900 dark:text-white">{totalTickets}</span>
                            </div>
                            <div className="flex justify-between items-center pt-3 border-t border-emerald-200 dark:border-emerald-800">
                                <span className="text-lg font-semibold text-gray-900 dark:text-white">Total Amount:</span>
                                <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                                    ₹{totalAmount.toLocaleString()}
                                </span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 pt-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-6 py-3 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={totalTickets === 0}
                                className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Create Ticket - ₹{totalAmount.toLocaleString()}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
