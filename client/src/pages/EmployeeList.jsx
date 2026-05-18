import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, Filter, Trash2, Cpu } from 'lucide-react';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');

  const departments = [
    'Engineering', 'Human Resources', 'Marketing', 
    'Sales', 'Finance', 'Operations', 'Product Management'
  ];

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const url = departmentFilter ? `/employees/search?department=${departmentFilter}` : '/employees';
      const response = await api.get(url);
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [departmentFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.delete(`/employees/${id}`);
        setEmployees(employees.filter(emp => emp._id !== id));
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <span className="w-2 h-8 bg-primary-500 rounded-full mr-3"></span>
            Employee Directory
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            A comprehensive list of all employees in your organization.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link
            to="/register-employee"
            className="btn-primary flex items-center"
          >
            Add employee
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-col md:flex-row gap-4 mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="text"
            className="input-field pl-11"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="relative md:w-64">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Filter className="h-5 w-5 text-gray-500" />
          </div>
          <select
            className="input-field pl-11 appearance-none"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="" className="bg-dark-800">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept} className="bg-dark-800">{dept}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center my-20">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-col animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              <div className="glass-panel overflow-hidden">
                <table className="min-w-full divide-y divide-white/5">
                  <thead className="bg-white/5">
                    <tr>
                      <th scope="col" className="py-4 pl-6 pr-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Employee</th>
                      <th scope="col" className="px-3 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Department</th>
                      <th scope="col" className="px-3 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Skills</th>
                      <th scope="col" className="px-3 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Score</th>
                      <th scope="col" className="px-3 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider text-right pr-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-transparent">
                    {filteredEmployees.map((employee) => (
                      <tr key={employee._id} className="table-row-hover group">
                        <td className="whitespace-nowrap py-5 pl-6 pr-3">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                                {employee.name.charAt(0)}
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="font-medium text-gray-200">{employee.name}</div>
                              <div className="text-sm text-gray-500">{employee.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-5 text-sm">
                          <span className="inline-flex rounded-full bg-primary-500/20 border border-primary-500/30 px-3 py-1 text-xs font-semibold text-primary-300">
                            {employee.department}
                          </span>
                        </td>
                        <td className="px-3 py-5 text-sm">
                          <div className="flex flex-wrap gap-2">
                            {employee.skills.slice(0, 3).map((skill, idx) => (
                              <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-white/5 border border-white/10 text-gray-300">
                                {skill}
                              </span>
                            ))}
                            {employee.skills.length > 3 && <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-md border border-white/5">+{employee.skills.length - 3}</span>}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-5 text-sm">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-700 rounded-full h-2 mr-3 overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${employee.performanceScore >= 80 ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : employee.performanceScore >= 60 ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'}`} 
                                style={{ width: `${employee.performanceScore}%` }}
                              ></div>
                            </div>
                            <span className="text-gray-300 font-medium">{employee.performanceScore}</span>
                          </div>
                        </td>
                        <td className="relative whitespace-nowrap py-5 pl-3 pr-6 text-right text-sm font-medium">
                          <div className="flex items-center justify-end gap-3">
                            <Link to={`/ai-recommendation/${employee._id}`} className="inline-flex items-center px-3 py-1.5 border border-accent-500/50 text-accent-400 rounded-lg hover:bg-accent-500/10 transition-colors" title="AI Analysis">
                              <Cpu size={16} className="mr-1.5" /> AI Insight
                            </Link>
                            <button onClick={() => handleDelete(employee._id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Delete">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredEmployees.length === 0 && (
                      <tr>
                        <td colSpan="5" className="py-12 text-center">
                          <div className="flex flex-col items-center">
                            <Search className="h-12 w-12 text-gray-600 mb-3" />
                            <p className="text-gray-400">No employees found matching your criteria.</p>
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
      )}
    </div>
  );
};

export default EmployeeList;
