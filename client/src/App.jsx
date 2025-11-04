import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Gaming from './pages/Gaming'
import Browse from './pages/Browse'
import ProductDetails from './pages/ProductDetails'
import Seller from './pages/Seller'
import Auth from './pages/Auth'
import Profile from './pages/Profile'
import Checkout from './pages/Checkout'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="gaming" element={<Gaming />} />
        <Route path="browse" element={<Browse />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="seller" element={<Seller />} />
        <Route path="profile" element={<Profile />} />
        <Route path="checkout" element={<Checkout />} />
      </Route>
      <Route path="/auth" element={<Auth />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
