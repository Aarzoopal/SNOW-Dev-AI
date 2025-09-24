import React, { useState } from 'react';
import { analyzeCode } from '../services/geminiService';
import { AnalysisResult } from '../types';
import Spinner from './common/Spinner';
import { WarningIcon, BoltIcon, ShieldIcon, ChecklistIcon, SparklesIcon } from './common/Icons';

const AnalysisCard: React.FC<{ title: string; items: string[]; icon: React.ReactNode; color: string; delay: number }> = ({ title, items, icon, color, delay }) => {
    if (items.length === 0) return null;
    
    const colorClasses: { [key: string]: { border: string; iconBg: string; iconText: string } } = {
        yellow: { border: 'border-accent-yellow', iconBg: 'bg-yellow-100', iconText: 'text-yellow-600' },
        green: { border: 'border-accent-green', iconBg: 'bg-green-100', iconText: 'text-green-600' },
        red: { border: 'border-accent-red', iconBg: 'bg-red-100', iconText: 'text-red-600' },
        blue: { border: 'border-accent-blue', iconBg: 'bg-blue-100', iconText: 'text-blue-600' },
    };
    const styles = colorClasses[color as keyof typeof colorClasses] || colorClasses.yellow;

    return (
        <div 
            className={`bg-bg-surface border border-border-color border-t-4 ${styles.border} rounded-lg p-4 animate-fade-in shadow-sm hover:shadow-md transition-shadow`} 
            style={{ animationDelay: `${delay * 100}ms` }}
        >
            <div className="flex items-center gap-3 mb-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${styles.iconBg} ${styles.iconText}`}>
                    {icon}
                </div>
                <h4 className="text-lg font-semibold text-text-primary">{title}</h4>
            </div>
            <ul className="list-disc list-inside space-y-2 text-text-secondary pl-2">
                {items.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        </div>
    );
};


const CodeAnalyzer: React.FC = () => {
  const [code, setCode] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError('Please paste your code to be analyzed.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeCode(code);
      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-slide-in-up max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-text-primary mb-2">Code Analyzer</h2>
      <p className="text-text-secondary mb-6">Get proactive insights into potential issues and performance optimizations.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-bg-surface border border-border-color p-8 rounded-2xl shadow-lg">
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-text-secondary mb-2">
            Paste your ServiceNow script here
          </label>
          <textarea
            id="code"
            rows={10}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`// Paste your Business Rule, Script Include, etc. here...`}
            className="w-full bg-bg-muted border border-border-color rounded-lg px-3 py-2 text-text-primary font-mono text-sm focus:ring-2 focus:ring-brand-primary/50 focus:outline-none transition"
          />
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-secondary disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/30 hover:-translate-y-0.5"
          >
             {isLoading ? <Spinner /> : <SparklesIcon />}
            {isLoading ? 'Analyzing...' : 'Analyze Code'}
          </button>
        </div>
      </form>

      {isLoading && <div className="mt-6 text-center text-text-secondary">Analyzing your code, this may take a moment...</div>}
      
      {error && <div className="mt-6 p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg">{error}</div>}
      
      {analysisResult && (
        <div className="mt-8">
            <h3 className="text-2xl font-semibold text-text-primary mb-4">Analysis Report</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnalysisCard title="Potential Issues" items={analysisResult.potentialIssues} icon={<WarningIcon className="w-5 h-5"/>} color="yellow" delay={0} />
              <AnalysisCard title="Performance Optimizations" items={analysisResult.performanceOptimizations} icon={<BoltIcon className="w-5 h-5"/>} color="green" delay={1} />
              <AnalysisCard title="Security Gaps" items={analysisResult.securityGaps} icon={<ShieldIcon className="w-5 h-5"/>} color="red" delay={2} />
              <AnalysisCard title="Coding Standards" items={analysisResult.codingStandards} icon={<ChecklistIcon className="w-5 h-5"/>} color="blue" delay={3} />
            </div>
        </div>
      )}
    </div>
  );
};

export default CodeAnalyzer;