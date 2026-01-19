import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Pages
import Home from './pages/Home';
import HajjUmrah from './pages/HajjUmrah';
import VoyagesPackages from './pages/VoyagesPackages';
import BilletterieServices from './pages/BilletterieServices';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hajj-umrah" element={<HajjUmrah />} />
            <Route path="/voyages-packages" element={<VoyagesPackages />} />
            <Route path="/billetterie-services" element={<BilletterieServices />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
