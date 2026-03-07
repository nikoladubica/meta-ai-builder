import React, { Suspense } from 'react';
import { StackProvider, StackHandler } from "@stackframe/react";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ModelSetup from './pages/ModelSetup';
import { stackClientApp } from './services/client';
import { TooltipProvider } from "@radix-ui/react-tooltip";
import './index.css';

function App() {
  return (
    <Suspense fallback={null}>
      <StackProvider app={stackClientApp}>   {/* ✅ moved outside Router */}
        <TooltipProvider>
          <Router>
            <Routes>
              {/* ✅ handler is outside the app layout */}
              <Route path="/handler/*" element={<StackHandler fullPage />} />

              {/* All other routes get the normal layout */}
              <Route path="/*" element={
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
              } />
            </Routes>
          </Router>
        </TooltipProvider>
      </StackProvider>
    </Suspense>
  );
}

export default App;