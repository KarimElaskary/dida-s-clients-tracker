import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

import type { Client } from '../types/type';

interface ClientState {
  clients: Client[];
  addClient: (clientData: Omit<Client, 'id'>) => void;
  updateClient: (id: string, updatedData: Partial<Omit<Client, 'id'>>) => void;
  deleteClient: (id: string) => void;
}

export const useClientStore = create<ClientState>()(
  persist(
    (set) => ({
      clients: [],
      addClient: (clientData) =>
        set((state) => ({
          clients: [...state.clients, { ...clientData, id: uuidv4() }],
        })),
      updateClient: (id, updatedData) =>
        set((state) => ({
          clients: state.clients.map((client) =>
            client.id === id ? { ...client, ...updatedData } : client
          ),
        })),
      deleteClient: (id) =>
        set((state) => ({
          clients: state.clients.filter((client) => client.id !== id),
        })),
    }),
    {
      name: 'gym-clients-storage', // key in localStorage
    }
  )
);
