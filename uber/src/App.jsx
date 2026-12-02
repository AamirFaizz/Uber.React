
import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Uber from './pages/Uber'
import Ride from './pages/Ride'
import Drive from './pages/Drive'
import Business from './pages/Business'
import About from './pages/About'
import En from './pages/En'
import Help from './pages/Help'
import Login from './pages/Login'
import Signup from './pages/Signup'

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Uber />} />
        <Route path='/ride' element={<Ride />} />
        <Route path='/drive' element={<Drive />} />
        <Route path='/business' element={<Business />} />
        <Route path='/about' element={<About />} />
        <Route path='/en' element={<En />} />
        <Route path='/help' element={<Help />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
    </div>
  )
}

export default App