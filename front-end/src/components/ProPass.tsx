import React, { useState } from 'react';
import { Sparkles, ExternalLink } from 'lucide-react';
import { PopupNotification } from './PopupNotification';

export const ProPass = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const projects = [
    {
      name: "Pudgy Penguins",
      twitter: "pudgypenguins",
      link: "https://presale.magiceden.us/pay/67eafabd2fb30db52111180f"
    },
    {
      name: "NodeMonkes",
      twitter: "NodeMonkes",
      link: "https://presale.magiceden.us/pay/67eafc242fb30db521111ccb"
    },
    {
      name: "Bored Ape Yacht Club",
      twitter: "BoredApeYC",
      link: "https://presale.magiceden.us/pay/67eafe0844d7a5c906840d97"
    },
    {
      name: "CryptoPunks",
      twitter: "cryptopunksnfts",
      link: "https://presale.magiceden.us/pay/67eafdbd44d7a5c906840bb2"
    },
    {
      name: "Mad Lads",
      twitter: "MadLadsNFT",
      link: "https://presale.magiceden.us/pay/67eafee4adae83a6e0a7561a"
    },
    {
      name: "The Sad Times NFT",
      twitter: "thesadtimesco",
      link: "https://presale.magiceden.us/pay/67eaff48b58a09e269cd39bb"
    },
    {
      name: "Azuki",
      twitter: "Azuki",
      link: "https://presale.magiceden.us/pay/67eaffa202f7bf86e76ffe8c"
    },
    {
      name: "Doodles",
      twitter: "doodles",
      link: "https://presale.magiceden.us/pay/67eaffefca35175e7866eeb5"
    },
    {
      name: "ARC Stellars",
      twitter: "arcthecommunity",
      link: "https://presale.magiceden.us/pay/67eb0096ece3bb17e5218daf"
    },
    {
      name: "Claynosaurz",
      twitter: "Claynosaurz",
      link: "https://presale.magiceden.us/pay/67eb0126aedc8715c1fe2259"
    },
    {
      name: "Mocaverse",
      twitter: "Moca_Network",
      link: "https://presale.magiceden.us/pay/67eb0183e1b0e13c264df016"
    },
    {
      name: "Critters Quest",
      twitter: "CrittersQuest",
      link: "https://presale.magiceden.us/pay/67eb01eeaedc8715c1fe26a3"
    },
    {
      name: "OCH",
      twitter: "onchainheroes",
      link: "https://presale.magiceden.us/pay/67eb026144d7a5c90684242c"
    },
    {
      name: "DeGods",
      twitter: "DeGodsNFT",
      link: "https://presale.magiceden.us/pay/67eb02a7a59b9ab309fe08d0"
    },
    {
      name: "Retardio Cousins",
      twitter: "retardiolove",
      link: "https://presale.magiceden.us/pay/67eb02fbadae83a6e0a76c6a"
    },
    {
      name: "Famous Fox Federation",
      twitter: "FamousFoxFed",
      link: "https://presale.magiceden.us/pay/67eb0347adae83a6e0a76e26"
    },
    {
      name: "Lifinity Flares",
      twitter: "lifinity_io",
      link: "https://presale.magiceden.us/pay/67eb038f02f7bf86e770127e"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12">
      <PopupNotification show={showPopup} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Prolific Pro Pass
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your gateway to exclusive benefits in the Cosmic Capybaras ecosystem
          </p>
        </div>

        {/* Pro Pass Card */}
        <div className="max-w-2xl mx-auto mb-20">
          <div className="relative group">
            {/* Pro Pass Image */}
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-1">
              <div className="w-full h-full rounded-lg relative overflow-hidden">
                <img
                  src="/pro_pass.gif"
                  alt="Pro Pass"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Get Now Button */}
            <a
              href="https://presale.magiceden.us/pay/67eaef9d50a9bff42d3ddd72"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-6 px-8 py-4 rounded-lg text-white font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Get Pro Pass
            </a>

            {/* Referral Text */}
            <p className="text-center mt-4 text-gray-300">
              Refer your friends and earn 10% instantly. See details inside.
            </p>
          </div>
        </div>

        {/* Free Claim Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Free Pro Pass Claims</h2>
            <p className="text-gray-300">
              If you hold any of the following NFTs, click the relevant logo to claim your Pro Pass for free!
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {projects.map((project) => (
              <a
                key={project.twitter}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 hover:border-indigo-500/50 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/0 to-purple-600/0 group-hover:from-indigo-600/10 group-hover:to-purple-600/10 rounded-xl transition-all"></div>
                <div className="h-full flex flex-col items-center justify-center gap-2">
                  <img
                    src={`https://unavatar.io/twitter/${project.twitter}`}
                    alt={project.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="text-center">
                    <p className="text-xs font-medium text-gray-400 group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {project.name}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};