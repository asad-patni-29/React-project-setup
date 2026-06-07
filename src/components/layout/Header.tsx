/**
 * Header Component
 * Application header with navigation
 */

import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary-600">
            React App
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Home
            </Link>
            {/* <Link
              to="/example"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Example
            </Link> */}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
