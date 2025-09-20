/**
 * App.tsx - Componente principal de la aplicación
 * Maneja el enrutamiento y la estructura general de la app
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Modules from './pages/Modules';
import Lesson from './pages/Lesson';
import QuizSetup from './pages/QuizSetup';
import Quiz from './pages/Quiz';
import Results from './pages/Results';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/lesson/:moduleId" element={<Lesson />} />
            <Route path="/quiz-setup" element={<QuizSetup />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;