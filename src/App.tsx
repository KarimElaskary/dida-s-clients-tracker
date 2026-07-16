import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ClientsList from './pages/ClientsList';
import ClientDetails from './pages/ClientDetails';
import { FaDumbbell } from 'react-icons/fa';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen selection:bg-cyan-400 selection:text-navy pb-10">
        {/* Simple Header */}
        <header className="bg-white/5 border-b border-white/10 backdrop-blur-md sticky top-0 z-40 mb-8">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-6xl">
            <div className="flex items-center space-x-3 text-cyan-400">
              <FaDumbbell className="text-3xl" />
              <span className="text-2xl font-bold text-white uppercase tracking-wider font-heading mt-1">Dida's Gym</span>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<ClientsList />} />
            <Route path="/client/:id" element={<ClientDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
