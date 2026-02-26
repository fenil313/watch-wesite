import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { NavProvider } from './context/NavContext';
import Navbar from './components/Navbar';
import Hero from './pages/Hero';
import Footer from './components/Footer';

function App() {
  return (
    <NavProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Hero />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </NavProvider>
  );
}

export default App;