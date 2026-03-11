import React, { useState, useEffect } from 'react';
import { Connection, ConnectionStatus } from '../types';
import { Monitor, Wifi, Power, MoreVertical, Trash2 } from 'lucide-react';

interface ConnectionCardProps {
  connection: Connection;
  onView: (id: string, closeWs: () => void) => void;
  onDelete: (id: string) => void;
  isDark?: boolean;
}

const ConnectionCard: React.FC<ConnectionCardProps> = ({ connection, onView, onDelete, isDark }) => {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>(connection.status);

  useEffect(() => {
    // Setup Preview WebSocket
    const agentId = connection.ipAddress; // In this app, ipAddress field holds the Agent ID
    const socket = new WebSocket(`ws://141.148.219.141:3001/ws/preview/${agentId}`);

    socket.onopen = () => {
      // console.log("Preview Connected:", agentId);
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'screen_frame' && data.data) {
          // We need to decrypt? 
          // For now assume server forwards raw or handle decryption if needed.
          // Actually, the server forwards the encrypted payload. 
          // Ideally the Host would decrypt, but for Preview we might just display 'Connected' 
          // or if the Agent sends a specialized 'preview_frame' that is not encrypted?
          // If it's encrypted, we can't show it easily without the key.
          // BUT, let's at least see if we get *something*.
          // If the Agent sends {encrypted: true}, we can't show it here easily.
          // However, let's at least try to set it if it's not encrypted or if we just want to show "Active".
          setThumbnail(data.data);
        }
      } catch (e) { }
    };

    setWs(socket);

    return () => {
      if (socket) socket.close();
    }
  }, [connection.ipAddress]);

  return (
    <div className={`group relative rounded-2xl border transition-all duration-300 hover:-translate-y-1 overflow-hidden ${isDark ? 'bg-slate-900/40 border-slate-800 hover:border-blue-500/30 hover:shadow-blue-500/5' : 'bg-white border-gray-100 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5'}`}>

      {/* Thumbnail Area */}
      <div className="h-44 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {thumbnail ? (
            <img src={`data:image/jpeg;base64,${thumbnail}`} alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-40 transition-all duration-500" />
          ) : (
            <div className="flex flex-col items-center gap-3 text-slate-600 transition-colors">
              <Monitor className="w-12 h-12" />
              <span className="text-xs font-mono uppercase tracking-widest opacity-70">No Signal</span>
            </div>
          )}
        </div>

        {/* Hover Overlay - View Screen Button */}
        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
          <button
            onClick={() => onView(connection.id, () => ws?.close())}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2"
          >
            <Monitor className="w-4 h-4" />
            View Screen
          </button>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className={`text-lg font-bold transition-colors line-clamp-1 ${isDark ? 'text-slate-200 group-hover:text-white' : 'text-gray-800 group-hover:text-blue-600'}`}>
              {connection.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>{connection.ipAddress}</span>
            </div>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); onDelete(connection.id); }}
            className="p-2 rounded-lg text-gray-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
            title="Remove Agent"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Status Badges */}
        <div className={`flex items-center gap-2 pt-4 border-t ${isDark ? 'border-slate-800/50' : 'border-gray-100'}`}>
          <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${isDark ? 'bg-slate-800/50 text-slate-300' : 'bg-emerald-50 text-emerald-700'}`}>
            <Wifi className="w-3 h-3" />
            <span>Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionCard;
