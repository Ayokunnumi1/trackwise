# Trackwise Admin Dashboard

A clean, modern, mobile-responsive admin dashboard UI for the Trackwise decentralized logistics platform.

## Features

### Authentication
- **Admin Login**: Role-based login with OTP authentication
  - Role selection (Super Admin, Admin, Support, Finance)
  - Email input and OTP verification
  - Clean, modern login interface

### Dashboard Overview
- **10 Key Metrics Cards**: Total Users, Active Senders, Active Trackers, Packages Today, Completed Deliveries, Active Trips, Wallet Transactions, Referral Campaigns, Promo Campaigns, XP Distribution
- **Charts & Analytics**: Daily users, daily packages, earnings breakdown, top users
- **Popular Routes**: Visual display of most active shipping routes

### User Management
- **User Table**: Comprehensive view with ID, name, phone, referral code, packages sent/tracked, wallet balance, XP level, joined date, status
- **User Profile Modal**: Detailed user information including avatar, XP, badges, wallet summary, activity timeline, package history, referrals, promo usage, device info
- **Search & Filter**: Quick user lookup functionality

### Vehicle & Driver Management
- **Vehicle Table**: Plate number, make, model, color, driver phone, status, total assignments
- **CSV Upload**: Bulk vehicle import functionality
- **Manual Add Form**: Individual vehicle registration
- **Status Management**: Active, inactive, maintenance states

### Package Management
- **Package Table**: Tracking ID, sender, destination, driver, tracker, motion status, delivery status, dates
- **Package Details Modal**:
  - Trip path visualization
  - Cluster group information
  - Activity logs
  - Reassignment history
  - Driver/tracker reassignment options

### Trip Management
- **Trip Table**: Vehicle plate, packages, passengers, motion confirmed/failed, auto-assignments, start time, status
- **Trip Details Modal**:
  - Cluster map view (mockup)
  - Trip summary statistics
  - Detailed trip logs

### Wallet Management
- **Wallet Table**: User info, last withdrawal, cashback, tracking earnings, referral bonus, listing bonus, adjustments, total balance
- **Wallet Details Modal**:
  - Transaction history with filters
  - CSV download for transactions
  - Adjustment and withdrawal processing

### Commission Management
- **Price Tiers**: Base tracking fee, base listing fee, premium tier multiplier
- **Commission Rates**: Tracker commission, driver commission, platform share
- **Reward Values**: Referral reward, first package bonus, cashback rate
- **Auto-Assignment Settings**: Max distance, timeout, auto-reassignment toggle
- **Change History**: Audit log of commission changes

### Referral Campaigns
- **Campaign Table**: Name, code, referrals, earnings, discount, status
- **Create Campaign Form**: Name, code, discount, rewards, date range, description
- **CSV Upload**: Bulk campaign import

### Promo Campaigns
- **Promo Table**: Name, code, users, cost, revenue, ROI, status
- **Analytics**: Best influencers, cost per user, average ROI
- **Create Promo Form**: Name, code, discount type/value, date range, usage limit, target audience

### XP & Badges
- **XP Per Task Settings**: Configure points for send package, track package, complete delivery, refer user, daily login
- **Milestone Rewards**: Level-based cash rewards
- **Badge Editor**: Customize badge levels with names, colors, and icons (Bronze, Silver, Gold, Platinum, Diamond)

### Greetings Management
- **Greeting Table**: Message, type, rotation speed, active status
- **Add/Bulk Upload**: Single or multiple greeting messages
- **Preview Function**: Live greeting preview
- **Activation Toggle**: Enable/disable greetings

### Notifications
- **Send Options**: All users, specific user, or scheduled
- **Notification Types**: Push, SMS, email, in-app
- **Message Composer**: Title, message, action URL, priority flag
- **Recent History**: View sent notifications

### System Settings
- **Branding**: Platform name, support email/phone, primary color
- **SMS Provider**: Provider selection, API key, sender ID
- **Email Provider**: Provider selection, API key, from email
- **API Configuration**: Webhook URL, secret, version
- **Rate Limits**: API requests, SMS/email limits, upload limits
- **Maintenance Mode**: Toggle with custom message and ETA

### Audit Logs
- **Comprehensive Logging**: Timestamp, admin, action type, module, old/new values, IP address
- **Filters**: By action type and module
- **Search**: Quick log lookup
- **Export**: Download logs as CSV

## Design Features

- **Urbanist Font**: Modern, clean typography throughout
- **Mobile Responsive**: Fully optimized for all screen sizes
- **Professional Color Scheme**: Blue, green, and neutral tones
- **Consistent UI Components**: Reusable buttons, tables, cards, modals, forms
- **Smooth Transitions**: Hover states and animations
- **Accessible Design**: High contrast ratios and clear visual hierarchy

## Tech Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first styling
- **Vite**: Fast build tool
- **Lucide React**: Beautiful icon library

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Notes

- This is a UI-only implementation with no backend integration
- All data is mock data for demonstration purposes
- Login bypasses actual authentication for demo purposes
- The dashboard is production-ready and can be integrated with real APIs
