import React, { useState } from 'react';
import { ScriptType } from '../types';
import { SCRIPT_TYPES } from '../constants';
import { generateScript } from '../services/geminiService';
import Spinner from './common/Spinner';
import CodeBlock from './common/CodeBlock';
import { SparklesIcon } from './common/Icons';

const ScriptGenerator: React.FC = () => {
  const [scriptType, setScriptType] = useState<ScriptType>(ScriptType.BUSINESS_RULE);
  const [description, setDescription] = useState('');
  const [generatedScript, setGeneratedScript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Please provide a description for the script.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedScript('');

    try {
      const script = await generateScript(scriptType, description);
      setGeneratedScript(script);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-slide-in-up max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-text-primary mb-2">Script Generator</h2>
      <p className="text-text-secondary mb-6">Automatically generate boilerplate code for various ServiceNow scripts.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-bg-surface border border-border-color p-8 rounded-2xl shadow-lg">
        <div>
          <label htmlFor="scriptType" className="block text-sm font-medium text-text-secondary mb-2">
            Script Type
          </label>
          <select
            id="scriptType"
            value={scriptType}
            onChange={(e) => setScriptType(e.target.value as ScriptType)}
            className="w-full bg-bg-muted border border-border-color rounded-lg px-3 py-2 text-text-primary focus:ring-2 focus:ring-brand-primary/50 focus:outline-none transition"
          >
            {SCRIPT_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-2">
            Describe what the script should do
          </label>
          <textarea
            id="description"
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={`e.g., "When an incident's state changes to resolved, copy the resolution notes to the work notes."`}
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
            {isLoading ? 'Generating...' : 'Generate Script'}
          </button>
        </div>
      </form>

      {isLoading && !error && !generatedScript && <div className="mt-6 text-center text-text-secondary">Generating your script, please wait...</div>}
      
      {error && <div className="mt-6 p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg">{error}</div>}
      
      {generatedScript && (
        <div className="mt-8 animate-fade-in">
            <h3 className="text-xl font-semibold text-text-primary mb-2">Generated Script</h3>
            <CodeBlock code={generatedScript} />
        </div>
      )}
    </div>
  );
};

export default ScriptGenerator;