export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  referralCode: string;
  packagesSent: number;
  packagesTracked: number;
  walletBalance: number;
  xpLevel: number;
  joinedDate: string;
  status: 'active' | 'inactive' | 'suspended';
  avatar?: string;
  badge?: string;
}

export interface Vehicle {
  id: string;
  plate: string;
  make: string;
  model: string;
  color: string;
  driverPhone: string;
  status: 'active' | 'inactive' | 'maintenance';
  assignments: number;
}

export interface Package {
  id: string;
  trackingId: string;
  sender: string;
  destination: string;
  driver?: string;
  tracker?: string;
  motionStatus: 'moving' | 'stopped' | 'idle';
  deliveryStatus: 'pending' | 'in-transit' | 'delivered' | 'failed';
  createdDate: string;
  deliveredDate?: string;
}

export interface Trip {
  id: string;
  plate: string;
  packages: number;
  passengers: number;
  motionConfirmed: number;
  motionFailed: number;
  autoAssignments: number;
  startTime: string;
  status: 'active' | 'completed' | 'cancelled';
}

export interface Wallet {
  userId: string;
  userName: string;
  lastWithdrawal?: string;
  cashback: number;
  trackingEarnings: number;
  referralBonus: number;
  listingBonus: number;
  adjustments: number;
  totalBalance: number;
}

export interface Campaign {
  id: string;
  name: string;
  code: string;
  referrals: number;
  earnings: number;
  discount: number;
  status: 'active' | 'paused' | 'ended';
}

export interface AuditLog {
  id: string;
  admin: string;
  actionType: string;
  module: string;
  oldValue?: string;
  newValue?: string;
  ip: string;
  timestamp: string;
}
