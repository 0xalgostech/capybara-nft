import React, { useState } from 'react';
import { Wallet, Coins, Image, Shield, Star, Sparkles, Zap, ArrowRight, GitBranch, ScrollText } from 'lucide-react';
import { PopupNotification } from './PopupNotification';

export const About = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const mintingPhases = [
    {
      phase: "Q1 2025 – Foundation & Initial Rollout",
      icon: Shield,
      color: "indigo",
      details: [
        "PRO Pass Distribution & Website Development",
        "Sacred Waters System Launch",
        "Parent NFT Mint (6,666 total at 1 SOL each)",
        "Blessing NFT Integration via PRO Pass",
        "PFP Creator Tool Launch",
        "Initial Staking Interface",
        "Strategic Partnership Development"
      ]
    },
    {
      phase: "Q2 2025 – Breeding & Child NFT Rollout",
      icon: GitBranch,
      color: "purple",
      details: [
        "Launch Breeding System (13 attempts per Parent)",
        "Implement Blessing NFT Breeding Bonuses",
        "Child NFT Minting Integration",
        "Enhanced Staking Dashboard"
      ]
    },
    {
      phase: "Q3 2025 – Official Game Launch",
      icon: Star,
      color: "amber",
      details: [
        "Launch Cosmic Capybara Game",
        "Implement Token Bound Asset Mini-Games",
        "Community Tournaments & Leaderboards",
        "Additional Staking Options",
        "Marketplace Integration for Blessings"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12">
      <PopupNotification show={showPopup} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Cosmic Capybaras NFT
          </h1>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            A revolutionary NFT collection where each Capybara and Voidbeast evolves through cosmic adventures, clan allegiances, and community achievements.
          </p>
        </div>

        {/* Video Section */}
        <div className="mb-16 flex justify-center">
          <div className="relative w-[560px] h-[315px] bg-gray-900 rounded-lg overflow-hidden">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube-nocookie.com/embed/FHV1sfIqkkc"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Overview Section */}
        <div className="mb-24">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-semibold mb-6 text-center text-indigo-400">Overview</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Cosmic Capybaras and Voidbeasts are born from the mystical Sacred Waters during the Great Convergence. Our ecosystem is built on a fixed supply of 6,666 unique Parent NFTs, each with up to 13 breeding opportunities to produce Child NFTs. Early minters enjoy higher token allocations according to our bonding curve. Additionally, PRO Pass holders gain exclusive access to the Sacred Waters—where burning a PRO Pass mints a Blessing NFT that boosts your token yield or reduces breeding time, or possibly gives you a free Parent TBA NFT mint. Choose your path and harness the ancient magic that has given rise to a living myth and embark on an epic journey.
              </p>

              {/* Mint Totals Display */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-900/50 rounded-lg p-6 border border-indigo-500/20">
                  <h3 className="text-lg font-medium text-indigo-400 mb-2">Parent NFTs Minted</h3>
                  <div className="text-3xl font-bold text-white">X / 6,666</div>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-6 border border-purple-500/20">
                  <h3 className="text-lg font-medium text-purple-400 mb-2">Blessing NFTs Minted</h3>
                  <div className="text-3xl font-bold text-white">Y / 16,666</div>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="https://presale.magiceden.us/pay/67eaef9d50a9bff42d3ddd72"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-indigo-900/20 rounded-lg p-4 border border-indigo-500/20 text-center hover:bg-indigo-900/30 transition-colors block"
                >
                  <p className="text-lg font-medium text-indigo-400">Pro Pass Mint Cost: 0.1 SOL</p>
                </a>

                <button
                  onClick={handleComingSoon}
                  className="w-full bg-indigo-900/20 rounded-lg p-4 border border-indigo-500/20 text-center hover:bg-indigo-900/30 transition-colors"
                >
                  <p className="text-lg font-medium text-indigo-400">Parent Mint Cost: 1 SOL</p>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap Section */}
        <div className="mb-24">
          <h2 className="text-2xl font-semibold mb-8 text-center text-amber-400">Project Roadmap</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-amber-500"></div>
            <div className="space-y-12">
              {mintingPhases.map((phase) => (
                <div key={phase.phase} className="relative">
                  <div className="flex items-center justify-center mb-8">
                    <div className={`w-12 h-12 rounded-full bg-${phase.color}-900 border-2 border-${phase.color}-400 flex items-center justify-center relative z-10`}>
                      <phase.icon className={`w-6 h-6 text-${phase.color}-400`} />
                    </div>
                  </div>
                  <div className={`bg-gray-800/50 rounded-xl p-6 border border-${phase.color}-500/20 max-w-3xl mx-auto`}>
                    <h3 className={`text-xl font-semibold mb-4 text-${phase.color}-400`}>{phase.phase}</h3>
                    <ul className="grid grid-cols-1 gap-3">
                      {phase.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2 text-gray-300">
                          <Star className={`w-4 h-4 text-${phase.color}-400`} />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-6 text-indigo-400">Join the Cosmic Journey</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of this revolutionary NFT project where your Cosmic Capybara or Voidbeast evolves and grows with your journey through the cosmos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleComingSoon}
              className="px-8 py-4 rounded-lg text-white font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 flex items-center justify-center gap-2"
            >
              <Wallet className="w-5 h-5" />
              Connect Wallet
            </button>
            <a
              href="https://docs.google.com/document/d/1-VdmCFI0LOI9E-Ih1UPaJjZ3lPhM6QtSC58VuPdPpbQ/edit?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg text-white font-medium border border-white/20 hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <ScrollText className="w-5 h-5" />
              View Whitepaper
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};