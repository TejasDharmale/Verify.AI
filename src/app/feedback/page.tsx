'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function FeedbackPage() {
  const [feedbackType, setFeedbackType] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const feedbackTypes = [
    { id: 'feature', label: '💡 Feature Request', emoji: '💡' },
    { id: 'bug', label: '🐛 Bug Report', emoji: '🐛' },
    { id: 'improvement', label: '✨ Improvement', emoji: '✨' },
    { id: 'general', label: '💬 General Feedback', emoji: '💬' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
          
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            💬 Share Your Thoughts!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We love hearing from our community! Your feedback helps us make ChatPDF even better for everyone.
          </p>
        </motion.div>

        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Feedback Type */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    What type of feedback do you have?
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {feedbackTypes.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFeedbackType(type.id)}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                          feedbackType === type.id
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-2xl mb-2">{type.emoji}</div>
                        <div className="text-sm font-medium">{type.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    How would you rate your experience? ⭐
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`text-3xl transition-all duration-200 ${
                          star <= rating ? 'text-yellow-400' : 'text-gray-300'
                        } hover:scale-110`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    {rating === 0 && 'Click to rate your experience'}
                    {rating === 1 && '😞 Not great'}
                    {rating === 2 && '😐 Could be better'}
                    {rating === 3 && '😊 Okay'}
                    {rating === 4 && '😄 Good!'}
                    {rating === 5 && '🤩 Amazing!'}
                  </p>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    Tell us more about your experience 💭
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your thoughts, suggestions, or any issues you've encountered..."
                    className="w-full h-32 p-4 border-2 border-gray-200 rounded-xl resize-none focus:border-blue-500 focus:outline-none transition-colors"
                    required
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  🚀 Send Feedback
                </motion.button>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="bg-white/80 backdrop-blur-sm p-12 rounded-2xl shadow-lg border border-white/50">
              <div className="text-6xl mb-6">🎉</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Thanks for your feedback!
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We've received your message and will get back to you soon. Your input helps us make ChatPDF better for everyone!
              </p>
              <Link
                href="/"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
              >
                ← Back to Home
              </Link>
            </div>
          </motion.div>
        )}

        {/* Additional Contact Info */}
        <motion.div 
          className="mt-12 grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/50 text-center">
            <div className="text-3xl mb-4">📧</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Us</h3>
            <p className="text-gray-600 text-sm">feedback@chatpdf.com</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/50 text-center">
            <div className="text-3xl mb-4">💬</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Live Chat</h3>
            <p className="text-gray-600 text-sm">Available 24/7</p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/50 text-center">
            <div className="text-3xl mb-4">📱</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Social Media</h3>
            <p className="text-gray-600 text-sm">@ChatPDF</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
