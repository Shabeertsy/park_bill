export interface DashboardStats {
    totalRevenue: number;
    revenueChange: number;
    ticketsSold: number;
    ticketsChange: number;
    activeVisitors: number;
    visitorsChange: number;
    foodRevenue: number;
    foodChange: number;
}

export interface ChartData {
    name: string;
    revenue: number;
    tickets: number;
    visitors: number;
}

export interface TicketType {
    id: string;
    name: string;
    count: number;
    revenue: number;
    color: string;
}

export interface RecentTransaction {
    id: string;
    type: 'ticket' | 'food' | 'shop';
    description: string;
    amount: number;
    time: string;
    status: 'completed' | 'pending' | 'refunded';
}

export interface PeakHour {
    hour: string;
    visitors: number;
}
