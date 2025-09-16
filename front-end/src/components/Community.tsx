import React from 'react';
import { Disc as Discord, MessageSquare, Send } from 'lucide-react';

export const Community = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Join Our Community</h1>
          <p className="text-gray-300">Connect with fellow Cosmic Capybaras across the galaxy</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <a href="https://discord.gg/cosmiccapybaras" target="_blank" rel="noopener noreferrer" className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-700 transition-colors">
            <Discord className="w-12 h-12 mx-auto mb-4 text-indigo-400" />
            <h2 className="text-xl font-semibold mb-2">Discord</h2>
            <p className="text-gray-300">Join our active Discord community</p>
          </a>

          <a href="https://x.com/CosmicCapybaras" target="_blank" rel="noopener noreferrer" className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-700 transition-colors">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 text-indigo-400" />
            <h2 className="text-xl font-semibold mb-2">X</h2>
            <p className="text-gray-300">Follow us for the latest updates</p>
          </a>

          <a href="https://t.me/CosmicCapybaras" target="_blank" rel="noopener noreferrer" className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-700 transition-colors">
            <Send className="w-12 h-12 mx-auto mb-4 text-indigo-400" />
            <h2 className="text-xl font-semibold mb-2">Telegram</h2>
            <p className="text-gray-300">Join our Telegram channel</p>
          </a>
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center">Upcoming Events</h2>
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-6">
              <p className="text-gray-400 text-center">Stay tuned for upcoming community events!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};