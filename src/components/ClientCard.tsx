import { useNavigate } from 'react-router-dom';
import type { Client } from '../types/type';
import { FaUser, FaBullseye } from 'react-icons/fa';

interface ClientCardProps {
  client: Client;
}

export default function ClientCard({ client }: ClientCardProps) {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/client/${client.id}`)}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 cursor-pointer hover:bg-white/15 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.3)] hover:-translate-y-2 group"
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-linear-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-xl font-bold shadow-lg">
          {client.fullName.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">{client.fullName}</h2>
          <p className="text-gray-300 flex items-center text-sm mt-1">
            <FaUser className="mr-2 text-cyan-400" /> {client.age} years old
          </p>
        </div>
      </div>
      
      <div className="space-y-2 mt-4 pt-4 border-t border-white/10">
        <div className="flex items-start">
          <FaBullseye className="mt-1 mr-3 text-orange-400 shrink-0" />
          <p className="text-gray-200"><span className="text-gray-400 text-sm block">Goal</span> {client.goal}</p>
        </div>
      </div>
    </div>
  );
}
