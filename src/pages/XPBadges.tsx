import { Save, Plus } from 'lucide-react';
import Button from '../components/Button';

export default function XPBadges() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">XP & Badges</h1>
        <p className="text-gray-600">Configure experience points and badge rewards</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">XP Per Task</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Send Package
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="50"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  XP
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Track Package
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="100"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  XP
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Complete Delivery
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="150"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  XP
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Refer User
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="200"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  XP
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Daily Login
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="10"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  XP
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Milestone Rewards</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level 5 Reward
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
                Level 10 Reward
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="1000"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level 20 Reward
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="2500"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level 50 Reward
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  defaultValue="10000"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="flex items-center px-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-600">
                  ₦
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Badge Levels</h3>
          <Button size="sm" icon={Plus}>
            Add Badge
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Bronze', level: '1-4', color: '#CD7F32', icon: '🥉' },
            { name: 'Silver', level: '5-9', color: '#C0C0C0', icon: '🥈' },
            { name: 'Gold', level: '10-19', color: '#FFD700', icon: '🥇' },
            { name: 'Platinum', level: '20-49', color: '#E5E4E2', icon: '💎' },
            { name: 'Diamond', level: '50+', color: '#B9F2FF', icon: '💠' },
          ].map((badge, i) => (
            <div key={i} className="p-4 border-2 rounded-lg" style={{ borderColor: badge.color }}>
              <div className="text-4xl text-center mb-2">{badge.icon}</div>
              <div className="text-center">
                <div className="font-bold text-gray-900">{badge.name}</div>
                <div className="text-sm text-gray-600">Level {badge.level}</div>
              </div>
              <div className="mt-3 space-y-2">
                <input
                  type="text"
                  defaultValue={badge.name}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Badge name"
                />
                <input
                  type="color"
                  defaultValue={badge.color}
                  className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button icon={Save}>
          Save All Changes
        </Button>
      </div>
    </div>
  );
}
