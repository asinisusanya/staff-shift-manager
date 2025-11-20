import React, { useState, useEffect } from 'react';
import { Staff } from '@/lib/types';
import { createStaff, updateStaff } from '@/lib/api';
import { validateStaff } from '@/lib/validators';
import { AlertCircle } from 'lucide-react';

interface StaffFormProps {
  staff?: Staff;
  onSubmit: (staff: Staff) => void;
  onCancel: () => void;
}

export default function StaffForm({ staff, onSubmit, onCancel }: StaffFormProps) {
  const [formData, setFormData] = useState({
    name: staff?.name || '',
    department: staff?.department || '',
    role: staff?.role || '',
    contact: staff?.contact || '',
    status: staff?.status || 'active',
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateStaff(formData);
    
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsLoading(true);
    try {
      let result;
      if (staff) {
        result = await updateStaff(staff.id, formData);
      } else {
        result = await createStaff(formData);
      }
      onSubmit(result);
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'An error occurred']);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="text-red-800 text-sm">
            {errors.map((error, i) => <div key={i}>{error}</div>)}
          </div>
        </div>
      )}

      <div>
        <label className="label">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="input"
          placeholder="Full name"
        />
      </div>

      <div>
        <label className="label">Department</label>
        <select name="department" value={formData.department} onChange={handleChange} className="input">
          <option value="">Select a department</option>
          <option value="HR">HR</option>
          <option value="IT">IT</option>
          <option value="Sales">Sales</option>
          <option value="Finance">Finance</option>
          <option value="Operations">Operations</option>
          <option value="Marketing">Marketing</option>
          <option value="Customer Service">Customer Service</option>
        </select>
      </div>

      <div>
        <label className="label">Role</label>
        <input
          type="text"
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="input"
          placeholder="Job title"
        />
      </div>

      <div>
        <label className="label">Contact (Email or Phone)</label>
        <input
          type="text"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          className="input"
          placeholder="example@company.com or +1 (555) 123-4567"
        />
      </div>

      <div>
        <label className="label">Status</label>
        <select name="status" value={formData.status} onChange={handleChange} className="input">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" disabled={isLoading} className="btn-primary">
          {isLoading ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}
