/**
 * Main App Component
 * Root component with routing and toast notifications
 */

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppRoutes from '@/routes/AppRoutes';
import { TOAST_CONFIG } from '@/constants';

function App() {
  return (
    <>
      <AppRoutes />
      <ToastContainer
        position={TOAST_CONFIG.position}
        autoClose={TOAST_CONFIG.autoClose}
        hideProgressBar={TOAST_CONFIG.hideProgressBar}
        closeOnClick={TOAST_CONFIG.closeOnClick}
        pauseOnHover={TOAST_CONFIG.pauseOnHover}
        draggable={TOAST_CONFIG.draggable}
        theme="light"
      />
    </>
  );
}

export default App;
