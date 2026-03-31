import { useApp } from '../../../context/AppContext';
import { NavLink } from 'react-router-dom';
import { FaChair, FaTshirt, FaMusic, FaCross } from 'react-icons/fa';

export const Home = () => {
  const { apiMessages } = useApp();

  return (
    <div className="home-page bg-gray-50 min-h-screen flex flex-col justify-center items-center">
      {/* Hero Section */}
      <section className="hero w-full px-6 md:px-12 py-20 flex flex-col items-center text-center">
        <div className="hero-content fade-in max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Elevate Your Style
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mb-8">
            {apiMessages.general?.[0] ||
              'Discover our premium collection of products curated for you.'}
          </p>

          {/* Hero Links */}
          <div className="hero-links flex flex-wrap gap-4 justify-center">
            <NavLink
              to="/sacramentals"
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 shadow-md"
            >
              <FaCross /> Sacramentals
            </NavLink>

            <NavLink
              to="/t-shirts"
              className="flex items-center gap-2 bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition duration-200 shadow-sm"
            >
              <FaTshirt /> T-shirts
            </NavLink>

            <NavLink
              to="/chairs"
              className="flex items-center gap-2 bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition duration-200 shadow-sm"
            >
              <FaChair /> Chairs
            </NavLink>

            <NavLink
              to="/instruments"
              className="flex items-center gap-2 bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition duration-200 shadow-sm"
            >
              <FaMusic /> Instruments
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};