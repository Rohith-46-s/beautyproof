import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-beauty-pink-50 via-beauty-beige-50 to-beauty-lavender-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl mb-6">
            About BeautyProof
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're revolutionizing the beauty industry by bringing transparency and authenticity 
            through cutting-edge blockchain technology and zero-knowledge proofs.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                The beauty industry loses billions annually to counterfeit products, putting consumers at risk 
                and damaging brand trust. BeautyProof solves this by creating an immutable verification system 
                that proves product authenticity from manufacturer to consumer.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our platform leverages blockchain technology, zero-knowledge proofs, and the XION SDK to create 
                a seamless verification experience that protects both brands and consumers.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-beauty-pink-600">$4.7B</div>
                  <div className="text-sm text-gray-600">Lost to counterfeits yearly</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-beauty-lavender-600">73%</div>
                  <div className="text-sm text-gray-600">Consumers worried about fakes</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-beauty-pink-100 to-beauty-lavender-100 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secured by Blockchain</h3>
              <p className="text-gray-600">Every verification is permanently recorded and tamper-proof</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-beauty-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
              The Technology Behind BeautyProof
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We use cutting-edge cryptographic and blockchain technologies to ensure 
              the highest level of product verification and user privacy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* zkTLS */}
            <div className="card">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-beauty-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-beauty-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">zkTLS (Zero-Knowledge TLS)</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">What is zkTLS?</h4>
                  <p className="text-sm text-gray-600">
                    Zero-Knowledge Transport Layer Security allows us to prove data authenticity 
                    without revealing sensitive information. It creates cryptographic proofs that 
                    verify product data came from legitimate sources.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">How we use it:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Verify manufacturer data without exposing trade secrets</li>
                    <li>• Prove authenticity of product information</li>
                    <li>• Maintain privacy while ensuring transparency</li>
                  </ul>
                </div>
                
                <div className="bg-beauty-pink-50 p-3 rounded-lg">
                  <div className="text-xs font-semibold text-beauty-pink-700 mb-1">Benefits:</div>
                  <div className="text-xs text-beauty-pink-600">
                    Privacy-preserving verification that protects both consumer and brand data
                  </div>
                </div>
              </div>
            </div>

            {/* Blockchain Verification */}
            <div className="card">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-beauty-lavender-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-beauty-lavender-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">On-Chain Verification</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">What is On-Chain Verification?</h4>
                  <p className="text-sm text-gray-600">
                    Every product verification is recorded on an immutable blockchain ledger. 
                    This creates a permanent, tamper-proof record that can be audited by anyone.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Our implementation:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Immutable verification records</li>
                    <li>• Timestamped proof of authenticity</li>
                    <li>• Decentralized verification network</li>
                  </ul>
                </div>
                
                <div className="bg-beauty-lavender-50 p-3 rounded-lg">
                  <div className="text-xs font-semibold text-beauty-lavender-700 mb-1">Benefits:</div>
                  <div className="text-xs text-beauty-lavender-600">
                    Permanent, auditable records that cannot be altered or deleted
                  </div>
                </div>
              </div>
            </div>

            {/* XION SDK */}
            <div className="card">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-beauty-beige-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-beauty-beige-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">XION SDK Integration</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">What is XION SDK?</h4>
                  <p className="text-sm text-gray-600">
                    XION provides a seamless infrastructure for building Web3 applications with 
                    improved user experience. It handles the complexity of blockchain interactions 
                    while maintaining security.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Integration benefits:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Simplified user onboarding</li>
                    <li>• Gas-free transactions for users</li>
                    <li>• Cross-chain compatibility</li>
                  </ul>
                </div>
                
                <div className="bg-beauty-beige-100 p-3 rounded-lg">
                  <div className="text-xs font-semibold text-beauty-beige-800 mb-1">Benefits:</div>
                  <div className="text-xs text-beauty-beige-700">
                    Web2-like experience with Web3 security and decentralization
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It All Works Together */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
              How It All Works Together
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our integrated technology stack creates a seamless, secure, and transparent verification process.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/3">
                <div className="card text-center bg-gradient-to-br from-beauty-pink-50 to-beauty-pink-100">
                  <div className="text-4xl mb-4">1️⃣</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Brand Registration</h3>
                  <p className="text-sm text-gray-600">
                    Beauty brands register their products using zkTLS to create verifiable proofs 
                    without revealing proprietary information.
                  </p>
                </div>
              </div>
              
              <div className="hidden md:block text-beauty-pink-400">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              
              <div className="w-full md:w-1/3">
                <div className="card text-center bg-gradient-to-br from-beauty-lavender-50 to-beauty-lavender-100">
                  <div className="text-4xl mb-4">2️⃣</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Blockchain Storage</h3>
                  <p className="text-sm text-gray-600">
                    Product verification data is stored on-chain, creating immutable records 
                    that can be verified by anyone.
                  </p>
                </div>
              </div>
              
              <div className="hidden md:block text-beauty-lavender-400">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              
              <div className="w-full md:w-1/3">
                <div className="card text-center bg-gradient-to-br from-beauty-beige-100 to-beauty-beige-200">
                  <div className="text-4xl mb-4">3️⃣</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">User Verification</h3>
                  <p className="text-sm text-gray-600">
                    Users verify products through XION SDK integration, providing a seamless 
                    Web2-like experience with Web3 security.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-beauty-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
              Our Team
            </h2>
            <p className="text-xl text-gray-600">
              Experts in blockchain, cryptography, and beauty industry innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-beauty-pink-100 to-beauty-lavender-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                👩‍💻
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sarah Chen</h3>
              <p className="text-beauty-pink-600 text-sm mb-2">CEO & Co-founder</p>
              <p className="text-gray-600 text-sm">Former blockchain engineer at Ethereum Foundation</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-beauty-lavender-100 to-beauty-beige-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                👨‍🔬
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Alex Rodriguez</h3>
              <p className="text-beauty-lavender-600 text-sm mb-2">CTO & Co-founder</p>
              <p className="text-gray-600 text-sm">PhD in Cryptography, ex-Zcash protocol developer</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-beauty-beige-100 to-beauty-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                👩‍💼
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Maya Patel</h3>
              <p className="text-beauty-beige-600 text-sm mb-2">Head of Partnerships</p>
              <p className="text-gray-600 text-sm">15+ years in beauty industry, ex-L'Oréal executive</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-beauty-pink-500 to-beauty-lavender-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
            Ready to Experience the Future of Beauty Verification?
          </h2>
          <p className="text-xl text-beauty-pink-100 mb-8">
            Join thousands of users and brands who trust BeautyProof for authentic products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-beauty-pink-600 hover:bg-beauty-pink-50 font-medium py-3 px-8 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl">
              Get Started
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-beauty-pink-600 font-medium py-3 px-8 rounded-full transition-colors duration-300">
              Partner with Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
