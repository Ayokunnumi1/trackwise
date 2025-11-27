import { Save } from 'lucide-react';
import Button from '../components/Button';
import Table from '../components/Table';

export default function CommissionManagement() {
  const commissionLogs = [
    { date: '2024-11-26 10:30', admin: 'Super Admin', action: 'Updated tracking commission', oldValue: '15%', newValue: '18%' },
    { date: '2024-11-25 14:20', admin: 'Finance Admin', action: 'Updated platform share', oldValue: '8%', newValue: '10%' },
    { date: '2024-11-24 09:15', admin: 'Super Admin', action: 'Updated referral reward', oldValue: '₦500', newValue: '₦800' },
  ];

  const logColumns = [
    { key: 'date', label: 'Date & Time' },
    { key: 'admin', label: 'Admin' },
    { key: 'action', label: 'Action' },
    { key: 'oldValue', label: 'Old Value' },
    { key: 'newValue', label: 'New Value' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Commission Management</h1>
        <p className="text-gray-600">Configure pricing tiers and commission rates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Price Tiers</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Base Tracking Fee
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="50"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Base Listing Fee
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="100"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Premium Tier Multiplier
              </label>
              <input
                type="number"
                step="0.1"
                defaultValue="1.5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Commission Rates</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tracker Commission
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="18"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  %
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver Commission
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="12"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  %
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Platform Share
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="10"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  %
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Reward Values</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Referral Reward
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="800"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Package Bonus
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="500"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cashback Rate
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="5"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  %
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Auto-Assignment</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Distance for Assignment
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="5"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  km
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assignment Timeout
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="30"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  seconds
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="auto-reassign"
                defaultChecked
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="auto-reassign" className="text-sm text-gray-700">
                Enable auto-reassignment on failure
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button icon={Save}>
          Save All Changes
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">Change History</h3>
        </div>
        <Table columns={logColumns} data={commissionLogs} />
      </div>
    </div>
  );
}
