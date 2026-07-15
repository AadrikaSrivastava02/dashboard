const navItems = ['Dashboard', 'Users', 'Reports', 'Settings']

function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-900 text-white flex flex-col p-6 gap-2 fixed left-0 top-0">
      <h2 className="text-xl font-bold mb-6 text-white">AdminPanel</h2>
      {navItems.map((item) => (
        <button
          key={item}
          className="text-left px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
        >
          {item}
        </button>
      ))}
    </aside>
  )
}

export default Sidebar