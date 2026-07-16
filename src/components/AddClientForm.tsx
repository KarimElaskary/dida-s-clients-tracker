import { useState } from "react";
import { useClientStore } from "../store/useClientStore";
import type { Gender } from "../types/type";
import { FaTimes } from "react-icons/fa";

interface AddClientFormProps {
  onClose: () => void;
}

export default function AddClientForm({ onClose }: AddClientFormProps) {
  const addClient = useClientStore((state) => state.addClient);

  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "Male" as Gender,
    weight: "",
    height: "",
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
    goal: "",
    notes: "",
    plan: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addClient({
      ...formData,
      age: Number(formData.age),
      weight: Number(formData.weight),
      height: Number(formData.height),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white/10 border border-white/20 p-8 rounded-2xl w-full max-w-3xl relative shadow-2xl my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <FaTimes size={24} />
        </button>

        <h2 className="text-3xl font-bold text-white mb-6 uppercase border-b border-white/10 pb-4">
          Add New Client
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Full Name
              </label>
              <input
                required
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Age
              </label>
              <input
                required
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="1"
                className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                placeholder="25"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all [&>option]:bg-navy"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  Weight (kg)
                </label>
                <input
                  required
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  step="0.1"
                  min="1"
                  className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="75.5"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-bold mb-2">
                  Height (cm)
                </label>
                <input
                  required
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  min="1"
                  className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  placeholder="180"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Start Date
              </label>
              <input
                required
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                End Date (Optional)
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">
              Goal
            </label>
            <textarea
              required
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              rows={2}
              className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
              placeholder="e.g. Lose 5kg in 3 months, build muscle..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Training Plan
              </label>
              <textarea
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                rows={3}
                className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                placeholder="e.g. 4 days split, cardio on weekends..."
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-bold mb-2">
                Additional Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={3}
                className="w-full bg-navy/50 border border-white/20 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                placeholder="e.g. Past injuries, dietary restrictions..."
              />
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-lg font-bold text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-cyan-400 hover:bg-cyan-300 text-navy font-bold py-3 px-8 rounded-lg shadow-[0_0_15px_rgba(0,242,254,0.5)] hover:shadow-[0_0_25px_rgba(0,242,254,0.8)] transition-all duration-300 transform hover:-translate-y-1"
            >
              Add Client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
