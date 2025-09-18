import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Users, 
  FileText, 
  AlertTriangle, 
  CreditCard, 
  Bell,
  TrendingUp,
  DollarSign,
  Activity,
  Shield,
  UserCheck,
  Eye
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const getStatsByRole = (role) => {
  const adminStats = [
    { name: 'Total Users', value: '2,543', change: '+12%', changeType: 'positive', icon: Users },
    { name: 'Active Policies', value: '1,234', change: '+8%', changeType: 'positive', icon: FileText },
    { name: 'Pending Claims', value: '89', change: '-3%', changeType: 'negative', icon: AlertTriangle },
    { name: 'Monthly Revenue', value: '$45,678', change: '+15%', changeType: 'positive', icon: DollarSign },
  ]

  const agentStats = [
    { name: 'My Customers', value: '156', change: '+5%', changeType: 'positive', icon: UserCheck },
    { name: 'Active Policies', value: '89', change: '+12%', changeType: 'positive', icon: FileText },
    { name: 'Pending Claims', value: '23', change: '-8%', changeType: 'negative', icon: AlertTriangle },
    { name: 'Commission Earned', value: '$12,450', change: '+18%', changeType: 'positive', icon: DollarSign },
  ]

  const customerStats = [
    { name: 'My Policies', value: '3', change: '+1', changeType: 'positive', icon: FileText },
    { name: 'Active Claims', value: '1', change: '0', changeType: 'neutral', icon: AlertTriangle },
    { name: 'Total Premium', value: '$2,400', change: '+5%', changeType: 'positive', icon: DollarSign },
    { name: 'Next Payment', value: 'Dec 15', change: 'Due Soon', changeType: 'warning', icon: CreditCard },
  ]

  switch (role) {
    case 'admin': return adminStats
    case 'agent': return agentStats
    case 'customer': return customerStats
    default: return customerStats
  }
}

const getActivitiesByRole = (role) => {
  const adminActivities = [
    { id: 1, type: 'claim', message: 'New claim filed by John Doe', time: '2 minutes ago', status: 'pending' },
    { id: 2, type: 'payment', message: 'Payment received from Jane Smith', time: '15 minutes ago', status: 'success' },
    { id: 3, type: 'policy', message: 'Policy renewed for ABC Corp', time: '1 hour ago', status: 'success' },
    { id: 4, type: 'user', message: 'New user registered: Mike Johnson', time: '2 hours ago', status: 'info' },
    { id: 5, type: 'notification', message: 'Premium due reminder sent', time: '3 hours ago', status: 'info' },
  ]

  const agentActivities = [
    { id: 1, type: 'claim', message: 'New claim from your customer Sarah Wilson', time: '5 minutes ago', status: 'pending' },
    { id: 2, type: 'policy', message: 'Policy approved for Mike Johnson', time: '30 minutes ago', status: 'success' },
    { id: 3, type: 'payment', message: 'Commission earned: $450', time: '1 hour ago', status: 'success' },
    { id: 4, type: 'customer', message: 'New customer assigned: Lisa Brown', time: '2 hours ago', status: 'info' },
    { id: 5, type: 'claim', message: 'Claim status updated for John Smith', time: '3 hours ago', status: 'info' },
  ]

  const customerActivities = [
    { id: 1, type: 'policy', message: 'Your auto policy renewed successfully', time: '1 day ago', status: 'success' },
    { id: 2, type: 'claim', message: 'Claim #CLM-2024-001 approved', time: '3 days ago', status: 'success' },
    { id: 3, type: 'payment', message: 'Premium payment processed', time: '1 week ago', status: 'success' },
    { id: 4, type: 'policy', message: 'New home insurance policy created', time: '2 weeks ago', status: 'info' },
    { id: 5, type: 'notification', message: 'Policy renewal reminder', time: '1 month ago', status: 'info' },
  ]

  switch (role) {
    case 'admin': return adminActivities
    case 'agent': return agentActivities
    case 'customer': return customerActivities
    default: return customerActivities
  }
}

