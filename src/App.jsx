import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { EventProvider } from './context/EventContext';
import { ParticipantProvider } from './context/ParticipantContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EventList from './pages/EventList';
import EventForm from './pages/EventForm';
import EventDetail from './pages/EventDetail';
import EventRegistrations from './pages/EventRegistrations';
import ParticipantList from './pages/ParticipantList';
import ParticipantForm from './pages/ParticipantForm';

function NotFound() {
  return (
    <div className="text-center py-5">
      <div style={{ fontSize: '5rem' }}>🔍</div>
      <h2 className="text-white fw-bold mt-3">Página no encontrada</h2>
      <p className="text-muted">La ruta que buscas no existe.</p>
      <a href="/" className="btn" style={{ background: '#e94560', color: '#fff', borderRadius: '10px' }}>
        Ir al inicio
      </a>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <EventProvider>
        <ParticipantProvider>
          <Navbar />
          <main style={{ minHeight: '100vh', padding: '0 0 3rem' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<EventList />} />
              <Route path="/events/new" element={<EventForm />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/events/:id/edit" element={<EventForm />} />
              <Route path="/events/:id/registrations" element={<EventRegistrations />} />
              <Route path="/participants" element={<ParticipantList />} />
              <Route path="/participants/new" element={<ParticipantForm />} />
              <Route path="/participants/:id/edit" element={<ParticipantForm />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </ParticipantProvider>
      </EventProvider>
    </BrowserRouter>
  );
}
