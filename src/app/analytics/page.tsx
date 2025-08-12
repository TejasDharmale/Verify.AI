'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';

export default function AnalyticsPage() {
  const { isSignedIn } = useUser();
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Sign In Required</h1>
          <p className="text-gray-600 mb-6">Please sign in to access the analytics feature.</p>
          <Link
            href="/sign-in"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const mockAnalytics = {
    summary: "This document contains comprehensive information about AI-powered document processing, including technical specifications, implementation details, and best practices for document analysis.",
    keyPoints: [
      "Advanced AI algorithms for document processing",
      "Real-time text extraction and analysis",
      "Intelligent content categorization",
      "Automated summary generation",
      "Context-aware information retrieval"
    ],
    topics: ["Artificial Intelligence", "Document Processing", "Text Analysis", "Machine Learning"],
    insights: [
      { title: "Document Length", value: "2,847 words", change: "+12%" },
      { title: "Key Topics", value: "4 identified", change: "+2" },
      { title: "Complexity Score", value: "Medium", change: "-5%" },
      { title: "Readability", value: "Professional", change: "+8%" }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link 
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Advanced Analytics & Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Extract key information, generate summaries, and discover patterns in your documents with our powerful analytics engine.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Document Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Document</h2>
              
              <div className="space-y-3">
                {['sample-document.pdf', 'research-paper.pdf', 'contract.pdf'].map((doc, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedDocument(doc)}
                    className={`w-full p-4 rounded-lg border transition-all duration-200 text-left ${
                      selectedDocument === doc
                        ? 'bg-blue-50 border-blue-200 text-blue-900'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="font-medium">{doc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Analytics Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            {selectedDocument ? (
              <div className="space-y-6">
                {/* Summary */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Summary</h3>
                  <p className="text-gray-600 leading-relaxed">{mockAnalytics.summary}</p>
                </div>

                {/* Key Points */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Points</h3>
                  <ul className="space-y-2">
                    {mockAnalytics.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Topics */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Main Topics</h3>
                  <div className="flex flex-wrap gap-2">
                    {mockAnalytics.topics.map((topic, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Insights Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {mockAnalytics.insights.map((insight, index) => (
                    <div key={index} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
                      <h4 className="text-sm font-medium text-gray-500 mb-2">{insight.title}</h4>
                      <div className="flex items-end justify-between">
                        <span className="text-2xl font-bold text-gray-900">{insight.value}</span>
                        <span className={`text-sm font-medium ${
                          insight.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {insight.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Link
                    href="/chat"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    Chat with Document
                  </Link>
                  <button className="bg-gray-100 text-gray-700 font-semibold py-3 px-6 rounded-xl hover:bg-gray-200 transition-colors">
                    Export Report
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-sm p-12 rounded-2xl shadow-lg border border-white/50 text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Document</h3>
                <p className="text-gray-600">Choose a document from the list to view its analytics and insights.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
