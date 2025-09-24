import React, { useState } from 'react';
import { analyzeTicket } from '../services/geminiService';
import { TicketAnalysis } from '../types';
import Spinner from './common/Spinner';
import { SparklesIcon } from './common/Icons';

const TicketAnalyzer: React.FC = () => {
  const [description, setDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState<TicketAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Please provide a ticket description to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeTicket(description);
      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-slide-in-up max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-text-primary mb-2">Predictive Ticket Analyzer</h2>
      <p className="text-text-secondary mb-6">Distinguish ticket types and get suggestions for possible resolutions.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-bg-surface border border-border-color p-8 rounded-2xl shadow-lg">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-2">
            Paste ticket description
          </label>
          <textarea
            id="description"
            rows={8}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={`e.g., "My VPN connection keeps dropping every 5 minutes. I've tried restarting my computer but the issue persists. This is preventing me from accessing our internal servers."`}
            className="w-full bg-bg-muted border border-border-color rounded-lg px-3 py-2 text-text-primary focus:ring-2 focus:ring-brand-primary/50 focus:outline-none transition"
          />
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-secondary disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/30 hover:-translate-y-0.5"
          >
            {isLoading ? <Spinner /> : <SparklesIcon />}
            {isLoading ? 'Analyzing...' : 'Analyze Ticket'}
          </button>
        </div>
      </form>

      {isLoading && <div className="mt-6 text-center text-text-secondary">Analyzing ticket, please hold on...</div>}
      
      {error && <div className="mt-6 p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg">{error}</div>}
      
      {analysisResult && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            <div className="lg:col-span-1 bg-bg-surface border border-border-color p-6 rounded-2xl shadow-md">
                <h4 className="text-lg font-semibold text-text-secondary mb-2">Predicted Ticket Type</h4>
                <p className="text-brand-secondary font-bold text-2xl bg-brand-secondary/10 px-4 py-2 rounded-lg inline-block mt-1">{analysisResult.ticketType}</p>
            </div>
            <div className="lg:col-span-2 bg-bg-surface border border-border-color p-6 rounded-2xl shadow-md">
                <h4 className="text-lg font-semibold text-text-secondary mb-3">Suggested Resolution Steps</h4>
                <ol className="space-y-3">
                    {analysisResult.suggestedResolution.map((step, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 mt-0.5 bg-brand-primary/20 text-brand-primary text-xs font-bold rounded-full flex items-center justify-center">
                          {index + 1}
                        </div>
                        <span className="text-text-secondary">{step}</span>
                      </li>
                    ))}
                </ol>
            </div>
        </div>
      )}
    </div>
  );
};

export default TicketAnalyzer;