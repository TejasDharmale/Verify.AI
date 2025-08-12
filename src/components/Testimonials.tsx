import { motion } from 'framer-motion';
import Image from 'next/image';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  industry: string;
  gender: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const renderAvatar = (testimonial: Testimonial) => {
    // Check if avatar is an image path (starts with /)
    if (testimonial.avatar.startsWith('/')) {
      return (
        <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>
      );
    }
    
    // Otherwise, render as emoji or icon
    return (
      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-4">
        <span className="text-2xl">{testimonial.avatar}</span>
      </div>
    );
  };

  return (
    <motion.div 
      className="mt-20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">
          Trusted by Professionals Worldwide
        </h2>
        <p className="text-xl text-blue-200 max-w-3xl mx-auto">
          See how ChatPDF is transforming the way people work with documents across industries
        </p>
      </div>

      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-center mb-4">
              {renderAvatar(testimonial)}
              <div>
                <h4 className="font-semibold text-white">{testimonial.name}</h4>
                <p className="text-sm text-blue-300">{testimonial.role} at {testimonial.company}</p>
                <p className="text-xs text-blue-400">{testimonial.industry}</p>
              </div>
            </div>
            <p className="text-blue-200 leading-relaxed italic">"{testimonial.content}"</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
