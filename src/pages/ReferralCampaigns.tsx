import { Plus, Upload, Search, Filter } from 'lucide-react';
import { useState } from 'react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function ReferralCampaigns() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const campaigns = [
    { id: '1', name: 'New User Bonus', code: 'WELCOME2024', referrals: 234, earnings: 187200, discount: 20, status: 'active' },
    { id: '2', name: 'Student Campaign', code: 'STUDENT50', referrals: 156, earnings: 124800, discount: 50, status: 'active' },
    { id: '3', name: 'Holiday Special', code: 'HOLIDAY30', referrals: 89, earnings: 71200, discount: 30, status: 'paused' },
    { id: '4', name: 'VIP Referrals', code: 'VIP100', referrals: 45, earnings: 36000, discount: 100, status: 'active' },
  ];

  const columns = [
    { key: 'name', label: 'Campaign Name' },
    { key: 'code', label: 'Referral Code' },
    {
      key: 'referrals',
      label: 'Total Referrals',
      render: (value: unknown) => <span className="font-semibold text-blue-600">{value}</span>
    },
    {
      key: 'earnings',
      label: 'Total Earnings',
      render: (value: unknown) => <span className="font-semibold text-green-600">₦{Number(value).toLocaleString()}</span>
    },
    {
      key: 'discount',
      label: 'Discount',
      render: (value: unknown) => `${value}%`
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
          <h1 className="text-2xl font-bold text-gray-900">Referral Campaigns</h1>
          <p className="text-gray-600">Create and manage referral programs</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Upload}>
            Upload CSV
          </Button>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>
            Create Campaign
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>

        <Table columns={columns} data={campaigns} />
      </div>

      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Referral Campaign"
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
              placeholder="e.g., New User Bonus"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Referral Code
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., WELCOME2024"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount Percentage
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="20"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  %
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Referrer Reward
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="800"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Campaign description..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit" fullWidth>Create Campaign</Button>
            <Button type="button" variant="outline" fullWidth onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
