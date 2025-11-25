import type { Role, User, Permission } from '../types/user';

export const mockPermissions: Permission[] = [
    // Dashboard Permissions
    { id: 'view_dashboard', name: 'View Dashboard', category: 'Dashboard', description: 'Access to main dashboard' },
    { id: 'view_analytics', name: 'View Analytics', category: 'Dashboard', description: 'View analytics and reports' },
    
    // Ticket Permissions
    { id: 'view_tickets', name: 'View Tickets', category: 'Tickets', description: 'View ticket information' },
    { id: 'create_tickets', name: 'Create Tickets', category: 'Tickets', description: 'Create new tickets' },
    { id: 'edit_tickets', name: 'Edit Tickets', category: 'Tickets', description: 'Modify existing tickets' },
    { id: 'delete_tickets', name: 'Delete Tickets', category: 'Tickets', description: 'Delete tickets' },
    { id: 'print_tickets', name: 'Print Tickets', category: 'Tickets', description: 'Print ticket receipts' },
    
    // POS Permissions
    { id: 'access_pos', name: 'Access POS', category: 'POS', description: 'Access point of sale system' },
    { id: 'process_sales', name: 'Process Sales', category: 'POS', description: 'Process sales transactions' },
    { id: 'refund_sales', name: 'Refund Sales', category: 'POS', description: 'Process refunds' },
    
    // Inventory Permissions
    { id: 'view_inventory', name: 'View Inventory', category: 'Inventory', description: 'View inventory levels' },
    { id: 'manage_inventory', name: 'Manage Inventory', category: 'Inventory', description: 'Add/edit inventory items' },
    { id: 'adjust_stock', name: 'Adjust Stock', category: 'Inventory', description: 'Adjust stock levels' },
    
    // User Management Permissions
    { id: 'view_users', name: 'View Users', category: 'Users', description: 'View user list' },
    { id: 'create_users', name: 'Create Users', category: 'Users', description: 'Create new users' },
    { id: 'edit_users', name: 'Edit Users', category: 'Users', description: 'Modify user details' },
    { id: 'delete_users', name: 'Delete Users', category: 'Users', description: 'Delete users' },
    { id: 'manage_roles', name: 'Manage Roles', category: 'Users', description: 'Create and edit user roles' },
    
    // Settings Permissions
    { id: 'view_settings', name: 'View Settings', category: 'Settings', description: 'View system settings' },
    { id: 'edit_settings', name: 'Edit Settings', category: 'Settings', description: 'Modify system settings' },
    { id: 'manage_pricing', name: 'Manage Pricing', category: 'Settings', description: 'Manage ticket pricing' },
];

export const mockRoles: Role[] = [
    {
        id: '1',
        name: 'Super Admin',
        description: 'Full system access with all permissions',
        permissions: mockPermissions.map(p => p.id),
        userCount: 2,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        color: '#ef4444'
    },
    {
        id: '2',
        name: 'Manager',
        description: 'Manage operations and view reports',
        permissions: [
            'view_dashboard', 'view_analytics', 'view_tickets', 'create_tickets', 
            'edit_tickets', 'print_tickets', 'access_pos', 'process_sales', 
            'refund_sales', 'view_inventory', 'manage_inventory', 'view_users'
        ],
        userCount: 5,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-02-10T14:30:00Z',
        color: '#f59e0b'
    },
    {
        id: '3',
        name: 'Cashier',
        description: 'Handle ticket sales and POS operations',
        permissions: [
            'view_dashboard', 'view_tickets', 'create_tickets', 'print_tickets',
            'access_pos', 'process_sales'
        ],
        userCount: 12,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        color: '#10b981'
    },
    {
        id: '4',
        name: 'Inventory Manager',
        description: 'Manage inventory and stock levels',
        permissions: [
            'view_dashboard', 'view_inventory', 'manage_inventory', 'adjust_stock'
        ],
        userCount: 3,
        createdAt: '2024-01-20T09:00:00Z',
        updatedAt: '2024-01-20T09:00:00Z',
        color: '#3b82f6'
    },
    {
        id: '5',
        name: 'Viewer',
        description: 'Read-only access to reports and analytics',
        permissions: [
            'view_dashboard', 'view_analytics', 'view_tickets', 'view_inventory'
        ],
        userCount: 8,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        color: '#6366f1'
    }
];

