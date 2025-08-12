'use client';

import Link from "next/link";
import { motion } from 'framer-motion';
import AuthHeader from '@/components/AuthHeader';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function DashboardPage() {
  const dashboardItems = [
    {
      title: "Chat with PDF",
      description: "Start chatting with your uploaded documents.",
      icon: "💬",
      gradient: "from-blue-500 to-cyan-500",
      action: "Start Chat",
      href: "/?chat=true"
    },
    {
      title: "Upload PDF",
      description: "Upload new PDF documents to chat with.",
      icon: "📄",
      gradient: "from-green-500 to-emerald-500",
      action: "Upload PDF",
      href: "/upload"
    },
    {
      title: "Chat History",
      description: "Review your previous conversations and insights.",
      icon: "💬",
      gradient: "from-purple-500 to-pink-500",
      action: "View History",
      href: "/history"
    },
    {
      title: "Analytics",
      description: "Track your document usage and insights.",
      icon: "📊",
      gradient: "from-orange-500 to-red-500",
      action: "View Analytics",
      href: "/analytics"
    }
  ];

  const quickActions = [
    { name: "New Chat", icon: "💬", href: "/chat" },
    { name: "Upload", icon: "📤", href: "/upload" },
    { name: "Settings", icon: "⚙️", href: "/settings" },
    { name: "Help", icon: "❓", href: "/help" }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <AuthHeader />
        
        <div className="pt-16">
          <motion.div 
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white/70 backdrop-blur-sm shadow-xl rounded-2xl p-8 border border-white/50">
              <motion.div 
                className="flex justify-between items-center mb-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    Dashboard
                  </h1>
                  <p className="text-gray-600">
                    Welcome back! Here's what you can do with your documents.
                  </p>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    ← Back to Home
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                className="grid md:grid-cols-2 gap-6 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {dashboardItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="group"
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${item.gradient} rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}>
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                          <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link
                              href={item.href}
                              className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                            >
                              {item.action}
                            </Link>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div 
                className="bg-white/50 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        href={action.href}
                        className="inline-flex items-center space-x-2 bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-lg border border-gray-200 transition-all duration-200 shadow-sm hover:shadow-md"
                      >
                        <span className="text-lg">{action.icon}</span>
                        <span>{action.name}</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
