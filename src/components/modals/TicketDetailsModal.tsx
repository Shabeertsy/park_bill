import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, Calendar, CreditCard, MapPin, CheckCircle } from 'lucide-react';
import { type Ticket } from '../../types/ticket';

interface TicketDetailsModalProps {
    ticket: Ticket;
    onClose: () => void;
}

export default function TicketDetailsModal({ ticket, onClose }: TicketDetailsModalProps) {
    const statusColors = {
        active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
        used: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
        expired: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
        cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                >
                    {/* Header */}
                    <div className="sticky top-0 bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-white">Ticket Details</h3>
                            <p className="text-emerald-100 mt-1">{ticket.ticketNumber}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Status Badge */}
                        <div className="flex justify-center">
                            <span className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full ${statusColors[ticket.status]}`}>
                                <CheckCircle className="w-4 h-4" />
                                {ticket.status.toUpperCase()}
                            </span>
                        </div>

                        {/* Customer Information */}
                        <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6 space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Information</h4>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                                        <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Name</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">{ticket.customerName}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                                        <Mail className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                                        <p className="font-semibold text-gray-900 dark:text-white break-all">{ticket.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                        <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">{ticket.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                        <CreditCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Payment Method</p>
                                        <p className="font-semibold text-gray-900 dark:text-white capitalize">{ticket.paymentMethod}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Ticket Information */}
                        <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6 space-y-4">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Ticket Information</h4>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Type</p>
                                    <p className="font-semibold text-gray-900 dark:text-white capitalize">{ticket.ticketType}</p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Quantity</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{ticket.quantity}</p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">₹{ticket.price}</p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
                                    <p className="font-semibold text-emerald-600 dark:text-emerald-400">₹{ticket.totalAmount}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                                <div className="flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Purchase Date</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {new Date(ticket.purchaseDate).toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-gray-400" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Visit Date</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {new Date(ticket.visitDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Attractions */}
                        {ticket.attractions && ticket.attractions.length > 0 && (
                            <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6">
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <MapPin className="w-5 h-5" />
                                    Selected Attractions
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {ticket.attractions.map((attraction, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300"
                                        >
                                            {attraction}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* QR Code Placeholder */}
                        <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20 rounded-xl p-6 text-center border border-emerald-200 dark:border-emerald-800">
                            <div className="w-48 h-48 mx-auto bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-slate-600">
                                <div className="text-center">
                                    <div className="text-6xl mb-2">📱</div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">QR Code</p>
                                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{ticket.ticketNumber}</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                                Scan this code at the entrance
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-4">
                            <button
                                onClick={() => {
                                    const printWindow = window.open('', '_blank');
                                    if (!printWindow) return;

                                    const htmlContent = `
                                        <!DOCTYPE html>
                                        <html>
                                        <head>
                                            <title>Ticket - ${ticket.ticketNumber}</title>
                                            <style>
                                                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
                                                body {
                                                    font-family: 'Inter', sans-serif;
                                                    padding: 40px;
                                                    background: #f3f4f6;
                                                    display: flex;
                                                    justify-content: center;
                                                    min-height: 100vh;
                                                }
                                                .ticket {
                                                    background: white;
                                                    width: 100%;
                                                    max-width: 400px;
                                                    border-radius: 24px;
                                                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                                                    overflow: hidden;
                                                    position: relative;
                                                }
                                                .header {
                                                    background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%);
                                                    padding: 30px;
                                                    text-align: center;
                                                    color: white;
                                                }
                                                .logo {
                                                    font-size: 32px;
                                                    margin-bottom: 10px;
                                                }
                                                .title {
                                                    font-size: 14px;
                                                    text-transform: uppercase;
                                                    letter-spacing: 1px;
                                                    opacity: 0.9;
                                                }
                                                .content {
                                                    padding: 30px;
                                                }
                                                .row {
                                                    display: flex;
                                                    justify-content: space-between;
                                                    margin-bottom: 20px;
                                                    border-bottom: 1px dashed #e5e7eb;
                                                    padding-bottom: 10px;
                                                }
                                                .row:last-child {
                                                    border-bottom: none;
                                                    margin-bottom: 0;
                                                }
                                                .label {
                                                    color: #6b7280;
                                                    font-size: 12px;
                                                    text-transform: uppercase;
                                                }
                                                .value {
                                                    color: #111827;
                                                    font-weight: 600;
                                                    font-size: 14px;
                                                    text-align: right;
                                                }
                                                .qr-section {
                                                    background: #f9fafb;
                                                    padding: 30px;
                                                    text-align: center;
                                                    border-top: 1px solid #e5e7eb;
                                                }
                                                .qr-code {
                                                    width: 120px;
                                                    height: 120px;
                                                    background: white;
                                                    margin: 0 auto 15px;
                                                    padding: 10px;
                                                    border-radius: 12px;
                                                    border: 2px solid #e5e7eb;
                                                    display: flex;
                                                    align-items: center;
                                                    justify-content: center;
                                                    font-size: 40px;
                                                }
                                                .ticket-number {
                                                    font-family: monospace;
                                                    color: #6b7280;
                                                    font-size: 14px;
                                                }
                                                .cut-line {
                                                    border-top: 2px dashed #cbd5e1;
                                                    margin: 20px 0;
                                                    position: relative;
                                                }
                                                .cut-line::before, .cut-line::after {
                                                    content: '';
                                                    position: absolute;
                                                    top: -10px;
                                                    width: 20px;
                                                    height: 20px;
                                                    background: #f3f4f6;
                                                    border-radius: 50%;
                                                }
                                                .cut-line::before { left: -40px; }
                                                .cut-line::after { right: -40px; }
                                                
                                                @media print {
                                                    body { 
                                                        background: white; 
                                                        padding: 0;
                                                    }
                                                    .ticket {
                                                        box-shadow: none;
                                                        max-width: 100%;
                                                    }
                                                    .cut-line::before, .cut-line::after {
                                                        display: none;
                                                    }
                                                }
                                            </style>
                                        </head>
                                        <body>
                                            <div class="ticket">
                                                <div class="header">
                                                    <div class="logo">🎢</div>
                                                    <div class="title">FunPark Entry Ticket</div>
                                                </div>
                                                
                                                <div class="content">
                                                    <div class="row">
                                                        <div>
                                                            <div class="label">Visitor</div>
                                                            <div class="value">${ticket.customerName}</div>
                                                        </div>
                                                        <div>
                                                            <div class="label">Date</div>
                                                            <div class="value">${new Date(ticket.visitDate).toLocaleDateString()}</div>
                                                        </div>
                                                    </div>
                                                    
                                                    <div class="row">
                                                        <div>
                                                            <div class="label">Type</div>
                                                            <div class="value" style="text-transform: capitalize">${ticket.ticketType}</div>
                                                        </div>
                                                        <div>
                                                            <div class="label">Quantity</div>
                                                            <div class="value">${ticket.quantity}</div>
                                                        </div>
                                                    </div>

                                                    <div class="row">
                                                        <div>
                                                            <div class="label">Payment</div>
                                                            <div class="value" style="text-transform: capitalize">${ticket.paymentMethod}</div>
                                                        </div>
                                                        <div>
                                                            <div class="label">Total</div>
                                                            <div class="value" style="color: #059669">₹${ticket.totalAmount}</div>
                                                        </div>
                                                    </div>

                                                    ${ticket.attractions && ticket.attractions.length > 0 ? `
                                                        <div style="margin-top: 20px;">
                                                            <div class="label" style="margin-bottom: 5px;">Includes</div>
                                                            <div class="value" style="text-align: left; font-size: 13px;">${ticket.attractions.join(', ')}</div>
                                                        </div>
                                                    ` : ''}
                                                </div>

                                                <div class="cut-line"></div>

                                                <div class="qr-section">
                                                    <div class="qr-code">📱</div>
                                                    <div class="ticket-number">${ticket.ticketNumber}</div>
                                                    <p style="margin-top: 10px; font-size: 12px; color: #9ca3af;">Scan at entrance</p>
                                                </div>
                                            </div>
                                            <script>
                                                window.onload = function() {
                                                    window.print();
                                                }
                                            </script>
                                        </body>
                                        </html>
                                    `;

                                    printWindow.document.write(htmlContent);
                                    printWindow.document.close();
                                }}
                                className="flex-1 px-6 py-3 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
                            >
                                Print Ticket
                            </button>
                            <button className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg transition-all">
                                Send via Email
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
