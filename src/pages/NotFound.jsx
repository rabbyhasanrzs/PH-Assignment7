import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="h-[70vh] flex flex-col items-center justify-center">
    <h1 className="text-9xl font-black text-green-400">404</h1>
    <p className="text-xl text-gray-600 mt-4">Oops! This page doesn't exist.</p>
    <Link to="/" className="mt-6 px-6 py-2 bg-green-600 text-white rounded-full">Go Back Home</Link>
  </div>
);

export default NotFound;