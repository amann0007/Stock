import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">📈 StockHub</h1>
          <p className="text-gray-600">Login to your account</p>
        </div>

        <LoginForm />

        <div className="text-center mt-6">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-500 hover:text-blue-600">
              Sign up here
            </Link>
          </p>
        </div>

        {/* Demo Credentials
        <div className="mt-8 bg-white p-4 rounded border border-gray-300">
          <p className="text-sm text-gray-600 mb-2">Demo Credentials (for testing):</p>
          <p className="text-sm text-gray-800">Email: admin@test.com</p>
          <p className="text-sm text-gray-800">Password: admin123</p>
        </div> */}
      </div>
    </div>
  );
};

export default LoginPage;
