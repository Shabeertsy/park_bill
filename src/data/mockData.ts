import type { DashboardStats, ChartData, TicketType, RecentTransaction, PeakHour } from '../types/dashboard';

export const mockStats: DashboardStats = {
    totalRevenue: 2847650,
    revenueChange: 12.5,
    ticketsSold: 1847,
    ticketsChange: 8.3,
    activeVisitors: 3421,
    visitorsChange: -2.4,
    foodRevenue: 456780,
    foodChange: 15.7,
};

export const mockChartData: ChartData[] = [
    { name: 'Mon', revenue: 385000, tickets: 245, visitors: 580 },
    { name: 'Tue', revenue: 298000, tickets: 189, visitors: 445 },
    { name: 'Wed', revenue: 412000, tickets: 267, visitors: 625 },
    { name: 'Thu', revenue: 356000, tickets: 223, visitors: 534 },
    { name: 'Fri', revenue: 478000, tickets: 312, visitors: 742 },
    { name: 'Sat', revenue: 589000, tickets: 398, visitors: 925 },
    { name: 'Sun', revenue: 612000, tickets: 421, visitors: 987 },
];

export const mockTicketTypes: TicketType[] = [
    { id: '1', name: 'Adult', count: 847, revenue: 1270500, color: '#0ea5e9' },
    { id: '2', name: 'Child', count: 623, revenue: 467250, color: '#d946ef' },
    { id: '3', name: 'Group', count: 234, revenue: 702000, color: '#f59e0b' },
    { id: '4', name: 'VIP', count: 143, revenue: 407900, color: '#10b981' },
];

export const mockTransactions: RecentTransaction[] = [
    {
        id: 'TXN001',
        type: 'ticket',
        description: '2x Adult + 1x Child Tickets',
        amount: 4500,
        time: '2 mins ago',
        status: 'completed',
    },
    {
        id: 'TXN002',
        type: 'food',
        description: 'Burger Combo + Drinks',
        amount: 850,
        time: '5 mins ago',
        status: 'completed',
    },
    {
        id: 'TXN003',
        type: 'ticket',
        description: 'Group Package (10 persons)',
        amount: 15000,
        time: '8 mins ago',
        status: 'completed',
    },
    {
        id: 'TXN004',
        type: 'shop',
        description: 'Merchandise - T-Shirt',
        amount: 1200,
        time: '12 mins ago',
        status: 'completed',
    },
    {
        id: 'TXN005',
        type: 'food',
        description: 'Ice Cream x3',
        amount: 450,
        time: '15 mins ago',
        status: 'completed',
    },
    {
        id: 'TXN006',
        type: 'ticket',
        description: 'VIP Pass',
        amount: 2850,
        time: '18 mins ago',
        status: 'refunded',
    },
];

export const mockPeakHours: PeakHour[] = [
    { hour: '9 AM', visitors: 145 },
    { hour: '10 AM', visitors: 289 },
    { hour: '11 AM', visitors: 456 },
    { hour: '12 PM', visitors: 678 },
    { hour: '1 PM', visitors: 823 },
    { hour: '2 PM', visitors: 925 },
    { hour: '3 PM', visitors: 987 },
    { hour: '4 PM', visitors: 856 },
    { hour: '5 PM', visitors: 734 },
    { hour: '6 PM', visitors: 612 },
    { hour: '7 PM', visitors: 445 },
    { hour: '8 PM', visitors: 267 },
];

export interface Product {
    id: string;
    name: string;
    price: number;
    category: 'food' | 'merch' | 'photo' | 'arcade' | 'parking';
    image?: string;
    stock?: number;
}

export const mockProducts: Product[] = [
    // Food & Beverage
    { id: 'f1', name: 'Classic Hot Dog', price: 8.50, category: 'food', image: '🌭', stock: 150 },
    { id: 'f2', name: 'Large Popcorn', price: 6.00, category: 'food', image: '🍿', stock: 80 },
    { id: 'f3', name: 'Fountain Drink', price: 4.50, category: 'food', image: '🥤', stock: 500 },
    { id: 'f4', name: 'Soft Serve Ice Cream', price: 5.50, category: 'food', image: '🍦', stock: 45 },
    { id: 'f5', name: 'Cheeseburger Combo', price: 14.00, category: 'food', image: '🍔', stock: 120 },
    { id: 'f6', name: 'Pizza Slice', price: 7.00, category: 'food', image: '🍕', stock: 60 },
    
    // Merchandise
    { id: 'm1', name: 'Park T-Shirt', price: 25.00, category: 'merch', image: '👕', stock: 200 },
    { id: 'm2', name: 'Souvenir Cap', price: 18.00, category: 'merch', image: '🧢', stock: 15 },
    { id: 'm3', name: 'Plush Mascot', price: 30.00, category: 'merch', image: '🧸', stock: 30 },
    { id: 'm4', name: 'Key Chain', price: 5.00, category: 'merch', image: '🔑', stock: 350 },
    
    // Photo
    { id: 'p1', name: 'Ride Photo', price: 15.00, category: 'photo', image: '📸', stock: 1000 },
    { id: 'p2', name: 'Digital Album', price: 35.00, category: 'photo', image: '💾', stock: 1000 },
    
    // Arcade
    { id: 'a1', name: '50 Credits', price: 10.00, category: 'arcade', image: '🪙', stock: 5000 },
    { id: 'a2', name: '100 Credits + Bonus', price: 20.00, category: 'arcade', image: '🎰', stock: 5000 },
    
    // Parking
    { id: 'pk1', name: 'Standard Parking', price: 20.00, category: 'parking', image: '🚗', stock: 200 },
    { id: 'pk2', name: 'VIP Parking', price: 40.00, category: 'parking', image: '🏎️', stock: 50 },
];

