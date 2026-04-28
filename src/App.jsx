import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './routes/Home'
import About from './routes/About'
import Contact from './routes/Contact'
import Services from './routes/Services'
import { BrowserRouter, Router, Routes, Route } from 
'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />}s />
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
