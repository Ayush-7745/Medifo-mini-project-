import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, ShieldCheck, AlertCircle } from 'lucide-react';

export const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        })
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Registration failed');
      }

      // Success
      alert('Registration successful! Please login.');
      navigate('/login');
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
          <UserPlus className="h-10 w-10 text-primary-600" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Create Account</h2>
        <p className="text-gray-500 mb-8 font-medium">Join Medinfo to access healthcare services</p>
        
        {error && (
          <div className="w-full bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center border border-red-100">
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            <p className="text-sm font-semibold">{error}</p>
          </div>
        )}

        <form className="w-full space-y-5" onSubmit={handleSignup}>
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary-500 transition-colors">
                <User className="h-5 w-5 text-gray-400 transition-colors" />
              </div>
              <input
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="block w-full pl-12 pr-4 py-4 border border-gray-200 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium text-gray-900 shadow-inner"
                placeholder="Full Name"
              />
            </div>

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
            
            <div className="grid grid-cols-2 gap-4">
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

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary-500 transition-colors">
                  <ShieldCheck className="h-5 w-5 text-gray-400 transition-colors" />
                </div>
                <input
                  name="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="block w-full pl-12 pr-4 py-4 border border-gray-200 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium text-gray-900 shadow-inner"
                  placeholder="Confirm"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <p className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">Join as</p>
            <div className="flex gap-4">
              <label className={`flex-1 flex flex-col items-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${formData.role === 'customer' ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100 hover:border-gray-200 text-gray-500'}`}>
                <input type="radio" name="role" value="customer" checked={formData.role === 'customer'} onChange={handleChange} className="sr-only" />
                <User className="w-6 h-6 mb-2" />
                <span className="text-sm font-bold">Customer</span>
              </label>
              <label className={`flex-1 flex flex-col items-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${formData.role === 'medical' ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100 hover:border-gray-200 text-gray-500'}`}>
                <input type="radio" name="role" value="medical" checked={formData.role === 'medical'} onChange={handleChange} className="sr-only" />
                <Mail className="w-6 h-6 mb-2" />
                <span className="text-sm font-bold">Medical Store</span>
              </label>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-xl shadow-primary-600/20 text-lg font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-1 active:scale-95"
            >
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </div>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary-600 hover:text-primary-700 underline underline-offset-4 decoration-2">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
