import React from 'react';
import Link from 'next/link';
import { Users, Calendar, BarChart3 } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Staff Manager</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-gray-900 font-medium">
              Dashboard
            </Link>
            <Link href="/staff" className="text-gray-600 hover:text-gray-900 font-medium">
              Staff
            </Link>
            <Link href="/shifts" className="text-gray-600 hover:text-gray-900 font-medium">
              Shifts
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
