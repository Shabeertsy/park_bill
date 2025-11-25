import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Ticket,
    Users,
    TrendingUp,
    Settings,
    Moon,
    Sun,
    ChevronLeft,
    ChevronRight,
    ShoppingCart,
    Box,
    BookOpen,
    Shield,
    UserCog,
    UsersRound,
    Package,
    DollarSign,
    ChevronDown,
    ChevronUp
} from 'lucide-react';
import { useState } from 'react';
import { useThemeStore } from '../../stores/useThemeStore';

interface ProfessionalSidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export default function ProfessionalSidebar({ activeTab, onTabChange }: ProfessionalSidebarProps) {
    const [collapsed, setCollapsed] = useState(false);
    const [managementExpanded, setManagementExpanded] = useState(false);
    const { theme, toggleTheme } = useThemeStore();

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'tickets', label: 'Tickets', icon: Ticket },
        { id: 'pos', label: 'Shop / POS', icon: ShoppingCart },
        { id: 'inventory', label: 'Inventory', icon: Box },
        { id: 'visitors', label: 'Visitors', icon: Users },
        { id: 'analytics', label: 'Analytics', icon: TrendingUp },
        { id: 'docs', label: 'Documentation', icon: BookOpen },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    const managementItems = [
        { id: 'admin-settings', label: 'Admin Settings', icon: Shield },
        { id: 'user-roles', label: 'User Role Management', icon: UserCog },
        { id: 'user-management', label: 'User Management', icon: UsersRound },
        { id: 'inventory-management', label: 'Inventory Management', icon: Package },
        { id: 'ticket-pricing', label: 'Ticket Pricing', icon: DollarSign },
    ];

    return (
        <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0, width: collapsed ? 80 : 280 }}
            transition={{ duration: 0.3 }}
            className="h-screen sticky top-0 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 flex flex-col"
        >
            {/* Logo Section */}
            <div className="p-6 border-b border-gray-200 dark:border-slate-800">
                <div className="flex items-center justify-between">
                    {!collapsed && (
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                                <span className="text-white font-bold text-xl">🎢</span>
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-gray-900 dark:text-white">FunPark</h1>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Billing System</p>
                            </div>
                        </div>
                    )}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-400 transition-colors"
                    >
                        {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-semibold'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'
                                }`}
                            title={collapsed ? item.label : undefined}
                        >
                            <Icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''}`} />
                            {!collapsed && <span>{item.label}</span>}
                            {!collapsed && isActive && (
                                <div className="ml-auto w-2 h-2 rounded-full bg-emerald-500"></div>
                            )}
                        </button>
                    );
                })}

                {/* Management Section */}
                {!collapsed && (
                    <div className="pt-4 mt-4 border-t border-gray-200 dark:border-slate-700">
                        <button
                            onClick={() => setManagementExpanded(!managementExpanded)}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            <Settings className="w-5 h-5" />
                            <span className="flex-1 text-left font-semibold">Management</span>
                            {managementExpanded ? (
                                <ChevronUp className="w-4 h-4" />
                            ) : (
                                <ChevronDown className="w-4 h-4" />
                            )}
                        </button>

                        <AnimatePresence>
                            {managementExpanded && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                >
                                    <div className="ml-4 mt-2 space-y-1 border-l-2 border-gray-200 dark:border-slate-700 pl-2">
                                        {managementItems.map((item) => {
                                            const Icon = item.icon;
                                            const isActive = activeTab === item.id;
                                            return (
                                                <button
                                                    key={item.id}
                                                    onClick={() => onTabChange(item.id)}
                                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                                                        isActive
                                                            ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-semibold'
                                                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                                                    }`}
                                                >
                                                    <Icon className="w-4 h-4" />
                                                    <span className="flex-1 text-left">{item.label}</span>
                                                    {isActive && (
                                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-gray-200 dark:border-slate-800 space-y-2">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                    title={collapsed ? (theme === 'dark' ? 'Light Mode' : 'Dark Mode') : undefined}
                >
                    {theme === 'dark' ? (
                        <Sun className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''}`} />
                    ) : (
                        <Moon className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''}`} />
                    )}
                    {!collapsed && <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
                </button>

                {/* User Profile */}
                {!collapsed && (
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50 dark:bg-slate-800">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
                            A
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">Admin User</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">admin@funpark.com</p>
                        </div>
                    </div>
                )}
            </div>
        </motion.aside>
    );
}
