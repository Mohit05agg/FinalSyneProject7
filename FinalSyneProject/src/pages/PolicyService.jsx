import React, { useState } from 'react'
import { 
  FileText, 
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
  Shield,
  AlertCircle
} from 'lucide-react'

const mockPolicies = [
  {
    id: 1,
    policyNumber: 'POL-2024-001',
    type: 'Health',
    customer: 'John Doe',
    premium: 1200,
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    coverage: '$500,000',
    agent: 'Mike Johnson'
  },
  {
    id: 2,
    policyNumber: 'POL-2024-002',
    type: 'Auto',
    customer: 'Jane Smith',
    premium: 800,
    status: 'active',
    startDate: '2024-01-15',
    endDate: '2025-01-14',
    coverage: '$100,000',
    agent: 'Sarah Wilson'
  },
  {
    id: 3,
    policyNumber: 'POL-2024-003',
    type: 'Home',
    customer: 'Bob Johnson',
    premium: 1500,
    status: 'expired',
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    coverage: '$300,000',
    agent: 'Mike Johnson'
  }
]

const policyTypeColors = {
  Health: 'bg-green-100 text-green-800',
  Auto: 'bg-blue-100 text-blue-800',
  Home: 'bg-purple-100 text-purple-800',
  Life: 'bg-red-100 text-red-800'
}

const statusColors = {
  active: 'bg-green-100 text-green-800',
  expired: 'bg-red-100 text-red-800',
  cancelled: 'bg-gray-100 text-gray-800',
  pending: 'bg-yellow-100 text-yellow-800'
}

export default function PolicyService() {
  const [policies, setPolicies] = useState(mockPolicies)
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedPolicy, setSelectedPolicy] = useState(null)
  const [formData, setFormData] = useState({
    type: 'Health',
    customer: '',
    premium: '',
    startDate: '',
    endDate: '',
    coverage: '',
    agent: ''
  })

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.policyNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === 'all' || policy.type === typeFilter
    const matchesStatus = statusFilter === 'all' || policy.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const handleEdit = (policy) => {
    setSelectedPolicy(policy)
    setFormData({
      type: policy.type,
      customer: policy.customer,
      premium: policy.premium,
      startDate: policy.startDate,
      endDate: policy.endDate,
      coverage: policy.coverage,
      agent: policy.agent
    })
    setShowModal(true)
  }

  const handleDelete = (policyId) => {
    if (window.confirm('Are you sure you want to delete this policy?')) {
      setPolicies(policies.filter(policy => policy.id !== policyId))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedPolicy) {
      // Update existing policy
      setPolicies(policies.map(policy => 
        policy.id === selectedPolicy.id 
          ? { ...policy, ...formData }
          : policy
      ))
    } else {
      // Add new policy
      const newPolicy = {
        id: Date.now(),
        policyNumber: `POL-2024-${String(Date.now()).slice(-3)}`,
        ...formData,
        status: 'active'
      }
      setPolicies([...policies, newPolicy])
    }
    setShowModal(false)
    setSelectedPolicy(null)
    setFormData({ type: 'Health', customer: '', premium: '', startDate: '', endDate: '', coverage: '', agent: '' })
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedPolicy(null)
    setFormData({ type: 'Health', customer: '', premium: '', startDate: '', endDate: '', coverage: '', agent: '' })
  }

  const handleRenewal = (policyId) => {
    const policy = policies.find(p => p.id === policyId)
    if (policy) {
      const newEndDate = new Date(policy.endDate)
      newEndDate.setFullYear(newEndDate.getFullYear() + 1)
      
      setPolicies(policies.map(p => 
        p.id === policyId 
          ? { ...p, endDate: newEndDate.toISOString().split('T')[0] }
          : p
      ))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Policy Service</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage insurance policies and documents
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Upload Document
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Create Policy
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Policies</p>
              <p className="text-2xl font-semibold text-gray-900">{policies.length}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Policies</p>
              <p className="text-2xl font-semibold text-gray-900">
                {policies.filter(p => p.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Expiring Soon</p>
              <p className="text-2xl font-semibold text-gray-900">3</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Premium</p>
              <p className="text-2xl font-semibold text-gray-900">
                ${policies.reduce((sum, p) => sum + p.premium, 0).toLocaleString()}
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
              placeholder="Search policies..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="input-field"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="Health">Health</option>
            <option value="Auto">Auto</option>
            <option value="Home">Home</option>
            <option value="Life">Life</option>
          </select>
          <select
            className="input-field"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="cancelled">Cancelled</option>
            <option value="pending">Pending</option>
          </select>
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Policies Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Policy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Premium
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Coverage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  End Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPolicies.map((policy) => (
                <tr key={policy.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-primary-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{policy.policyNumber}</div>
                        <div className="text-sm text-gray-500">Agent: {policy.agent}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${policyTypeColors[policy.type]}`}>
                      {policy.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {policy.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${policy.premium.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[policy.status]}`}>
                      {policy.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {policy.coverage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {policy.endDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => handleEdit(policy)}
                        className="text-primary-600 hover:text-primary-900"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleRenewal(policy.id)}
                        className="text-green-600 hover:text-green-900"
                        title="Renew"
                      >
                        <Calendar className="h-4 w-4" />
                      </button>
                      <button
                        className="text-blue-600 hover:text-blue-900"
                        title="Download"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(policy.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
                        {selectedPolicy ? 'Edit Policy' : 'Create New Policy'}
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="label">Policy Type</label>
                          <select
                            className="input-field"
                            value={formData.type}
                            onChange={(e) => setFormData({...formData, type: e.target.value})}
                          >
                            <option value="Health">Health</option>
                            <option value="Auto">Auto</option>
                            <option value="Home">Home</option>
                            <option value="Life">Life</option>
                          </select>
                        </div>
                        <div>
                          <label className="label">Customer</label>
                          <input
                            type="text"
                            className="input-field"
                            value={formData.customer}
                            onChange={(e) => setFormData({...formData, customer: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="label">Premium ($)</label>
                          <input
                            type="number"
                            className="input-field"
                            value={formData.premium}
                            onChange={(e) => setFormData({...formData, premium: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="label">Coverage</label>
                          <input
                            type="text"
                            className="input-field"
                            value={formData.coverage}
                            onChange={(e) => setFormData({...formData, coverage: e.target.value})}
                            placeholder="$500,000"
                          />
                        </div>
                        <div>
                          <label className="label">Start Date</label>
                          <input
                            type="date"
                            className="input-field"
                            value={formData.startDate}
                            onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="label">End Date</label>
                          <input
                            type="date"
                            className="input-field"
                            value={formData.endDate}
                            onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                            required
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="label">Agent</label>
                          <input
                            type="text"
                            className="input-field"
                            value={formData.agent}
                            onChange={(e) => setFormData({...formData, agent: e.target.value})}
                            required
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
                    {selectedPolicy ? 'Update' : 'Create'}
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
