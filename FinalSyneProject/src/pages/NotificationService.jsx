import React, { useState } from 'react'
import { 
  Bell, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Send,
  Settings,
  Mail,
  MessageSquare,
  Smartphone,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  Activity
} from 'lucide-react'

const mockNotifications = [
  {
    id: 1,
    title: 'Payment Success',
    type: 'email',
    status: 'sent',
    recipient: 'john.doe@example.com',
    template: 'payment-success',
    sentAt: '2024-01-20 10:30:00',
    event: 'payment-completed',
    retryCount: 0
  },
  {
    id: 2,
    title: 'Policy Renewal Reminder',
    type: 'sms',
    status: 'pending',
    recipient: '+1 (555) 123-4567',
    template: 'policy-renewal',
    sentAt: null,
    event: 'policy-expiring',
    retryCount: 0
  },
  {
    id: 3,
    title: 'Claim Status Update',
    type: 'push',
    status: 'failed',
    recipient: 'user-device-123',
    template: 'claim-update',
    sentAt: '2024-01-19 15:45:00',
    event: 'claim-status-changed',
    retryCount: 3
  }
]

const mockTemplates = [
  {
    id: 1,
    name: 'payment-success',
    subject: 'Payment Confirmation',
    type: 'email',
    content: 'Your payment of ${{amount}} has been processed successfully.',
    variables: ['amount', 'policyNumber', 'customerName']
  },
  {
    id: 2,
    name: 'policy-renewal',
    subject: 'Policy Renewal Reminder',
    type: 'sms',
    content: 'Your policy {{policyNumber}} expires on {{expiryDate}}. Renew now!',
    variables: ['policyNumber', 'expiryDate', 'customerName']
  },
  {
    id: 3,
    name: 'claim-update',
    subject: 'Claim Status Update',
    type: 'push',
    content: 'Your claim {{claimNumber}} status has been updated to {{status}}.',
    variables: ['claimNumber', 'status', 'customerName']
  }
]

const statusColors = {
  sent: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  failed: 'bg-red-100 text-red-800',
  scheduled: 'bg-blue-100 text-blue-800'
}

const typeIcons = {
  email: Mail,
  sms: MessageSquare,
  push: Smartphone
}

const statusIcons = {
  sent: CheckCircle,
  pending: Clock,
  failed: XCircle,
  scheduled: Clock
}

