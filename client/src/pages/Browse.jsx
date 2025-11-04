export default function Browse() {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-gray-900 mb-8">Browse Marketplace</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="card sticky top-20">
              <h2 className="font-bold text-xl mb-4">Filters</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block font-semibold mb-2">Category</label>
                  <select className="input-field">
                    <option>All Categories</option>
                    <option>Gaming</option>
                    <option>Digital Assets</option>
                    <option>Services</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2">Price Range</label>
                  <div className="space-y-2">
                    <input type="number" placeholder="Min" className="input-field" />
                    <input type="number" placeholder="Max" className="input-field" />
                  </div>
                </div>

                <button className="btn-primary w-full">Apply Filters</button>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">Showing 1-12 of 450 results</p>
              <select className="input-field w-auto">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="card group cursor-pointer">
                  <div className="bg-gradient-to-br from-primary-400 to-accent-400 h-48 rounded-lg mb-4" />
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary-600">
                    Product Name {i + 1}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">Short description here</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary-600">₹{((i + 1) * 299).toLocaleString()}</span>
                    <button className="btn-outline text-sm py-2 px-4">View</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8 space-x-2">
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">Previous</button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button key={page} className={`px-4 py-2 border rounded-lg ${page === 1 ? 'bg-primary-600 text-white' : 'hover:bg-gray-100'}`}>
                  {page}
                </button>
              ))}
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
