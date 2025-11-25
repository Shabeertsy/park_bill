import { type Ticket } from '../types/ticket';

// Helper to get date strings
const today = new Date();
const getDateString = (daysAgo: number) => {
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString();
};

export const mockTickets: Ticket[] = [
    // Today's tickets
    {
        id: '1',
        ticketNumber: 'TKT-2025-001',
        customerName: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        ticketType: 'adult',
        quantity: 2,
        price: 500,
        totalAmount: 1000,
        purchaseDate: getDateString(0), // Today
        visitDate: getDateString(0),
        status: 'active',
        paymentMethod: 'upi',
        attractions: ['Roller Coaster', 'Water Slide', 'Ferris Wheel']
    },
    {
        id: '2',
        ticketNumber: 'TKT-2025-002',
        customerName: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 98765 43211',
        ticketType: 'child',
        quantity: 3,
        price: 300,
        totalAmount: 900,
        purchaseDate: getDateString(0), // Today
        visitDate: getDateString(1),
        status: 'active',
        paymentMethod: 'card',
        attractions: ['Carousel', 'Bumper Cars']
    },
    // Last week's tickets
    {
        id: '3',
        ticketNumber: 'TKT-2025-003',
        customerName: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 98765 43212',
        ticketType: 'group',
        quantity: 10,
        price: 400,
        totalAmount: 4000,
        purchaseDate: getDateString(3), // 3 days ago
        visitDate: getDateString(3),
        status: 'used',
        paymentMethod: 'online',
        attractions: ['All Access Pass']
    },
    {
        id: '4',
        ticketNumber: 'TKT-2025-004',
        customerName: 'Sunita Reddy',
        email: 'sunita.reddy@email.com',
        phone: '+91 98765 43213',
        ticketType: 'senior',
        quantity: 2,
        price: 350,
        totalAmount: 700,
        purchaseDate: getDateString(5), // 5 days ago
        visitDate: getDateString(5),
        status: 'used',
        paymentMethod: 'cash',
        attractions: ['Garden Walk', 'Museum']
    },
    // Last month's tickets
    {
        id: '5',
        ticketNumber: 'TKT-2025-005',
        customerName: 'Vikram Singh',
        email: 'vikram.singh@email.com',
        phone: '+91 98765 43214',
        ticketType: 'adult',
        quantity: 1,
        price: 500,
        totalAmount: 500,
        purchaseDate: getDateString(15), // 15 days ago
        visitDate: getDateString(15),
        status: 'expired',
        paymentMethod: 'upi',
        attractions: ['Roller Coaster']
    },
    {
        id: '6',
        ticketNumber: 'TKT-2025-006',
        customerName: 'Anjali Mehta',
        email: 'anjali.mehta@email.com',
        phone: '+91 98765 43215',
        ticketType: 'child',
        quantity: 2,
        price: 300,
        totalAmount: 600,
        purchaseDate: getDateString(20), // 20 days ago
        visitDate: getDateString(18),
        status: 'cancelled',
        paymentMethod: 'card',
        attractions: ['Carousel']
    },
    // Last year's tickets
    {
        id: '7',
        ticketNumber: 'TKT-2024-007',
        customerName: 'Deepak Gupta',
        email: 'deepak.gupta@email.com',
        phone: '+91 98765 43216',
        ticketType: 'adult',
        quantity: 4,
        price: 500,
        totalAmount: 2000,
        purchaseDate: getDateString(200), // ~6 months ago
        visitDate: getDateString(200),
        status: 'used',
        paymentMethod: 'online',
        attractions: ['Roller Coaster', 'Haunted House']
    },
    {
        id: '8',
        ticketNumber: 'TKT-2024-008',
        customerName: 'Kavita Nair',
        email: 'kavita.nair@email.com',
        phone: '+91 98765 43217',
        ticketType: 'group',
        quantity: 15,
        price: 400,
        totalAmount: 6000,
        purchaseDate: getDateString(300), // ~10 months ago
        visitDate: getDateString(300),
        status: 'used',
        paymentMethod: 'card',
        attractions: ['All Access Pass']
    },
];

export const ticketPrices = {
    adult: 500,
    child: 300,
    senior: 350,
    group: 400,
};

export const availableAttractions = [
    'Roller Coaster',
    'Water Slide',
    'Ferris Wheel',
    'Carousel',
    'Bumper Cars',
    'Haunted House',
    'Garden Walk',
    'Museum',
    'Food Court',
    'All Access Pass',
];
