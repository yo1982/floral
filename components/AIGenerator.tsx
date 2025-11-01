
import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import geminiService from '../services/geminiService';

const AIGenerator: React.FC = () => {
    const [theme, setTheme] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = useCallback(async () => {
        if (!theme.trim()) {
            setError('Please enter a theme or occasion.');
            return;
        }
        setIsLoading(true);
        setError('');
        setResult('');
        try {
            const description = await geminiService.generateBouquetDescription(theme);
            setResult(description);
        } catch (err) {
            setError('Sorry, we couldn\'t generate an idea right now. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [theme]);
    
    return (
        <section className="mt-16 py-12 bg-pink-50 rounded-lg">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-serif font-bold text-gray-800">Need Some Inspiration?</h2>
                <p className="mt-4 text-gray-600">
                    Let our AI craft a unique bouquet idea for you. Just enter a theme, mood, or occasion below.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                    <input
                        type="text"
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        placeholder="e.g., 'A cheerful birthday surprise'"
                        className="flex-grow px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="px-8 py-3 bg-pink-600 text-white font-semibold rounded-full hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-colors disabled:bg-pink-300 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Creating...' : 'Generate Idea'}
                    </button>
                </div>
                
                {error && <p className="mt-4 text-red-500">{error}</p>}
                
                {isLoading && (
                    <div className="mt-8 p-6 bg-white rounded-lg shadow-sm animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    </div>
                )}
                
                {result && (
                    <div className="mt-8 p-6 bg-white rounded-lg shadow-sm text-left">
                        <h3 className="text-lg font-bold font-serif text-gray-900 mb-2">Your AI-Generated Bouquet Idea:</h3>
                        <p className="text-gray-700 whitespace-pre-wrap">{result}</p>
                    </div>
                )}
            </div>
        </section>
    );
}

export default AIGenerator;
