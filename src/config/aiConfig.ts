// AI Provider Configuration
export const AI_CONFIG = {
  // Hugging Face Configuration
  HUGGING_FACE: {
    API_URL: 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
    API_KEY: 'AIzaSyBKFkIpXbnRPTXfdlZ82pQYtQowLt6O6wQ', // Updated with user's API key
    MODEL_NAME: 'microsoft/DialoGPT-medium',
    ENABLED: true, // Enabled with valid API key
    PRIORITY: 1, // Higher number = higher priority
  },

  // Google AI Configuration
  GOOGLE_AI: {
    API_URL: 'https://generativelanguage.googleapis.com/v1beta',
    API_KEY: 'AIzaSyDrvzTandZvW0JFczjw2i1sVn0WZG--xYo',
    MODEL_NAME: 'gemini-pro',
    ENABLED: false, // Disabled to prevent API errors
    PRIORITY: 2,
  },

  // Fallback Configuration
  FALLBACK: {
    ENABLED: true,
    PRIORITY: 3,
  },

  // General Settings
  GENERAL: {
    MAX_TOKENS: 1000,
    TEMPERATURE: 0.7,
    TOP_P: 0.9,
    TIMEOUT: 30000, // 30 seconds
    RETRY_ATTEMPTS: 3,
  }
};

// Provider priority order (highest to lowest)
export const PROVIDER_PRIORITY = [
  'huggingface',
  'google',
  'fallback'
] as const;

export type AIProvider = typeof PROVIDER_PRIORITY[number];

// Helper function to get enabled providers in priority order
export function getEnabledProviders(): AIProvider[] {
  const enabledProviders: AIProvider[] = [];
  
  if (AI_CONFIG.HUGGING_FACE.ENABLED) {
    enabledProviders.push('huggingface');
  }
  
  if (AI_CONFIG.GOOGLE_AI.ENABLED) {
    enabledProviders.push('google');
  }
  
  if (AI_CONFIG.FALLBACK.ENABLED) {
    enabledProviders.push('fallback');
  }
  
  return enabledProviders;
}

// Helper function to validate API keys
export function validateAPIKeys(): {
  huggingface: boolean;
  google: boolean;
} {
  return {
    huggingface: AI_CONFIG.HUGGING_FACE.API_KEY !== 'sk-ijklmnopqrstuvwxijklmnopqrstuvwxijklmnop',
    google: AI_CONFIG.GOOGLE_AI.API_KEY !== 'AIzaSyDrvzTandZvW0JFczjw2i1sVn0WZG--xYo',
  };
}
