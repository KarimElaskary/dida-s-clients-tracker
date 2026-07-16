import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useClientStore } from '../store/useClientStore';
import { FaArrowLeft, FaUser, FaWeight, FaRulerVertical, FaCalendarAlt, FaBullseye, FaVenusMars, FaEdit, FaRegCalendarCheck, FaClipboardList, FaStickyNote } from 'react-icons/fa';
import EditClientForm from '../components/EditClientForm';

export default function ClientDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const client = useClientStore((state) => state.clients.find(c => c.id === id));
  const deleteClient = useClientStore((state) => state.deleteClient);
  
  const [isEditing, setIsEditing] = useState(false);

  if (!client) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Client not found</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center justify-center mx-auto transition-colors"
        >
          <FaArrowLeft className="mr-2" /> Back to Dashboard
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      deleteClient(client.id);
      navigate('/');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <button 
        onClick={() => navigate('/')}
        className="text-gray-300 hover:text-white font-bold flex items-center mb-8 transition-colors group"
      >
        <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
      </button>

      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between space-y-6 md:space-y-0 mb-10">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-5xl font-bold shadow-[0_0_30px_rgba(0,242,254,0.3)] shrink-0">
                {client.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{client.fullName}</h1>
                <span className="inline-block bg-white/10 px-4 py-1 rounded-full text-cyan-300 text-sm font-bold tracking-wider">
                  ACTIVE MEMBER
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setIsEditing(true)}
              className="bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/30 font-bold py-2 px-6 rounded-lg transition-all duration-300 flex items-center"
            >
              <FaEdit className="mr-2" /> Edit Client
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="space-y-6">
              <div className="flex items-center text-lg">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <FaUser className="text-cyan-400 text-xl" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider font-bold">Age</p>
                  <p className="text-white font-bold">{client.age} years</p>
                </div>
              </div>
              <div className="flex items-center text-lg">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <FaVenusMars className="text-pink-400 text-xl" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider font-bold">Gender</p>
                  <p className="text-white font-bold">{client.gender}</p>
                </div>
              </div>
              <div className="flex items-center text-lg">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <FaCalendarAlt className="text-purple-400 text-xl" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider font-bold">Start Date</p>
                  <p className="text-white font-bold">{new Date(client.startDate).toLocaleDateString()}</p>
                </div>
              </div>
              {client.endDate && (
                <div className="flex items-center text-lg">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                    <FaRegCalendarCheck className="text-indigo-400 text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider font-bold">End Date</p>
                    <p className="text-white font-bold">{new Date(client.endDate).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="flex items-center text-lg">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <FaWeight className="text-green-400 text-xl" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider font-bold">Weight</p>
                  <p className="text-white font-bold">{client.weight} kg</p>
                </div>
              </div>
              <div className="flex items-center text-lg">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <FaRulerVertical className="text-yellow-400 text-xl" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider font-bold">Height</p>
                  <p className="text-white font-bold">{client.height} cm</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 mb-6">
            <div className="flex items-center mb-4">
              <FaBullseye className="text-orange-400 text-2xl mr-3" />
              <h3 className="text-2xl font-bold text-white uppercase">Fitness Goal</h3>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed">{client.goal}</p>
          </div>

          {(client.plan || client.notes) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {client.plan && (
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center mb-4">
                    <FaClipboardList className="text-cyan-400 text-2xl mr-3" />
                    <h3 className="text-xl font-bold text-white uppercase">Training Plan</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{client.plan}</p>
                </div>
              )}
              {client.notes && (
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center mb-4">
                    <FaStickyNote className="text-yellow-400 text-2xl mr-3" />
                    <h3 className="text-xl font-bold text-white uppercase">Additional Notes</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{client.notes}</p>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end pt-6 border-t border-white/10">
            <button 
              onClick={handleDelete}
              className="bg-red-500/20 hover:bg-red-500/40 text-red-400 font-bold py-3 px-8 rounded-lg border border-red-500/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]"
            >
              Delete Client
            </button>
          </div>
        </div>
      </div>

      {isEditing && (
        <EditClientForm 
          client={client} 
          onClose={() => setIsEditing(false)} 
        />
      )}
    </div>
  );
}
