import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../utils/auth';

export const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'customer'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Login failed');
      }

      // Check if roles match
      if (data.user.role !== formData.role) {
        throw new Error(`This account is registered as a ${data.user.role}. Please select the correct role.`);
      }

      // Success
      login(data.user, data.token);
      navigate(data.user.role === 'customer' ? '/customer/dashboard' : '/medical/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center">
        <div className="bg-primary-50 p-4 rounded-2xl mb-4">
          <LogIn className="h-10 w-10 text-primary-600" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-gray-500 mb-8 font-medium">Log in to manage your healthcare needs</p>
        
        {error && (
          <div className="w-full bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center border border-red-100">
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            <p className="text-sm font-semibold">{error}</p>
          </div>
        )}

        <div className="w-full mb-8">
          <div className="flex p-1 bg-gray-100 rounded-2xl">
            <button
              onClick={() => setFormData({...formData, role: 'customer'})}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${formData.role === 'customer' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Customer
            </button>
            <button
              onClick={() => setFormData({...formData, role: 'medical'})}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${formData.role === 'medical' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Medical Store
            </button>
          </div>
        </div>

        <form className="w-full space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary-500 transition-colors">
                <Mail className="h-5 w-5 text-gray-400 transition-colors" />
              </div>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="block w-full pl-12 pr-4 py-4 border border-gray-200 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium text-gray-900 shadow-inner"
                placeholder="Email address"
              />
            </div>
            
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary-500 transition-colors">
                <Lock className="h-5 w-5 text-gray-400 transition-colors" />
              </div>
              <input
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="block w-full pl-12 pr-4 py-4 border border-gray-200 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium text-gray-900 shadow-inner"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer" />
              <label className="ml-2 block text-sm text-gray-500 font-medium cursor-pointer">Remember me</label>
            </div>
            <a href="#" className="text-sm font-bold text-primary-600 hover:text-primary-700 underline underline-offset-4 decoration-2">Forgot password?</a>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-xl shadow-primary-600/20 text-lg font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-1 active:scale-95"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 font-medium">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-primary-600 hover:text-primary-700 underline underline-offset-4 decoration-2">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
