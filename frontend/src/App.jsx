import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ModelSetup from './pages/ModelSetup';
import { TooltipProvider } from "@radix-ui/react-tooltip";
import './index.css';

function App() {
  return (
    <Suspense fallback={null}>
      <TooltipProvider>
        <Router>
          <div className="app-container">
            <Navbar />
            <main className="container animate-fade">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/setup" element={<ModelSetup />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </Router>
      </TooltipProvider>
    </Suspense>
  );
}

export default App;