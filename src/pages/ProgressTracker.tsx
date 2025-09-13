import React, { useState } from 'react';

interface SkincareEntry {
  id: number;
  date: string;
  products: string[];
  notes: string;
  rating: number;
  beforePhoto?: string;
  afterPhoto?: string;
  timestampVerified: boolean;
  verificationHash: string;
}

const ProgressTracker: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'log' | 'progress'>('dashboard');
  const [newEntry, setNewEntry] = useState({
    products: '',
    notes: '',
    rating: 5
  });

  const entries: SkincareEntry[] = [
    {
      id: 1,
      date: '2024-09-13',
      products: ['Vitamin C Serum - GlowCorp', 'Moisturizer - HydraLux'],
      notes: 'Skin feels brighter today. No irritation from the new serum.',
      rating: 5,
      beforePhoto: '📸',
      afterPhoto: '📸',
      timestampVerified: true,
      verificationHash: '0x7a8b9c2d...'
    },
    {
      id: 2,
      date: '2024-09-10',
      products: ['Retinol Cream - YouthGlow', 'Gentle Cleanser - PureSkin'],
      notes: 'Started with lower concentration retinol. Slight tingling is normal.',
      rating: 4,
      beforePhoto: '📸',
      timestampVerified: true,
      verificationHash: '0x3e4f5a6b...'
    },
    {
      id: 3,
      date: '2024-09-07',
      products: ['Hyaluronic Acid - MoisturePro', 'Sunscreen - UVShield'],
      notes: 'Excellent hydration throughout the day. Perfect for summer.',
      rating: 5,
      timestampVerified: true,
      verificationHash: '0x9d8c7b4a...'
    }
  ];

  const handleAddEntry = () => {
    console.log('Adding new entry:', newEntry);
    // In a real app, this would save to backend
    setNewEntry({ products: '', notes: '', rating: 5 });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Progress Tracker
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track your skincare journey with verified products and timestamped progress photos.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-beauty-beige-100 rounded-full p-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeTab === 'dashboard'
                  ? 'bg-beauty-pink-500 text-white'
                  : 'text-beauty-beige-800 hover:text-beauty-pink-600'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('log')}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeTab === 'log'
                  ? 'bg-beauty-pink-500 text-white'
                  : 'text-beauty-beige-800 hover:text-beauty-pink-600'
              }`}
            >
              Add Entry
            </button>
            <button
              onClick={() => setActiveTab('progress')}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeTab === 'progress'
                  ? 'bg-beauty-pink-500 text-white'
                  : 'text-beauty-beige-800 hover:text-beauty-pink-600'
              }`}
            >
              Progress View
            </button>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="card text-center">
                <div className="text-3xl font-bold text-beauty-pink-600 mb-2">{entries.length}</div>
                <div className="text-gray-600">Total Entries</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-beauty-lavender-600 mb-2">23</div>
                <div className="text-gray-600">Days Tracked</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-beauty-beige-600 mb-2">12</div>
                <div className="text-gray-600">Products Used</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">4.6</div>
                <div className="text-gray-600">Avg Rating</div>
              </div>
            </div>

            {/* Recent Entries */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Entries</h2>
              <div className="space-y-4">
                {entries.map((entry) => (
                  <div key={entry.id} className="card">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Entry Info */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold text-gray-900">{entry.date}</h3>
                          <div className="flex items-center">
                            {renderStars(entry.rating)}
                            {entry.timestampVerified && (
                              <div className="ml-3 badge-verified">
                                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Timestamp Verified
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">Products Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {entry.products.map((product, index) => (
                              <span key={index} className="bg-beauty-pink-100 text-beauty-pink-800 text-sm px-3 py-1 rounded-full">
                                {product}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4">{entry.notes}</p>
                        
                        {entry.timestampVerified && (
                          <div className="text-xs text-gray-500">
                            Verification Hash: {entry.verificationHash}
                          </div>
                        )}
                      </div>

                      {/* Photos */}
                      <div className="lg:w-48">
                        <div className="grid grid-cols-2 gap-2">
                          {entry.beforePhoto && (
                            <div className="text-center">
                              <div className="w-20 h-20 bg-beauty-beige-100 rounded-lg flex items-center justify-center text-2xl mb-2">
                                {entry.beforePhoto}
                              </div>
                              <div className="text-xs text-gray-500">Before</div>
                            </div>
                          )}
                          {entry.afterPhoto && (
                            <div className="text-center">
                              <div className="w-20 h-20 bg-beauty-pink-100 rounded-lg flex items-center justify-center text-2xl mb-2">
                                {entry.afterPhoto}
                              </div>
                              <div className="text-xs text-gray-500">After</div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Add Entry Tab */}
        {activeTab === 'log' && (
          <div className="max-w-2xl mx-auto">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Log New Entry</h2>
              
              <div className="space-y-6">
                {/* Products */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Products Used Today
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Vitamin C Serum - GlowCorp, Moisturizer - HydraLux"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                    value={newEntry.products}
                    onChange={(e) => setNewEntry({ ...newEntry, products: e.target.value })}
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    How do you feel about your skin today?
                  </label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setNewEntry({ ...newEntry, rating: star })}
                        className={`text-2xl ${
                          star <= newEntry.rating ? 'text-yellow-400' : 'text-gray-300'
                        } hover:text-yellow-400 transition-colors duration-200`}
                      >
                        ⭐
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes & Observations
                  </label>
                  <textarea
                    rows={4}
                    placeholder="How does your skin look and feel? Any reactions or improvements?"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                    value={newEntry.notes}
                    onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
                  />
                </div>

                {/* Photo Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Photos (Optional)
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-beauty-pink-400 transition-colors cursor-pointer">
                      <div className="text-4xl mb-2">📸</div>
                      <div className="text-sm text-gray-600">Upload Before Photo</div>
                    </div>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-beauty-pink-400 transition-colors cursor-pointer">
                      <div className="text-4xl mb-2">📸</div>
                      <div className="text-sm text-gray-600">Upload After Photo</div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Photos will be timestamp verified on the blockchain for authenticity.
                  </p>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    onClick={handleAddEntry}
                    className="btn-primary w-full"
                  >
                    Save Entry & Verify Timestamp
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress View Tab */}
        {activeTab === 'progress' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Skincare Progress</h2>
              <p className="text-gray-600">Visual timeline of your skincare journey with verified products.</p>
            </div>

            {/* Progress Timeline */}
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-beauty-pink-200 to-beauty-lavender-200"></div>
              
              <div className="space-y-8">
                {entries.map((entry, index) => (
                  <div key={entry.id} className="relative flex items-start">
                    {/* Timeline dot */}
                    <div className="flex-shrink-0 w-16 h-16 bg-white rounded-full border-4 border-beauty-pink-300 flex items-center justify-center shadow-lg">
                      <span className="text-sm font-bold text-beauty-pink-600">
                        Day {entries.length - index}
                      </span>
                    </div>
                    
                    {/* Content */}
                    <div className="ml-6 flex-1">
                      <div className="card">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-lg font-semibold text-gray-900">{entry.date}</h3>
                          <div className="flex items-center">
                            {renderStars(entry.rating)}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          {/* Entry details */}
                          <div className="lg:col-span-2">
                            <div className="mb-3">
                              <h4 className="font-medium text-gray-900 mb-1">Products:</h4>
                              <div className="text-sm text-gray-600">
                                {entry.products.join(', ')}
                              </div>
                            </div>
                            <p className="text-gray-700 text-sm">{entry.notes}</p>
                          </div>
                          
                          {/* Photos */}
                          <div className="flex gap-2 justify-center lg:justify-end">
                            {entry.beforePhoto && (
                              <div className="text-center">
                                <div className="w-16 h-16 bg-beauty-beige-100 rounded-lg flex items-center justify-center text-xl mb-1">
                                  {entry.beforePhoto}
                                </div>
                                <div className="text-xs text-gray-500">Before</div>
                              </div>
                            )}
                            {entry.afterPhoto && (
                              <div className="text-center">
                                <div className="w-16 h-16 bg-beauty-pink-100 rounded-lg flex items-center justify-center text-xl mb-1">
                                  {entry.afterPhoto}
                                </div>
                                <div className="text-xs text-gray-500">After</div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Verification Info */}
        <div className="mt-16 bg-gradient-to-br from-beauty-beige-50 to-beauty-lavender-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Blockchain Verified Progress
            </h2>
            <p className="text-gray-600">
              Your progress is secured with immutable blockchain timestamps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-beauty-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Timestamp Verified</h3>
              <p className="text-gray-600 text-sm">Every entry is timestamped on the blockchain for authenticity.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-beauty-lavender-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-lavender-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Progress Reports</h3>
              <p className="text-gray-600 text-sm">Generate verified progress reports to share with dermatologists.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-beauty-beige-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-beige-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Privacy Protected</h3>
              <p className="text-gray-600 text-sm">Your personal data is encrypted and only you control access.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
