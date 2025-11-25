import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    UserCog,
    Plus,
    Search,
    Edit,
    Trash2,
    Users,
    Shield,
    Eye
} from 'lucide-react';
import type { Role } from '../types/user';
import { mockRoles, mockPermissions } from '../data/userData';

export default function UserRoleManagement() {
    const [roles, setRoles] = useState<Role[]>(mockRoles);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [showModal, setShowModal] = useState(false);

    const filteredRoles = roles.filter(role =>
        role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDeleteRole = (roleId: string) => {
        if (confirm('Are you sure you want to delete this role?')) {
            setRoles(roles.filter(r => r.id !== roleId));
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">User Role Management</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Manage user roles and permissions</p>
                </div>
                <button
                    onClick={() => {
                        setSelectedRole(null);
                        setShowModal(true);
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg transition-all"
                >
                    <Plus className="w-5 h-5" />
                    Create Role
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Roles</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{roles.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                            <Shield className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Users</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                {roles.reduce((sum, role) => sum + role.userCount, 0)}
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Permissions</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{mockPermissions.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                            <UserCog className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Active Roles</p>
                            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
                                {roles.filter(r => r.userCount > 0).length}
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center">
                            <Shield className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Search */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search roles by name or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>
            </div>

            {/* Roles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRoles.map((role, index) => (
                    <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                    >
                        {/* Role Header */}
                        <div className="p-6 border-b border-gray-200 dark:border-slate-700" style={{ backgroundColor: `${role.color}10` }}>
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                                        style={{ backgroundColor: role.color }}
                                    >
                                        <Shield className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{role.name}</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{role.userCount} users</p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{role.description}</p>
                        </div>

                        {/* Permissions Preview */}
                        <div className="p-6">
                            <div className="mb-4">
                                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Permissions ({role.permissions.length})
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {role.permissions.slice(0, 3).map((permId) => {
                                        const perm = mockPermissions.find(p => p.id === permId);
                                        return perm ? (
                                            <span
                                                key={permId}
                                                className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-xs font-medium text-gray-700 dark:text-gray-300 rounded"
                                            >
                                                {perm.name}
                                            </span>
                                        ) : null;
                                    })}
                                    {role.permissions.length > 3 && (
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-xs font-medium text-gray-700 dark:text-gray-300 rounded">
                                            +{role.permissions.length - 3} more
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                                <button
                                    onClick={() => {
                                        setSelectedRole(role);
                                        setShowModal(true);
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white rounded-lg transition-colors"
                                    title="View Details"
                                >
                                    <Eye className="w-4 h-4" />
                                    <span className="text-sm font-medium">View</span>
                                </button>
                                <button
                                    onClick={() => {
                                        setSelectedRole(role);
                                        setShowModal(true);
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg transition-colors"
                                    title="Edit Role"
                                >
                                    <Edit className="w-4 h-4" />
                                    <span className="text-sm font-medium">Edit</span>
                                </button>
                                <button
                                    onClick={() => handleDeleteRole(role.id)}
                                    className="px-4 py-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                                    title="Delete Role"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filteredRoles.length === 0 && (
                <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <UserCog className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400">No roles found</p>
                </div>
            )}
        </div>
    );
}