const getQuickActionsByRole = (role) => {
  const adminActions = [
    { name: 'Create Policy', href: '/policies', icon: FileText, color: 'bg-blue-500' },
    { name: 'File Claim', href: '/claims', icon: AlertTriangle, color: 'bg-red-500' },
    { name: 'Process Payment', href: '/payments', icon: CreditCard, color: 'bg-green-500' },
    { name: 'Send Notification', href: '/notifications', icon: Bell, color: 'bg-purple-500' },
  ]

  const agentActions = [
    { name: 'Create Policy', href: '/policies', icon: FileText, color: 'bg-blue-500' },
    { name: 'Review Claims', href: '/claims', icon: AlertTriangle, color: 'bg-red-500' },
    { name: 'View Customers', href: '/users', icon: Users, color: 'bg-green-500' },
    { name: 'Send Notification', href: '/notifications', icon: Bell, color: 'bg-purple-500' },
  ]

  const customerActions = [
    { name: 'View My Policies', href: '/policies', icon: FileText, color: 'bg-blue-500' },
    { name: 'File New Claim', href: '/claims', icon: AlertTriangle, color: 'bg-red-500' },
    { name: 'Make Payment', href: '/payments', icon: CreditCard, color: 'bg-green-500' },
    { name: 'Contact Support', href: '#', icon: Bell, color: 'bg-purple-500' },
  ]

  switch (role) {
    case 'admin': return adminActions
    case 'agent': return agentActions
    case 'customer': return customerActions
    default: return customerActions
  }
}

export default function Dashboard() {
  const { user } = useAuth()
  const userRole = user?.role || 'customer'
  
  const stats = getStatsByRole(userRole)
  const recentActivities = getActivitiesByRole(userRole)
  const quickActions = getQuickActionsByRole(userRole)

  const getWelcomeMessage = (role) => {
    switch (role) {
      case 'admin': return 'Welcome to the Admin Dashboard - Full System Access'
      case 'agent': return 'Welcome to the Agent Dashboard - Customer Management'
      case 'customer': return 'Welcome to Your Personal Dashboard'
      default: return 'Welcome to the Insurance Management System'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {userRole === 'admin' ? 'Admin Dashboard' : 
           userRole === 'agent' ? 'Agent Dashboard' : 
           'My Dashboard'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {getWelcomeMessage(userRole)}
        </p>
        {user && (
          <p className="mt-1 text-sm text-primary-600">
            Logged in as: {user.name} ({user.role})
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-8 w-8 text-primary-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendingUp className="self-center flex-shrink-0 h-4 w-4" />
                      <span className="sr-only">
                        {stat.changeType === 'positive' ? 'Increased' : 'Decreased'} by
                      </span>
                      {stat.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          <div className="flow-root">
            <ul className="-mb-8">
              {recentActivities.map((activity, activityIdx) => (
                <li key={activity.id}>
                  <div className="relative pb-8">
                    {activityIdx !== recentActivities.length - 1 ? (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                          activity.status === 'success' ? 'bg-green-500' :
                          activity.status === 'pending' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        }`}>
                          <div className="h-2 w-2 bg-white rounded-full" />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm text-gray-500">{activity.message}</p>
                        </div>
                        <div className="text-right text-sm whitespace-nowrap text-gray-500">
                          {activity.time}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.name}
                to={action.href}
                className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500 rounded-lg border border-gray-200 hover:border-gray-300"
              >
                <div>
                  <span className={`rounded-lg inline-flex p-3 ${action.color} text-white`}>
                    <action.icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-900">
                    {action.name}
                  </h3>
                </div>
                <span
                  className="pointer-events-none absolute top-6 right-6 text-gray-300 group-hover:text-gray-400"
                  aria-hidden="true"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4h1a1 1 0 011 1v14a1 1 0 01-1 1H3a1 1 0 01-1-1V5a1 1 0 011-1h1V3a1 1 0 112 0v1zM4 6v12h16V6H4zm2 2h2v2H6V8zm4 0h2v2h-2V8zm4 0h2v2h-2V8z" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
