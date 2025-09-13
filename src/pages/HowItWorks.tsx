import React from 'react';
import { Link } from 'react-router-dom';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: 'Scan',
      description: 'Use your phone camera to scan the product QR code or barcode.',
      icon: '📱',
      color: 'beauty-pink'
    },
    {
      id: 2,
      title: 'Verify',
      description: 'Our AI verifies product authenticity using blockchain technology.',
      icon: '🔍',
      color: 'beauty-lavender'
    },
    {
      id: 3,
      title: 'Trust',
      description: 'Get instant verification results with timestamp proof.',
      icon: '✅',
      color: 'beauty-beige'
    },
    {
      id: 4,
      title: 'Buy',
      description: 'Shop with confidence knowing your products are verified.',
      icon: '🛍️',
      color: 'beauty-pink'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beauty-lavender-50 to-beauty-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
              How BeautyProof Works
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-600">
              Our simple 4-step process ensures every beauty product you buy is authentic and verified.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-beauty-pink-200 via-beauty-lavender-200 to-beauty-beige-200 transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.id} className="relative">
                  {/* Mobile timeline line */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute top-24 left-1/2 w-0.5 h-12 bg-gradient-to-b from-gray-200 to-gray-300 transform -translate-x-1/2"></div>
                  )}
                  
                  <div className="text-center">
                    <div className={`relative mx-auto w-20 h-20 rounded-full bg-${step.color}-100 flex items-center justify-center text-3xl lg:bg-white lg:border-4 lg:border-${step.color}-200 lg:shadow-lg`}>
                      {step.icon}
                      <div className={`hidden lg:block absolute -top-2 -right-2 w-6 h-6 rounded-full bg-${step.color}-500 text-white text-xs font-bold flex items-center justify-center`}>
                        {step.id}
                      </div>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-gray-900">{step.title}</h3>
                    <p className="mt-4 text-gray-600 max-w-xs mx-auto">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-beauty-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Powered by Advanced Technology
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
              We use cutting-edge technology to ensure the highest level of product verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-beauty-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Blockchain Security</h3>
              <p className="text-gray-600">Every verification is recorded on an immutable blockchain ledger, ensuring tamper-proof results.</p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-beauty-lavender-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-lavender-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Recognition</h3>
              <p className="text-gray-600">Advanced machine learning algorithms analyze product features for instant authenticity detection.</p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-beauty-beige-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-beige-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">XION SDK</h3>
              <p className="text-gray-600">Integrated with XION's infrastructure for seamless and secure verification processes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              See It In Action
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
              Try our demo verification process to see how easy it is to verify product authenticity.
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="card bg-gradient-to-br from-beauty-pink-50 to-beauty-lavender-50">
              <div className="text-center">
                <div className="w-32 h-32 bg-white rounded-2xl shadow-lg mx-auto mb-6 flex items-center justify-center">
                  <div className="text-4xl">📸</div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Demo QR Scanner</h3>
                <p className="text-gray-600 mb-6">Scan this demo QR code to see the verification process</p>
                
                <div className="w-24 h-24 bg-gray-900 mx-auto mb-6 rounded-lg flex items-center justify-center">
                  <div className="text-white text-xs font-mono">QR CODE</div>
                </div>
                
                <button className="btn-primary w-full mb-4">
                  Try Demo Scan
                </button>
                
                <div className="badge-verified">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verification Complete
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-beauty-pink-500 to-beauty-lavender-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Start Verifying?
          </h2>
          <p className="mt-4 text-xl text-beauty-pink-100">
            Join thousands of users who trust BeautyProof for authentic beauty products.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/marketplace"
              className="bg-white text-beauty-pink-600 hover:bg-beauty-pink-50 font-medium py-3 px-8 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              Start Verifying
            </Link>
            <Link
              to="/register"
              className="border-2 border-white text-white hover:bg-white hover:text-beauty-pink-600 font-medium py-3 px-8 rounded-full transition-colors duration-300"
            >
              Join Waitlist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
