import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { BarChart3, Users, Calendar, AlertTriangle } from 'lucide-react';
import { getDashboardMetrics } from '@/lib/api';

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getDashboardMetrics()
      .then(setMetrics)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to Staff Manager</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : (
        <>
          <div className="grid-responsive mb-8">
            <div className="card">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Staff</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics?.totalStaff || 0}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Active Staff</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics?.activeStaff || 0}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Weekly Shifts</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics?.weeklyShifts || 0}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Shift Conflicts</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics?.conflicts || 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Stats</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Utilization Rate:</span>
                <span className="font-semibold text-gray-900">
                  {metrics?.totalStaff ? Math.round((metrics?.activeStaff / metrics?.totalStaff) * 100) : 0}%
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <p className="text-gray-600">Average shifts per staff this week: {(metrics?.weeklyShifts / (metrics?.activeStaff || 1)).toFixed(1)}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}
