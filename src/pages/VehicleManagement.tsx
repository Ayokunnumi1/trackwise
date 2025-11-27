import { useState } from 'react';
import { Plus, Upload, Search, Filter } from 'lucide-react';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function VehicleManagement() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const vehicles = [
    { id: '1', plate: 'ABC-123-XY', make: 'Toyota', model: 'Hiace', color: 'White', driverPhone: '+234 801 234 5678', status: 'active', assignments: 45 },
    { id: '2', plate: 'DEF-456-YZ', make: 'Mercedes', model: 'Sprinter', color: 'Silver', driverPhone: '+234 802 345 6789', status: 'active', assignments: 38 },
    { id: '3', plate: 'GHI-789-AB', make: 'Nissan', model: 'Urvan', color: 'Blue', driverPhone: '+234 803 456 7890', status: 'maintenance', assignments: 52 },
    { id: '4', plate: 'JKL-012-CD', make: 'Toyota', model: 'Coaster', color: 'Yellow', driverPhone: '+234 804 567 8901', status: 'active', assignments: 29 },
  ];

  const columns = [
    { key: 'plate', label: 'Plate Number' },
    { key: 'make', label: 'Make' },
    { key: 'model', label: 'Model' },
    {
      key: 'color',
      label: 'Color',
      render: (value: unknown) => (
        <div className="flex items-center gap-2">
          <div className={`w-4 h-4 rounded-full border border-gray-300`} style={{
            backgroundColor: String(value).toLowerCase()
          }}></div>
          {value}
        </div>
      )
    },
    { key: 'driverPhone', label: 'Driver Phone' },
    {
      key: 'status',
      label: 'Status',
      render: (value: unknown) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
          value === 'active' ? 'bg-green-100 text-green-700' :
          value === 'maintenance' ? 'bg-orange-100 text-orange-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {String(value)}
        </span>
      )
    },
    {
      key: 'assignments',
      label: 'Total Assignments',
      render: (value: unknown) => <span className="font-semibold text-blue-600">{value}</span>
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vehicle & Driver Management</h1>
          <p className="text-gray-600">Manage vehicles and driver assignments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Upload} onClick={() => setShowUploadModal(true)}>
            Upload CSV
          </Button>
          <Button icon={Plus} onClick={() => setShowAddModal(true)}>
            Add Vehicle
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search vehicles..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
          <Button variant="outline" icon={Filter}>
            Filter
          </Button>
        </div>

        <Table columns={columns} data={vehicles} />
      </div>

      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Vehicle"
        size="lg"
      >
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plate Number
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="ABC-123-XY"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Make
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Toyota"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Model
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Hiace"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Color
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="White"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver Phone
              </label>
              <input
                type="tel"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+234 801 234 5678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Active</option>
                <option>Inactive</option>
                <option>Maintenance</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit" fullWidth>Add Vehicle</Button>
            <Button type="button" variant="outline" fullWidth onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Upload Vehicles CSV"
        size="md"
      >
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-sm text-gray-600 mb-2">
              Drag and drop your CSV file here, or click to browse
            </p>
            <input type="file" accept=".csv" className="hidden" id="csv-upload" />
            <label htmlFor="csv-upload">
              <Button variant="outline" size="sm">
                Choose File
              </Button>
            </label>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800 font-medium mb-2">CSV Format:</p>
            <p className="text-xs text-blue-700 font-mono">
              plate,make,model,color,driverPhone,status
            </p>
          </div>
          <div className="flex gap-3">
            <Button fullWidth>Upload</Button>
            <Button variant="outline" fullWidth onClick={() => setShowUploadModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
