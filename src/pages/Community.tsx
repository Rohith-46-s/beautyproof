import React, { useState } from 'react';

interface Review {
  id: number;
  author: string;
  avatar: string;
  verified: boolean;
  isInfluencer: boolean;
  followers?: string;
  rating: number;
  reviewText: string;
  productName: string;
  productBrand: string;
  verificationDate: string;
  helpfulVotes: number;
}

const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'influencers' | 'users'>('influencers');

  const influencerReviews: Review[] = [
    {
      id: 1,
      author: 'Sarah Beauty',
      avatar: '👩‍🦰',
      verified: true,
      isInfluencer: true,
      followers: '125K',
      rating: 5,
      reviewText: 'Finally, a way to verify authentic products! I tested this Vitamin C serum and the verification process was seamless. As an influencer, authenticity is crucial for my reputation.',
      productName: 'Vitamin C Brightening Serum',
      productBrand: 'GlowCorp',
      verificationDate: '2024-09-12',
      helpfulVotes: 1247
    },
    {
      id: 2,
      author: 'Alex Skincare',
      avatar: '👨‍💼',
      verified: true,
      isInfluencer: true,
      followers: '89K',
      rating: 5,
      reviewText: 'BeautyProof is a game-changer! I can confidently recommend products to my followers knowing they are verified. The blockchain proof gives me peace of mind.',
      productName: 'Hydrating Night Cream',
      productBrand: 'LuxeSkin',
      verificationDate: '2024-09-10',
      helpfulVotes: 892
    },
    {
      id: 3,
      author: 'Mia Glam',
      avatar: '👸',
      verified: true,
      isInfluencer: true,
      followers: '234K',
      rating: 4,
      reviewText: 'Love how easy it is to verify products before reviewing them. The QR code scanning works perfectly and gives instant results.',
      productName: 'Matte Foundation',
      productBrand: 'PerfectBase',
      verificationDate: '2024-09-11',
      helpfulVotes: 2103
    }
  ];

  const userReviews: Review[] = [
    {
      id: 4,
      author: 'Jessica M.',
      avatar: '👩',
      verified: true,
      isInfluencer: false,
      rating: 5,
      reviewText: 'I was skeptical about buying beauty products online, but BeautyProof changed everything. Now I can verify before I buy!',
      productName: 'Retinol Serum',
      productBrand: 'YouthGlow',
      verificationDate: '2024-09-13',
      helpfulVotes: 45
    },
    {
      id: 5,
      author: 'David L.',
      avatar: '👨',
      verified: true,
      isInfluencer: false,
      rating: 5,
      reviewText: 'Bought a supposedly "authentic" product that turned out to be fake. BeautyProof would have saved me the trouble. Great service!',
      productName: 'Hair Growth Oil',
      productBrand: 'NaturalLocks',
      verificationDate: '2024-09-09',
      helpfulVotes: 67
    },
    {
      id: 6,
      author: 'Emma R.',
      avatar: '👩‍🦱',
      verified: true,
      isInfluencer: false,
      rating: 4,
      reviewText: 'The verification process is so quick and easy. I love the timestamp proof feature - gives me confidence in my purchases.',
      productName: 'Anti-Aging Cream',
      productBrand: 'TimelessBeauty',
      verificationDate: '2024-09-08',
      helpfulVotes: 23
    },
    {
      id: 7,
      author: 'Carlos M.',
      avatar: '👨‍🦲',
      verified: true,
      isInfluencer: false,
      rating: 5,
      reviewText: 'As someone who buys skincare for sensitive skin, knowing products are authentic is crucial. BeautyProof delivers on this promise.',
      productName: 'Gentle Cleanser',
      productBrand: 'SensitiveCare',
      verificationDate: '2024-09-07',
      helpfulVotes: 34
    }
  ];

  const currentReviews = activeTab === 'influencers' ? influencerReviews : userReviews;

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
            Community Reviews
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what verified influencers and users are saying about their authentic beauty products.
          </p>
        </div>

        {/* Stats Section */}
        <div className="mb-12 bg-gradient-to-r from-beauty-pink-50 via-beauty-beige-50 to-beauty-lavender-50 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-beauty-pink-600 mb-2">2,847</div>
              <div className="text-gray-600">Verified Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-beauty-lavender-600 mb-2">156</div>
              <div className="text-gray-600">Verified Influencers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-beauty-beige-600 mb-2">4.8</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">98.2%</div>
              <div className="text-gray-600">Trust Score</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-beauty-beige-100 rounded-full p-1">
            <button
              onClick={() => setActiveTab('influencers')}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeTab === 'influencers'
                  ? 'bg-beauty-pink-500 text-white'
                  : 'text-beauty-beige-800 hover:text-beauty-pink-600'
              }`}
            >
              Influencer Reviews
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeTab === 'users'
                  ? 'bg-beauty-pink-500 text-white'
                  : 'text-beauty-beige-800 hover:text-beauty-pink-600'
              }`}
            >
              User Testimonials
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {currentReviews.map((review) => (
            <div key={review.id} className="card">
              {/* Review Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-beauty-pink-100 to-beauty-lavender-100 rounded-full flex items-center justify-center text-xl mr-4">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="flex items-center">
                      <h3 className="font-semibold text-gray-900">{review.author}</h3>
                      {review.verified && (
                        <div className="ml-2 badge-verified">
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Verified
                        </div>
                      )}
                    </div>
                    {review.isInfluencer && (
                      <p className="text-sm text-beauty-lavender-600">
                        {review.followers} followers
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center">
                  {renderStars(review.rating)}
                </div>
              </div>

              {/* Review Content */}
              <p className="text-gray-700 mb-4 leading-relaxed">
                {review.reviewText}
              </p>

              {/* Product Info */}
              <div className="bg-beauty-beige-50 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-900 mb-1">{review.productName}</h4>
                <p className="text-beauty-lavender-600 text-sm">{review.productBrand}</p>
              </div>

              {/* Review Footer */}
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Verified: {review.verificationDate}</span>
                <div className="flex items-center">
                  <button className="flex items-center hover:text-beauty-pink-600 transition-colors duration-300">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    {review.helpfulVotes} helpful
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join Community CTA */}
        <div className="mt-16 bg-gradient-to-br from-beauty-pink-500 to-beauty-lavender-500 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl mb-8 opacity-90">
            Share your verified product experiences and help others make informed decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-beauty-pink-600 hover:bg-beauty-pink-50 font-medium py-3 px-8 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl">
              Leave a Review
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-beauty-pink-600 font-medium py-3 px-8 rounded-full transition-colors duration-300">
              Become a Verified Influencer
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Why Trust Our Community Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-beauty-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Verified Products Only</h3>
              <p className="text-gray-600 text-sm">All reviews are for blockchain-verified authentic products.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-beauty-lavender-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-lavender-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Verified Reviewers</h3>
              <p className="text-gray-600 text-sm">All reviewers go through our verification process.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-beauty-beige-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-beauty-beige-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Timestamped Proof</h3>
              <p className="text-gray-600 text-sm">Every review includes verification timestamps for transparency.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
