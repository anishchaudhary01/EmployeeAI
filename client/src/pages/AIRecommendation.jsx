import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Brain, ArrowLeft, Star, TrendingUp, AlertTriangle, MessageSquare } from 'lucide-react';

const AIRecommendation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployeeAndRecommendation = async () => {
      try {
        setLoading(true);
        // We could fetch the employee details first, but our AI endpoint needs the ID.
        // For simplicity in this UI, we'll just trigger the AI generation and display the results.
        // In a real app, you might want to fetch employee details first and then explicitly request AI analysis.
        
        const response = await api.post('/ai/recommend', { employeeId: id });
        setRecommendation(response.data);
        
        // Also fetch employee info for display if needed
        // Assuming we could fetch single employee by ID if we had that route, but we don't have it explicitly yet.
        // We will just show the recommendations.
      } catch (err) {
        setError('Failed to fetch AI recommendations. The AI service might be unavailable.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployeeAndRecommendation();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[80vh]">
        <Brain className="animate-pulse h-16 w-16 text-indigo-500 mb-4" />
        <h2 className="text-xl font-semibold text-gray-700">AI is analyzing employee data...</h2>
        <p className="text-gray-500 mt-2">Generating personalized recommendations based on performance and skills.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="bg-red-50 text-red-700 p-6 rounded-lg shadow">
          <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-lg font-medium">{error}</h2>
          <button 
            onClick={() => navigate(-1)}
            className="mt-6 px-4 py-2 bg-red-100 hover:bg-red-200 rounded-md transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-medium text-gray-400 hover:text-primary-400 transition-colors bg-dark-800/50 px-4 py-2 rounded-lg border border-white/5 hover:border-primary-500/30"
        >
          <ArrowLeft size={16} className="mr-2" /> Back to Directory
        </button>
      </div>

      <div className="glass-panel overflow-hidden relative mb-8 border-t-4 border-t-primary-500 animate-slide-up">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-5 pointer-events-none">
          <Brain size={250} className="text-white" />
        </div>
        
        <div className="relative z-10 p-8 sm:p-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-primary-500/20 p-3 rounded-2xl border border-primary-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
              <Brain className="text-primary-400" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">AI Insight Report</h1>
          </div>
          <p className="text-gray-400 max-w-2xl text-lg mt-2">
            Automated deep-learning analysis based on employee performance metrics, historical data, and skill proficiencies.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        {/* Promotion Eligibility */}
        <div className="glass-panel p-6 hover:border-green-500/30 transition-all duration-300 group">
          <div className="flex items-center mb-5">
            <div className="p-3 rounded-xl bg-green-500/10 text-green-400 mr-4 border border-green-500/20 group-hover:scale-110 transition-transform">
              <Star size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Promotion Eligibility</h2>
          </div>
          <div className="text-gray-300 leading-relaxed bg-dark-800/50 p-4 rounded-lg border border-white/5">
            {typeof recommendation?.promotionEligibility === 'string' 
              ? <p>{recommendation.promotionEligibility}</p> 
              : <p className="italic text-gray-500">Review required.</p>}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="glass-panel p-6 hover:border-yellow-500/30 transition-all duration-300 group">
          <div className="flex items-center mb-5">
            <div className="p-3 rounded-xl bg-yellow-500/10 text-yellow-400 mr-4 border border-yellow-500/20 group-hover:scale-110 transition-transform">
              <AlertTriangle size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Skill Gaps</h2>
          </div>
          <div className="text-gray-300 bg-dark-800/50 p-4 rounded-lg border border-white/5">
            {Array.isArray(recommendation?.missingSkills) && recommendation.missingSkills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {recommendation.missingSkills.map((skill, idx) => (
                  <span key={idx} className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-white/5 border border-white/10 text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="italic text-gray-500">No critical missing skills identified.</p>
            )}
          </div>
        </div>

        {/* Training Recommendations */}
        <div className="glass-panel p-6 hover:border-blue-500/30 transition-all duration-300 group md:col-span-2">
          <div className="flex items-center mb-5">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 mr-4 border border-blue-500/20 group-hover:scale-110 transition-transform">
              <TrendingUp size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Development Path</h2>
          </div>
          <div className="text-gray-300 bg-dark-800/50 p-5 rounded-lg border border-white/5 leading-relaxed">
            {typeof recommendation?.trainingRecommendations === 'string' 
              ? <p>{recommendation.trainingRecommendations}</p>
              : (Array.isArray(recommendation?.trainingRecommendations) 
                  ? <ul className="space-y-3">
                      {recommendation.trainingRecommendations.map((r,i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-blue-400 mr-2 mt-1">•</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  : <p className="italic text-gray-500">No specific training recommended at this time.</p>)}
          </div>
        </div>

        {/* General Feedback */}
        <div className="glass-panel p-6 hover:border-accent-500/30 transition-all duration-300 group md:col-span-2">
          <div className="flex items-center mb-5">
            <div className="p-3 rounded-xl bg-accent-500/10 text-accent-400 mr-4 border border-accent-500/20 group-hover:scale-110 transition-transform">
              <MessageSquare size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Executive Summary</h2>
          </div>
          <div className="text-gray-300 bg-dark-800/80 p-6 rounded-lg border-l-4 border-l-accent-500 relative overflow-hidden shadow-inner">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <MessageSquare size={64} className="text-accent-500" />
            </div>
            <div className="relative z-10 italic leading-relaxed text-lg text-gray-200">
              {typeof recommendation?.feedback === 'string'
                ? <p>"{recommendation.feedback}"</p>
                : <p className="text-gray-500">Could not generate specific feedback.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendation;
