import React, { useState } from 'react'
import { 
  AlertTriangle, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  Upload,
  Download,
  Calendar,
  DollarSign,
  FileText,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react'

const mockClaims = [
  {
    id: 1,
    claimNumber: 'CLM-2024-001',
    policyNumber: 'POL-2024-001',
    customer: 'John Doe',
    type: 'Health',
    amount: 5000,
    status: 'pending',
    dateFiled: '2024-01-20',
    description: 'Emergency room visit for chest pain',
    evidence: ['medical_report.pdf', 'receipt.jpg'],
    assignedTo: 'Sarah Wilson'
  },
  {
    id: 2,
    claimNumber: 'CLM-2024-002',
    policyNumber: 'POL-2024-002',
    customer: 'Jane Smith',
    type: 'Auto',
    amount: 2500,
    status: 'approved',
    dateFiled: '2024-01-18',
    description: 'Car accident damage repair',
    evidence: ['accident_report.pdf', 'photos.zip'],
    assignedTo: 'Mike Johnson'
  },
  {
    id: 3,
    claimNumber: 'CLM-2024-003',
    policyNumber: 'POL-2024-003',
    customer: 'Bob Johnson',
    type: 'Home',
    amount: 15000,
    status: 'rejected',
    dateFiled: '2024-01-15',
    description: 'Water damage from burst pipe',
    evidence: ['inspection_report.pdf'],
    assignedTo: 'Sarah Wilson'
  }
]

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  processing: 'bg-blue-100 text-blue-800'
}

const statusIcons = {
  pending: Clock,
  approved: CheckCircle,
  rejected: XCircle,
  processing: Clock
}

export default function ClaimService() {
  const [claims, setClaims] = useState(mockClaims)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedClaim, setSelectedClaim] = useState(null)
  const [formData, setFormData] = useState({
    policyNumber: '',
    type: 'Health',
    amount: '',
    description: '',
    assignedTo: ''
  })

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.claimNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.policyNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter
    const matchesType = typeFilter === 'all' || claim.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const handleEdit = (claim) => {
    setSelectedClaim(claim)
    setFormData({
      policyNumber: claim.policyNumber,
      type: claim.type,
      amount: claim.amount,
      description: claim.description,
      assignedTo: claim.assignedTo
    })
    setShowModal(true)
  }

  const handleDelete = (claimId) => {
    if (window.confirm('Are you sure you want to delete this claim?')) {
      setClaims(claims.filter(claim => claim.id !== claimId))
    }
  }

  const handleStatusChange = (claimId, newStatus) => {
    setClaims(claims.map(claim => 
      claim.id === claimId 
        ? { ...claim, status: newStatus }
        : claim
    ))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedClaim) {
      // Update existing claim
      setClaims(claims.map(claim => 
        claim.id === selectedClaim.id 
          ? { ...claim, ...formData }
          : claim
      ))
    } else {
      // Add new claim
      const newClaim = {
        id: Date.now(),
        claimNumber: `CLM-2024-${String(Date.now()).slice(-3)}`,
        ...formData,
        status: 'pending',
        dateFiled: new Date().toISOString().split('T')[0],
        evidence: []
      }
      setClaims([...claims, newClaim])
    }
    setShowModal(false)
    setSelectedClaim(null)
    setFormData({ policyNumber: '', type: 'Health', amount: '', description: '', assignedTo: '' })
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedClaim(null)
    setFormData({ policyNumber: '', type: 'Health', amount: '', description: '', assignedTo: '' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Claim Service</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage insurance claims and processing
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Upload Evidence
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            File New Claim
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Claims</p>
              <p className="text-2xl font-semibold text-gray-900">{claims.length}</p>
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
                {claims.filter(c => c.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Approved</p>
              <p className="text-2xl font-semibold text-gray-900">
                {claims.filter(c => c.status === 'approved').length}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Amount</p>
              <p className="text-2xl font-semibold text-gray-900">
                ${claims.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}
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
              placeholder="Search claims..."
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
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="processing">Processing</option>
          </select>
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
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Claims Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Claim
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Policy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date Filed
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredClaims.map((claim) => {
                const StatusIcon = statusIcons[claim.status]
                return (
                  <tr key={claim.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                            <AlertTriangle className="h-5 w-5 text-red-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{claim.claimNumber}</div>
                          <div className="text-sm text-gray-500">Assigned: {claim.assignedTo}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {claim.policyNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {claim.customer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {claim.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${claim.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[claim.status]}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {claim.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {claim.dateFiled}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleEdit(claim)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        {claim.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleStatusChange(claim.id, 'approved')}
                              className="text-green-600 hover:text-green-900"
                              title="Approve"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleStatusChange(claim.id, 'rejected')}
                              className="text-red-600 hover:text-red-900"
                              title="Reject"
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button
                          className="text-blue-600 hover:text-blue-900"
                          title="View Evidence"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(claim.id)}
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
                        {selectedClaim ? 'Edit Claim' : 'File New Claim'}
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
                            <label className="label">Claim Type</label>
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
                            <label className="label">Amount ($)</label>
                            <input
                              type="number"
                              className="input-field"
                              value={formData.amount}
                              onChange={(e) => setFormData({...formData, amount: e.target.value})}
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <label className="label">Description</label>
                          <textarea
                            className="input-field"
                            rows="3"
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <label className="label">Assigned To</label>
                          <input
                            type="text"
                            className="input-field"
                            value={formData.assignedTo}
                            onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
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
                    {selectedClaim ? 'Update' : 'File Claim'}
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
