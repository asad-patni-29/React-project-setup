/**
 * Footer Component
 * Application footer
 */

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} React App. Built with React 19, Vite, TypeScript & Redux Toolkit.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
