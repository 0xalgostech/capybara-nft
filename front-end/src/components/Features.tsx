// Features.jsx - Split component for lazy loading
import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ScrollText, ArrowRight, Users } from 'lucide-react';

const Features = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                    Token-Bound Assets (TBAs): Next-Gen NFTs
                </h2>
                <p className="mt-3 text-gray-300">
                    Built on Token-Bound Assets, each Cosmic Capybara doubles as a digital wallet holding Cosmic Rays tokens—cosmic energy fueling the ecosystem:
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
    );
};




export default Features