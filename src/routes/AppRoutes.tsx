/**
 * Application Routes Configuration
 * React Router v7 setup with public routes
 */

import MainLayout from '@/components/layout/MainLayout';
import Home from '@/pages/Home/Home';
import NotFound from '@/pages/NotFound/NotFound';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Layout Routes */}
        <Route path="/" element={<MainLayout />}>
          {/* Public Routes */}
          <Route index element={<Home />} />
          {/* <Route path="example" element={<Example />} /> */}

          {/* 404 Not Found */}
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
