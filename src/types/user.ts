export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: string[];
    userCount: number;
    createdAt: string;
    updatedAt: string;
    color: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: string;
    roleId: string;
    status: 'active' | 'inactive' | 'suspended';
    avatar?: string;
    department: string;
    joinedDate: string;
    lastLogin?: string;
}

export interface Permission {
    id: string;
    name: string;
    category: string;
    description: string;
}
