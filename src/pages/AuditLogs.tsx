import { Search, Filter, Download } from 'lucide-react';
import Table from '../components/Table';
import Button from '../components/Button';

export default function AuditLogs() {
  const logs = [
    { id: '1', admin: 'Super Admin', actionType: 'UPDATE', module: 'Commission', oldValue: '15%', newValue: '18%', ip: '102.89.34.12', timestamp: '2024-11-26 10:30:15' },
    { id: '2', admin: 'Finance Admin', actionType: 'CREATE', module: 'Promo Campaign', oldValue: '-', newValue: 'FLASH50', ip: '102.89.34.45', timestamp: '2024-11-26 09:45:22' },
    { id: '3', admin: 'Support Admin', actionType: 'UPDATE', module: 'User Status', oldValue: 'active', newValue: 'suspended', ip: '102.89.34.78', timestamp: '2024-11-26 08:12:33' },
    { id: '4', admin: 'Super Admin', actionType: 'DELETE', module: 'Vehicle', oldValue: 'ABC-123-XY', newValue: '-', ip: '102.89.34.12', timestamp: '2024-11-25 16:20:45' },
    { id: '5', admin: 'Admin', actionType: 'UPDATE', module: 'XP Settings', oldValue: '50 XP', newValue: '100 XP', ip: '102.89.34.90', timestamp: '2024-11-25 14:55:10' },
    { id: '6', admin: 'Super Admin', actionType: 'CREATE', module: 'Referral Campaign', oldValue: '-', newValue: 'WELCOME2024', ip: '102.89.34.12', timestamp: '2024-11-25 11:30:00' },
  ];

  const columns = [
    { key: 'timestamp', label: 'Timestamp' },
    { key: 'admin', label: 'Admin User' },
    {
      key: 'actionType',
      label: 'Action',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value === 'CREATE' ? 'bg-green-100 text-green-700' :
          value === 'UPDATE' ? 'bg-blue-100 text-blue-700' :
          value === 'DELETE' ? 'bg-red-100 text-red-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {String(value)}
        </span>
      )
    },
    { key: 'module', label: 'Module' },
    {
      key: 'oldValue',
      label: 'Old Value',
      render: (value: unknown) => (
        <span className="text-gray-600 text-sm">{String(value) || '-'}</span>
      )
    },
    {
      key: 'newValue',
      label: 'New Value',
      render: (value: unknown) => (
        <span className="text-gray-900 text-sm font-semibold">{String(value) || '-'}</span>
      )
    },
    { key: 'ip', label: 'IP Address' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Logs</h1>
          <p className="text-gray-600">Track all administrative actions</p>
        </div>
        <Button variant="outline" icon={Download}>
          Export Logs
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search logs..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
              <option>All Actions</option>
              <option>CREATE</option>
              <option>UPDATE</option>
              <option>DELETE</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
              <option>All Modules</option>
              <option>Users</option>
              <option>Packages</option>
              <option>Vehicles</option>
              <option>Commission</option>
              <option>Campaigns</option>
            </select>
            <Button variant="outline" icon={Filter}>
              Filter
            </Button>
          </div>
        </div>

        <Table columns={columns} data={logs} />
      </div>
    </div>
  );
}
