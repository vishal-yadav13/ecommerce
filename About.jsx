import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="py-12 px-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">About Our E-Commerce Platform</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Your ultimate destination for trendy fashion, footwear, and lifestyle collections. We bring top-quality style right to your doorstep.
        </p>
      </div>

      {/* Mission & Overview Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision & Mission</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            This e-commerce web application is built using modern web technologies to deliver a lightning-fast, smooth, and secure online shopping experience. From trendy outfits to everyday casual wear, our platform caters to all your fashion needs.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We focus heavily on responsive UI design, dynamic product filtering, and seamless cart management so users can browse and shop effortlessly across all devices.
          </p>
        </div>
        
        {/* Features Card */}
        <div className="bg-blue-50 p-8 rounded-2xl shadow-sm border border-blue-100">
          <h3 className="text-xl font-semibold text-blue-900 mb-4">Platform Highlights & Features</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span>🛍️</span> <span>**Diverse Categories:** Dedicated collections for Men, Women, and Kids with instant filtering.</span>
            </li>
            <li className="flex items-start gap-2">
              <span>🛒</span> <span>**Smart Cart System:** Real-time item management, sub-totals, and checkout flow.</span>
            </li>
            <li className="flex items-start gap-2">
              <span>⚡</span> <span>**High Performance:** Powered by React.js, Vite, and React Router for instant page transitions.</span>
            </li>
            <li className="flex items-start gap-2">
              <span>📱</span> <span>**Fully Responsive:** Optimized layouts for mobile phones, tablets, and desktop screens.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="text-center bg-gray-50 py-12 px-6 rounded-2xl border border-gray-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Ready to explore our collections?</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">Discover our latest arrivals, exclusive offers, and upgrade your wardrobe today.</p>
        <Link 
          to="/" 
          className="inline-block bg-blue-600 text-white font-medium px-8 py-3 rounded-xl shadow hover:bg-blue-700 transition-colors"
        >
          Start Shopping Now
        </Link>
      </div>
    </div>
  );
};

export default About;