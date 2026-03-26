import './App.css'
import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import Convert from './Pages/Convert';
import LearnSign from './Pages/LearnSign';
import DetectSign from './Pages/DetectSign';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

function App() {
  return(
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route exact path='/sign-kit/convert' element={<Convert />} />
          <Route exact path='/sign-kit/learn-sign' element={<LearnSign />} />
          <Route exact path='/sign-kit/detect-sign' element={<DetectSign />} />
          <Route path='*' element={<Navigate to='/sign-kit/convert' replace />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App;