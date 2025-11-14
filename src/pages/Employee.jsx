import React, { useState, useEffect, useCallback } from 'react'
import Navigation from '../components/Navigation'
import { FiUser, FiAlertCircle, FiRefreshCw, FiSearch } from 'react-icons/fi'

export default function Employee() {
    const [employees, setEmployees] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [hasMore, setHasMore] = useState(true)
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')

    // Fetch employees function
    const fetchEmployees = useCallback(async (pageNum, searchQuery = '', reset = false) => {
        try {
            setLoading(true)
            setError('')

            const params = new URLSearchParams({
                page: pageNum,
                limit: 20,
                ...(searchQuery && { search: searchQuery })
            })

            const response = await fetch(`http://localhost:5000/api/employee?${params}`, {
                credentials: 'include'
            })

            if (!response.ok) {
                throw new Error(`Failed to fetch employees: ${response.status}`)
            }

            const data = await response.json()

            if (reset) {
                setEmployees(data.data)
            } else {
                setEmployees(prev => [...prev, ...data.data])
            }

            setHasMore(pageNum < data.pagination.totalPages)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }, [])

    // Initial load and search
    useEffect(() => {
        setPage(1)
        setEmployees([])
        fetchEmployees(1, search, true)
    }, [search, fetchEmployees])

    // Infinite scroll handler
    const handleScroll = useCallback(() => {
        if (loading || !hasMore) return

        if (window.innerHeight + document.documentElement.scrollTop
            >= document.documentElement.offsetHeight - 100) {
            setPage(prev => {
                const nextPage = prev + 1
                fetchEmployees(nextPage, search, false)
                return nextPage
            })
        }
    }, [loading, hasMore, search, fetchEmployees])

    // Add scroll event listener
    useEffect(() => {
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [handleScroll])

    // Retry function
    const handleRetry = () => {
        fetchEmployees(page, search, page === 1)
    }

    // Search handler with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== '') {
                setPage(1)
                setEmployees([])
                fetchEmployees(1, search, true)
            }
        }, 500)

        return () => clearTimeout(timer)
    }, [search, fetchEmployees])

    return (
        <div className="min-h-screen bg-gray-50">
            <Navigation />

            <div className="container mx-auto px-4 py-6">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
                    <p className="text-gray-600">Manage your team members</p>
                </div>

                {/* Search */}
                <div className="mb-6">
                    <div className="relative max-w-md">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search employees..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
                        <div className="flex items-center">
                            <FiAlertCircle className="text-red-500 mr-3" size={20} />
                            <span className="text-red-700">{error}</span>
                        </div>
                        <button
                            onClick={handleRetry}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                        >
                            <FiRefreshCw className="mr-2" size={16} />
                            Retry
                        </button>
                    </div>
                )}

                {/* Employees List */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    {employees.length === 0 && !loading ? (
                        <div className="text-center py-12">
                            <FiUser className="mx-auto text-gray-400 mb-4" size={48} />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No employees found</h3>
                            <p className="text-gray-600">
                                {search ? 'Try adjusting your search terms' : 'No employees in the system yet'}
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-200">
                            {employees.map((employee, index) => (
                                <EmployeeCard key={`${employee.id}-${index}`} employee={employee} />
                            ))}
                        </div>
                    )}

                    {/* Loading Indicator */}
                    {loading && (
                        <div className="flex justify-center items-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            <span className="ml-3 text-gray-600">Loading employees...</span>
                        </div>
                    )}

                    {/* End of List Message */}
                    {!hasMore && employees.length > 0 && (
                        <div className="text-center py-6 text-gray-500 border-t">
                            You've reached the end of the list
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

// Employee Card Component
function EmployeeCard({ employee }) {
    return (
        <div className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <FiUser className="text-blue-600" size={20} />
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-900">
                            {employee.name || `${employee.firstName} ${employee.lastName}`}
                        </h3>
                        <p className="text-gray-600 text-sm">{employee.email}</p>
                        {employee.department && (
                            <p className="text-gray-500 text-sm">{employee.department}</p>
                        )}
                    </div>
                </div>
                <div className="text-right">
                    {employee.position && (
                        <p className="text-gray-700 font-medium">{employee.position}</p>
                    )}
                    {employee.status && (
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${employee.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                            }`}>
                            {employee.status}
                        </span>
                    )}
                </div>
            </div>
        </div>
    )
}