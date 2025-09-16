import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Star, Sparkles, BookOpen, Users, Shield, HelpCircle, FileText, ScrollText } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 bg-opacity-90 backdrop-blur-lg border-t border-indigo-500/20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-indigo-400 tracking-wider uppercase flex items-center gap-2">
              <Rocket className="h-4 w-4" />
              About
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link to="/about" className="text-base text-gray-300 hover:text-indigo-400 flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/about#roadmap" className="text-base text-gray-300 hover:text-indigo-400 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Roadmap
                </Link>
              </li>
              <li>
                <Link to="/lore" className="text-base text-gray-300 hover:text-indigo-400 flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Lore
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-indigo-400 tracking-wider uppercase flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              Resources
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link to="/faq" className="text-base text-gray-300 hover:text-indigo-400 flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  FAQ
                </Link>
              </li>
              <li>
                <a
                  href="https://discord.gg/cosmiccapybaras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-indigo-400 flex items-center gap-2"
                >
                  <Shield className="h-4 w-4" />
                  Support
                </a>
              </li>
              <li>
                <a
                  href="https://docs.google.com/document/d/1UENRJ8GB06NIDqkaB5FxgE2HmPUa2LywCkux9IaQFe8/edit?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-indigo-400 flex items-center gap-2"
                >
                  <FileText className="h-4 w-4" />
                  Litepaper
                </a>
              </li>
              <li>
                <a
                  href="https://docs.google.com/document/d/1-VdmCFI0LOI9E-Ih1UPaJjZ3lPhM6QtSC58VuPdPpbQ/edit?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-indigo-400 flex items-center gap-2"
                >
                  <ScrollText className="h-4 w-4" />
                  Whitepaper
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-indigo-500/20 pt-8">
          <p className="text-base text-gray-400 text-center">
            © 2025 Cosmic Capybaras - A <a href="https://prolificgames.io" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300">ProlificGames.io</a> Adventure. All rights reserved. Exploring the cosmos, one capybara at a time. 🚀✨
          </p>
        </div>
      </div>
    </footer>
  );
};