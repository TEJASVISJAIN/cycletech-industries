import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ProductCatalog from './pages/ProductCatalog'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Manufacturing from './pages/Manufacturing'
import Certifications from './pages/Certifications'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalog" element={<ProductCatalog />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/manufacturing" element={<Manufacturing />} />
      <Route path="/certifications" element={<Certifications />} />
    </Routes>
  )
}

export default App
