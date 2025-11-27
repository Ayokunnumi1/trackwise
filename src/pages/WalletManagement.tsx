import { Search, Filter, Download, Eye } from 'lucide-react';
import { useState } from 'react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function WalletManagement() {
  const [selectedWallet, setSelectedWallet] = useState<Record<string, unknown> | null>(null);

  const wallets = [
    { userId: '1', userName: 'Chidi Okafor', lastWithdrawal: '2024-11-20', cashback: 5400, trackingEarnings: 12800, referralBonus: 3200, listingBonus: 4000, adjustments: 0, totalBalance: 25400 },
    { userId: '2', userName: 'Amina Bello', lastWithdrawal: '2024-11-18', cashback: 3800, trackingEarnings: 8900, referralBonus: 2400, listingBonus: 3800, adjustments: 0, totalBalance: 18900 },
    { userId: '3', userName: 'Tunde Adeyemi', lastWithdrawal: '2024-11-22', cashback: 6200, trackingEarnings: 15600, referralBonus: 4800, listingBonus: 4600, adjustments: 0, totalBalance: 31200 },
    { userId: '4', userName: 'Ngozi Eze', lastWithdrawal: '2024-11-15', cashback: 8400, trackingEarnings: 21200, referralBonus: 6200, listingBonus: 6700, adjustments: 0, totalBalance: 42500 },
  ];

  const columns = [
    { key: 'userName', label: 'User' },
    { key: 'lastWithdrawal', label: 'Last Withdrawal' },
    {
      key: 'cashback',
      label: 'Cashback',
      render: (value: unknown) => `₦${Number(value).toLocaleString()}`
    },
    {
      key: 'trackingEarnings',
      label: 'Tracking',
      render: (value: unknown) => `₦${Number(value).toLocaleString()}`
    },
    {
      key: 'referralBonus',
      label: 'Referral',
      render: (value: unknown) => `₦${Number(value).toLocaleString()}`
    },
    {
      key: 'listingBonus',
      label: 'Listing',
      render: (value: unknown) => `₦${Number(value).toLocaleString()}`
    },
    {
      key: 'adjustments',
      label: 'Adjustments',
      render: (value: unknown) => `₦${Number(value).toLocaleString()}`
    },
    {
      key: 'totalBalance',
      label: 'Total Balance',
      render: (value: unknown) => (
        <span className="font-bold text-green-600">₦{Number(value).toLocaleString()}</span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: Record<string, unknown>) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedWallet(row);
          }}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <Eye className="w-4 h-4 text-gray-600" />
        </button>
      )
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Wallet Management</h1>
          <p className="text-gray-600">Manage user wallets and transactions</p>
        </div>
        <Button variant="outline" icon={Download}>
          Export All
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search wallets..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>

        <Table columns={columns} data={wallets} onRowClick={setSelectedWallet} />
      </div>

      <Modal
        isOpen={!!selectedWallet}
        onClose={() => setSelectedWallet(null)}
        title="Wallet Details"
        size="xl"
      >
        {selectedWallet && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{String(selectedWallet.userName)}</h3>
                <p className="text-gray-600">User ID: {selectedWallet.userId}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Total Balance</div>
                <div className="text-2xl font-bold text-green-600">
                  ₦{Number(selectedWallet.totalBalance).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-blue-600 mb-1">Cashback</div>
                <div className="font-bold text-gray-900">₦{Number(selectedWallet.cashback).toLocaleString()}</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-green-600 mb-1">Tracking</div>
                <div className="font-bold text-gray-900">₦{Number(selectedWallet.trackingEarnings).toLocaleString()}</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-sm text-purple-600 mb-1">Referral</div>
                <div className="font-bold text-gray-900">₦{Number(selectedWallet.referralBonus).toLocaleString()}</div>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="text-sm text-orange-600 mb-1">Listing</div>
                <div className="font-bold text-gray-900">₦{Number(selectedWallet.listingBonus).toLocaleString()}</div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-gray-900">Transaction History</h4>
                <div className="flex gap-2">
                  <select className="px-3 py-1 text-sm border border-gray-300 rounded-lg">
                    <option>All Types</option>
                    <option>Withdrawals</option>
                    <option>Earnings</option>
                    <option>Bonuses</option>
                  </select>
                  <Button variant="outline" size="sm" icon={Download}>
                    CSV
                  </Button>
                </div>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {[
                  { date: '2024-11-26', type: 'Tracking Earning', amount: 450, status: 'completed' },
                  { date: '2024-11-25', type: 'Cashback', amount: 120, status: 'completed' },
                  { date: '2024-11-24', type: 'Withdrawal', amount: -5000, status: 'completed' },
                  { date: '2024-11-23', type: 'Referral Bonus', amount: 800, status: 'completed' },
                  { date: '2024-11-22', type: 'Tracking Earning', amount: 320, status: 'completed' },
                  { date: '2024-11-21', type: 'Listing Bonus', amount: 200, status: 'completed' },
                  { date: '2024-11-20', type: 'Withdrawal', amount: -3000, status: 'completed' },
                ].map((txn, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{txn.type}</div>
                      <div className="text-xs text-gray-500">{txn.date}</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${txn.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {txn.amount > 0 ? '+' : ''}₦{Math.abs(txn.amount).toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500 capitalize">{txn.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" fullWidth>
                Add Adjustment
              </Button>
              <Button variant="outline" fullWidth>
                Process Withdrawal
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
