import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { UserPlus, X } from 'lucide-react';

const EmployeeRegistration = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    performanceScore: '',
    experience: ''
  });
  
  const [skills, setSkills] = useState([]);
  const [currentSkill, setCurrentSkill] = useState('');

  const departments = [
    'Engineering', 'Human Resources', 'Marketing', 
    'Sales', 'Finance', 'Operations', 'Product Management'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()]);
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (skills.length === 0) {
      setError('Please add at least one skill.');
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience),
        skills
      };

      await api.post('/employees', payload);
      navigate('/employees');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="flex-1 min-w-0">
          <h2 className="text-3xl font-bold leading-7 text-white flex items-center">
            <div className="bg-primary-500/20 p-2 rounded-xl mr-4 border border-primary-500/30">
              <UserPlus className="text-primary-400" size={24} />
            </div>
            Register New Employee
          </h2>
          <p className="mt-3 text-sm text-gray-400">
            Add a new member to your team. Their data will be available for AI performance analysis.
          </p>
        </div>
      </div>

      <div className="glass-panel animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-xl flex items-start animate-fade-in">
              <p className="text-sm text-red-200">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-y-6 gap-x-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="Jane Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="jane@company.com"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="department" className="block text-sm font-medium text-gray-300 mb-2">Department</label>
              <div className="relative">
                <select
                  id="department"
                  name="department"
                  required
                  value={formData.department}
                  onChange={handleChange}
                  className="input-field appearance-none"
                >
                  <option value="" className="bg-dark-800 text-gray-400">Select a department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept} className="bg-dark-800">{dept}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:col-span-2">
              <div>
                <label htmlFor="performanceScore" className="block text-sm font-medium text-gray-300 mb-2">Score (1-100)</label>
                <input
                  type="number"
                  name="performanceScore"
                  id="performanceScore"
                  min="1"
                  max="100"
                  required
                  value={formData.performanceScore}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g. 85"
                />
              </div>
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-300 mb-2">Exp. (Years)</label>
                <input
                  type="number"
                  name="experience"
                  id="experience"
                  min="0"
                  required
                  value={formData.experience}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g. 5"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="skills" className="block text-sm font-medium text-gray-300 mb-2">Skills (Press Enter to add)</label>
              <div className="mt-1 flex shadow-sm">
                <input
                  type="text"
                  id="skills"
                  value={currentSkill}
                  onChange={(e) => setCurrentSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill(e)}
                  className="input-field rounded-r-none border-r-0 focus:ring-0 focus:border-primary-500"
                  placeholder="e.g. React, Python, Project Management"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="inline-flex items-center px-6 py-3 border border-white/10 rounded-r-xl bg-primary-600/20 text-sm font-medium text-primary-400 hover:bg-primary-500/30 transition-colors"
                >
                  Add
                </button>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span key={index} className="inline-flex rounded-lg items-center py-1.5 pl-3 pr-1.5 text-sm font-medium bg-primary-500/20 border border-primary-500/30 text-primary-300">
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="flex-shrink-0 ml-1 h-5 w-5 rounded-md inline-flex items-center justify-center text-primary-400 hover:bg-primary-500/40 hover:text-white transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Saving...
                </>
              ) : 'Save Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeRegistration;
