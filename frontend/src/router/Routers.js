import React from 'react'
import  {Routes,Route,Navigate} from 'react-router-dom'

import Home from './../pages/Home'
import Login from './../pages/Login'
import Register from './../pages/Register'
import Tours from './../pages/Tours'
import TourDetails from './../pages/TourDetails'
import SearchResultList from './../pages/SearchResultList'
import About from './../pages/About'
import ProtectedRoute from '../shared/ProtectedRoute'
import AdminDashboard from '../pages/AdminDashboard'
import AdminTours from '../pages/AdminTours'
import AdminBookings from '../pages/AdminBookings'
import AdminUsers from '../pages/AdminUsers'
import MyBookings from '../pages/MyBookings'



const Routers = () => {
  return (
    <Routes>
      <Route path='/' element={<Navigate to="/home" />} />
      <Route path='/home' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/tours' element={<Tours />} />
      <Route path='/tours/:id' element={<TourDetails />} />
      <Route path='/tours/search' element={<SearchResultList />} />
      <Route path='/about' element={<About />} />
      <Route path='/my-bookings' element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
      <Route path='/admin' element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
      <Route path='/admin/tours' element={<ProtectedRoute adminOnly={true}><AdminTours /></ProtectedRoute>} />
      <Route path='/admin/bookings' element={<ProtectedRoute adminOnly={true}><AdminBookings /></ProtectedRoute>} />
      <Route path='/admin/users' element={<ProtectedRoute adminOnly={true}><AdminUsers /></ProtectedRoute>} />
      <Route path='*' element={<Navigate to="/home" />} />
    
    </Routes>
  )
}

export default Routers
