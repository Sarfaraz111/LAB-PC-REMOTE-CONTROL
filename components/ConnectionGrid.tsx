
import React from 'react';
import { Connection } from '../types';
import ConnectionCard from './ConnectionCard';

interface ConnectionGridProps {
  connections: Connection[];
  onView: (id: string, closeWs: () => void) => void;
  onDelete: (id:string) => void;
}

const ConnectionGrid: React.FC<ConnectionGridProps> = ({ connections, onView, onDelete }) => {
  if (connections.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-center text-slate-500">
        <div>
          <h2 className="text-2xl font-semibold">No Connections Found</h2>
          <p className="mt-2">Click "Add New" to get started.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
      {connections.map((connection) => (
        <ConnectionCard
          key={connection.id}
          connection={connection}
          onView={onView}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ConnectionGrid;
