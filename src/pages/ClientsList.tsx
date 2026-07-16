import { useState } from 'react';
import { useClientStore } from '../store/useClientStore';
import ClientCard from '../components/ClientCard';
import AddClientForm from '../components/AddClientForm';

export default function ClientsList() {
  const clients = useClientStore((state) => state.clients);
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider drop-shadow-md">
          Gym Clients
        </h1>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="bg-cyan-400 hover:bg-cyan-300 text-navy font-bold py-3 px-6 rounded-lg shadow-[0_0_15px_rgba(0,242,254,0.5)] hover:shadow-[0_0_25px_rgba(0,242,254,0.8)] transition-all duration-300 transform hover:-translate-y-1 flex items-center"
        >
          <span className="text-xl mr-2">+</span> Add Client
        </button>
      </div>

      {clients.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 shadow-lg">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🏋️</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No Clients Yet</h2>
          <p className="text-lg text-gray-300">Add your first client to start tracking their progress!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {clients.map(client => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      )}

      {isFormOpen && (
        <AddClientForm onClose={() => setIsFormOpen(false)} />
      )}
    </div>
  );
}
