import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, Wallet, Star, Shield, Coins, Users, Sparkles, ScrollText, Menu, Compass, Zap, Flame, Globe, Rocket } from 'lucide-react';

export const FAQ = () => {
  const categories = [
    {
      name: "General Overview",
      icon: Compass,
      color: "indigo",
      questions: [
        {
          q: "What is Cosmic Capybaras?",
          a: "Cosmic Capybaras is a standalone NFT ecosystem on Solana that fuses epic lore with advanced blockchain mechanics. Our project features a fixed supply of 6,666 Parent NFTs (split between Cosmic Capybaras and Voidbeasts), each capable of breeding up to 13 times to produce Child NFTs. The ecosystem is built on the innovative concept of Token Bound Assets (TBAs), turning each NFT into an interactive digital asset with utility beyond static art."
        },
        {
          q: "What are Token Bound Assets (TBAs) in Cosmic Capybaras?",
          a: "Token Bound Assets (TBAs) represent a transformative approach to digital collectibles. In Cosmic Capybaras:\n\nDynamic Digital Wallets: Each Parent NFT is a TBA that holds and generates $CRAYS tokens through a bonding curve—acting as an interactive wallet.\nActive Utility: TBAs are not inert; they power features such as breeding, staking, and minting enhancements.\nEcosystem Backbone: TBAs enable our system's unique mechanics—such as the Sacred Waters and Blessing NFTs—so that every NFT actively contributes to a shared, dynamic economy."
        }
      ]
    },
    {
      name: "Minting & Parent NFTs",
      icon: Star,
      color: "purple",
      questions: [
        {
          q: "What are Parent NFTs?",
          a: "Parent NFTs are the core Cosmic Capybaras and Voidbeasts. There are exactly 6,666 Parent NFTs available for minting at 1 SOL each. They serve as the primary TBAs within our ecosystem, with a bonding curve that awards early minters more $CRAYS tokens and guarantees a minimum amount for later minters."
        },
        {
          q: "How does the bonding curve work?",
          a: "Our bonding curve is linear and designed to reward early participation. It allocates $CRAYS tokens to each Parent NFT mint such that the first minter receives 3 times the tokens of the last. This mechanism ensures a 3:1 ratio—early minters get higher yields while maintaining overall scarcity among the 6,666 mints."
        },
        {
          q: "What's the difference between Cosmic Capybaras and Voidbeasts?",
          a: "Cosmic Capybaras and Voidbeasts represent two sides of the same cosmic coin. Capybaras harness creative energy and light, while Voidbeasts manipulate the shadows and void between realities. Each has its own unique aesthetic, clan structure, and gameplay mechanics, but they share the same underlying technology and $CRAYS token economy."
        }
      ]
    },
    {
      name: "Sacred Waters & Blessing NFTs",
      icon: Sparkles,
      color: "amber",
      questions: [
        {
          q: "What are the Sacred Waters?",
          a: "The Sacred Waters are the mystical source of creation in the Cosmic Capybaras universe. They're depicted as an enchanted pool where the ancient magic of our lore resides. In this section, users choose their path—either mint a Parent NFT or, if they hold a PRO Pass, burn the pass to mint a Blessing NFT."
        },
        {
          q: "What are Blessing NFTs?",
          a: "Blessing NFTs are bonus assets that provide additional utility. They can:\n\n• Increase the bonded $CRAYS token allocation on a Parent mint (with fixed bonuses of 10%, 20%, 30%, 40%, 50%, 75%, or 100%).\n• Reduce breeding time for Child NFT mints.\n• In rare cases, grant a Free Cosmic Capybara or Voidbeast Mint.\n\nThese Blessing NFTs are minted when a PRO Pass is burned via the Sacred Waters interface and can be applied immediately or held and traded on secondary markets."
        }
      ]
    },
    {
      name: "PRO Pass Details",
      icon: Menu,
      color: "emerald",
      questions: [
        {
          q: "What is a PRO Pass?",
          a: "A PRO Pass is a premium asset that guarantees whitelist access for future Cosmic Capybaras NFT mints and exclusive access to the Sacred Waters. PRO Pass holders can burn a pass to mint a Blessing NFT, unlocking bonuses that enhance mint allocations or reduce breeding times."
        }
      ]
    },
    {
      name: "Breeding & Staking",
      icon: Users,
      color: "pink",
      questions: [
        {
          q: "How does breeding work in the Cosmic Capybaras ecosystem?",
          a: "Breeding occurs when you stake one male and one female Parent NFT together, allowing you to mint a Child NFT. Each Parent NFT can be used for up to 13 breeding attempts. If you apply a Blessing during the breeding process, it reduces the incubation time required to produce a Child NFT."
        },
        {
          q: "Can Cosmic Capybaras and Voidbeasts breed with each other?",
          a: "No, Cosmic Capybaras can only breed with other Cosmic Capybaras, and Voidbeasts can only breed with other Voidbeasts. This maintains the distinct lineages and characteristics of each species within the ecosystem."
        }
      ]
    },
    {
      name: "Tokenomics",
      icon: Coins,
      color: "blue",
      questions: [
        {
          q: "What are Cosmic Rays ($CRAYS), and how are they used?",
          a: "$CRAYS are the native token of the Cosmic Capybaras ecosystem with a maximum supply of 10 billion tokens. Both Cosmic Capybaras and Voidbeasts use $CRAYS for all ecosystem activities. The allocation is as follows:\n\n• 50% for Minting\n• 20% for Staking, Breeding, and Gameplay Rewards\n• 10% for DEX Listings\n• 10% for Partnerships, Marketing, and Exchange Listings\n• 10% for the Team (locked for one year)\n\nThe bonding curve governs how $CRAYS are distributed to Parent NFTs during minting."
        }
      ]
    }
  ];

  const [openQuestions, setOpenQuestions] = useState<{ [key: string]: boolean }>({});
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [animatingCategory, setAnimatingCategory] = useState<boolean>(false);
  const [showFloatingNav, setShowFloatingNav] = useState<boolean>(false);
  const [highlightedQuestion, setHighlightedQuestion] = useState<string | null>(null);
  const [particles, setParticles] = useState<{ x: number, y: number, size: number, color: string, speed: number }[]>([]);
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const questionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Initialize category refs
  useEffect(() => {
    categoryRefs.current = categoryRefs.current.slice(0, categories.length);
  }, [categories.length]);

  // Scroll handling for floating navigation
  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingNav(window.scrollY > 300);

      // Determine active category based on scroll position
      const categoryPositions = categoryRefs.current.map(ref =>
        ref ? ref.getBoundingClientRect().top : 0
      );

      const activeIndex = categoryPositions.findIndex(
        position => position > 0 && position < 300
      );

      if (activeIndex !== -1 && activeIndex !== activeCategory) {
        setActiveCategory(activeIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory]);

  // Create particles for animation
  useEffect(() => {
    const colors = ['#818cf8', '#a78bfa', '#f472b6', '#fb923c', '#22d3ee'];
    const newParticles = Array.from({ length: 50 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 1 + 0.5
    }));

    setParticles(newParticles);

    const moveParticles = () => {
      setParticles(prev =>
        prev.map(particle => ({
          ...particle,
          y: particle.y - particle.speed,
          x: particle.x + Math.sin(particle.y * 0.05) * 0.5,
          // Reset particles that go off screen
          ...(particle.y < -10 ? {
            y: window.innerHeight + 10,
            x: Math.random() * window.innerWidth
          } : {})
        }))
      );
    };

    const intervalId = setInterval(moveParticles, 50);
    return () => clearInterval(intervalId);
  }, []);

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;

    // Create explosion effect
    if (!openQuestions[key]) {
      const questionElement = questionRefs.current[key];
      if (questionElement) {
        const rect = questionElement.getBoundingClientRect();
        createExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    }

    setOpenQuestions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));

    // Highlight the question briefly
    setHighlightedQuestion(key);
    setTimeout(() => setHighlightedQuestion(null), 1000);
  };

  const scrollToCategory = (index: number) => {
    setAnimatingCategory(true);
    setTimeout(() => setAnimatingCategory(false), 500);

    const categoryElement = categoryRefs.current[index];
    if (categoryElement) {
      categoryElement.scrollIntoView({ behavior: 'smooth' });
      setActiveCategory(index);
    }
  };

  const createExplosion = (x: number, y: number) => {
    // This function would create a visual explosion effect
    // For simplicity, we'll just add a class to the body that triggers a CSS animation
    document.body.classList.add('question-explosion');
    setTimeout(() => document.body.classList.remove('question-explosion'), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12 relative overflow-hidden">
      {/* Floating particles background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map((particle, index) => (
          <div
            key={index}
            className="absolute rounded-full opacity-30"
            style={{
              left: `${particle.x}px`,
              top: `${particle.y}px`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
            }}
          />
        ))}
      </div>

      {/* Floating Navigation */}
      <div className={`fixed right-4 top-1/2 transform -translate-y-1/2 z-30 transition-opacity duration-500 ${showFloatingNav ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="bg-gray-900/80 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-2">
          <div className="space-y-3">
            {categories.map((category, index) => {
              const Icon = category.icon;
              const isActive = activeCategory === index;
              return (
                <button
                  key={category.name}
                  onClick={() => scrollToCategory(index)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${isActive
                      ? `bg-${category.color}-900/80 border border-${category.color}-400`
                      : 'bg-gray-800/50 hover:bg-gray-700/50'
                    }`}
                  title={category.name}
                >
                  <Icon className={`w-5 h-5 ${isActive ? `text-${category.color}-400` : 'text-gray-400'}`} />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-900/30 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-purple-900/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-1/2 right-1/4 w-56 h-56 bg-blue-900/20 rounded-full blur-3xl -z-10"></div>

          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-lg animate-pulse">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Find answers to common questions about Cosmic Capybaras, from getting started to technical details.
          </p>
        </div>

        {/* Quick Links - Interactive Carousel */}
        <div className="mb-16 overflow-hidden">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-gray-900 to-transparent z-10"></div>

            <div className={`flex space-x-4 py-4 px-6 overflow-x-auto scrollbar-hide transition-transform duration-500 ${animatingCategory ? 'scale-95' : 'scale-100'}`}>
              {categories.map((category, index) => {
                const Icon = category.icon;
                const isActive = activeCategory === index;
                return (
                  <button
                    key={category.name}
                    onClick={() => scrollToCategory(index)}
                    className={`flex-shrink-0 group relative ${isActive
                        ? `bg-${category.color}-900/30 border-${category.color}-500`
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                      } backdrop-blur-sm border rounded-lg p-4 w-48 h-32 transition-all duration-300 transform ${isActive ? 'scale-105 shadow-lg shadow-indigo-500/20' : 'scale-100'
                      }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20 rounded-lg"></div>
                    <div className="relative h-full flex flex-col items-center justify-center">
                      <Icon className={`w-8 h-8 mb-3 ${isActive ? `text-${category.color}-400` : 'text-gray-400'} group-hover:scale-110 transition-transform`} />
                      <span className={`text-sm font-medium ${isActive ? `text-${category.color}-300` : 'text-gray-300'} text-center`}>{category.name}</span>

                      {/* Animated indicator for active category */}
                      {isActive && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-12 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-24">
          {categories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <div
                key={category.name}
                id={category.name.toLowerCase().replace(/\s+/g, '-')}
                className="scroll-mt-20"
                ref={el => categoryRefs.current[categoryIndex] = el}
              >
                <div className="relative">
                  {/* Background glow effect */}
                  <div className={`absolute -top-10 -left-10 w-64 h-64 bg-${category.color}-900/20 rounded-full blur-3xl -z-10`}></div>
                  <div className={`absolute -bottom-10 -right-10 w-64 h-64 bg-${category.color}-900/10 rounded-full blur-3xl -z-10`}></div>

                  {/* Category header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-16 h-16 rounded-full bg-${category.color}-900/30 border-2 border-${category.color}-500/50 flex items-center justify-center relative shadow-lg shadow-${category.color}-900/20`}>
                      <Icon className={`w-8 h-8 text-${category.color}-400`} />
                      <div className={`absolute inset-0 rounded-full border-2 border-${category.color}-400/30 animate-ping`}></div>
                    </div>
                    <div>
                      <h2 className={`text-3xl font-bold text-${category.color}-400 drop-shadow-md`}>{category.name}</h2>
                      <div className={`h-1 w-20 bg-gradient-to-r from-${category.color}-500 to-transparent rounded-full mt-2`}></div>
                    </div>
                  </div>

                  {/* Questions */}
                  <div className="space-y-6">
                    {category.questions.map((item, questionIndex) => {
                      const key = `${categoryIndex}-${questionIndex}`;
                      const isOpen = openQuestions[key];
                      const isHighlighted = highlightedQuestion === key;

                      return (
                        <div
                          key={questionIndex}
                          ref={el => questionRefs.current[key] = el}
                          className={`bg-white/5 backdrop-blur-sm border rounded-lg overflow-hidden transition-all duration-500 ${isOpen ? 'shadow-lg shadow-indigo-500/10' : ''
                            } ${isHighlighted ? `border-${category.color}-500 shadow-${category.color}-500/30` : 'border-white/10'
                            }`}
                        >
                          <button
                            className="w-full px-6 py-5 text-left flex items-center justify-between group"
                            onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                          >
                            <span className={`font-medium text-lg ${isOpen ? `text-${category.color}-300` : 'text-gray-200'} group-hover:text-${category.color}-300 transition-colors`}>
                              {item.q}
                            </span>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? `bg-${category.color}-900 text-${category.color}-400` : 'bg-gray-800 text-gray-400'
                              } group-hover:bg-${category.color}-900 group-hover:text-${category.color}-400`}>
                              {isOpen ? (
                                <ChevronUp className="w-5 h-5" />
                              ) : (
                                <ChevronDown className="w-5 h-5" />
                              )}
                            </div>
                          </button>

                          {/* Answer with animation */}
                          <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                              }`}
                          >
                            <div className={`px-6 pb-6 text-gray-300 whitespace-pre-line border-t border-${category.color}-500/20 pt-4`}>
                              {item.a.split('\n\n').map((paragraph, i) => (
                                <p key={i} className="mb-4 last:mb-0">
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions - Interactive Section */}
        <div className="mt-32 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-purple-900/20 to-pink-900/30 rounded-3xl blur-xl -z-10"></div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-10 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
              <div className="absolute top-10 left-10 w-32 h-32 bg-indigo-500/10 rounded-full animate-pulse"></div>
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/10 rounded-full animate-pulse delay-700"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/5 rounded-full animate-pulse delay-1000"></div>
            </div>

            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 mb-6 shadow-lg shadow-indigo-500/30">
                <Rocket className="w-10 h-10 text-white" />
              </div>

              <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Still Have Questions?
              </h2>

              <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg">
                Can't find the answer you're looking for? Join our community for real-time support and discussions.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a
                  href="https://discord.gg/cosmiccapybaras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 rounded-lg text-white font-medium overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:from-indigo-500 group-hover:to-purple-500 transition-all"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-30">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
                  </div>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
                  <div className="relative flex items-center justify-center gap-2 z-10">
                    <Users className="w-5 h-5" />
                    <span>Join Discord</span>
                  </div>
                </a>

                <a
                  href="#contact"
                  className="group relative px-8 py-4 rounded-lg text-white font-medium overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gray-800 group-hover:bg-gray-700 transition-all"></div>
                  <div className="absolute inset-0 border border-white/20 rounded-lg"></div>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  <div className="relative flex items-center justify-center gap-2 z-10">
                    <ScrollText className="w-5 h-5" />
                    <span>Contact Support</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add CSS for animations */}
      <style>{`
        @keyframes question-explosion {
          0% { background-color: rgba(79, 70, 229, 0); }
          50% { background-color: rgba(79, 70, 229, 0.1); }
          100% { background-color: rgba(79, 70, 229, 0); }
        }
        
        .question-explosion {
          animation: question-explosion 0.5s ease-out;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};