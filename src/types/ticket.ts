export interface Ticket {
    id: string;
    ticketNumber: string;
    customerName: string;
    email: string;
    phone: string;
    ticketType: 'adult' | 'child' | 'senior' | 'group';
    quantity: number;
    price: number;
    totalAmount: number;
    purchaseDate: string;
    visitDate: string;
    status: 'active' | 'used' | 'expired' | 'cancelled';
    paymentMethod: 'cash' | 'card' | 'upi' | 'online';
    attractions?: string[];
}

export interface TicketFormData {
    customerName: string;
    email: string;
    phone: string;
    ticketType: 'adult' | 'child' | 'senior' | 'group';
    quantity: number;
    visitDate: string;
    paymentMethod: 'cash' | 'card' | 'upi' | 'online';
    attractions?: string[];
}
