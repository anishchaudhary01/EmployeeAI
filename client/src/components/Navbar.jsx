import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Users, PlusCircle, Activity } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="glass-nav sticky top-0 z-50 mb-8 mt-4 mx-4 rounded-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center font-bold text-xl tracking-tight text-white hover:text-primary-500 transition-colors duration-300">
              <div className="bg-gradient-to-br from-primary-500 to-accent-500 p-2 rounded-xl mr-3 shadow-lg shadow-primary-500/20">
                <Activity className="text-white" size={20} />
              </div>
              EmployeeAI
            </Link>
            
            <div className="hidden md:flex space-x-2">
              <Link to="/employees" className="flex items-center px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300">
                <Users className="mr-2" size={18} />
                Directory
              </Link>
              <Link to="/register-employee" className="flex items-center px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300">
                <PlusCircle className="mr-2" size={18} />
                Add Employee
              </Link>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="flex items-center space-x-6">
              <span className="text-sm font-medium hidden md:block text-gray-300">
                Welcome, <span className="text-white font-semibold">{user.name}</span>
              </span>
              <button 
                onClick={handleLogout}
                className="flex items-center bg-white/5 hover:bg-red-500/20 text-gray-300 hover:text-red-400 border border-white/10 hover:border-red-500/30 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300"
              >
                <LogOut className="mr-2" size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
