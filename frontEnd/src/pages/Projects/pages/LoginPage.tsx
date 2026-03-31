import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';
import { FaUser, FaLock } from 'react-icons/fa';

export const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setIsAdmin } = useApp();

  const admins = [
    { user: 'admin1', pass: 'csa2026' },
    { user: 'admin2', pass: 'csa2026' },
    { user: 'admin3', pass: 'csa2026' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = admins.find((a) => a.user === username && a.pass === password);

    if (found) {
      localStorage.setItem('csa_admin_auth', 'true');
      setIsAdmin(true);
      navigate('/admin');
    } else {
      setError('Invalid credentials. Access denied.');
    }
  };

  return (
    <div className="page-wrapper flex justify-center items-center min-h-screen bg-gray-50">
      <div className="login-card bg-white shadow-lg rounded-xl w-full max-w-md p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">Admin Login</h2>
        <p className="text-center text-gray-500 mb-6">
          Enter your credentials to access the panel.
        </p>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          {/* Username */}
          <div className="form-group relative">
            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Username"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group relative">
            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* Buttons */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
          >
            Log In
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};