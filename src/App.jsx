import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EventosPage from './pages/EventosPage';
import ParticipantesPage from './pages/ParticipantesPage';
import InscritosPage from './pages/InscritosPage';

export default function App() {
  return (
    <HashRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<EventosPage />} />
            <Route path="/participantes" element={<ParticipantesPage />} />
            <Route path="/inscritos" element={<InscritosPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}