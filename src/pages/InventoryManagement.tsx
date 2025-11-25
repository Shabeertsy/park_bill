import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Plus,
    Search,
    Edit,
    Trash2,
    Package,
    Tag,
    DollarSign,
    BarChart3,
    Filter,
    X
} from 'lucide-react';

interface InventoryItem {
    id: string;
    name: string;
    category: string;
    quantity: number;
    price: number;
    cost: number;
    sku: string;
    status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

interface Category {
    id: string;
    name: string;
    description: string;
    itemCount: number;
}

export default function InventoryManagement() {
    const [activeView, setActiveView] = useState<'items' | 'categories'>('items');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [showItemModal, setShowItemModal] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    // Mock data
    const [categories, setCategories] = useState<Category[]>([
        { id: '1', name: 'Food & Beverages', description: 'Snacks, drinks, and meals', itemCount: 25 },
        { id: '2', name: 'Merchandise', description: 'Souvenirs and gifts', itemCount: 18 },
        { id: '3', name: 'Tickets', description: 'Entry and ride tickets', itemCount: 8 },
        { id: '4', name: 'Equipment', description: 'Park equipment and supplies', itemCount: 12 },
    ]);

    const [items, setItems] = useState<InventoryItem[]>([
        {
            id: '1',
            name: 'Popcorn (Large)',
            category: 'Food & Beverages',
            quantity: 150,
            price: 120,
            cost: 40,
            sku: 'FB-001',
            status: 'in-stock'
        },
        {
            id: '2',
            name: 'Soft Drink (500ml)',
            category: 'Food & Beverages',
            quantity: 25,
            price: 60,
            cost: 20,
            sku: 'FB-002',
            status: 'low-stock'
        },
        {
            id: '3',
            name: 'T-Shirt (Adult)',
            category: 'Merchandise',
            quantity: 0,
            price: 499,
            cost: 200,
            sku: 'MER-001',
            status: 'out-of-stock'
        },
        {
            id: '4',
            name: 'Keychain',
            category: 'Merchandise',
            quantity: 200,
            price: 99,
            cost: 30,
            sku: 'MER-002',
            status: 'in-stock'
        },
    ]);

    const filteredItems = items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.sku.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    const stats = {
        totalItems: items.length,
        totalValue: items.reduce((sum, item) => sum + (item.quantity * item.price), 0),
        lowStock: items.filter(i => i.status === 'low-stock').length,
        outOfStock: items.filter(i => i.status === 'out-of-stock').length,
    };

    const ItemModal = () => (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
                <div className="sticky top-0 bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-5 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">
                        {editingItem ? 'Edit Item' : 'Add New Item'}
                    </h3>
                    <button
                        onClick={() => {
                            setShowItemModal(false);
                            setEditingItem(null);
                        }}
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>
                <div className="p-6">
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Item Name *
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                    placeholder="Enter item name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    SKU *
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                    placeholder="SKU-001"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Category *
                                </label>
                                <select className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500">
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Quantity *
                                </label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Cost Price (₹) *
                                </label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                    placeholder="0.00"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Selling Price (₹) *
                                </label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>
                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowItemModal(false);
                                    setEditingItem(null);
                                }}
                                className="flex-1 px-6 py-3 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg transition-all"
                            >
                                {editingItem ? 'Update Item' : 'Add Item'}
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );

    const CategoryModal = () => (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full"
            >
                <div className="sticky top-0 bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-5 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">
                        {editingCategory ? 'Edit Category' : 'Add New Category'}
                    </h3>
                    <button
                        onClick={() => {
                            setShowCategoryModal(false);
                            setEditingCategory(null);
                        }}
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                </div>
                <div className="p-6">
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Category Name *
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                placeholder="Enter category name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Description
                            </label>
                            <textarea
                                rows={3}
                                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                placeholder="Enter category description"
                            />
                        </div>
                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowCategoryModal(false);
                                    setEditingCategory(null);
                                }}
                                className="flex-1 px-6 py-3 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg transition-all"
                            >
                                {editingCategory ? 'Update Category' : 'Add Category'}
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Inventory Management</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your inventory items and categories</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveView('items')}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            activeView === 'items'
                                ? 'bg-emerald-500 text-white'
                                : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
                        }`}
                    >
                        <Package className="w-4 h-4 inline mr-2" />
                        Items
                    </button>
                    <button
                        onClick={() => setActiveView('categories')}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            activeView === 'categories'
                                ? 'bg-emerald-500 text-white'
                                : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
                        }`}
                    >
                        <Tag className="w-4 h-4 inline mr-2" />
                        Categories
                    </button>
                </div>
            </div>

            {activeView === 'items' ? (
                <>
                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
                        >
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Items</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalItems}</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
                        >
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Value</p>
                            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
                                ₹{stats.totalValue.toLocaleString()}
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
                        >
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Low Stock</p>
                            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mt-2">{stats.lowStock}</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
                        >
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Out of Stock</p>
                            <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-2">{stats.outOfStock}</p>
                        </motion.div>
                    </div>

                    {/* Filters and Actions */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search items..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="px-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="all">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                                ))}
                            </select>
                            <button
                                onClick={() => setShowItemModal(true)}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg transition-all"
                            >
                                <Plus className="w-5 h-5" />
                                Add Item
                            </button>
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Item</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Category</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Quantity</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Cost</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Price</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Status</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                                    {filteredItems.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="font-semibold text-gray-900 dark:text-white">{item.name}</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.sku}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{item.category}</td>
                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{item.quantity}</td>
                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">₹{item.cost}</td>
                                            <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">₹{item.price}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                                                    item.status === 'in-stock' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                                                    item.status === 'low-stock' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                                                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-600 rounded-lg">
                                                        <Edit className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                                    </button>
                                                    <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                                                        <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Categories View */}
                    <div className="flex justify-end">
                        <button
                            onClick={() => setShowCategoryModal(true)}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg transition-all"
                        >
                            <Plus className="w-5 h-5" />
                            Add Category
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {categories.map((category) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                                        <Tag className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                                            <Edit className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                        </button>
                                        <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                                            <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                                        </button>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{category.name}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{category.description}</p>
                                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Items</span>
                                    <span className="text-lg font-bold text-gray-900 dark:text-white">{category.itemCount}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </>
            )}

            {/* Modals */}
            {showItemModal && <ItemModal />}
            {showCategoryModal && <CategoryModal />}
        </div>
    );
}
