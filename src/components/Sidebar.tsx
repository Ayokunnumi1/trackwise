import {
  LayoutDashboard, Users, Truck, Package, Route, Wallet,
  Percent, Gift, Award, MessageSquare, Bell, Settings,
  FileText, ChevronDown, X
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activePage, onNavigate, isOpen, onClose }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleMenu = (menu: string) => {
    setExpandedMenus(prev =>
      prev.includes(menu)
        ? prev.filter(m => m !== menu)
        : [...prev, menu]
    );
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'users',
      label: 'User Management',
      icon: Users,
      submenu: [
        { id: 'users-list', label: 'All Users' },
        { id: 'user-profile', label: 'User Profile' }
      ]
    },
    {
      id: 'vehicles',
      label: 'Vehicle & Drivers',
      icon: Truck,
      submenu: [
        { id: 'vehicles-list', label: 'All Vehicles' },
        { id: 'vehicles-add', label: 'Add Vehicle' }
      ]
    },
    { id: 'packages', label: 'Package Management', icon: Package },
    { id: 'trips', label: 'Trip Management', icon: Route },
    { id: 'wallet', label: 'Wallet Management', icon: Wallet },
    { id: 'commission', label: 'Commission', icon: Percent },
    { id: 'referrals', label: 'Referral Campaigns', icon: Gift },
    { id: 'promos', label: 'Promo Campaigns', icon: Award },
    { id: 'xp', label: 'XP & Badges', icon: Award },
    { id: 'greetings', label: 'Greetings', icon: MessageSquare },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'System Settings', icon: Settings },
    { id: 'audit', label: 'Audit Logs', icon: FileText },
  ];

  const handleNavigation = (pageId: string) => {
    onNavigate(pageId);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-white border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col h-screen
      `}>
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Trackwise</h1>
              <p className="text-xs text-gray-500">Admin Portal</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          {menuItems.map((item) => (
            <div key={item.id} className="mb-1">
              {item.submenu ? (
                <>
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${
                      expandedMenus.includes(item.id) ? 'rotate-180' : ''
                    }`} />
                  </button>
                  {expandedMenus.includes(item.id) && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.submenu.map(subItem => (
                        <button
                          key={subItem.id}
                          onClick={() => handleNavigation(subItem.id)}
                          className={`w-full text-left px-4 py-2 text-sm rounded-lg transition-colors ${
                            activePage === subItem.id
                              ? 'bg-blue-50 text-blue-600 font-medium'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {subItem.label}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activePage === item.id
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
