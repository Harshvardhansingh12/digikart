import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaGamepad, FaShoppingBag, FaStore, FaRocket, FaShieldAlt, FaBolt } from 'react-icons/fa'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              India's Premier<br />
              <span className="text-accent-200">Digital Marketplace</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Buy, sell, and trade digital assets, gaming items, and professional services all in one place
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/browse" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Start Browsing
              </Link>
              <Link to="/seller" className="btn-outline border-white text-white hover:bg-white/10">
                Become a Seller
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Choose Your Path</h2>
            <p className="text-xl text-gray-600">How would you like to use DigiKart?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card group cursor-pointer border-2 border-transparent hover:border-primary-600"
            >
              <Link to="/browse" className="block text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 transition-colors">
                  <FaShoppingBag className="text-4xl text-primary-600 group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">I'm a Buyer</h3>
                <p className="text-gray-600">
                  Explore thousands of digital products, gaming assets, and professional services
                </p>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card group cursor-pointer border-2 border-transparent hover:border-accent-600"
            >
              <Link to="/seller" className="block text-center">
                <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-600 transition-colors">
                  <FaStore className="text-4xl text-accent-600 group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">I'm a Seller</h3>
                <p className="text-gray-600">
                  List your digital products and services, reach millions of potential customers
                </p>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card group cursor-pointer border-2 border-transparent hover:border-gaming-purple gaming-gradient-hover"
            >
              <Link to="/gaming" className="block text-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gaming-purple transition-colors">
                  <FaGamepad className="text-4xl text-gaming-purple group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Gamers Only</h3>
                <p className="text-gray-600">
                  Premium gaming marketplace with exclusive in-game items, accounts, and services
                </p>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Why Choose DigiKart?</h2>
            <p className="text-xl text-gray-600">Built for the modern digital economy</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBolt className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Delivery</h3>
              <p className="text-gray-600">
                Get your digital products delivered instantly after purchase
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Secure Transactions</h3>
              <p className="text-gray-600">
                Bank-grade security with buyer and seller protection
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gaming-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <FaRocket className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Lightning Fast</h3>
              <p className="text-gray-600">
                Optimized platform for seamless browsing and checkout
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of buyers and sellers on India's fastest-growing digital marketplace
          </p>
          <Link to="/auth" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  )
}
