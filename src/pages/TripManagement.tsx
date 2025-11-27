import { Search, Filter, Eye, Map } from 'lucide-react';
import { useState } from 'react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function TripManagement() {
  const [selectedTrip, setSelectedTrip] = useState<Record<string, unknown> | null>(null);

  const trips = [
    { id: '1', plate: 'ABC-123-XY', packages: 12, passengers: 15, motionConfirmed: 10, motionFailed: 2, autoAssignments: 8, startTime: '2024-11-26 08:00', status: 'active' },
    { id: '2', plate: 'DEF-456-YZ', packages: 8, passengers: 12, motionConfirmed: 7, motionFailed: 1, autoAssignments: 5, startTime: '2024-11-26 09:30', status: 'active' },
    { id: '3', plate: 'GHI-789-AB', packages: 15, passengers: 18, motionConfirmed: 15, motionFailed: 0, autoAssignments: 12, startTime: '2024-11-25 14:00', status: 'completed' },
    { id: '4', plate: 'JKL-012-CD', packages: 6, passengers: 8, motionConfirmed: 4, motionFailed: 2, autoAssignments: 3, startTime: '2024-11-26 07:45', status: 'active' },
  ];

  const columns = [
    { key: 'plate', label: 'Vehicle Plate' },
    {
      key: 'packages',
      label: 'Packages',
      render: (value: unknown) => <span className="font-semibold text-blue-600">{value}</span>
    },
    {
      key: 'passengers',
      label: 'Passengers',
      render: (value: unknown) => <span className="font-semibold text-green-600">{value}</span>
    },
    {
      key: 'motionConfirmed',
      label: 'Motion Confirmed',
      render: (value: unknown) => <span className="text-green-600">{value}</span>
    },
    {
      key: 'motionFailed',
      label: 'Motion Failed',
      render: (value: unknown) => <span className="text-red-600">{value}</span>
    },
    { key: 'autoAssignments', label: 'Auto Assignments' },
    { key: 'startTime', label: 'Start Time' },
    {
      key: 'status',
      label: 'Status',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value === 'active' ? 'bg-green-100 text-green-700' :
          value === 'completed' ? 'bg-blue-100 text-blue-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {String(value)}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: Record<string, unknown>) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedTrip(row);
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
          <h1 className="text-2xl font-bold text-gray-900">Trip Management</h1>
          <p className="text-gray-600">Monitor active and completed trips</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search trips..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>

        <Table columns={columns} data={trips} onRowClick={setSelectedTrip} />
      </div>

      <Modal
        isOpen={!!selectedTrip}
        onClose={() => setSelectedTrip(null)}
        title="Trip Details"
        size="xl"
      >
        {selectedTrip && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-blue-600 mb-1">Vehicle</div>
                <div className="font-bold text-lg text-gray-900">{String(selectedTrip.plate)}</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-sm text-green-600 mb-1">Packages</div>
                <div className="font-bold text-lg text-gray-900">{selectedTrip.packages}</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-sm text-purple-600 mb-1">Passengers</div>
                <div className="font-bold text-lg text-gray-900">{selectedTrip.passengers}</div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Map className="w-5 h-5" />
                Cluster Map View
              </h4>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <Map className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Interactive map view would appear here</p>
                  <p className="text-sm text-gray-500">Showing package clusters and tracker locations</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Trip Summary</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">Motion Confirmed</div>
                  <div className="text-xl font-bold text-green-600">{selectedTrip.motionConfirmed}</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">Motion Failed</div>
                  <div className="text-xl font-bold text-red-600">{selectedTrip.motionFailed}</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">Auto Assignments</div>
                  <div className="text-xl font-bold text-blue-600">{selectedTrip.autoAssignments}</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">Start Time</div>
                  <div className="text-sm font-semibold text-gray-900">{String(selectedTrip.startTime)}</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Trip Logs</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {[
                  { time: '10:45', event: 'Package TRK-001 motion confirmed' },
                  { time: '10:30', event: '3 new trackers auto-assigned' },
                  { time: '09:15', event: 'Package TRK-002 motion failed' },
                  { time: '08:45', event: 'Trip departed from station' },
                  { time: '08:00', event: 'Trip started' },
                ].map((log, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm p-2 bg-gray-50 rounded">
                    <div className="text-gray-500 w-20 flex-shrink-0">{log.time}</div>
                    <div className="text-gray-900">{log.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
