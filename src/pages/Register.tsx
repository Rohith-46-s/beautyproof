import React, { useState } from 'react';

const Register: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'waitlist' | 'contact'>('waitlist');
  const [waitlistForm, setWaitlistForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    userType: 'consumer',
    interests: [] as string[],
    newsletter: false
  });
  
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Waitlist form submitted:', waitlistForm);
    setSubmitted(true);
    // In a real app, this would send data to backend
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    setSubmitted(true);
    // In a real app, this would send data to backend
  };

  const handleInterestToggle = (interest: string) => {
    setWaitlistForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const interests = [
    'Product Verification',
    'Blockchain Technology', 
    'Beauty Reviews',
    'Progress Tracking',
    'Brand Partnerships',
    'Early Access Features'
  ];

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {activeTab === 'waitlist' ? 'Welcome to BeautyProof!' : 'Message Sent!'}
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {activeTab === 'waitlist' 
              ? "You're now on our waitlist. We'll notify you as soon as BeautyProof launches!"
              : "Thank you for reaching out. We'll get back to you within 24 hours."
            }
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-primary"
          >
            {activeTab === 'waitlist' ? 'Join Again' : 'Send Another Message'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Join the BeautyProof Community
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Be part of the revolution in beauty product authentication. Join our waitlist or get in touch with us.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-beauty-beige-100 rounded-full p-1">
            <button
              onClick={() => setActiveTab('waitlist')}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeTab === 'waitlist'
                  ? 'bg-beauty-pink-500 text-white'
                  : 'text-beauty-beige-800 hover:text-beauty-pink-600'
              }`}
            >
              Join Waitlist
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeTab === 'contact'
                  ? 'bg-beauty-pink-500 text-white'
                  : 'text-beauty-beige-800 hover:text-beauty-pink-600'
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-2">
            {activeTab === 'waitlist' && (
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Join Our Waitlist</h2>
                <form onSubmit={handleWaitlistSubmit} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                        value={waitlistForm.firstName}
                        onChange={(e) => setWaitlistForm({ ...waitlistForm, firstName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                        value={waitlistForm.lastName}
                        onChange={(e) => setWaitlistForm({ ...waitlistForm, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                      value={waitlistForm.email}
                      onChange={(e) => setWaitlistForm({ ...waitlistForm, email: e.target.value })}
                    />
                  </div>

                  {/* User Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      I am a... *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {['consumer', 'influencer', 'brand'].map((type) => (
                        <label key={type} className="relative">
                          <input
                            type="radio"
                            name="userType"
                            value={type}
                            checked={waitlistForm.userType === type}
                            onChange={(e) => setWaitlistForm({ ...waitlistForm, userType: e.target.value })}
                            className="sr-only"
                          />
                          <div className={`border-2 rounded-lg p-3 text-center cursor-pointer transition-all duration-300 ${
                            waitlistForm.userType === type
                              ? 'border-beauty-pink-500 bg-beauty-pink-50 text-beauty-pink-700'
                              : 'border-gray-300 hover:border-beauty-pink-300'
                          }`}>
                            <div className="text-2xl mb-1">
                              {type === 'consumer' ? '🛍️' : type === 'influencer' ? '✨' : '🏢'}
                            </div>
                            <div className="font-medium capitalize">{type}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Interests */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What interests you most? (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {interests.map((interest) => (
                        <label key={interest} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={waitlistForm.interests.includes(interest)}
                            onChange={() => handleInterestToggle(interest)}
                            className="h-4 w-4 text-beauty-pink-600 focus:ring-beauty-pink-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700">{interest}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Newsletter */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="newsletter"
                      checked={waitlistForm.newsletter}
                      onChange={(e) => setWaitlistForm({ ...waitlistForm, newsletter: e.target.checked })}
                      className="h-4 w-4 text-beauty-pink-600 focus:ring-beauty-pink-500 border-gray-300 rounded"
                    />
                    <label htmlFor="newsletter" className="ml-2 text-sm text-gray-700">
                      Subscribe to our newsletter for updates and beauty tips
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button type="submit" className="btn-primary w-full">
                      Join Waitlist
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h2>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                  </div>

                  {/* Email and Company */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company/Organization
                      </label>
                      <input
                        type="text"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                        value={contactForm.company}
                        onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      required
                      className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    >
                      <option value="">Select a subject</option>
                      <option value="partnership">Brand Partnership</option>
                      <option value="technical">Technical Support</option>
                      <option value="media">Media Inquiry</option>
                      <option value="investment">Investment Opportunity</option>
                      <option value="general">General Question</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button type="submit" className="btn-primary w-full">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Why Join */}
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Join Our Waitlist?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-beauty-pink-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-beauty-pink-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-700">Early access to BeautyProof platform</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-beauty-lavender-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-beauty-lavender-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-700">Exclusive beta testing opportunities</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-beauty-beige-200 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-beauty-beige-800" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-700">Special launch pricing and discounts</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-700">Priority customer support</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="w-5 h-5 text-beauty-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-700">hello@beautyproof.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="w-5 h-5 text-beauty-lavender-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-700">San Francisco, CA</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="w-5 h-5 text-beauty-beige-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-700">Response time: 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-beauty-pink-100 rounded-full flex items-center justify-center hover:bg-beauty-pink-200 transition-colors duration-300">
                    <span className="text-beauty-pink-600">𝕏</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-beauty-lavender-100 rounded-full flex items-center justify-center hover:bg-beauty-lavender-200 transition-colors duration-300">
                    <span className="text-beauty-lavender-600">📘</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-beauty-beige-200 rounded-full flex items-center justify-center hover:bg-beauty-beige-300 transition-colors duration-300">
                    <span className="text-beauty-beige-800">📷</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
