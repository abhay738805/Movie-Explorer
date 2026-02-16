import { BrowserRouter , Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Moviedetail from './pages/Moviedetail'

function App() {
  

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<Moviedetail />} />
      </Routes>
    </BrowserRouter>
  
  )
}

export default App
