import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Star, Sparkles, Compass, Globe, Users, ScrollText, ArrowRight, Coins, Wallet } from 'lucide-react';
import { PopupNotification } from './PopupNotification';

export const Home = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <div className="relative">
      <PopupNotification show={showPopup} />

      {/* Hero Section */}
      <div className="relative pt-20 pb-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center pt-20">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Welcome to the
              </span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mt-2">
                Cosmic Capybaras
              </span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-300">
              Join the adventure in a universe where Cosmic Capybaras and VoidBeasts roam the cosmos. Discover twenty unique clans, forge alliances, and become part of an extraordinary community.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/pro-pass"
                className="px-8 py-4 rounded-lg text-white font-medium bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/50 flex items-center justify-center gap-2"
              >
                <Wallet className="w-5 h-5" />
                Get a Pro Pass
              </Link>
              <Link
                to="/community"
                className="px-8 py-4 rounded-lg text-white font-medium bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 transition-all shadow-lg shadow-pink-500/25 hover:shadow-pink-500/50 flex items-center justify-center gap-2"
              >
                <Users className="w-5 h-5" />
                Join Community
              </Link>
            </div>

            {/* GIF Section */}
            <div className="mt-8 mb-0 flex justify-center">
              <div className="relative w-[478px] h-[735px] bg-gray-900 rounded-lg overflow-hidden">
                <img
                  src="/fastshuffle.gif"
                  alt="Cosmic Capybara"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            Token-Bound Assets (TBAs): Next-Gen NFTs
          </h2>
          <p className="mt-4 text-gray-300">
            Built on Token-Bound Assets, each Cosmic Capybara doubles as a digital wallet holding Cosmic Rays ($CRAYS) tokens—cosmic energy fueling the ecosystem:
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Lore Card */}
          <Link to="/lore" className="bg-gray-900/50 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6 hover:border-indigo-500/40 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-indigo-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ScrollText className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-indigo-400 mb-2">Epic Saga</h3>
            <p className="text-gray-300">Discover the rich history and mythology of the Cosmic Capybaras universe.</p>
            <div className="mt-4 flex items-center gap-2 text-indigo-400 group-hover:text-indigo-300 transition-colors">
              Learn More <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Clans Card */}
          <Link to="/clans" className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-purple-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-purple-400 mb-2">The Twenty Clans</h3>
            <p className="text-gray-300">Join one of twenty unique clans, each with their own abilities and traditions.</p>
            <div className="mt-4 flex items-center gap-2 text-purple-400 group-hover:text-purple-300 transition-colors">
              Learn More <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Community Card */}
          <Link to="/community" className="bg-gray-900/50 backdrop-blur-sm border border-pink-500/20 rounded-xl p-6 hover:border-pink-500/40 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-pink-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6 text-pink-400" />
            </div>
            <h3 className="text-xl font-semibold text-pink-400 mb-2">Join the Community</h3>
            <p className="text-gray-300">Connect with fellow explorers through Discord, X, and community events.</p>
            <div className="mt-4 flex items-center gap-2 text-pink-400 group-hover:text-pink-300 transition-colors">
              Learn More <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1539721972319-f9e2d65b9766')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-purple-900/90 backdrop-blur-sm"></div>
          <div className="relative py-16 px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Begin Your Cosmic Journey?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Join the Cosmic Capybaras community today and start your adventure among the stars.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/pro-pass"
                className="px-8 py-4 rounded-lg text-white font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 flex items-center justify-center gap-2"
              >
                <Wallet className="w-5 h-5" />
                Get a Pro Pass
              </Link>
              <Link
                to="/community"
                className="px-8 py-4 rounded-lg text-white font-medium border border-white/20 hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <ScrollText className="w-5 h-5" />
                Join Discord
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};