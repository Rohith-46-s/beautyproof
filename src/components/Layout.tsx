import React from 'react';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-beauty-beige-50">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-white border-t border-beauty-beige-200 mt-20">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold text-beauty-pink-600">
                Beauty<span className="text-beauty-lavender-600">Proof</span>
              </span>
              <p className="mt-4 text-gray-600 max-w-md">
                Proving beauty, one product at a time. Your trusted source for verified beauty product authenticity.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Product</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="/how-it-works" className="text-gray-600 hover:text-beauty-pink-600">How It Works</a></li>
                <li><a href="/marketplace" className="text-gray-600 hover:text-beauty-pink-600">Marketplace</a></li>
                <li><a href="/community" className="text-gray-600 hover:text-beauty-pink-600">Community</a></li>
                <li><a href="/progress" className="text-gray-600 hover:text-beauty-pink-600">Progress Tracker</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="/about" className="text-gray-600 hover:text-beauty-pink-600">About</a></li>
                <li><a href="/register" className="text-gray-600 hover:text-beauty-pink-600">Contact</a></li>
                <li><span className="text-gray-600">Privacy Policy</span></li>
                <li><span className="text-gray-600">Terms of Service</span></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 border-t border-beauty-beige-200 pt-8">
            <p className="text-center text-gray-500 text-sm">
              © 2024 BeautyProof. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
