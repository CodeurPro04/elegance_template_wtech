import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import EleganceProDemo from './components/EleganceProDemo'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<EleganceProDemo />} />
          {/* Vous pouvez ajouter d'autres routes ici si nécessaire */}
          <Route path="/collections" element={<EleganceProDemo />} />
          <Route path="/savoir-faire" element={<EleganceProDemo />} />
          <Route path="/contact" element={<EleganceProDemo />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App