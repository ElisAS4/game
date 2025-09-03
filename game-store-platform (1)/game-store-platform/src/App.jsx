import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Importar páginas
import GameStore from './pages/GameStore';
import Library from './pages/Library';
import Developer from './pages/Developer';
import Upload from './pages/Upload';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GameStore />} />
        <Route path="/library" element={<Library />} />
        <Route path="/developer" element={<Developer />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;

