import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Users, TrendingUp, Award, Clock } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    avgScore: 0,
    topDepartment: '',
    avgExperience: 0
  });

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await api.get('/employees');
        const data = response.data;
        setEmployees(data);
        
        if (data.length > 0) {
          // Calculate stats
          const total = data.length;
          const avgScore = (data.reduce((acc, emp) => acc + emp.performanceScore, 0) / total).toFixed(1);
          const avgExperience = (data.reduce((acc, emp) => acc + emp.experience, 0) / total).toFixed(1);
          
          const deptCount = data.reduce((acc, emp) => {
            acc[emp.department] = (acc[emp.department] || 0) + 1;
            return acc;
          }, {});
          
          const topDepartment = Object.keys(deptCount).reduce((a, b) => deptCount[a] > deptCount[b] ? a : b);

          setStats({ total, avgScore, topDepartment, avgExperience });
        }
      } catch (error) {
        console.error('Error fetching employees:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="md:flex md:items-center md:justify-between mb-10">
        <div className="flex-1 min-w-0">
          <h2 className="text-3xl font-bold leading-7 text-white sm:truncate">
            Dashboard Overview
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Welcome back, <span className="text-white font-medium">{user?.name}</span>. Here's what's happening with your team today.
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <Link
            to="/register-employee"
            className="btn-primary flex items-center"
          >
            <Users className="w-5 h-5 mr-2" />
            Add New Employee
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Stat 1 */}
        <div className="glass-panel p-6 hover:border-primary-500/50 transition-colors duration-300">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-primary-500/20 p-3 rounded-xl">
              <Users className="h-6 w-6 text-primary-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-400 truncate">Total Employees</dt>
                <dd className="flex items-baseline mt-1">
                  <div className="text-3xl font-bold text-white">{stats.total}</div>
                </dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="glass-panel p-6 hover:border-accent-500/50 transition-colors duration-300" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-accent-500/20 p-3 rounded-xl">
              <TrendingUp className="h-6 w-6 text-accent-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-400 truncate">Avg Performance</dt>
                <dd className="flex items-baseline mt-1">
                  <div className="text-3xl font-bold text-white">{stats.avgScore}</div>
                  <span className="ml-2 text-sm text-gray-500">/100</span>
                </dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="glass-panel p-6 hover:border-green-500/50 transition-colors duration-300" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-green-500/20 p-3 rounded-xl">
              <Award className="h-6 w-6 text-green-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-400 truncate">Top Department</dt>
                <dd className="flex items-baseline mt-1">
                  <div className="text-xl font-bold text-white truncate">{stats.topDepartment || 'N/A'}</div>
                </dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="glass-panel p-6 hover:border-orange-500/50 transition-colors duration-300" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-orange-500/20 p-3 rounded-xl">
              <Clock className="h-6 w-6 text-orange-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-400 truncate">Avg Experience</dt>
                <dd className="flex items-baseline mt-1">
                  <div className="text-3xl font-bold text-white">{stats.avgExperience}</div>
                  <span className="ml-2 text-sm text-gray-500">yrs</span>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Employees Table */}
      <div className="mt-10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
          <span className="w-2 h-8 bg-primary-500 rounded-full mr-3"></span>
          Recently Added Employees
        </h3>
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/5">
              <thead className="bg-white/5">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Department
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Score
                  </th>
                  <th scope="col" className="relative px-6 py-4 text-right">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-transparent">
                {employees.slice(0, 5).map((employee) => (
                  <tr key={employee._id} className="table-row-hover">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                          <span className="text-white font-bold">{employee.name.charAt(0)}</span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-200">{employee.name}</div>
                          <div className="text-sm text-gray-500">{employee.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-500/20 text-primary-300 border border-primary-500/30">
                        {employee.department}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-full bg-gray-700 rounded-full h-2 mr-2 max-w-[4rem]">
                          <div className="bg-accent-500 h-2 rounded-full" style={{ width: `${employee.performanceScore}%` }}></div>
                        </div>
                        <span className="text-sm text-gray-400">{employee.performanceScore}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-right text-sm font-medium">
                      <Link to={`/ai-recommendation/${employee._id}`} className="inline-flex items-center px-3 py-1.5 border border-primary-500/50 text-primary-400 rounded-lg hover:bg-primary-500/10 transition-colors">
                        AI Analyze
                      </Link>
                    </td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr>
                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <Users className="w-12 h-12 text-gray-600 mb-3" />
                        <p>No employees found. Add some to see them here!</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
