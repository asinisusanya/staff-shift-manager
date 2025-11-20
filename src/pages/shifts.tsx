import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import ShiftCalendar from '@/components/ShiftCalendar';
import Modal from '@/components/Modal';
import { getShifts, getStaff, createShift, getShiftConflicts, deleteShift } from '@/lib/api';
import { Shift, Staff } from '@/lib/types';
import { Plus, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import { getWeekDates } from '@/lib/utils';

export default function ShiftsPage() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [conflicts, setConflicts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(new Date());

  // Form state
  const [formData, setFormData] = useState({
    date: '',
    startTime: '09:00',
    endTime: '13:00',
    staffId: '',
  });

  useEffect(() => {
    fetchData();
  }, [currentWeek]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const weekDates = getWeekDates(currentWeek);
      const startDate = weekDates[0].toISOString();
      const endDate = weekDates[6].toISOString();

      const [shiftsData, staffData, conflictsData] = await Promise.all([
        getShifts(startDate, endDate),
        getStaff(1, 100),
        getShiftConflicts(),
      ]);

      setShifts(shiftsData);
      setStaff(staffData.data);
      setConflicts(conflictsData);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddShift = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const staffMember = staff.find(s => s.id === formData.staffId);
      await createShift({
        date: new Date(formData.date).toISOString(),
        startTime: formData.startTime,
        endTime: formData.endTime,
        staffId: formData.staffId,
        department: staffMember?.department || '',
      });
      setShowModal(false);
      setFormData({ date: '', startTime: '09:00', endTime: '13:00', staffId: '' });
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteShift = async (id: string) => {
    if (confirm('Delete this shift?')) {
      try {
        await deleteShift(id);
        fetchData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeek(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeek(newDate);
  };

  const weekDates = getWeekDates(currentWeek);
  const weekStart = weekDates[0].toLocaleDateString();
  const weekEnd = weekDates[6].toLocaleDateString();

  return (
    <Layout>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Shift Scheduling</h1>
          <p className="text-gray-600 mt-2">Manage weekly schedules and detect conflicts</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          <Plus className="w-5 h-5" />
          Add Shift
        </button>
      </div>

      {conflicts.length > 0 && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-900 mb-2">Shift Conflicts Detected</h3>
            <div className="text-red-800 text-sm space-y-1">
              {conflicts.slice(0, 3).map((conflict, i) => (
                <div key={i}>
                  • {staff.find(s => s.id === conflict.staffId)?.name} on{' '}
                  {new Date(conflict.date).toLocaleDateString()}
                </div>
              ))}
              {conflicts.length > 3 && <div>• {conflicts.length - 3} more conflicts</div>}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <button onClick={goToPreviousWeek} className="btn-secondary btn-sm">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h2 className="text-lg font-semibold text-gray-900">
            Week of {weekStart} - {weekEnd}
          </h2>
          <button onClick={goToNextWeek} className="btn-secondary btn-sm">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : (
          <ShiftCalendar shifts={shifts} staff={staff} week={currentWeek} />
        )}
      </div>

      <Modal
        isOpen={showModal}
        title="Add New Shift"
        onClose={() => setShowModal(false)}
        footer={
          <>
            <button onClick={() => setShowModal(false)} className="btn-secondary">
              Cancel
            </button>
            <button onClick={handleAddShift} className="btn-primary">
              Add Shift
            </button>
          </>
        }
      >
        <form onSubmit={handleAddShift} className="space-y-4">
          <div>
            <label className="label">Date</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="input"
            />
          </div>

          <div>
            <label className="label">Start Time</label>
            <input
              type="time"
              required
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              className="input"
            />
          </div>

          <div>
            <label className="label">End Time</label>
            <input
              type="time"
              required
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              className="input"
            />
          </div>

          <div>
            <label className="label">Staff Member</label>
            <select
              required
              value={formData.staffId}
              onChange={(e) => setFormData({ ...formData, staffId: e.target.value })}
              className="input"
            >
              <option value="">Select a staff member</option>
              {staff.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} - {s.department}
                </option>
              ))}
            </select>
          </div>
        </form>
      </Modal>
    </Layout>
  );
}
