'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '@clerk/nextjs';
import AuthHeader from '@/components/AuthHeader';
import Hero from '@/components/Hero';
import FeatureCard from '@/components/FeatureCard';
import Testimonials from '@/components/Testimonials';
import Link from 'next/link';
import ChatInterface from '@/components/ChatInterface';

export default function HomePage() {
  const { isSignedIn } = useUser();
  const [showChat, setShowChat] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const features = [
    {
      image: "/feature-upload.jpg",
      title: "Smart Document Upload",
      description: "Drag and drop your PDF documents with intelligent processing. Our AI automatically extracts and indexes your content for seamless interaction.",
      gradient: "from-blue-600 to-indigo-600",
      stats: "99.9% accuracy",
      realLifeExample: "Legal firms upload 100+ page contracts and instantly search through them. Research teams process academic papers in seconds. Students upload textbooks and get instant chapter summaries.",
      useCase: "Perfect for: Legal professionals, researchers, students, and anyone working with large documents",
      href: "/smart-upload"
    },
    {
      image: "/feature-chat.jpg",
      title: "Real-time AI Conversations",
      description: "Ask questions about your documents and receive instant, contextual answers. Our advanced AI understands context and provides detailed responses.",
      gradient: "from-green-600 to-emerald-600",
      stats: "Instant responses",
      realLifeExample: "Ask 'What are the key terms in section 3?' and get precise answers. Request summaries of specific chapters or find all mentions of a particular topic.",
      useCase: "Perfect for: Anyone who needs to quickly understand and extract information from documents",
      href: "/chat"
    },
    {
      image: "/feature-insights.jpg",
      title: "Advanced Analytics & Insights",
      description: "Extract key information, generate summaries, and discover patterns in your documents with our powerful analytics engine.",
      gradient: "from-purple-600 to-pink-600",
      stats: "Smart insights",
      realLifeExample: "Automatically generate executive summaries, identify key themes, extract important dates and figures, and create structured reports from unstructured documents.",
      useCase: "Perfect for: Business analysts, researchers, and anyone needing document intelligence",
      href: "/analytics"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Research Analyst",
      company: "TechCorp",
      content: "ChatPDF has revolutionized how I work with research papers. I can ask specific questions and get instant answers instead of manually searching through hundreds of pages. It saves me 3-4 hours every week!",
      avatar: "/person1.jpg",
      industry: "Technology Research",
      gender: "female"
    },
    {
      name: "Michael Chen",
      role: "Legal Consultant",
      company: "LawFirm Inc.",
      content: "The AI's ability to understand legal documents and provide accurate summaries has saved me hours of work. It's like having a brilliant legal assistant who never sleeps. I can review contracts 5x faster now.",
      avatar: "/person2.jpg",
      industry: "Legal Services",
      gender: "male"
    },
    {
      name: "Emily Rodriguez",
      role: "Content Manager",
      company: "MediaCorp",
      content: "Uploading our company documents and being able to chat with them has made information retrieval so much faster. The insights feature is incredibly useful for creating executive summaries.",
      avatar: "/person3.jpg",
      industry: "Media & Content",
      gender: "female"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <AuthHeader />
      
      <div className="pt-16">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Hero Section */}
          <Hero isSignedIn={isSignedIn || false} />
          
          {/* Features Section */}
          <motion.div 
            className="space-y-16"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="text-center" variants={itemVariants}>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                🔥 Next-Level Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to transform your documents into interactive, intelligent resources
              </p>
            </motion.div>

            <motion.div 
              className="grid lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  title={feature.title}
                  description={feature.description}
                  gradient={feature.gradient}
                  stats={feature.stats}
                  imagePath={feature.image}
                  index={index}
                  realLifeExample={feature.realLifeExample}
                  useCase={feature.useCase}
                  href={feature.href}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Testimonials Section */}
          <Testimonials testimonials={testimonials} />

          {/* Chat Section - Only show for signed-in users */}
          {isSignedIn && (
            <motion.div 
              className="mt-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  🚀 Start Chatting with Your Documents
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto mb-6">
                  Upload a document and begin an intelligent conversation. Ask questions, get insights, and explore your content like never before.
                </p>
                
                {!showChat && (
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <button
                      onClick={() => setShowChat(true)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      Start Chatting Now
                    </button>
                  </motion.div>
                )}
              </div>
              
              {showChat && (
                <motion.div 
                  className="max-w-4xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex justify-between items-center mb-4">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <button
                        onClick={() => setShowChat(false)}
                        className="bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                      >
                        ← Close Chat
                      </button>
                    </motion.div>
                  </div>
                  <div className="h-[500px]">
                    <ChatInterface 
                      pdfContext="Welcome to ChatPDF! You can upload a PDF document and start chatting with it. The AI will help you understand and explore your documents."
                      fileName="sample-document.pdf"
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Pricing Section */}
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                💰 Simple, Transparent Pricing
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the plan that works best for you and your team
              </p>
            </div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Free Plan */}
              <motion.div
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50"
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-4">$0</div>
                  <p className="text-gray-600 mb-6">Perfect for getting started</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    5 documents per month
                  </li>
                  <li className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    Basic AI chat
                  </li>
                  <li className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    Standard support
                  </li>
                </ul>
                <Link
                  href="/dashboard"
                  className="w-full bg-gray-100 text-gray-900 font-semibold py-3 px-6 rounded-xl transition-all duration-200 hover:bg-gray-200 inline-block text-center"
                >
                  Get Started Free
                </Link>
              </motion.div>

              {/* Pro Plan */}
              <motion.div
                className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-2xl shadow-xl text-white relative"
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2">Pro</h3>
                  <div className="text-4xl font-bold mb-4">$29</div>
                  <p className="opacity-90 mb-6">For professionals and teams</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center opacity-90">
                    <span className="text-white mr-2">✓</span>
                    Unlimited documents
                  </li>
                  <li className="flex items-center opacity-90">
                    <span className="text-white mr-2">✓</span>
                    Advanced AI features
                  </li>
                  <li className="flex items-center opacity-90">
                    <span className="text-white mr-2">✓</span>
                    Priority support
                  </li>
                  <li className="flex items-center opacity-90">
                    <span className="text-white mr-2">✓</span>
                    Analytics & insights
                  </li>
                </ul>
                <Link
                  href="/dashboard"
                  className="w-full bg-white text-blue-600 font-semibold py-3 px-6 rounded-xl transition-all duration-200 hover:bg-gray-100 inline-block text-center"
                >
                  Start Pro Trial
                </Link>
              </motion.div>

              {/* Enterprise Plan */}
              <motion.div
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50"
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-4">Custom</div>
                  <p className="text-gray-600 mb-6">For large organizations</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    Everything in Pro
                  </li>
                  <li className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    Custom integrations
                  </li>
                  <li className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    Dedicated support
                  </li>
                  <li className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    Advanced security
                  </li>
                </ul>
                <Link
                  href="/dashboard"
                  className="w-full bg-gray-100 text-gray-900 font-semibold py-3 px-6 rounded-xl transition-all duration-200 hover:bg-gray-200 inline-block text-center"
                >
                  Contact Sales
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Feedback & Connect Section */}
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-4">
                  💬 Let's Connect & Get Feedback!
                </h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                  We'd love to hear from you! Share your thoughts, suggestions, or just say hi. Your feedback helps us make ChatPDF even better.
                </p>
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      href="/feedback"
                      className="bg-white text-purple-600 font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
                    >
                      💭 Give Feedback
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      href="/connect"
                      className="bg-transparent text-white font-semibold py-3 px-8 rounded-xl border-2 border-white/30 transition-all duration-200 hover:bg-white/10 inline-block"
                    >
                      🤝 Connect With Us
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-4">
                  🚀 Ready to Transform Your Documents?
                </h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                  Join thousands of users who are already using ChatPDF to make their documents more accessible and interactive.
                </p>
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      href="/upload"
                      className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl inline-block"
                    >
                      Start Uploading
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      href="/dashboard"
                      className="bg-transparent text-white font-semibold py-3 px-8 rounded-xl border-2 border-white/30 transition-all duration-200 hover:bg-white/10 inline-block"
                    >
                      View Dashboard
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
