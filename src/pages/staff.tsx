import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import StaffList from '@/components/StaffList';
import StaffForm from '@/components/StaffForm';
import Modal from '@/components/Modal';
import { getStaff, deleteStaff } from '@/lib/api';
import { Staff } from '@/lib/types';
import { Plus, Search } from 'lucide-react';

export default function StaffPage() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);

  useEffect(() => {
    fetchStaff();
  }, [page, search]);

  const fetchStaff = async () => {
    setIsLoading(true);
    try {
      const result = await getStaff(page, limit, search);
      setStaff(result.data);
      setTotal(result.total);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingStaff(null);
    setShowModal(true);
  };

  const handleEdit = (s: Staff) => {
    setEditingStaff(s);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this staff member?')) {
      try {
        await deleteStaff(id);
        fetchStaff();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleSubmit = () => {
    setShowModal(false);
    setPage(1);
    fetchStaff();
  };

  const pages = Math.ceil(total / limit);

  return (
    <Layout>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600 mt-2">Manage your team members</p>
        </div>
        <button onClick={handleAdd} className="btn-primary">
          <Plus className="w-5 h-5" />
          Add Staff
        </button>
      </div>

      <div className="mb-8 bg-white rounded-lg shadow p-4">
        <div className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, department, or role..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full outline-none text-gray-900"
          />
        </div>
      </div>

      <StaffList staff={staff} onEdit={handleEdit} onDelete={handleDelete} isLoading={isLoading} />

      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="btn-secondary btn-sm disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-gray-600">
            Page {page} of {pages}
          </span>
          <button
            onClick={() => setPage(Math.min(pages, page + 1))}
            disabled={page === pages}
            className="btn-secondary btn-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      <Modal
        isOpen={showModal}
        title={editingStaff ? 'Edit Staff' : 'Add New Staff'}
        onClose={() => setShowModal(false)}
        footer={<></>}
      >
        <StaffForm
          staff={editingStaff || undefined}
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </Layout>
  );
}
