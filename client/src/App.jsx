import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

// pages
import Home from './pages/Home'
import MarketPlace from './pages/MarketPlace'
import MyListings from './pages/MyListings'
import Messages from './pages/Messages'
import ListingsDetails from './pages/ListingsDetails'
import ManageListings from './pages/ManageListings'
import MyOrders from './pages/MyOrders'
import LoadingPage from './pages/LoadingPage'
import Navbar from './components/Navbar'

const App = () => {
  const {pathname} = useLocation();
  return (
    <div>
      {!pathname.includes('/admin') && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/marketplace' element={<MarketPlace />} />
        <Route path='/my-listings' element={<MyListings />} />
        <Route path='/listing/:listingId' element={<ListingsDetails />} />
        <Route path='/create-listing' element={<ManageListings />} />
        <Route path='/edit-listing/:id' element={<ManageListings />} />
        <Route path='/messages' element={<Messages />} /> 
        <Route path='/my-orders' element={<MyOrders />} />
        <Route path='/loading' element={<LoadingPage />} />

      </Routes>
    </div>
  )
}

export default App