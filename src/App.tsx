import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import VehicleManagement from './pages/VehicleManagement';
import PackageManagement from './pages/PackageManagement';
import TripManagement from './pages/TripManagement';
import WalletManagement from './pages/WalletManagement';
import CommissionManagement from './pages/CommissionManagement';
import ReferralCampaigns from './pages/ReferralCampaigns';
import PromoCampaigns from './pages/PromoCampaigns';
import XPBadges from './pages/XPBadges';
import GreetingsManagement from './pages/GreetingsManagement';
import Notifications from './pages/Notifications';
import SystemSettings from './pages/SystemSettings';
import AuditLogs from './pages/AuditLogs';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'users-list':
      case 'user-profile':
        return <UserManagement />;
      case 'vehicles-list':
      case 'vehicles-add':
        return <VehicleManagement />;
      case 'packages':
        return <PackageManagement />;
      case 'trips':
        return <TripManagement />;
      case 'wallet':
        return <WalletManagement />;
      case 'commission':
        return <CommissionManagement />;
      case 'referrals':
        return <ReferralCampaigns />;
      case 'promos':
        return <PromoCampaigns />;
      case 'xp':
        return <XPBadges />;
      case 'greetings':
        return <GreetingsManagement />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <SystemSettings />;
      case 'audit':
        return <AuditLogs />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
