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
import Layout from './pages/Admin/Layout'
import Dashboard from './pages/Admin/Dashboard'
import AllListings from './pages/Admin/AllListings'
import CredentialChange from './pages/Admin/CredentialChange'
import CredentialVerify from './pages/Admin/CredentialVerify'
import Transactions from './pages/Admin/Transactions'
import Withdrawal from './pages/Admin/Withdrawal'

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
        <Route path='/admin' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='verify-credentials' element={<CredentialVerify />} />
          <Route path='change-credentials' element={<CredentialChange />} />
          <Route path='list-listings' element={<AllListings />} />
          <Route path='transactions' element={<Transactions />} />
          <Route path='withdrawal' element={<Withdrawal />} />
        </Route>
      </Routes>

      
    </div>
  )
}

export default App