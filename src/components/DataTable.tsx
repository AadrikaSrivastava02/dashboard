import { useState, useMemo } from 'react'
import { users, type User } from '../data/mockData'

function DataTable() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [sortField, setSortField] = useState<keyof User>('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  function handleSort(field: keyof User) {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
  }

  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const matchesSearch =
          user.name.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase())
        const matchesRole = roleFilter === 'All' || user.role === roleFilter
        return matchesSearch && matchesRole
      })
      .sort((a, b) => {
        const valA = a[sortField]
        const valB = b[sortField]
        if (valA < valB) return sortOrder === 'asc' ? -1 : 1
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1
        return 0
      })
  }, [search, roleFilter, sortField, sortOrder])

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex gap-3 mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-black flex-1 outline-none focus:border-blue-400"
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-black outline-none"
        >
          <option value="All">All roles</option>
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            {(['name', 'email', 'role', 'status', 'joined'] as const).map((field) => (
              <th
                key={field}
                onClick={() => handleSort(field)}
                className="text-left py-3 px-2 text-gray-500 font-medium cursor-pointer hover:text-gray-800 capitalize"
              >
                {field} {sortField === field ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-2 font-medium text-gray-800">{user.name}</td>
              <td className="py-3 px-2 text-gray-500">{user.email}</td>
              <td className="py-3 px-2 text-gray-600">{user.role}</td>
              <td className="py-3 px-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === 'Active'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                  }`}>
                  {user.status}
                </span>
              </td>
              <td className="py-3 px-2 text-gray-500">{user.joined}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-xs text-gray-400 mt-3">{filteredUsers.length} users found</p>
    </div>
  )
}

export default DataTable