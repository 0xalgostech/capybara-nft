import React from 'react';
import { Link } from 'react-router-dom';
import { ScrollText, Wallet } from 'lucide-react';

const CTASection = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-purple-900/90 backdrop-blur-sm"></div>
                <div className="relative py-12 px-6 text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">Ready to Begin Your Cosmic Journey?</h2>
                    <p className="text-gray-300 max-w-2xl mx-auto mb-6">
                        Join the Cosmic Capybaras community today and start your adventure among the stars.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/pro-pass"
                            className="px-6 py-3 rounded-lg text-white font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg flex items-center justify-center gap-2"
                        >
                            <Wallet className="w-5 h-5" />
                            Get a Pro Pass
                        </Link>
                        <Link
                            to="/community"
                            className="px-6 py-3 rounded-lg text-white font-medium border border-white/20 hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                        >
                            <ScrollText className="w-5 h-5" />
                            Join Discord
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CTASection;