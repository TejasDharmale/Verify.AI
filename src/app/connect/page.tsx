'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ConnectPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    // Simulate subscription
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const socialLinks = [
    { name: 'Twitter', icon: '🐦', url: '#', color: 'from-blue-400 to-blue-600' },
    { name: 'Instagram', icon: '📸', url: '#', color: 'from-purple-400 to-pink-600' },
    { name: 'LinkedIn', icon: '💼', url: '#', color: 'from-blue-600 to-blue-800' },
    { name: 'Discord', icon: '🎮', url: '#', color: 'from-indigo-500 to-purple-600' },
    { name: 'YouTube', icon: '📺', url: '#', color: 'from-red-500 to-red-700' },
    { name: 'GitHub', icon: '💻', url: '#', color: 'from-gray-700 to-gray-900' }
  ];

  const communityFeatures = [
    {
      title: '🎯 Beta Testing',
      description: 'Get early access to new features and help shape the future of ChatPDF',
      action: 'Join Beta Program'
    },
    {
      title: '💡 Feature Voting',
      description: 'Vote on upcoming features and see what we\'re building next',
      action: 'Vote Now'
    },
    {
      title: '📚 User Guides',
      description: 'Learn tips and tricks from our community of power users',
      action: 'Browse Guides'
    },
    {
      title: '🎉 Events & Webinars',
      description: 'Join our virtual events and connect with other users',
      action: 'View Events'
    }
  ];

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
          
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🤝 Let's Connect!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join our amazing community of ChatPDF users and stay updated with the latest features, tips, and news!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Social Media Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">📱 Follow Us</h2>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    className={`bg-gradient-to-r ${social.color} text-white p-4 rounded-xl text-center transition-all duration-200 hover:scale-105 hover:shadow-lg`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-2xl mb-2">{social.icon}</div>
                    <div className="font-semibold">{social.name}</div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">📧 Stay Updated</h2>
              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <p className="text-gray-600 mb-4">
                    Get the latest updates, feature announcements, and exclusive tips delivered to your inbox!
                  </p>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                    required
                  />
                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    🚀 Subscribe Now
                  </motion.button>
                </form>
              ) : (
                <div className="text-center">
                  <div className="text-4xl mb-4">🎉</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Welcome to the family!
                  </h3>
                  <p className="text-gray-600">
                    You're now subscribed to our newsletter. Check your email for a welcome message!
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Community Features */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            🌟 Join Our Community
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {communityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-200"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors">
                  {feature.action} →
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-6">📊 Our Community Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold">10K+</div>
                <div className="text-sm opacity-90">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50K+</div>
                <div className="text-sm opacity-90">Documents Processed</div>
              </div>
              <div>
                <div className="text-3xl font-bold">99.9%</div>
                <div className="text-sm opacity-90">Uptime</div>
              </div>
              <div>
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-sm opacity-90">Support</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📞 Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have questions? Want to collaborate? We'd love to hear from you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/feedback"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
            >
              💬 Send Message
            </Link>
            <a
              href="mailto:hello@chatpdf.com"
              className="bg-white text-gray-900 font-semibold py-3 px-8 rounded-xl border-2 border-gray-300 transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
            >
              📧 Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