export const mockUsers: User[] = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@funpark.com',
        phone: '+91 98765 43210',
        role: 'Super Admin',
        roleId: '1',
        status: 'active',
        department: 'Administration',
        joinedDate: '2024-01-15T10:00:00Z',
        lastLogin: '2025-11-25T09:30:00Z'
    },
    {
        id: '2',
        name: 'Sarah Johnson',
        email: 'sarah.j@funpark.com',
        phone: '+91 98765 43211',
        role: 'Manager',
        roleId: '2',
        status: 'active',
        department: 'Operations',
        joinedDate: '2024-02-01T08:00:00Z',
        lastLogin: '2025-11-25T10:15:00Z'
    },
    {
        id: '3',
        name: 'Mike Wilson',
        email: 'mike.w@funpark.com',
        phone: '+91 98765 43212',
        role: 'Cashier',
        roleId: '3',
        status: 'active',
        department: 'Sales',
        joinedDate: '2024-02-15T09:00:00Z',
        lastLogin: '2025-11-25T08:45:00Z'
    },
    {
        id: '4',
        name: 'Emily Brown',
        email: 'emily.b@funpark.com',
        phone: '+91 98765 43213',
        role: 'Cashier',
        roleId: '3',
        status: 'active',
        department: 'Sales',
        joinedDate: '2024-03-01T09:00:00Z',
        lastLogin: '2025-11-24T16:30:00Z'
    },
    {
        id: '5',
        name: 'David Lee',
        email: 'david.l@funpark.com',
        phone: '+91 98765 43214',
        role: 'Inventory Manager',
        roleId: '4',
        status: 'active',
        department: 'Inventory',
        joinedDate: '2024-03-10T08:30:00Z',
        lastLogin: '2025-11-25T07:20:00Z'
    },
    {
        id: '6',
        name: 'Lisa Anderson',
        email: 'lisa.a@funpark.com',
        phone: '+91 98765 43215',
        role: 'Manager',
        roleId: '2',
        status: 'active',
        department: 'Customer Service',
        joinedDate: '2024-04-01T09:00:00Z',
        lastLogin: '2025-11-25T11:00:00Z'
    },
    {
        id: '7',
        name: 'Robert Taylor',
        email: 'robert.t@funpark.com',
        phone: '+91 98765 43216',
        role: 'Viewer',
        roleId: '5',
        status: 'inactive',
        department: 'Analytics',
        joinedDate: '2024-05-15T10:00:00Z',
        lastLogin: '2025-11-20T14:30:00Z'
    },
    {
        id: '8',
        name: 'Jennifer Martinez',
        email: 'jennifer.m@funpark.com',
        phone: '+91 98765 43217',
        role: 'Cashier',
        roleId: '3',
        status: 'active',
        department: 'Sales',
        joinedDate: '2024-06-01T09:00:00Z',
        lastLogin: '2025-11-25T09:00:00Z'
    },
    {
        id: '9',
        name: 'James White',
        email: 'james.w@funpark.com',
        phone: '+91 98765 43218',
        role: 'Cashier',
        roleId: '3',
        status: 'suspended',
        department: 'Sales',
        joinedDate: '2024-07-10T09:00:00Z',
        lastLogin: '2025-11-15T12:00:00Z'
    },
    {
        id: '10',
        name: 'Maria Garcia',
        email: 'maria.g@funpark.com',
        phone: '+91 98765 43219',
        role: 'Manager',
        roleId: '2',
        status: 'active',
        department: 'Operations',
        joinedDate: '2024-08-01T08:00:00Z',
        lastLogin: '2025-11-25T10:45:00Z'
    }
];
