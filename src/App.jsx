
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventForm from "./pages/EventForm";
import EditEvent from "./pages/EditEvent";
import Participants from "./pages/Participants";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Events />} />
        <Route path="/crear-evento" element={<EventForm />} />
        <Route path="/editar-evento/:id" element={<EditEvent />} />
        <Route path="/participantes" element={<Participants />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
