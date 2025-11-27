import { Plus, Upload, Search, Filter, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function PromoCampaigns() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const promos = [
    { id: '1', name: 'Flash Sale', code: 'FLASH50', users: 1234, cost: 617000, revenue: 2468000, roi: 300, status: 'active' },
    { id: '2', name: 'Weekend Deal', code: 'WEEKEND30', users: 892, cost: 267600, revenue: 890400, roi: 233, status: 'active' },
    { id: '3', name: 'First Package Free', code: 'FIRST100', users: 456, cost: 456000, revenue: 912000, roi: 100, status: 'ended' },
  ];

  const columns = [
    { key: 'name', label: 'Campaign Name' },
    { key: 'code', label: 'Promo Code' },
    {
      key: 'users',
      label: 'Users',
      render: (value: unknown) => <span className="font-semibold text-blue-600">{value}</span>
    },
    {
      key: 'cost',
      label: 'Cost',
      render: (value: unknown) => `₦${Number(value).toLocaleString()}`
    },
    {
      key: 'revenue',
      label: 'Revenue',
      render: (value: unknown) => <span className="text-green-600">₦{Number(value).toLocaleString()}</span>
    },
    {
      key: 'roi',
      label: 'ROI',
      render: (value: unknown) => <span className="font-semibold text-purple-600">{value}%</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value === 'active' ? 'bg-green-100 text-green-700' :
          value === 'paused' ? 'bg-orange-100 text-orange-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {String(value)}
        </span>
      )
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Promo Campaigns</h1>
          <p className="text-gray-600">Manage promotional campaigns and track ROI</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Upload}>
            Upload CSV
          </Button>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>
            Create Promo
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Best Influencer</h3>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">Chidi Okafor</p>
          <p className="text-sm text-gray-600">1,234 conversions</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Cost per User</h3>
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">₦512</p>
          <p className="text-sm text-green-600">-15% from last month</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Average ROI</h3>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">211%</p>
          <p className="text-sm text-green-600">+8% from last month</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search promos..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>

        <Table columns={columns} data={promos} />
      </div>

      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Promo Campaign"
        size="lg"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Campaign Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Flash Sale"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Promo Code
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., FLASH50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount Type
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Percentage</option>
                <option>Fixed Amount</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount Value
              </label>
              <input
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="50"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="datetime-local"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="datetime-local"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Usage Limit
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="1000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Audience
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Users</option>
              <option>New Users</option>
              <option>Premium Users</option>
              <option>Inactive Users</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit" fullWidth>Create Promo</Button>
            <Button type="button" variant="outline" fullWidth onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
