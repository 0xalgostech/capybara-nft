import React from 'react';
import { FileText, Book, HelpCircle, Download } from 'lucide-react';

export const Resources = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Resources</h1>
          <p className="text-gray-300">Everything you need to know about Cosmic Capybaras</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 rounded-lg p-6">
            <FileText className="w-8 h-8 text-indigo-400 mb-4" />
            <h2 className="text-xl font-semibold mb-3">Documentation</h2>
            <p className="text-gray-300 mb-4">
              Comprehensive guides and documentation about the Cosmic Capybaras ecosystem.
            </p>
            <a href="#docs" className="text-indigo-400 hover:text-indigo-300">View Documentation →</a>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <Book className="w-8 h-8 text-indigo-400 mb-4" />
            <h2 className="text-xl font-semibold mb-3">Tutorials</h2>
            <p className="text-gray-300 mb-4">
              Step-by-step tutorials for getting started with Cosmic Capybaras.
            </p>
            <a href="#tutorials" className="text-indigo-400 hover:text-indigo-300">View Tutorials →</a>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <HelpCircle className="w-8 h-8 text-indigo-400 mb-4" />
            <h2 className="text-xl font-semibold mb-3">FAQ</h2>
            <p className="text-gray-300 mb-4">
              Answers to frequently asked questions about our project.
            </p>
            <a href="#faq" className="text-indigo-400 hover:text-indigo-300">View FAQ →</a>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <Download className="w-8 h-8 text-indigo-400 mb-4" />
            <h2 className="text-xl font-semibold mb-3">Downloads</h2>
            <p className="text-gray-300 mb-4">
              Download brand assets, wallpapers, and other resources.
            </p>
            <a href="#downloads" className="text-indigo-400 hover:text-indigo-300">View Downloads →</a>
          </div>
        </div>

        <div className="mt-12 bg-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-6">Latest Updates</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-700 pb-4">
              <h3 className="text-lg font-semibold text-indigo-400">New Documentation Released</h3>
              <p className="text-gray-300 mt-2">Updated guides for clan selection and NFT minting process.</p>
              <p className="text-gray-400 mt-1">Posted 2 days ago</p>
            </div>
            <div className="border-b border-gray-700 pb-4">
              <h3 className="text-lg font-semibold text-indigo-400">Tutorial Series: Getting Started</h3>
              <p className="text-gray-300 mt-2">New video series for beginners now available.</p>
              <p className="text-gray-400 mt-1">Posted 5 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};