import React, { useState, useMemo } from 'react';
import { Shift, Staff } from '@/lib/types';
import { formatDate, formatTime, checkShiftConflict, getWeekDates } from '@/lib/utils';
import { AlertTriangle } from 'lucide-react';

interface ShiftCalendarProps {
  shifts: Shift[];
  staff: Staff[];
  week: Date;
}

export default function ShiftCalendar({ shifts, staff, week }: ShiftCalendarProps) {
  const weekDates = getWeekDates(week);
  
  // Group shifts by date and detect conflicts
  const shiftsByDate = useMemo(() => {
    const grouped: { [key: string]: Shift[] } = {};
    
    weekDates.forEach(date => {
      const dateStr = date.toISOString().split('T')[0];
      grouped[dateStr] = shifts.filter(s => s.date.split('T')[0] === dateStr);
    });
    
    return grouped;
  }, [shifts, weekDates]);

  const getConflicts = (dateStr: string, staffId: string) => {
    const dayShifts = shiftsByDate[dateStr] || [];
    const staffShifts = dayShifts.filter(s => s.staffId === staffId);
    
    if (staffShifts.length <= 1) return [];
    
    const conflicts = [];
    for (let i = 0; i < staffShifts.length; i++) {
      for (let j = i + 1; j < staffShifts.length; j++) {
        if (checkShiftConflict(staffShifts[i], staffShifts[j])) {
          conflicts.push({ shift1: staffShifts[i], shift2: staffShifts[j] });
        }
      }
    }
    return conflicts;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-100 border-b border-gray-200">
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 w-32">Date</th>
            {weekDates.map(date => (
              <th key={date.toISOString()} className="px-4 py-3 text-center text-sm font-semibold text-gray-900 min-w-32">
                <div>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()]}</div>
                <div className="text-gray-600 text-xs">{date.getDate()}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {['09:00-13:00', '13:00-17:00', '17:00-21:00'].map(slot => (
            <tr key={slot} className="border-b border-gray-200">
              <td className="px-4 py-3 text-sm font-medium text-gray-900 bg-gray-50">{slot}</td>
              {weekDates.map(date => {
                const dateStr = date.toISOString().split('T')[0];
                const dayShifts = shiftsByDate[dateStr] || [];
                const [startTime, endTime] = slot.split('-');
                const slotShifts = dayShifts.filter(s => s.startTime === startTime);
                
                return (
                  <td key={`${dateStr}-${slot}`} className="px-4 py-3 text-sm">
                    {slotShifts.length > 0 ? (
                      <div className="space-y-1">
                        {slotShifts.map(shift => {
                          const staffMember = staff.find(s => s.id === shift.staffId);
                          const conflicts = getConflicts(dateStr, shift.staffId);
                          return (
                            <div key={shift.id} className={`p-2 rounded text-xs ${conflicts.length > 0 ? 'bg-red-100 border border-red-300' : 'bg-blue-100 border border-blue-300'}`}>
                              <div className="font-semibold text-gray-900">{staffMember?.name}</div>
                              <div className="text-gray-700">{shift.startTime} - {shift.endTime}</div>
                              {conflicts.length > 0 && (
                                <div className="flex items-center gap-1 mt-1 text-red-700">
                                  <AlertTriangle className="w-3 h-3" />
                                  <span>Conflict</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-gray-400 text-xs">-</div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
