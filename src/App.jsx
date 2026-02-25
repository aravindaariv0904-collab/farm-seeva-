import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LanguageSelection from './pages/LanguageSelection';
import { LanguageProvider } from './contexts/LanguageContext';

import Login from './pages/Login';
import FarmerSetup from './pages/FarmerSetup';
import Dashboard from './pages/Dashboard';
import TerraAI from './pages/TerraAI';
import Schemes from './pages/Schemes';
import Recommendations from './pages/Recommendations';
import MarketAnalysis from './pages/MarketAnalysis';
import FinancialPlanner from './pages/FinancialPlanner';
import Calendar from './pages/Calendar';

function App() {
  return (
    <Router>
      <LanguageProvider>
        <Routes>
          <Route path="/" element={<LanguageSelection />} />
          <Route path="/login" element={<Login />} />
          <Route path="/setup" element={<FarmerSetup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/terra-ai" element={<TerraAI />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/market" element={<MarketAnalysis />} />
          <Route path="/financial" element={<FinancialPlanner />} />
          <Route path="/calendar" element={<Calendar />} />
        </Routes>
      </LanguageProvider>
    </Router>
  );
}

export default App;
