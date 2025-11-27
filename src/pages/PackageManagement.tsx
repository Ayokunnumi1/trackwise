import { useState } from 'react';
import { Search, Filter, Eye, MapPin } from 'lucide-react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function PackageManagement() {
  const [selectedPackage, setSelectedPackage] = useState<Record<string, unknown> | null>(null);

  const packages = [
    { id: '1', trackingId: 'TRK-2024-001', sender: 'Chidi Okafor', destination: 'Abuja', driver: 'Ahmed Musa', tracker: 'Ngozi Eze', motionStatus: 'moving', deliveryStatus: 'in-transit', createdDate: '2024-11-26 08:30', deliveredDate: null },
    { id: '2', trackingId: 'TRK-2024-002', sender: 'Amina Bello', destination: 'Lagos', driver: 'Tunde Adeyemi', tracker: 'Yusuf Ibrahim', motionStatus: 'stopped', deliveryStatus: 'in-transit', createdDate: '2024-11-26 09:15', deliveredDate: null },
    { id: '3', trackingId: 'TRK-2024-003', sender: 'Tunde Adeyemi', destination: 'Port Harcourt', driver: 'John Obi', tracker: 'Fatima Yusuf', motionStatus: 'moving', deliveryStatus: 'delivered', createdDate: '2024-11-25 14:20', deliveredDate: '2024-11-26 10:45' },
    { id: '4', trackingId: 'TRK-2024-004', sender: 'Ngozi Eze', destination: 'Enugu', driver: 'Chukwu Emeka', tracker: 'Aisha Bello', motionStatus: 'idle', deliveryStatus: 'pending', createdDate: '2024-11-26 11:00', deliveredDate: null },
  ];

  const columns = [
    { key: 'trackingId', label: 'Tracking ID' },
    { key: 'sender', label: 'Sender' },
    { key: 'destination', label: 'Destination' },
    { key: 'driver', label: 'Driver' },
    { key: 'tracker', label: 'Assigned Tracker' },
    {
      key: 'motionStatus',
      label: 'Motion',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value === 'moving' ? 'bg-green-100 text-green-700' :
          value === 'stopped' ? 'bg-orange-100 text-orange-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {String(value)}
        </span>
      )
    },
    {
      key: 'deliveryStatus',
      label: 'Status',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value === 'delivered' ? 'bg-green-100 text-green-700' :
          value === 'in-transit' ? 'bg-blue-100 text-blue-700' :
          value === 'failed' ? 'bg-red-100 text-red-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {String(value)}
        </span>
      )
    },
    { key: 'createdDate', label: 'Created' },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: Record<string, unknown>) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedPackage(row);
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
          <h1 className="text-2xl font-bold text-gray-900">Package Management</h1>
          <p className="text-gray-600">Track and manage all packages</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search packages..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>

        <Table columns={columns} data={packages} onRowClick={setSelectedPackage} />
      </div>

      <Modal
        isOpen={!!selectedPackage}
        onClose={() => setSelectedPackage(null)}
        title="Package Details"
        size="xl"
      >
        {selectedPackage && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Tracking ID</div>
                <div className="font-bold text-lg text-gray-900">{String(selectedPackage.trackingId)}</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-blue-600 mb-1">Status</div>
                <div className="font-bold text-lg text-gray-900 capitalize">{String(selectedPackage.deliveryStatus)}</div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Trip Path</h4>
              <div className="relative">
                <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-gray-300"></div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="font-semibold text-gray-900">Package Created</div>
                      <div className="text-sm text-gray-600">{String(selectedPackage.createdDate)}</div>
                      <div className="text-sm text-gray-500">Sender: {String(selectedPackage.sender)}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="font-semibold text-gray-900">In Transit</div>
                      <div className="text-sm text-gray-600">Current location tracking</div>
                      <div className="text-sm text-gray-500">Driver: {String(selectedPackage.driver)}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="font-semibold text-gray-900">Destination: {String(selectedPackage.destination)}</div>
                      <div className="text-sm text-gray-600">Awaiting delivery</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Cluster Group</h4>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Total Packages in Cluster:</span>
                    <span className="ml-2 font-semibold text-gray-900">8</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Same Destination:</span>
                    <span className="ml-2 font-semibold text-gray-900">3</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Activity Logs</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {[
                  { time: '2024-11-26 10:45', event: 'Motion confirmed by tracker' },
                  { time: '2024-11-26 09:30', event: 'Driver departed from station' },
                  { time: '2024-11-26 08:45', event: 'Package assigned to driver' },
                  { time: '2024-11-26 08:30', event: 'Package created' },
                ].map((log, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm p-2 bg-gray-50 rounded">
                    <div className="text-gray-500 w-32 flex-shrink-0">{log.time}</div>
                    <div className="text-gray-900">{log.event}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" fullWidth>
                Reassign Driver
              </Button>
              <Button variant="outline" fullWidth>
                Reassign Tracker
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
