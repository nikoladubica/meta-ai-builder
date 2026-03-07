import React, { Suspense } from 'react';
import { StackProvider, StackHandler } from "@stackframe/react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ModelSetup from './pages/ModelSetup';
import Login from './pages/Login';
import { stackClientApp } from './services/client';
import { TooltipProvider } from "@radix-ui/react-tooltip";
import './index.css';

function App() {
  return (
    <Suspense fallback={null}>
      <Router>
        <TooltipProvider>
          <StackProvider app={stackClientApp}>
            <div className="app-container">
              <Navbar />
              <main className="container animate-fade">
                <Routes>
                  {/* <Route path="/login" element={<Login />} /> */}
                  <Route path="/handler/*" element={<StackHandler fullPage />} />
                  <Route path="/" element={<Home />} />
                  <Route path="/setup" element={<ModelSetup />} />
                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
          </StackProvider>
        </TooltipProvider>
      </Router>
    </Suspense>
  );
}

export default App;
