import { useState } from 'react';
import { DollarSign, Ticket, Users, UtensilsCrossed } from 'lucide-react';
import ProfessionalSidebar from './components/layout/ProfessionalSidebar';
import ModernStatCard from './components/ui/ModernStatCard';
import RevenueChart from './components/charts/RevenueChart';
import TicketDistribution from './components/charts/TicketDistribution';
import PeakHoursChart from './components/charts/PeakHoursChart';
import RecentTransactions from './components/charts/RecentTransactions';
import TicketManagement from './pages/TicketManagement';
import POSInterface from './pages/POSInterface';
import InventoryDashboard from './pages/InventoryDashboard';
import Documentation from './pages/Documentation';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
// Management pages
import AdminSettings from './pages/AdminSettings';
import UserRoleManagement from './pages/UserRoleManagement';
import UserManagement from './pages/UserManagement';
import InventoryManagement from './pages/InventoryManagement';
import TicketPricing from './pages/TicketPricing';
import { mockStats, mockChartData, mockTicketTypes, mockTransactions, mockPeakHours } from './data/mockData';
import { formatNumber } from './lib/utils';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-950">
      <ProfessionalSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 overflow-auto custom-scrollbar">
        <div className="max-w-[1800px] mx-auto p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Header */}
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Dashboard Overview
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  Real-time insights into your amusement park operations
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <ModernStatCard
                  title="Total Revenue"
                  value={mockStats.totalRevenue}
                  change={mockStats.revenueChange}
                  icon={DollarSign}
                  gradient="stat-gradient-1"
                  delay={0.1}
                />
                <ModernStatCard
                  title="Tickets Sold"
                  value={formatNumber(mockStats.ticketsSold)}
                  change={mockStats.ticketsChange}
                  icon={Ticket}
                  gradient="stat-gradient-2"
                  delay={0.2}
                />
                <ModernStatCard
                  title="Active Visitors"
                  value={formatNumber(mockStats.activeVisitors)}
                  change={mockStats.visitorsChange}
                  icon={Users}
                  gradient="stat-gradient-3"
                  delay={0.3}
                />
                <ModernStatCard
                  title="Food Revenue"
                  value={mockStats.foodRevenue}
                  change={mockStats.foodChange}
                  icon={UtensilsCrossed}
                  gradient="stat-gradient-4"
                  delay={0.4}
                />
              </div>

              {/* Main Charts Section */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <RevenueChart data={mockChartData} />
                </div>
                <div>
                  <TicketDistribution data={mockTicketTypes} />
                </div>
              </div>

              {/* Secondary Charts Section */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <PeakHoursChart data={mockPeakHours} />
                </div>
                <div>
                  <RecentTransactions transactions={mockTransactions} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tickets' && (
            <TicketManagement />
          )}

          {activeTab === 'pos' && (
            <POSInterface />
          )}

          {activeTab === 'inventory' && (
            <InventoryDashboard />
          )}

          {activeTab === 'docs' && (
            <Documentation />
          )}

          {activeTab === 'analytics' && (
            <Analytics />
          )}

          {activeTab === 'settings' && (
            <Settings />
          )}

          {/* Management Pages */}
          {activeTab === 'admin-settings' && (
            <AdminSettings />
          )}

          {activeTab === 'user-roles' && (
            <UserRoleManagement />
          )}

          {activeTab === 'user-management' && (
            <UserManagement />
          )}

          {activeTab === 'inventory-management' && (
            <InventoryManagement />
          )}

          {activeTab === 'ticket-pricing' && (
            <TicketPricing />
          )}

          {activeTab !== 'dashboard' && activeTab !== 'tickets' && activeTab !== 'pos' && activeTab !== 'inventory' && activeTab !== 'docs' && activeTab !== 'analytics' && activeTab !== 'settings' && activeTab !== 'admin-settings' && activeTab !== 'user-roles' && activeTab !== 'user-management' && activeTab !== 'inventory-management' && activeTab !== 'ticket-pricing' && (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <div className="pro-card rounded-2xl p-12 max-w-md mx-auto">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                    {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                    This section is under development
                  </p>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="btn-primary"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
