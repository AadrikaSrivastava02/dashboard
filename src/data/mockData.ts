export interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'Active' | 'Inactive'
  joined: string
}

export const users: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', joined: '2024-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'Active', joined: '2024-02-20' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'Inactive', joined: '2024-03-10' },
  { id: 4, name: 'David Brown', email: 'david@example.com', role: 'Editor', status: 'Active', joined: '2024-04-05' },
  { id: 5, name: 'Eva Green', email: 'eva@example.com', role: 'Admin', status: 'Active', joined: '2024-05-18' },
  { id: 6, name: 'Frank Black', email: 'frank@example.com', role: 'Viewer', status: 'Inactive', joined: '2024-06-22' },
  { id: 7, name: 'Grace Lee', email: 'grace@example.com', role: 'Editor', status: 'Active', joined: '2024-07-30' },
  { id: 8, name: 'Henry Wilson', email: 'henry@example.com', role: 'Viewer', status: 'Active', joined: '2024-08-14' },
  { id: 9, name: 'Isla Turner', email: 'isla@example.com', role: 'Admin', status: 'Inactive', joined: '2024-09-01' },
  { id: 10, name: 'Jack Moore', email: 'jack@example.com', role: 'Editor', status: 'Active', joined: '2024-10-11' },
]

export const metrics = [
  { label: 'Total Users', value: '1,284', change: '+12%' },
  { label: 'Active Users', value: '948', change: '+8%' },
  { label: 'New This Month', value: '124', change: '+23%' },
  { label: 'Inactive Users', value: '336', change: '-4%' },
]