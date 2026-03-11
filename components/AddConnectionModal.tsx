import React, { useState, useCallback } from 'react';
import { X } from 'lucide-react';

interface AddConnectionModalProps {
  onClose: () => void;
  onAddSuccess: () => void;
}

const AddConnectionModal: React.FC<AddConnectionModalProps> = ({ onClose, onAddSuccess }) => {
  const [name, setName] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim() && ipAddress.trim()) {
      try {
        const response = await fetch('/api/v1/connections/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, ip_address: ipAddress }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.detail || `Failed: ${response.status}`);
        }

        setName('');
        setIpAddress('');
        onAddSuccess();
      } catch (err: any) {
        setError(err.message);
      }
    }
  }, [name, ipAddress, onAddSuccess]);

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Add Device</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-white p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="conn-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Computer Name
              </label>
              <input
                type="text"
                id="conn-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Office PC"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition dark:text-white"
                required
              />
            </div>
            <div>
              <label htmlFor="conn-ip" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Agent ID
              </label>
              <input
                type="text"
                id="conn-ip"
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                placeholder="e.g., 34AF92BC"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition dark:text-white"
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>
          <div className="mt-8 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-white font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-slate-600 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition"
            >
              Connect
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddConnectionModal;

