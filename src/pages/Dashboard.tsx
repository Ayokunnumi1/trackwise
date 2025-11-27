import { Users, Send, MapPin, Package, CheckCircle, Route, Wallet, Gift, Award, TrendingUp } from 'lucide-react';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const stats = [
    { title: 'Total Users', value: '12,450', icon: Users, trend: { value: '12%', isPositive: true }, color: 'blue' as const },
    { title: 'Active Senders', value: '3,284', icon: Send, trend: { value: '8%', isPositive: true }, color: 'green' as const },
    { title: 'Active Trackers', value: '5,892', icon: MapPin, trend: { value: '15%', isPositive: true }, color: 'purple' as const },
    { title: 'Packages Today', value: '847', icon: Package, trend: { value: '23%', isPositive: true }, color: 'orange' as const },
    { title: 'Completed Deliveries', value: '9,234', icon: CheckCircle, color: 'green' as const },
    { title: 'Active Trips', value: '156', icon: Route, color: 'blue' as const },
    { title: 'Wallet Transactions', value: '₦2.4M', icon: Wallet, trend: { value: '18%', isPositive: true }, color: 'green' as const },
    { title: 'Referral Campaigns', value: '24', icon: Gift, color: 'purple' as const },
    { title: 'Promo Campaigns', value: '12', icon: Award, color: 'orange' as const },
    { title: 'Total XP Distributed', value: '487K', icon: TrendingUp, trend: { value: '31%', isPositive: true }, color: 'blue' as const },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with Trackwise today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Users</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[45, 52, 48, 65, 58, 72, 68].map((height, i) => (
              <div key={i} className="flex-1 bg-blue-500 rounded-t-lg hover:bg-blue-600 transition-colors" style={{ height: `${height}%` }}></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Packages</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[38, 55, 42, 68, 51, 75, 62].map((height, i) => (
              <div key={i} className="flex-1 bg-green-500 rounded-t-lg hover:bg-green-600 transition-colors" style={{ height: `${height}%` }}></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Earnings Overview</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Tracking Fees</span>
                <span className="font-semibold text-gray-900">₦845,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Listing Fees</span>
                <span className="font-semibold text-gray-900">₦562,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Commission</span>
                <span className="font-semibold text-gray-900">₦423,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top Users</h3>
          <div className="space-y-3">
            {[
              { name: 'Chidi Okafor', packages: 234, xp: 15420 },
              { name: 'Amina Bello', packages: 198, xp: 12890 },
              { name: 'Tunde Adeyemi', packages: 176, xp: 11230 },
              { name: 'Ngozi Eze', packages: 154, xp: 9870 },
              { name: 'Yusuf Ibrahim', packages: 143, xp: 9210 },
            ].map((user, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.packages} packages</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-blue-600">{user.xp} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Popular Routes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { from: 'Lagos', to: 'Abuja', trips: 142 },
            { from: 'Kano', to: 'Lagos', trips: 98 },
            { from: 'Port Harcourt', to: 'Enugu', trips: 87 },
            { from: 'Ibadan', to: 'Benin', trips: 76 },
          ].map((route, i) => (
            <div key={i} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-gray-900">{route.from}</span>
                <span className="text-gray-400">→</span>
                <span className="font-semibold text-gray-900">{route.to}</span>
              </div>
              <div className="text-sm text-gray-600">{route.trips} trips this week</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
