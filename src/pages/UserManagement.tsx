import { useState } from 'react';
import { Search, Filter, Download, Eye, Ban, CheckCircle } from 'lucide-react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function UserManagement() {
  const [selectedUser, setSelectedUser] = useState<Record<string, unknown> | null>(null);

  const users = [
    { id: '1', name: 'Chidi Okafor', phone: '+234 801 234 5678', referralCode: 'CHIDI2024', packagesSent: 45, packagesTracked: 89, walletBalance: 25400, xpLevel: 12, joinedDate: '2024-01-15', status: 'active' },
    { id: '2', name: 'Amina Bello', phone: '+234 802 345 6789', referralCode: 'AMINA2024', packagesSent: 38, packagesTracked: 72, walletBalance: 18900, xpLevel: 10, joinedDate: '2024-02-20', status: 'active' },
    { id: '3', name: 'Tunde Adeyemi', phone: '+234 803 456 7890', referralCode: 'TUNDE2024', packagesSent: 52, packagesTracked: 15, walletBalance: 31200, xpLevel: 14, joinedDate: '2024-01-08', status: 'active' },
    { id: '4', name: 'Ngozi Eze', phone: '+234 804 567 8901', referralCode: 'NGOZI2024', packagesSent: 12, packagesTracked: 156, walletBalance: 42500, xpLevel: 18, joinedDate: '2023-12-03', status: 'active' },
    { id: '5', name: 'Yusuf Ibrahim', phone: '+234 805 678 9012', referralCode: 'YUSUF2024', packagesSent: 67, packagesTracked: 23, walletBalance: 15800, xpLevel: 11, joinedDate: '2024-03-12', status: 'inactive' },
  ];

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'referralCode', label: 'Referral Code' },
    {
      key: 'packagesSent',
      label: 'Sent',
      render: (value: unknown) => <span className="font-semibold text-blue-600">{value}</span>
    },
    {
      key: 'packagesTracked',
      label: 'Tracked',
      render: (value: unknown) => <span className="font-semibold text-green-600">{value}</span>
    },
    {
      key: 'walletBalance',
      label: 'Wallet',
      render: (value: unknown) => `₦${Number(value).toLocaleString()}`
    },
    {
      key: 'xpLevel',
      label: 'XP Level',
      render: (value: unknown) => (
        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
          Level {value}
        </span>
      )
    },
    { key: 'joinedDate', label: 'Joined' },
    {
      key: 'status',
      label: 'Status',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {String(value)}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: Record<string, unknown>) => (
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedUser(row);
            }}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage all registered users</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Download}>
            Export
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>

        <Table columns={columns} data={users} onRowClick={setSelectedUser} />
      </div>

      <Modal
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title="User Profile"
        size="xl"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {String(selectedUser.name).charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900">{String(selectedUser.name)}</h3>
                <p className="text-gray-600">{String(selectedUser.phone)}</p>
                <div className="flex gap-2 mt-3">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                    Level {selectedUser.xpLevel}
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    Gold Badge
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" icon={CheckCircle}>
                  Verify
                </Button>
                <Button variant="danger" size="sm" icon={Ban}>
                  Suspend
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-blue-600 mb-1">Wallet Balance</div>
                <div className="text-2xl font-bold text-gray-900">₦{Number(selectedUser.walletBalance).toLocaleString()}</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-green-600 mb-1">Packages Sent</div>
                <div className="text-2xl font-bold text-gray-900">{selectedUser.packagesSent}</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-sm text-purple-600 mb-1">Packages Tracked</div>
                <div className="text-2xl font-bold text-gray-900">{selectedUser.packagesTracked}</div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Activity Timeline</h4>
              <div className="space-y-3">
                {[
                  { action: 'Tracked package #TRK12345', time: '2 hours ago' },
                  { action: 'Sent package to Abuja', time: '1 day ago' },
                  { action: 'Referred new user', time: '3 days ago' },
                  { action: 'Withdrew ₦5,000', time: '5 days ago' },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-900">{activity.action}</div>
                      <div className="text-xs text-gray-500">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Device Information</h4>
              <div className="p-4 bg-gray-50 rounded-lg space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Device</span>
                  <span className="font-semibold text-gray-900">iPhone 13 Pro</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">OS</span>
                  <span className="font-semibold text-gray-900">iOS 17.2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Login</span>
                  <span className="font-semibold text-gray-900">Today at 10:23 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">IP Address</span>
                  <span className="font-semibold text-gray-900">102.89.34.12</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
