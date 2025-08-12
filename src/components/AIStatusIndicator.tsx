import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AIService } from '@/services/aiService';

interface AIStatusIndicatorProps {
  currentProvider?: 'google' | 'huggingface' | 'fallback';
}

export default function AIStatusIndicator({ currentProvider }: AIStatusIndicatorProps) {
  const [status, setStatus] = useState<{
    huggingface: boolean;
    google: boolean;
    fallback: boolean;
  }>({
    huggingface: false,
    google: false,
    fallback: false
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const providerStatus = await AIService.checkProviderStatus();
        setStatus(providerStatus);
      } catch (error) {
        console.error('Error checking AI provider status:', error);
        setStatus({
          huggingface: false,
          google: false,
          fallback: true
        });
      } finally {
        setIsLoading(false);
      }
    };

    checkStatus();
  }, []);

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'huggingface':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        );
      case 'google':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        );
    }
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case 'huggingface':
        return 'text-yellow-600 bg-yellow-100';
      case 'google':
        return 'text-blue-600 bg-blue-100';
      case 'fallback':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getProviderName = (provider: string) => {
    switch (provider) {
      case 'huggingface':
        return 'Hugging Face';
      case 'google':
        return 'Google AI';
      case 'fallback':
        return 'Local AI';
      default:
        return 'AI';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse"></div>
        <span>Checking AI status...</span>
      </div>
    );
  }

  return (
    <motion.div 
      className="flex items-center space-x-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex items-center space-x-1">
        <div className={`w-2 h-2 rounded-full ${
          currentProvider === 'huggingface' ? 'bg-yellow-500' :
          currentProvider === 'google' ? 'bg-blue-500' :
          'bg-gray-500'
        }`}></div>
        <span className="text-xs text-gray-600">
          Powered by {currentProvider ? getProviderName(currentProvider) : 'AI'}
        </span>
      </div>
      
      <div className="flex items-center space-x-1">
        {Object.entries(status).map(([provider, isAvailable]) => (
          <motion.div
            key={provider}
            className={`p-1 rounded ${getProviderColor(provider)} ${
              isAvailable ? 'opacity-100' : 'opacity-30'
            }`}
            whileHover={{ scale: 1.1 }}
            title={`${getProviderName(provider)}: ${isAvailable ? 'Available' : 'Unavailable'}`}
          >
            {getProviderIcon(provider)}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
