import React, { useState } from 'react'
import { 
  CreditCard, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Download,
  Upload,
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  Receipt
} from 'lucide-react'

const mockPayments = [
  {
    id: 1,
    paymentId: 'PAY-2024-001',
    policyNumber: 'POL-2024-001',
    customer: 'John Doe',
    amount: 1200,
    status: 'completed',
    method: 'Credit Card',
    date: '2024-01-20',
    dueDate: '2024-01-15',
    invoiceNumber: 'INV-2024-001',
    gateway: 'Stripe'
  },
  {
    id: 2,
    paymentId: 'PAY-2024-002',
    policyNumber: 'POL-2024-002',
    customer: 'Jane Smith',
    amount: 800,
    status: 'pending',
    method: 'Bank Transfer',
    date: '2024-01-18',
    dueDate: '2024-01-20',
    invoiceNumber: 'INV-2024-002',
    gateway: 'PayPal'
  },
  {
    id: 3,
    paymentId: 'PAY-2024-003',
    policyNumber: 'POL-2024-003',
    customer: 'Bob Johnson',
    amount: 1500,
    status: 'failed',
    method: 'Credit Card',
    date: '2024-01-15',
    dueDate: '2024-01-10',
    invoiceNumber: 'INV-2024-003',
    gateway: 'Razorpay'
  }
]

const statusColors = {
  completed: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  failed: 'bg-red-100 text-red-800',
  refunded: 'bg-blue-100 text-blue-800'
}

const statusIcons = {
  completed: CheckCircle,
  pending: Clock,
  failed: XCircle,
  refunded: Receipt
}

export default function PaymentService() {
  const [payments, setPayments] = useState(mockPayments)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [formData, setFormData] = useState({
    policyNumber: '',
    amount: '',
    method: 'Credit Card',
    dueDate: '',
    gateway: 'Stripe'
  })

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.paymentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.policyNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter
    const matchesMethod = methodFilter === 'all' || payment.method === methodFilter
    return matchesSearch && matchesStatus && matchesMethod
  })

  const handleEdit = (payment) => {
    setSelectedPayment(payment)
    setFormData({
      policyNumber: payment.policyNumber,
      amount: payment.amount,
      method: payment.method,
      dueDate: payment.dueDate,
      gateway: payment.gateway
    })
    setShowModal(true)
  }

  const handleDelete = (paymentId) => {
    if (window.confirm('Are you sure you want to delete this payment?')) {
      setPayments(payments.filter(payment => payment.id !== paymentId))
    }
  }

  const handleStatusChange = (paymentId, newStatus) => {
    setPayments(payments.map(payment => 
      payment.id === paymentId 
        ? { ...payment, status: newStatus }
        : payment
    ))
  }

  const handleRefund = (paymentId) => {
    if (window.confirm('Are you sure you want to process a refund for this payment?')) {
      setPayments(payments.map(payment => 
        payment.id === paymentId 
          ? { ...payment, status: 'refunded' }
          : payment
      ))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedPayment) {
      // Update existing payment
      setPayments(payments.map(payment => 
        payment.id === selectedPayment.id 
          ? { ...payment, ...formData }
          : payment
      ))
    } else {
      // Add new payment
      const newPayment = {
        id: Date.now(),
        paymentId: `PAY-2024-${String(Date.now()).slice(-3)}`,
        ...formData,
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        invoiceNumber: `INV-2024-${String(Date.now()).slice(-3)}`,
        customer: 'New Customer'
      }
      setPayments([...payments, newPayment])
    }
    setShowModal(false)
    setSelectedPayment(null)
    setFormData({ policyNumber: '', amount: '', method: 'Credit Card', dueDate: '', gateway: 'Stripe' })
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedPayment(null)
    setFormData({ policyNumber: '', amount: '', method: 'Credit Card', dueDate: '', gateway: 'Stripe' })
  }

  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Service</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage payments, invoices, and financial transactions
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Process Payment
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <p className="text-2xl font-semibold text-gray-900">${totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pending Amount</p>
              <p className="text-2xl font-semibold text-gray-900">${pendingAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Successful Payments</p>
              <p className="text-2xl font-semibold text-gray-900">
                {payments.filter(p => p.status === 'completed').length}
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
              <p className="text-sm font-medium text-gray-500">Failed Payments</p>
              <p className="text-2xl font-semibold text-gray-900">
                {payments.filter(p => p.status === 'failed').length}
              </p>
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
              placeholder="Search payments..."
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
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
          <select
            className="input-field"
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
          >
            <option value="all">All Methods</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="PayPal">PayPal</option>
            <option value="Check">Check</option>
          </select>
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Payments Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Policy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Method
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPayments.map((payment) => {
                const StatusIcon = statusIcons[payment.status]
                return (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <CreditCard className="h-5 w-5 text-green-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{payment.paymentId}</div>
                          <div className="text-sm text-gray-500">Invoice: {payment.invoiceNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {payment.policyNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {payment.customer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${payment.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {payment.method}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[payment.status]}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {payment.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleEdit(payment)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        {payment.status === 'completed' && (
                          <button
                            onClick={() => handleRefund(payment.id)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Refund"
                          >
                            <Receipt className="h-4 w-4" />
                          </button>
                        )}
                        {payment.status === 'pending' && (
                          <button
                            onClick={() => handleStatusChange(payment.id, 'completed')}
                            className="text-green-600 hover:text-green-900"
                            title="Mark Complete"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          className="text-blue-600 hover:text-blue-900"
                          title="Download Receipt"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(payment.id)}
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
                        {selectedPayment ? 'Edit Payment' : 'Process New Payment'}
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="label">Policy Number</label>
                          <input
                            type="text"
                            className="input-field"
                            value={formData.policyNumber}
                            onChange={(e) => setFormData({...formData, policyNumber: e.target.value})}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="label">Amount ($)</label>
                            <input
                              type="number"
                              className="input-field"
                              value={formData.amount}
                              onChange={(e) => setFormData({...formData, amount: e.target.value})}
                              required
                            />
                          </div>
                          <div>
                            <label className="label">Payment Method</label>
                            <select
                              className="input-field"
                              value={formData.method}
                              onChange={(e) => setFormData({...formData, method: e.target.value})}
                            >
                              <option value="Credit Card">Credit Card</option>
                              <option value="Bank Transfer">Bank Transfer</option>
                              <option value="PayPal">PayPal</option>
                              <option value="Check">Check</option>
                            </select>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="label">Due Date</label>
                            <input
                              type="date"
                              className="input-field"
                              value={formData.dueDate}
                              onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                              required
                            />
                          </div>
                          <div>
                            <label className="label">Payment Gateway</label>
                            <select
                              className="input-field"
                              value={formData.gateway}
                              onChange={(e) => setFormData({...formData, gateway: e.target.value})}
                            >
                              <option value="Stripe">Stripe</option>
                              <option value="PayPal">PayPal</option>
                              <option value="Razorpay">Razorpay</option>
                              <option value="Square">Square</option>
                            </select>
                          </div>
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
                    {selectedPayment ? 'Update' : 'Process Payment'}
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
