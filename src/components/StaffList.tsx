import React from 'react';
import { Staff } from '@/lib/types';
import { Trash2, Edit2 } from 'lucide-react';

interface StaffListProps {
  staff: Staff[];
  onEdit: (staff: Staff) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export default function StaffList({ staff, onEdit, onDelete, isLoading }: StaffListProps) {
  if (isLoading) {
    return <div className="text-center py-8 text-gray-500">Loading...</div>;
  }

  if (staff.length === 0) {
    return <div className="text-center py-8 text-gray-500">No staff members found</div>;
  }

  return (
    <div className="grid-responsive">
      {staff.map(s => (
        <div key={s.id} className="card-hover">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{s.name}</h3>
            <p className="text-sm text-gray-600">{s.role}</p>
          </div>
          
          <div className="space-y-2 mb-4 text-sm">
            <div>
              <span className="text-gray-600">Department:</span>
              <p className="font-medium text-gray-900">{s.department}</p>
            </div>
            <div>
              <span className="text-gray-600">Contact:</span>
              <p className="font-medium text-gray-900">{s.contact}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Status:</span>
              <span className={`badge ${s.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                {s.status}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(s)}
              className="btn-secondary btn-sm flex-1"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
            <button
              onClick={() => onDelete(s.id)}
              className="btn-danger btn-sm flex-1"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
