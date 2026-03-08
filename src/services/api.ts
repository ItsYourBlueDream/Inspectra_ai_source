import type { ReviewFeedback } from '../types';

export const analyzeCodeParams = async (code: string, language: string): Promise<ReviewFeedback> => {
    try {
        const response = await fetch('http://localhost:3001/api/review', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code, language }),
        });

        if (!response.ok) {
            throw new Error('Failed to analyze code');
        }

        const data = await response.json();
        return data.review as ReviewFeedback;
    } catch (error) {
        console.error('Error analyzing code:', error);
        throw error;
    }
};
