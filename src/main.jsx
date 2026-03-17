import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/home" element={<Home />} />
  </Routes>
  </BrowserRouter>
)
