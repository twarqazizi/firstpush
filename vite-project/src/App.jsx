import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/home'
import Login from './pages/login'
import Classes from './pages/classes'

function App() {
  return (
    <BrowserRouter>
      <div style={{backgroundColor: '#f0f0f0', minHeight: '100vh', margin: 0, fontFamily: 'sans-serif'}}>
        <header style={{padding: 12, display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center'}}>
          <nav style={{display: 'flex', gap: 12}}>
            
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Login />} />
          <Route path="/classes" element={<Classes />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
