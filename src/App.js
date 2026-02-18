// src/App.js
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import SubmissionSuccess from './components/SubmissionSuccess';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [submittedData, setSubmittedData] = useState(null);

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (formData) => {
    setSubmittedData(formData);
    navigate('success');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':    return <Home navigate={navigate} />;
      case 'about':   return <About />;
      case 'skills':  return <Skills />;
      case 'contact': return <Contact onSubmit={handleFormSubmit} />;
      case 'success': return <SubmissionSuccess data={submittedData} navigate={navigate} />;
      default:        return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} navigate={navigate} />
      <main>{renderPage()}</main>
      <footer className="app-footer">
        <p>© 2025 My Portfolio — Built with ❤️ using React.js & Bootstrap</p>
      </footer>
    </div>
  );
}

export default App;