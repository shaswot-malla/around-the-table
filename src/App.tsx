import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Reserve } from './pages/Reserve';
import { Events } from './pages/Events';
import { EventDetail } from './pages/EventDetail';
import { MyBooking } from './pages/MyBooking';
import { Press } from './pages/Press';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reserve" element={<Reserve />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/my-booking" element={<MyBooking />} />
          <Route path="/press" element={<Press />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
