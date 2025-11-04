import { motion } from 'framer-motion'
import { FaGamepad, FaStar, FaFire } from 'react-icons/fa'

export default function Gaming() {
  const categories = [
    { name: 'Fortnite', icon: '🎮', items: 1250 },
    { name: 'Valorant', icon: '🔫', items: 890 },
    { name: 'CS:GO', icon: '💣', items: 2100 },
    { name: 'League of Legends', icon: '⚔️', items: 1500 },
    { name: 'Minecraft', icon: '🧱', items: 750 },
    { name: 'Roblox', icon: '🎲', items: 980 },
  ]

  return (
    <div className="min-h-screen">
      {/* Gaming Hero */}
      <section className="relative bg-gradient-to-br from-gaming-purple via-primary-700 to-gaming-cyan text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] animate-pulse-slow" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <FaGamepad className="text-gaming-cyan" />
              <span className="font-gaming font-semibold">Premium Gaming Marketplace</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-gaming font-bold mb-6">
              Level Up Your Game
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100 max-w-3xl mx-auto">
              Trade rare skins, boosting services, and gaming accounts with confidence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gaming Categories */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-gaming font-bold">Popular Games</h2>
            <FaFire className="text-4xl text-orange-500" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800 rounded-xl p-6 text-center cursor-pointer border-2 border-transparent hover:border-gaming-cyan transition-all"
              >
                <div className="text-5xl mb-3">{category.icon}</div>
                <h3 className="font-bold text-lg mb-2">{category.name}</h3>
                <p className="text-gray-400 text-sm">{category.items} items</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gaming Items */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-gaming font-bold text-gray-900">Featured Items</h2>
              <p className="text-gray-600 mt-2">Hot deals and rare finds</p>
            </div>
            <button className="btn-primary">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -5 }}
                className="card group cursor-pointer"
              >
                <div className="relative mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-gaming-purple to-gaming-cyan h-48 flex items-center justify-center">
                  <FaGamepad className="text-6xl text-white opacity-50" />
                  <div className="absolute top-2 right-2 bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    RARE
                  </div>
                </div>
                <h3 className="font-bold text-xl mb-2 group-hover:text-primary-600">
                  Epic Gaming Item #{item}
                </h3>
                <div className="flex items-center space-x-1 text-yellow-500 mb-3">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <span className="text-gray-600 ml-2">(4.9)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">₹{(item * 500).toLocaleString()}</span>
                  <button className="btn-primary">Buy Now</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
