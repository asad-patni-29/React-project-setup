/**
 * Layout Component
 * Main layout wrapper with header and content
 */

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';

/**
 * Layout Component
 */
const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="container mx-auto px-4 text-center text-gray-600">
          © {new Date().getFullYear()} React App. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
