import { Send, Users, User, Clock } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/Button';

export default function Notifications() {
  const [notificationType, setNotificationType] = useState<'all' | 'specific' | 'scheduled'>('all');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Notifications</h1>
        <p className="text-gray-600">Send notifications to users</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <button
          onClick={() => setNotificationType('all')}
          className={`p-6 rounded-xl border-2 transition-all ${
            notificationType === 'all'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Users className={`w-8 h-8 mb-3 ${notificationType === 'all' ? 'text-blue-600' : 'text-gray-400'}`} />
          <h3 className="font-bold text-gray-900 mb-1">All Users</h3>
          <p className="text-sm text-gray-600">Broadcast to everyone</p>
        </button>
        <button
          onClick={() => setNotificationType('specific')}
          className={`p-6 rounded-xl border-2 transition-all ${
            notificationType === 'specific'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <User className={`w-8 h-8 mb-3 ${notificationType === 'specific' ? 'text-blue-600' : 'text-gray-400'}`} />
          <h3 className="font-bold text-gray-900 mb-1">Specific User</h3>
          <p className="text-sm text-gray-600">Target individual user</p>
        </button>
        <button
          onClick={() => setNotificationType('scheduled')}
          className={`p-6 rounded-xl border-2 transition-all ${
            notificationType === 'scheduled'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Clock className={`w-8 h-8 mb-3 ${notificationType === 'scheduled' ? 'text-blue-600' : 'text-gray-400'}`} />
          <h3 className="font-bold text-gray-900 mb-1">Scheduled</h3>
          <p className="text-sm text-gray-600">Send at specific time</p>
        </button>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {notificationType === 'all' && 'Send to All Users'}
          {notificationType === 'specific' && 'Send to Specific User'}
          {notificationType === 'scheduled' && 'Schedule Notification'}
        </h3>

        <form className="space-y-4">
          {notificationType === 'specific' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User ID or Phone Number
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter user ID or phone number"
              />
            </div>
          )}

          {notificationType === 'scheduled' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Schedule Date & Time
              </label>
              <input
                type="datetime-local"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notification Type
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Push Notification</option>
              <option>SMS</option>
              <option>Email</option>
              <option>In-App Message</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Notification title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter notification message..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Action URL
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="trackwise://packages/123"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="priority"
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="priority" className="text-sm text-gray-700">
              Mark as high priority
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" fullWidth icon={Send}>
              {notificationType === 'scheduled' ? 'Schedule Notification' : 'Send Notification'}
            </Button>
            <Button type="button" variant="outline" fullWidth>
              Preview
            </Button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Notifications</h3>
        <div className="space-y-3">
          {[
            { title: 'System Update', message: 'New features available!', sent: '2 hours ago', recipients: 12450 },
            { title: 'Package Delivered', message: 'Your package TRK-001 has been delivered', sent: '5 hours ago', recipients: 1 },
            { title: 'Promo Alert', message: 'Flash sale: 50% off tracking fees', sent: '1 day ago', recipients: 8923 },
          ].map((notif, i) => (
            <div key={i} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{notif.title}</h4>
                  <p className="text-sm text-gray-600">{notif.message}</p>
                </div>
                <span className="text-xs text-gray-500">{notif.sent}</span>
              </div>
              <div className="text-xs text-gray-500">Sent to {notif.recipients.toLocaleString()} user(s)</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
