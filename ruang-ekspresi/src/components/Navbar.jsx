function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 bg-white shadow">
      <h1 className="text-2xl font-bold text-gray-900">
        Ruang Ekspresi
      </h1>

      <button className="bg-gray-100 px-6 py-2 rounded-xl text-sm font-medium hover:bg-gray-200">
        Login
      </button>
    </nav>
  )
}

export default Navbar
