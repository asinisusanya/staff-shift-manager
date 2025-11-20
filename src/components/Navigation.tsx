import React from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="md:hidden bg-white border-b border-gray-200">
      <div className="px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-600 hover:text-gray-900 p-2"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {isOpen && (
        <div className="px-4 py-3 space-y-2 border-t border-gray-200">
          <Link href="/" className="block text-gray-600 hover:text-gray-900 py-2">
            Dashboard
          </Link>
          <Link href="/staff" className="block text-gray-600 hover:text-gray-900 py-2">
            Staff
          </Link>
          <Link href="/shifts" className="block text-gray-600 hover:text-gray-900 py-2">
            Shifts
          </Link>
        </div>
      )}
    </nav>
  );
}
