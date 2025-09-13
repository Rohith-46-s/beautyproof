import React, { useState } from 'react';

interface Product {
  id: number;
  name: string;
  brand: string;
  price: string;
  image: string;
  verified: boolean;
  verificationDate: string;
  category: string;
  proofLink: string;
}

const Marketplace: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const products: Product[] = [
    {
      id: 1,
      name: 'Vitamin C Serum',
      brand: 'GlowCorp',
      price: '$29.99',
      image: '🧴',
      verified: true,
      verificationDate: '2024-09-10',
      category: 'Skincare',
      proofLink: '/proof/12345'
    },
    {
      id: 2,
      name: 'Hydrating Foundation',
      brand: 'BeautyLux',
      price: '$45.00',
      image: '💄',
      verified: true,
      verificationDate: '2024-09-12',
      category: 'Makeup',
      proofLink: '/proof/67890'
    },
    {
      id: 3,
      name: 'Anti-Aging Night Cream',
      brand: 'YouthGlow',
      price: '$89.99',
      image: '🧴',
      verified: true,
      verificationDate: '2024-09-08',
      category: 'Skincare',
      proofLink: '/proof/11111'
    },
    {
      id: 4,
      name: 'Volumizing Mascara',
      brand: 'LashPerfect',
      price: '$19.99',
      image: '💄',
      verified: true,
      verificationDate: '2024-09-11',
      category: 'Makeup',
      proofLink: '/proof/22222'
    },
    {
      id: 5,
      name: 'Argan Oil Hair Mask',
      brand: 'HairLux',
      price: '$34.50',
      image: '🧴',
      verified: true,
      verificationDate: '2024-09-09',
      category: 'Hair Care',
      proofLink: '/proof/33333'
    },
    {
      id: 6,
      name: 'Matte Liquid Lipstick',
      brand: 'ColorPop',
      price: '$12.99',
      image: '💋',
      verified: true,
      verificationDate: '2024-09-13',
      category: 'Makeup',
      proofLink: '/proof/44444'
    }
  ];

  const categories = ['All', 'Skincare', 'Makeup', 'Hair Care'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Verified Beauty Marketplace
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Shop with confidence. Every product is verified for authenticity using blockchain technology.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search products or brands..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-beauty-pink-500 focus:border-beauty-pink-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    selectedCategory === category
                      ? 'bg-beauty-pink-500 text-white'
                      : 'bg-beauty-beige-100 text-beauty-beige-800 hover:bg-beauty-pink-100 hover:text-beauty-pink-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="card group hover:scale-105 transition-transform duration-300">
              {/* Product Image */}
              <div className="aspect-square bg-gradient-to-br from-beauty-beige-100 to-beauty-pink-100 rounded-xl mb-4 flex items-center justify-center text-6xl">
                {product.image}
              </div>

              {/* Verification Badge */}
              <div className="flex items-center justify-between mb-3">
                <div className="badge-verified">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified
                </div>
                <span className="text-xs text-gray-500">{product.verificationDate}</span>
              </div>

              {/* Product Info */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                <p className="text-beauty-lavender-600 text-sm mb-2">{product.brand}</p>
                <p className="text-lg font-bold text-beauty-pink-600">{product.price}</p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button className="w-full bg-beauty-pink-500 hover:bg-beauty-pink-600 text-white font-medium py-2 px-4 rounded-full transition-colors duration-300">
                  Buy Now
                </button>
                <button className="w-full border border-beauty-lavender-300 text-beauty-lavender-700 hover:bg-beauty-lavender-50 font-medium py-2 px-4 rounded-full transition-colors duration-300">
                  View Proof
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Stats */}
        <div className="mt-16 bg-gradient-to-br from-beauty-beige-50 to-beauty-lavender-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Marketplace Verification Stats
            </h2>
            <p className="text-gray-600">
              Real-time statistics from our verification network
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-beauty-pink-600 mb-2">2,847</div>
              <div className="text-gray-600">Products Verified</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-beauty-lavender-600 mb-2">156</div>
              <div className="text-gray-600">Verified Brands</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-beauty-beige-600 mb-2">99.2%</div>
              <div className="text-gray-600">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">12,493</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
          </div>
        </div>

        {/* How Verification Works */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            How Product Verification Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-beauty-pink-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-beauty-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Brand Partnership</h3>
              <p className="text-gray-600 text-sm">Verified brands register their products with unique blockchain IDs.</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-beauty-lavender-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-beauty-lavender-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Real-time Verification</h3>
              <p className="text-gray-600 text-sm">Each product is verified against blockchain records instantly.</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-beauty-beige-200 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-beauty-beige-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Immutable Proof</h3>
              <p className="text-gray-600 text-sm">Verification results are stored permanently on the blockchain.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
