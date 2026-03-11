import React, { useEffect, useRef, useState, useCallback } from 'react';
import { X, Mic, MicOff, Monitor, Command, FileText, Keyboard, Terminal, MousePointer, MessageSquare, Shield, ShieldCheck } from 'lucide-react';
import { Connection, ControlMode } from '../types';

interface FullScreenViewProps {
  connection: Connection;
  onClose: () => void;
}

const FullScreenView: React.FC<FullScreenViewProps> = ({ connection, onClose }) => {
  const [controlMode, setControlMode] = useState<ControlMode>(ControlMode.ViewOnly);
  const [imgSrc, setImgSrc] = useState<string>('');
  const wsRef = useRef<WebSocket | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const connect = useCallback(() => {
    // Connect to Cloud Preview Endpoint
    const ws = new WebSocket(`ws://141.148.219.141:3001/ws/preview/${connection.ipAddress}`);
    ws.binaryType = 'blob';

    ws.onopen = () => console.log('Connected to agent via Cloud');

    ws.onmessage = (event) => {
      if (event.data instanceof Blob) {
        // Binary Frame (WebP)
        const url = URL.createObjectURL(event.data);
        setImgSrc(prev => {
          if (prev) URL.revokeObjectURL(prev); // Clean up memory
          return url;
        });
      } else {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'screen_frame') {
            // Fallback for legacy agents? Or if wrapped in JSON
            setImgSrc(`data:image/jpeg;base64,${msg.data}`);
          }
        } catch (e) { }
      }
    };

    ws.onclose = () => console.log('Disconnected');
    ws.onerror = (e) => console.log('WS Error', e);
    wsRef.current = ws;
  }, [connection.ipAddress]);

  useEffect(() => {
    connect();
    return () => {
      if (wsRef.current) wsRef.current.close();
      if (imgSrc) URL.revokeObjectURL(imgSrc);
    };
  }, [connect]);

  // Handle Input (Mouse/Keyboard) - Skeleton
  const handleMouseMove = (e: React.MouseEvent) => {
    if (controlMode !== ControlMode.Control) return;
    // Send Input Config
  };

  const toolbarItems = [
    { id: 'view', label: 'View Only', icon: Monitor, mode: ControlMode.ViewOnly },
    { id: 'control', label: 'Full Control', icon: MousePointer, mode: ControlMode.Control },
    { id: 'keyboard', label: 'Keyboard', icon: Keyboard, action: () => console.log('Keyboard') },
    { id: 'file', label: 'File Transfer', icon: FileText, action: () => console.log('File Transfer') },
    { id: 'chat', label: 'Chat', icon: MessageSquare, action: () => console.log('Chat') },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex">
      {/* Screen Area */}
      <div className="flex-1 relative flex items-center justify-center bg-black overflow-hidden cursor-none">
        {imgSrc ? (
          <img
            ref={imgRef}
            src={imgSrc}
            className="max-w-full max-h-full object-contain pointer-events-auto"
            onMouseMove={handleMouseMove}
            style={{ cursor: controlMode === ControlMode.Control ? 'none' : 'default' }}
            alt="Remote Screen"
          />
        ) : (
          <div className="text-slate-500 animate-pulse flex flex-col items-center">
            <Monitor className="w-16 h-16 mb-4 opacity-50" />
            <p>Connecting to {connection.name}...</p>
            <p className="text-xs mt-2 text-slate-600">ID: {connection.ipAddress}</p>
          </div>
        )}

        {/* Close Button (Floating) */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg transition-transform hover:scale-110 z-50"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Right Sidebar Toolbar */}
      <div className="w-20 bg-white dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700 flex flex-col items-center py-6 gap-6 shadow-2xl z-40">
        <div className="mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4 w-full px-2">
          {toolbarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.mode) setControlMode(item.mode);
                if (item.action) item.action();
              }}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${(item.mode && controlMode === item.mode)
                ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400'
                : 'text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                }`}
              title={item.label}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-medium text-center leading-tight">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto flex flex-col items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[10px] text-slate-400">Secure</span>
        </div>
      </div>
    </div>
  );
};

export default FullScreenView;