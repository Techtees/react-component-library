import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ThemeProvider from './styles/ThemeProvider';
import GlobalStyles from './styles/GlobalStyles';
import ComponentDemo from './pages/ComponentDemo';

const App = () => {
  return (
    <ThemeProvider>
      <GlobalStyles />
      <Router>
        <Routes>
          <Route path="/" element={<ComponentDemo />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;