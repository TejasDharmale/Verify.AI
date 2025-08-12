import { AI_CONFIG, getEnabledProviders, AIProvider } from '@/config/aiConfig';

// Configuration for different AI providers
const GOOGLE_API_KEY = AI_CONFIG.GOOGLE_AI.API_KEY;
const GOOGLE_API_BASE_URL = AI_CONFIG.GOOGLE_AI.API_URL;

// Hugging Face configuration
const HUGGING_FACE_API_URL = AI_CONFIG.HUGGING_FACE.API_URL;
const HUGGING_FACE_API_KEY = AI_CONFIG.HUGGING_FACE.API_KEY;

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatResponse {
  message: string;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  provider?: 'google' | 'huggingface' | 'fallback';
}

export class AIService {
  private static async makeGoogleRequest(endpoint: string, options: RequestInit = {}) {
    const url = `${GOOGLE_API_BASE_URL}${endpoint}?key=${GOOGLE_API_KEY}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Google API request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  private static async makeHuggingFaceRequest(payload: any): Promise<any> {
    try {
      const response = await fetch(HUGGING_FACE_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HUGGING_FACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Hugging Face API Error:', response.status, errorText);
        throw new Error(`Hugging Face API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Hugging Face request error:', error);
      throw error;
    }
  }

  static async chatWithPDF(messages: ChatMessage[], pdfContext?: string): Promise<ChatResponse> {
    const enabledProviders = getEnabledProviders();
    
    for (const provider of enabledProviders) {
      try {
        switch (provider) {
          case 'huggingface':
            return await this.chatWithHuggingFace(messages, pdfContext);
          case 'google':
            return await this.chatWithGoogleAI(messages, pdfContext);
          case 'fallback':
            return await this.getFallbackResponse(messages, pdfContext);
          default:
            continue;
        }
      } catch (error) {
        console.warn(`${provider} failed, trying next provider:`, error);
        continue;
      }
    }
    
    // If all providers fail, return fallback
    return await this.getFallbackResponse(messages, pdfContext);
  }

  private static async chatWithHuggingFace(messages: ChatMessage[], pdfContext?: string): Promise<ChatResponse> {
    try {
      // Get the last user message
      const lastUserMessage = messages
        .filter(msg => msg.role === 'user')
        .pop()?.content || 'Hello, how can I help you?';

      // Add PDF context if available
      let prompt = lastUserMessage;
      if (pdfContext) {
        prompt = `Context from PDF: ${pdfContext}\n\nUser question: ${lastUserMessage}`;
      }

      const response = await this.makeHuggingFaceRequest({
        inputs: prompt,
        parameters: {
          max_new_tokens: 150,
          temperature: 0.7,
          top_p: 0.9,
          do_sample: true,
          return_full_text: false
        }
      });

      if (response && response[0] && response[0].generated_text) {
        const generatedText = response[0].generated_text;
        
        // For DialoGPT, the response is the generated text
        const assistantResponse = generatedText.trim() || 
                               'I understand your question. How can I help you further?';

        return {
          message: assistantResponse,
          usage: {
            prompt_tokens: prompt.length,
            completion_tokens: assistantResponse.length,
            total_tokens: prompt.length + assistantResponse.length
          },
          provider: 'huggingface'
        };
      } else {
        throw new Error('Invalid response format from Hugging Face model');
      }
    } catch (error) {
      console.error('Error in chatWithHuggingFace:', error);
      throw error;
    }
  }

  private static async chatWithGoogleAI(messages: ChatMessage[], pdfContext?: string): Promise<ChatResponse> {
    try {
      // Prepare the conversation for Google AI API
      const conversation = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      // Add system context if available
      if (pdfContext) {
        conversation.unshift({
          role: 'user',
          parts: [{ text: `Context from PDF: ${pdfContext}\n\nPlease provide helpful responses based on this document content.` }]
        });
      }

      const requestBody = {
        contents: conversation,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000,
          topP: 0.8,
          topK: 40
        }
      };

      const response = await this.makeGoogleRequest('/models/gemini-pro:generateContent', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });

      if (response.candidates && response.candidates[0] && response.candidates[0].content) {
        return {
          message: response.candidates[0].content.parts[0].text,
          usage: {
            prompt_tokens: response.usageMetadata?.promptTokenCount || 0,
            completion_tokens: response.usageMetadata?.candidatesTokenCount || 0,
            total_tokens: response.usageMetadata?.totalTokenCount || 0
          },
          provider: 'google'
        };
      } else {
        throw new Error('Invalid response format from Google AI service');
      }
    } catch (error) {
      console.error('Error in chatWithGoogleAI:', error);
      throw error;
    }
  }

  private static async getFallbackResponse(messages: ChatMessage[], pdfContext?: string): Promise<ChatResponse> {
    // Fallback to mock response if all APIs fail
    const mockResponses = [
      "I can help you analyze your PDF document. What specific questions do you have about the content?",
      "Based on the PDF content, I can provide insights and answer your questions. What would you like to know?",
      "I've processed your PDF and can help you understand the key points. What aspects would you like me to focus on?",
      "The document contains valuable information that I can help you explore. What specific topics interest you?",
      "I'm ready to assist you with questions about your PDF. What would you like to learn more about?",
      "I understand your question about the PDF. Let me help you find the information you're looking for.",
      "The PDF document has been processed and I'm ready to answer your questions. What would you like to know?",
      "I can see the content of your PDF and I'm here to help you understand it better. What specific aspects would you like to explore?"
    ];
    
    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      message: randomResponse,
      usage: {
        prompt_tokens: 50,
        completion_tokens: 30,
        total_tokens: 80
      },
      provider: 'fallback'
    };
  }

  static async extractTextFromPDF(file: File): Promise<string> {
    try {
      // For now, we'll simulate PDF text extraction
      // In a real implementation, you'd use a PDF parsing library or service
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          // Simulate extracted text - in real implementation, parse PDF content
          const simulatedText = `This is simulated text extracted from the PDF file: ${file.name}. 
          The actual implementation would parse the PDF content and extract readable text.
          This text would then be used as context for the AI chat functionality.
          
          Document Summary:
          - This is a sample PDF document for demonstration purposes
          - Contains various sections with different types of content
          - Includes text, potentially images, and structured information
          - Suitable for AI-powered analysis and interactive chat
          
          Key Topics:
          - Document processing and analysis
          - AI-powered content understanding
          - Interactive chat interface
          - PDF text extraction and processing
          
          The document appears to be well-structured and contains valuable information that can be explored through our chat interface.`;
          resolve(simulatedText);
        };
        reader.readAsArrayBuffer(file);
      });
    } catch (error) {
      console.error('Error extracting text from PDF:', error);
      throw new Error('Failed to extract text from PDF');
    }
  }

  static async analyzePDF(file: File): Promise<{
    summary: string;
    keyPoints: string[];
    topics: string[];
  }> {
    try {
      const extractedText = await this.extractTextFromPDF(file);
      
      const analysisPrompt = `Please analyze the following PDF content and provide:
1. A brief summary (2-3 sentences)
2. 5 key points from the document
3. Main topics discussed

PDF Content: ${extractedText}`;

      const response = await this.chatWithPDF([
        { role: 'user', content: analysisPrompt }
      ], extractedText);

      // Parse the response to extract structured data
      const lines = response.message.split('\n');
      const summary = lines.find(line => line.includes('Summary:'))?.replace('Summary:', '').trim() || 
                     'This document contains valuable information that can be explored through our interactive chat interface.';
      
      const keyPoints = lines
        .filter(line => line.includes('•') || line.includes('-'))
        .map(line => line.replace(/^[•\-]\s*/, '').trim())
        .filter(point => point.length > 0);
      
      const topics = lines
        .filter(line => line.includes('Topic:'))
        .map(line => line.replace('Topic:', '').trim())
        .filter(topic => topic.length > 0);

      return {
        summary: summary || 'This document has been processed and is ready for interactive exploration.',
        keyPoints: keyPoints.length > 0 ? keyPoints : [
          "Document contains structured information",
          "Multiple sections with detailed content",
          "Includes both text and potentially visual elements",
          "Suitable for AI-powered analysis and discussion",
          "Ready for interactive chat-based exploration"
        ],
        topics: topics.length > 0 ? topics : ["Document Analysis", "Content Exploration", "AI Chat Interface"]
      };
    } catch (error) {
      console.error('Error analyzing PDF:', error);
      // Return mock analysis data when API fails
      return {
        summary: `This is a simulated analysis of the PDF document: ${file.name}. The document appears to contain valuable information that can be explored through our chat interface.`,
        keyPoints: [
          "Document contains structured information",
          "Multiple sections with detailed content",
          "Includes both text and potentially visual elements",
          "Suitable for AI-powered analysis and discussion",
          "Ready for interactive chat-based exploration"
        ],
        topics: ["Document Analysis", "Content Exploration", "AI Chat Interface"]
      };
    }
  }

  // Method to check which AI provider is currently working
  static async checkProviderStatus(): Promise<{
    huggingface: boolean;
    google: boolean;
    fallback: boolean;
  }> {
    const status = {
      huggingface: false,
      google: false,
      fallback: false
    };

    // Test Hugging Face
    try {
      const testResponse = await this.makeHuggingFaceRequest({
        inputs: "Hello",
        parameters: {
          max_new_tokens: 10,
          temperature: 0.7,
          do_sample: true
        }
      });
      
      if (testResponse && testResponse[0] && testResponse[0].generated_text) {
        status.huggingface = true;
        console.log('Hugging Face is available');
      }
    } catch (error) {
      console.warn('Hugging Face not available:', error);
    }

    // Test Google AI
    try {
      await this.chatWithGoogleAI([{ role: 'user', content: 'test' }]);
      status.google = true;
      console.log('Google AI is available');
    } catch (error) {
      console.warn('Google AI not available:', error);
    }

    // Fallback is always available
    status.fallback = true;
    console.log('Fallback is available');

    return status;
  }
}