export default function NotificationService() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [templates, setTemplates] = useState(mockTemplates)
  const [activeTab, setActiveTab] = useState('notifications')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    type: 'email',
    recipient: '',
    template: '',
    content: ''
  })

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.recipient.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || notification.status === statusFilter
    const matchesType = typeFilter === 'all' || notification.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const handleEdit = (item) => {
    setSelectedItem(item)
    setFormData({
      title: item.title,
      type: item.type,
      recipient: item.recipient,
      template: item.template,
      content: item.content || ''
    })
    setShowModal(true)
  }

  const handleDelete = (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      if (activeTab === 'notifications') {
        setNotifications(notifications.filter(item => item.id !== itemId))
      } else {
        setTemplates(templates.filter(item => item.id !== itemId))
      }
    }
  }

  const handleRetry = (notificationId) => {
    setNotifications(notifications.map(notification => 
      notification.id === notificationId 
        ? { ...notification, status: 'pending', retryCount: notification.retryCount + 1 }
        : notification
    ))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedItem) {
      // Update existing item
      if (activeTab === 'notifications') {
        setNotifications(notifications.map(item => 
          item.id === selectedItem.id 
            ? { ...item, ...formData }
            : item
        ))
      } else {
        setTemplates(templates.map(item => 
          item.id === selectedItem.id 
            ? { ...item, ...formData }
            : item
        ))
      }
    } else {
      // Add new item
      const newItem = {
        id: Date.now(),
        ...formData,
        status: activeTab === 'notifications' ? 'pending' : 'active',
        sentAt: activeTab === 'notifications' ? null : null,
        event: activeTab === 'notifications' ? 'manual' : null,
        retryCount: 0
      }
      
      if (activeTab === 'notifications') {
        setNotifications([...notifications, newItem])
      } else {
        setTemplates([...templates, newItem])
      }
    }
    setShowModal(false)
    setSelectedItem(null)
    setFormData({ title: '', type: 'email', recipient: '', template: '', content: '' })
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedItem(null)
    setFormData({ title: '', type: 'email', recipient: '', template: '', content: '' })
  }

  const handleSend = (notificationId) => {
    setNotifications(notifications.map(notification => 
      notification.id === notificationId 
        ? { ...notification, status: 'sent', sentAt: new Date().toISOString() }
        : notification
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notification Service</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage notifications, templates, and delivery status
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          {activeTab === 'notifications' ? 'Send Notification' : 'Create Template'}
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('notifications')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'notifications'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Bell className="h-4 w-4 inline mr-2" />
            Notifications
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'templates'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Settings className="h-4 w-4 inline mr-2" />
            Templates
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'logs'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Activity className="h-4 w-4 inline mr-2" />
            Delivery Logs
          </button>
        </nav>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Bell className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Sent</p>
              <p className="text-2xl font-semibold text-gray-900">
                {notifications.filter(n => n.status === 'sent').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pending</p>
              <p className="text-2xl font-semibold text-gray-900">
                {notifications.filter(n => n.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Failed</p>
              <p className="text-2xl font-semibold text-gray-900">
                {notifications.filter(n => n.status === 'failed').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Settings className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Templates</p>
              <p className="text-2xl font-semibold text-gray-900">{templates.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="input-field"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="sent">Sent</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="scheduled">Scheduled</option>
          </select>
          <select
            className="input-field"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="email">Email</option>
            <option value="sms">SMS</option>
            <option value="push">Push</option>
          </select>
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'notifications' && (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Notification
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Recipient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sent At
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredNotifications.map((notification) => {
                  const TypeIcon = typeIcons[notification.type]
                  const StatusIcon = statusIcons[notification.status]
                  return (
                    <tr key={notification.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <Bell className="h-5 w-5 text-blue-600" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{notification.title}</div>
                            <div className="text-sm text-gray-500">Template: {notification.template}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <TypeIcon className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900 capitalize">{notification.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {notification.recipient}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[notification.status]}`}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {notification.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {notification.sentAt || 'Not sent'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          {notification.status === 'pending' && (
                            <button
                              onClick={() => handleSend(notification.id)}
                              className="text-green-600 hover:text-green-900"
                              title="Send Now"
                            >
                              <Send className="h-4 w-4" />
                            </button>
                          )}
                          {notification.status === 'failed' && (
                            <button
                              onClick={() => handleRetry(notification.id)}
                              className="text-yellow-600 hover:text-yellow-900"
                              title="Retry"
                            >
                              <Clock className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleEdit(notification)}
                            className="text-primary-600 hover:text-primary-900"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(notification.id)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Template
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Variables
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {templates.map((template) => {
                  const TypeIcon = typeIcons[template.type]
                  return (
                    <tr key={template.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                              <Settings className="h-5 w-5 text-purple-600" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{template.name}</div>
                            <div className="text-sm text-gray-500">{template.content.substring(0, 50)}...</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <TypeIcon className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900 capitalize">{template.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {template.subject}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {template.variables.join(', ')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(template)}
                            className="text-primary-600 hover:text-primary-900"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(template.id)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="card">
          <div className="text-center py-12">
            <Activity className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Delivery Logs</h3>
            <p className="mt-1 text-sm text-gray-500">
              Detailed logs and analytics will be displayed here.
            </p>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={handleCloseModal} />
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <form onSubmit={handleSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="w-full">
                      <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                        {selectedItem ? `Edit ${activeTab === 'notifications' ? 'Notification' : 'Template'}` : `Create New ${activeTab === 'notifications' ? 'Notification' : 'Template'}`}
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="label">Title</label>
                          <input
                            type="text"
                            className="input-field"
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="label">Type</label>
                            <select
                              className="input-field"
                              value={formData.type}
                              onChange={(e) => setFormData({...formData, type: e.target.value})}
                            >
                              <option value="email">Email</option>
                              <option value="sms">SMS</option>
                              <option value="push">Push</option>
                            </select>
                          </div>
                          {activeTab === 'notifications' && (
                            <div>
                              <label className="label">Recipient</label>
                              <input
                                type="text"
                                className="input-field"
                                value={formData.recipient}
                                onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                                required
                              />
                            </div>
                          )}
                        </div>
                        {activeTab === 'notifications' && (
                          <div>
                            <label className="label">Template</label>
                            <select
                              className="input-field"
                              value={formData.template}
                              onChange={(e) => setFormData({...formData, template: e.target.value})}
                            >
                              <option value="">Select Template</option>
                              {templates.map(template => (
                                <option key={template.id} value={template.name}>
                                  {template.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                        <div>
                          <label className="label">Content</label>
                          <textarea
                            className="input-field"
                            rows="4"
                            value={formData.content}
                            onChange={(e) => setFormData({...formData, content: e.target.value})}
                            placeholder="Enter notification content or template..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="submit"
                    className="btn-primary ml-3"
                  >
                    {selectedItem ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
