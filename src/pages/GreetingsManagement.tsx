import { Plus, Upload, Search, Eye, Power, PowerOff } from 'lucide-react';
import { useState } from 'react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function GreetingsManagement() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [previewGreeting, setPreviewGreeting] = useState('');

  const greetings = [
    { id: '1', message: 'Welcome to Trackwise! Your trusted logistics partner.', type: 'welcome', active: true, rotation: 5 },
    { id: '2', message: 'Track your packages in real-time with ease.', type: 'feature', active: true, rotation: 8 },
    { id: '3', message: 'Earn rewards by tracking and referring!', type: 'promo', active: true, rotation: 10 },
    { id: '4', message: 'Happy holidays from the Trackwise team!', type: 'seasonal', active: false, rotation: 0 },
  ];

  const columns = [
    { key: 'message', label: 'Greeting Message' },
    {
      key: 'type',
      label: 'Type',
      render: (value: unknown) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold capitalize">
          {String(value)}
        </span>
      )
    },
    {
      key: 'rotation',
      label: 'Rotation Speed',
      render: (value: unknown) => `${value}s`
    },
    {
      key: 'active',
      label: 'Status',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {value ? 'Active' : 'Inactive'}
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
              setPreviewGreeting(String(row.message));
            }}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="p-1 hover:bg-gray-100 rounded"
          >
            {row.active ? (
              <PowerOff className="w-4 h-4 text-red-600" />
            ) : (
              <Power className="w-4 h-4 text-green-600" />
            )}
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Greetings Management</h1>
          <p className="text-gray-600">Manage app greetings and welcome messages</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Upload}>
            Bulk Upload
          </Button>
          <Button icon={Plus} onClick={() => setShowAddModal(true)}>
            Add Greeting
          </Button>
        </div>
      </div>

      {previewGreeting && (
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-8 text-white text-center">
          <p className="text-2xl font-semibold mb-2">{previewGreeting}</p>
          <Button variant="outline" size="sm" onClick={() => setPreviewGreeting('')}>
            Close Preview
          </Button>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search greetings..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
        </div>

        <Table columns={columns} data={greetings} />
      </div>

      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Greeting"
        size="lg"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Greeting Message
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter greeting message..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Welcome</option>
                <option>Feature</option>
                <option>Promo</option>
                <option>Seasonal</option>
                <option>Alert</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rotation Speed (seconds)
              </label>
              <input
                type="number"
                defaultValue="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="active-greeting"
              defaultChecked
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="active-greeting" className="text-sm text-gray-700">
              Activate immediately
            </label>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit" fullWidth>Add Greeting</Button>
            <Button type="button" variant="outline" fullWidth onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
