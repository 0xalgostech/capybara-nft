import React, { useState, useEffect } from 'react';
import { Shield, Star, Sparkles, Compass, Globe, Users, ScrollText, Moon, Sun, Zap, Flame } from 'lucide-react';
import { PopupNotification } from './PopupNotification';

export const Lore = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);

      // Get all section elements
      const sections = document.querySelectorAll('.lore-section');

      // Find which section is currently in view
      let current = 0;
      sections.forEach((section, index) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight / 2) {
          current = index;
        }
      });

      setActiveSection(current);

      // Clear the scrolling state after a delay
      clearTimeout(window.scrollTimeout);
      window.scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 100) as unknown as number;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const sections = document.querySelectorAll('.lore-section');
    if (sections[index]) {
      sections[index].scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sections = [
    {
      id: "genesis",
      title: "I. THE PRIMORDIAL GENESIS",
      icon: Shield,
      color: "indigo",
      gradient: "from-indigo-900 to-blue-900"
    },
    {
      id: "convergence",
      title: "II. THE GREAT CONVERGENCE",
      icon: Sparkles,
      color: "purple",
      gradient: "from-purple-900 to-violet-900"
    },
    {
      id: "evolution",
      title: "III. THE RISE AND EVOLUTION OF LIFE",
      icon: Star,
      color: "amber",
      gradient: "from-amber-900 to-orange-900"
    },
    {
      id: "realms",
      title: "IV. THE FIVE REALMS",
      icon: Globe,
      color: "indigo",
      gradient: "from-indigo-900 to-blue-900"
    },
    {
      id: "rituals",
      title: "V. THE SACRED RITUALS",
      icon: Sparkles,
      color: "purple",
      gradient: "from-purple-900 to-violet-900"
    },
    {
      id: "struggle",
      title: "VI. THE ETERNAL STRUGGLE",
      icon: Shield,
      color: "red",
      gradient: "from-red-900 to-rose-900"
    },
    {
      id: "future",
      title: "VII. THE UNFOLDING FUTURE",
      icon: Compass,
      color: "blue",
      gradient: "from-blue-900 to-cyan-900"
    },
    {
      id: "conclusion",
      title: "VIII. CONCLUSION",
      icon: Sparkles,
      color: "amber",
      gradient: "from-amber-900 to-orange-900"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 relative">
      <PopupNotification show={showPopup} />

      {/* Floating Navigation */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-30 hidden lg:block">
        <div className="bg-gray-900/80 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-2">
          <div className="space-y-4">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const isActive = activeSection === index;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(index)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${isActive
                      ? `bg-${section.color}-900/80 border border-${section.color}-400`
                      : 'bg-gray-800/50 hover:bg-gray-700/50'
                    }`}
                  title={section.title}
                >
                  <Icon
                    className={`w-5 h-5 ${isActive ? `text-${section.color}-400` : 'text-gray-400'
                      }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-900/30 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-purple-900/20 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-1/2 right-1/4 w-56 h-56 bg-blue-900/20 rounded-full blur-3xl -z-10"></div>

          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-lg">
            THE EPIC CHRONICLES OF COSMIC CAPYBARAS
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A tale of evolution, technology, and community in the vast expanse of the digital cosmos.
          </p>

          {/* Quick Navigation for Mobile */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 lg:hidden">
            {sections.map((section, index) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(index)}
                className={`px-3 py-1 text-xs rounded-full ${activeSection === index
                    ? `bg-${section.color}-900/80 border border-${section.color}-400 text-${section.color}-400`
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
                  }`}
              >
                {section.title.split('.')[1].trim()}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-px h-full w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-amber-500 rounded-full"></div>

          {/* I. THE PRIMORDIAL GENESIS */}
          <div id="genesis" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-indigo-900/80 border-2 border-indigo-400 flex items-center justify-center relative z-10 shadow-lg shadow-indigo-900/50">
                <Shield className="w-8 h-8 text-indigo-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-indigo-900/30 to-blue-900/30 backdrop-blur-sm border border-indigo-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/70 to-blue-900/70"></div>

              {/* Animated stars */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="star-field"></div>
              </div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400 drop-shadow-lg flex items-center gap-3">
                  <Star className="w-8 h-8 text-indigo-400" />
                  <span>I. THE PRIMORDIAL GENESIS</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <p className="text-gray-200 text-lg leading-relaxed">
                      In the endless silence of the primordial void, all was
                      still—until the Sacred Waters erupted in a burst of
                      sentient, divine energy. These mystical currents,
                      shimmering in hues of deep azure and silver, cascaded into
                      the emptiness and sang the songs of creation.
                    </p>
                    <p className="text-gray-200 text-lg leading-relaxed">
                      From this celestial surge, two archetypal beings emerged
                      in tandem—one radiating luminous, nurturing power, the
                      other cloaked in enigmatic, transformative darkness.
                      Unbeknownst to each other, the first Cosmic Capybara and
                      the first Voidbeast were born at the same moment, setting
                      the stage for an eternal duality of light and shadow.
                    </p>
                  </div>
                  <div className="relative rounded-xl overflow-hidden h-80 shadow-2xl transform transition-transform duration-700 group-hover:scale-105">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564')] bg-cover bg-center"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900 via-indigo-900/50 to-transparent"></div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-indigo-300 font-semibold">
                        The Sacred Waters
                      </p>
                      <p className="text-gray-300 text-sm">
                        The source of all creation in the cosmos
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* II. THE GREAT CONVERGENCE: HARMONY FROM CHAOS */}
          <div id="convergence" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-purple-900/80 border-2 border-purple-400 flex items-center justify-center relative z-10 shadow-lg shadow-purple-900/50">
                <Sparkles className="w-8 h-8 text-purple-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506272517965-ec6133efee7a')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 to-violet-900/70"></div>

              {/* Animated particles */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="particle-field"></div>
              </div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-400 drop-shadow-lg flex items-center gap-3">
                  <Globe className="w-8 h-8 text-purple-400" />
                  <span>II. THE GREAT CONVERGENCE</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative rounded-xl overflow-hidden h-80 shadow-2xl order-2 md:order-1 transform transition-transform duration-700 group-hover:scale-105">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506272517965-ec6133efee7a')] bg-cover bg-center"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900 via-purple-900/50 to-transparent"></div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-pulse"></div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-purple-300 font-semibold">
                        The Great Convergence
                      </p>
                      <p className="text-gray-300 text-sm">
                        When elemental forces merged in cosmic harmony
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 order-1 md:order-2">
                    <p className="text-gray-200 text-lg leading-relaxed">
                      For eons, the raw energies of the nascent world existed in
                      discord. Then, during the Great Convergence, streams of
                      light, water, wind, and earth merged in a transcendent
                      symphony.
                    </p>
                    <p className="text-gray-200 text-lg leading-relaxed">
                      Out of this harmonious interplay arose the capybara
                      archetype—creatures of gentle strength, grace, and
                      boundless curiosity—imbued with the ancient wisdom of the
                      Sacred Waters. Simultaneously, the dark energies coalesced
                      to form the Voidbeasts, beings of transformative power,
                      whose presence ensured that creation would never be
                      complete without the balancing force of darkness.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* III. THE RISE AND EVOLUTION OF LIFE */}
          <div id="evolution" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-amber-900/80 border-2 border-amber-400 flex items-center justify-center relative z-10 shadow-lg shadow-amber-900/50">
                <Star className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 backdrop-blur-sm border border-amber-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-900/70 to-orange-900/70"></div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 drop-shadow-lg flex items-center gap-3">
                  <Compass className="w-8 h-8 text-amber-400" />
                  <span>III. THE RISE AND EVOLUTION OF LIFE</span>
                </h2>

                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-amber-900/50 to-amber-800/50 rounded-xl p-6 border border-amber-500/30 shadow-lg transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-amber-900/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Sun className="w-6 h-6 text-amber-400" />
                      <h3 className="text-2xl font-semibold text-amber-300">
                        A. Cosmic Capybaras
                      </h3>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed">
                      In the earliest days, Cosmic Capybaras roamed the banks of
                      the Sacred Waters with quiet dignity. Their lives were
                      simple yet filled with latent potential, as they journeyed
                      under the nurturing influence of the enchanted pool. As
                      communities formed, sacred unions became the catalyst for
                      transformation. In the grand Ceremony of Union—held at
                      dawn or twilight—the capybaras joined in a celestial Dance
                      of Destiny. During these hallowed rites, their essences
                      merged, giving birth to new life. Over hours of mystical
                      incubation, a Child was born, inheriting the strengths of
                      its parents. Occasionally, a miraculous mutation
                      occurred—a flash of iridescent, twilight-hued fur or a
                      burst of extraordinary speed—marking the newborn for a
                      destiny of legend.
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-red-900/50 to-red-800/50 rounded-xl p-6 border border-red-500/30 shadow-lg transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-red-900/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Moon className="w-6 h-6 text-red-400" />
                      <h3 className="text-2xl font-semibold text-red-300">
                        B. Voidbeasts
                      </h3>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed">
                      In parallel, deep within the forgotten recesses of the
                      void, the Voidbeasts emerged. Born from the same Sacred
                      Waters yet touched by a darker essence, these creatures
                      were sleek, formidable, and shrouded in mystery. Their
                      early existence was defined by intense, secretive
                      unions—rituals marked by fervor and uncertainty. In these
                      unions, the merging of shadowy energies sometimes resulted
                      in extraordinary mutations: sudden shifts to deep, cosmic
                      blacks or an uncanny ability to vanish into the darkness.
                      The Voidbeasts embraced the chaos inherent in their
                      nature, using it as a tool for transformation and
                      evolution.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* IV. THE FIVE REALMS: A COSMIC TAPESTRY OF DUALITY */}
          <div id="realms" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-indigo-900/80 border-2 border-indigo-400 flex items-center justify-center relative z-10 shadow-lg shadow-indigo-900/50">
                <Globe className="w-8 h-8 text-indigo-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-indigo-900/30 to-blue-900/30 backdrop-blur-sm border border-indigo-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/70 to-blue-900/70"></div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400 drop-shadow-lg flex items-center gap-3">
                  <Star className="w-8 h-8 text-indigo-400" />
                  <span>IV. THE FIVE REALMS</span>
                </h2>

                <p className="text-gray-200 text-lg leading-relaxed mb-8">
                  As creation matured, the energy of the Sacred Waters sculpted
                  the cosmos into five distinct realms—each a stage upon which
                  the interplay of light and dark was vividly displayed.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-green-900/40 to-green-800/40 rounded-xl overflow-hidden shadow-lg border border-green-500/30 transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-green-900/20">
                    <div className="h-32 bg-[url('https://images.unsplash.com/photo-1465101162946-4377e57745c3')] bg-cover bg-center relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-green-900 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-xl font-bold text-green-400">
                          THE VERDANT GLADES
                        </h3>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="bg-green-900/40 rounded-lg p-3 border border-green-500/30">
                        <h4 className="text-md font-medium text-green-300 mb-1 flex items-center gap-2">
                          <Sun className="w-4 h-4" /> Light Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          Lush meadows, towering ancient forests, and crystalline
                          streams form a vibrant landscape of life and growth,
                          where Cosmic Capybaras nurture the land and celebrate
                          the bounty of nature through communal rituals and
                          festivals.
                        </p>
                      </div>
                      <div className="bg-red-900/40 rounded-lg p-3 border border-red-500/30">
                        <h4 className="text-md font-medium text-red-300 mb-1 flex items-center gap-2">
                          <Moon className="w-4 h-4" /> Dark Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          Hidden beneath the vibrant foliage lie shadowed groves
                          and secret clearings where Voidbeast clans harness the
                          transformative power of decay, using rituals of
                          renewal to convert endings into new beginnings.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-900/40 to-red-800/40 rounded-xl overflow-hidden shadow-lg border border-red-500/30 transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-red-900/20">
                    <div className="h-32 bg-[url('https://images.unsplash.com/photo-1506272517965-ec6133efee7a')] bg-cover bg-center relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-red-900 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-xl font-bold text-red-400">
                          THE EMBER HIGHLANDS
                        </h3>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="bg-amber-900/40 rounded-lg p-3 border border-amber-500/30">
                        <h4 className="text-md font-medium text-amber-300 mb-1 flex items-center gap-2">
                          <Sun className="w-4 h-4" /> Light Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          Here, fiery sunsets and molten rock create a realm of
                          passionate transformation. Cosmic Capybaras channel
                          the regenerative power of flame to kindle hope and
                          rejuvenate the scorched earth.
                        </p>
                      </div>
                      <div className="bg-red-900/40 rounded-lg p-3 border border-red-500/30">
                        <h4 className="text-md font-medium text-red-300 mb-1 flex items-center gap-2">
                          <Moon className="w-4 h-4" /> Dark Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          In the harsher reaches, rugged volcanic plains and
                          restless embers give rise to Voidbeast clans, whose
                          intense rites celebrate the raw, catalytic energy of
                          destruction and rebirth.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 rounded-xl overflow-hidden shadow-lg border border-blue-500/30 transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-blue-900/20">
                    <div className="h-32 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564')] bg-cover bg-center relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-xl font-bold text-blue-400">
                          THE CELESTIAL EXPANSE
                        </h3>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="bg-blue-900/40 rounded-lg p-3 border border-blue-500/30">
                        <h4 className="text-md font-medium text-blue-300 mb-1 flex items-center gap-2">
                          <Sun className="w-4 h-4" /> Light Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          On expansive high plateaus bathed in starlight and
                          cosmic radiance, Cosmic Capybaras inspire visions of
                          destiny and harmony. Their gentle glow mirrors the
                          soft light of distant galaxies and guides their
                          prophetic traditions.
                        </p>
                      </div>
                      <div className="bg-indigo-900/40 rounded-lg p-3 border border-indigo-500/30">
                        <h4 className="text-md font-medium text-indigo-300 mb-1 flex items-center gap-2">
                          <Moon className="w-4 h-4" /> Dark Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          In the deeper reaches of the night, a velvet abyss
                          conceals Voidbeast clans that draw upon the enigmatic
                          power of darkness, challenging fate and reshaping
                          destiny with secretive, mystic rituals.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-900/40 to-indigo-800/40 rounded-xl overflow-hidden shadow-lg border border-indigo-500/30 transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-indigo-900/20">
                    <div className="h-32 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa')] bg-cover bg-center relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-indigo-900 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-xl font-bold text-indigo-400">
                          THE SHROUDED DEPTHS
                        </h3>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="bg-cyan-900/40 rounded-lg p-3 border border-cyan-500/30">
                        <h4 className="text-md font-medium text-cyan-300 mb-1 flex items-center gap-2">
                          <Sun className="w-4 h-4" /> Light Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          This realm is a sanctuary of hidden luminescence and
                          ancient lore. Cosmic Capybaras preserve and pass on
                          sacred knowledge within echoing caverns and reflective
                          pools, where gentle light whispers timeless secrets.
                        </p>
                      </div>
                      <div className="bg-purple-900/40 rounded-lg p-3 border border-purple-500/30">
                        <h4 className="text-md font-medium text-purple-300 mb-1 flex items-center gap-2">
                          <Moon className="w-4 h-4" /> Dark Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          Beneath the surface, labyrinthine passages and
                          perpetual twilight provide a home for Voidbeast clans.
                          Their covert ceremonies in these shadowed corridors
                          unlock the long-forgotten mysteries of the earth.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/40 rounded-xl overflow-hidden shadow-lg border border-purple-500/30 transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-purple-900/20 md:col-span-2">
                    <div className="h-32 bg-[url('https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3')] bg-cover bg-center relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-900 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-xl font-bold text-purple-400">
                          THE TWILIGHT HIGHLANDS
                        </h3>
                      </div>
                    </div>
                    <div className="p-4 space-y-3 md:grid md:grid-cols-2 md:gap-3 md:space-y-0">
                      <div className="bg-violet-900/40 rounded-lg p-3 border border-violet-500/30">
                        <h4 className="text-md font-medium text-violet-300 mb-1 flex items-center gap-2">
                          <Sun className="w-4 h-4" /> Light Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          In this liminal domain where the last rays of day meet
                          the emerging night, Cosmic Capybaras hold celebratory
                          rites that symbolize hope, unity, and the promise of
                          renewal. The gentle glow of dusk imbues the land with
                          an ethereal beauty.
                        </p>
                      </div>
                      <div className="bg-slate-900/40 rounded-lg p-3 border border-slate-500/30">
                        <h4 className="text-md font-medium text-slate-300 mb-1 flex items-center gap-2">
                          <Moon className="w-4 h-4" /> Dark Side:
                        </h4>
                        <p className="text-gray-300 text-sm">
                          The darker aspect of the Twilight Highlands is a realm
                          of introspection and transformation, where Voidbeast
                          clans harness the shifting energies of dusk and dawn,
                          embodying the uncertainty and power inherent in
                          change.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* V. THE SACRED RITUALS: UNION, BREEDING, AND MUTATION */}
          <div id="rituals" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-purple-900/80 border-2 border-purple-400 flex items-center justify-center relative z-10 shadow-lg shadow-purple-900/50">
                <Sparkles className="w-8 h-8 text-purple-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 to-violet-900/70"></div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-400 drop-shadow-lg flex items-center gap-3">
                  <Star className="w-8 h-8 text-purple-400" />
                  <span>V. THE SACRED RITUALS</span>
                </h2>

                <p className="text-gray-200 text-lg leading-relaxed mb-8">
                  Across all realms, life is forged in sacred ceremonies that
                  celebrate union and the cyclical nature of existence.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-amber-900/40 to-amber-800/40 rounded-xl p-6 border border-amber-500/30 shadow-lg transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-amber-900/20 group/card">
                    <div className="flex flex-col items-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-amber-900/50 border border-amber-500/50 flex items-center justify-center mb-3 group-hover/card:scale-110 transition-transform">
                        <Sparkles className="w-8 h-8 text-amber-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-amber-400 text-center">
                        Ceremony of Union
                      </h3>
                    </div>
                    <p className="text-gray-300 text-center">
                      At sacred altars formed by nature—where water meets stone
                      and light dances with shadow—capybaras and voidbeasts
                      engage in the Dance of Destiny. This ritual, performed at
                      the threshold of dawn or twilight, is a convergence of
                      energies where two souls merge, setting forth the cycle of
                      creation.
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-900/40 to-green-800/40 rounded-xl p-6 border border-green-500/30 shadow-lg transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-green-900/20 group/card">
                    <div className="flex flex-col items-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-green-900/50 border border-green-500/50 flex items-center justify-center mb-3 group-hover/card:scale-110 transition-transform">
                        <Zap className="w-8 h-8 text-green-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-green-400 text-center">
                        Breeding and Mutation
                      </h3>
                    </div>
                    <p className="text-gray-300 text-center">
                      Following the union, a period of enchanted incubation
                      gives rise to new life. In these moments, the potential of
                      the parents is transformed into a Child, inheriting
                      qualities from both. Rarely, divine mutations
                      occur&mdash;a flash of iridescent fur, unexpected
                      swiftness, or other extraordinary traits&mdash;marking the
                      newborn as a bearer of legendary power.
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 rounded-xl p-6 border border-blue-500/30 shadow-lg transform transition-all duration-500 hover:translate-y-[-5px] hover:shadow-blue-900/20 group/card">
                    <div className="flex flex-col items-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-blue-900/50 border border-blue-500/50 flex items-center justify-center mb-3 group-hover/card:scale-110 transition-transform">
                        <Star className="w-8 h-8 text-blue-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-blue-400 text-center">
                        Rites of Passage
                      </h3>
                    </div>
                    <p className="text-gray-300 text-center">
                      As each generation grows, ceremonies and festivals mark
                      the transition from youth to wisdom. These rites,
                      celebrated under starlit skies or amidst ancient groves,
                      preserve ancestral knowledge and reinforce the bonds
                      within the community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* VI. THE ETERNAL STRUGGLE: LIGHT VERSUS DARKNESS */}
          <div id="struggle" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-red-900/80 border-2 border-red-400 flex items-center justify-center relative z-10 shadow-lg shadow-red-900/50">
                <Shield className="w-8 h-8 text-red-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-900/30 to-rose-900/30 backdrop-blur-sm border border-red-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506272517965-ec6133efee7a')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/70 to-rose-900/70"></div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-400 drop-shadow-lg flex items-center gap-3">
                  <Star className="w-8 h-8 text-red-400" />
                  <span>VI. THE ETERNAL STRUGGLE</span>
                </h2>

                <p className="text-gray-200 text-lg leading-relaxed mb-8">
                  The birth of both Cosmic Capybaras and Voidbeasts from the
                  Sacred Waters established an everlasting duality.
                </p>

                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-indigo-900/40 to-blue-900/40 rounded-xl p-6 border border-indigo-500/30 shadow-lg relative overflow-hidden group/card">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl"></div>
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-indigo-900/50 border border-indigo-500/50 flex items-center justify-center group-hover/card:scale-110 transition-transform">
                          <Sun className="w-6 h-6 text-indigo-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-indigo-400">
                          Cosmic Duality
                        </h3>
                      </div>
                      <p className="text-gray-300">
                        Cosmic Capybaras symbolize growth, harmony, and the
                        nurturing light of the Sacred Waters, while Voidbeasts
                        represent chaos, transformation, and the deep power of
                        the void. Their destinies are forever intertwined, their
                        struggles essential to the cosmic balance.
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-900/40 to-violet-900/40 rounded-xl p-6 border border-purple-500/30 shadow-lg relative overflow-hidden group/card">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-purple-900/50 border border-purple-500/50 flex items-center justify-center group-hover/card:scale-110 transition-transform">
                          <Shield className="w-6 h-6 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-purple-400">
                          Clash of Clans
                        </h3>
                      </div>
                      <p className="text-gray-300">
                        In each of the five realms, 10 capybara clans and 10
                        voidbeast clans have risen, each led by legendary kings
                        whose deeds are etched into myth. Their conflicts and
                        alliances—waged in the lush forests, fiery highlands,
                        starlit expanses, hidden depths, and twilight
                        highlands—are as much a celebration of life as they are
                        a test of strength.
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-amber-900/40 to-orange-900/40 rounded-xl p-6 border border-amber-500/30 shadow-lg relative overflow-hidden group/card">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl"></div>
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-amber-900/50 border border-amber-500/50 flex items-center justify-center group-hover/card:scale-110 transition-transform">
                          <Sparkles className="w-6 h-6 text-amber-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-amber-400">
                          Prophecy of Convergence
                        </h3>
                      </div>
                      <p className="text-gray-300">
                        Ancient seers foretold that one day the forces of light
                        and darkness would unite. The Great Council, where Clan
                        Kings from both sides gather, is prophesied to bring a
                        new era of balance—a convergence that will transform
                        conflict into cosmic unity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* VII. THE UNFOLDING FUTURE: LEGACY AND TRANSFORMATION */}
          <div id="future" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-blue-900/80 border-2 border-blue-400 flex items-center justify-center relative z-10 shadow-lg shadow-blue-900/50">
                <Compass className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-cyan-900/70"></div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 drop-shadow-lg flex items-center gap-3">
                  <Star className="w-8 h-8 text-blue-400" />
                  <span>VII. THE UNFOLDING FUTURE</span>
                </h2>
                <p className="text-gray-200 text-lg leading-relaxed mb-6">
                  The saga of Cosmic Capybaras and Voidbeasts is a living myth,
                  continuously woven by every union, every battle, and every
                  divine mutation.
                </p>

                <div className="space-y-6">
                  <div className="bg-blue-900/40 rounded-xl p-4 border border-blue-500/30 shadow-md">
                    <h3 className="text-xl text-blue-300 font-semibold mb-2">
                      Endless Renewal
                    </h3>
                    <p className="text-gray-200 leading-relaxed">
                      The Sacred Waters continue to flow, nourishing both light
                      and dark. Every ripple and shadow contributes to a legacy
                      of growth and transformation.
                    </p>
                  </div>

                  <div className="bg-blue-900/40 rounded-xl p-4 border border-blue-500/30 shadow-md">
                    <h3 className="text-xl text-blue-300 font-semibold mb-2">
                      Legacy of Clans
                    </h3>
                    <p className="text-gray-200 leading-relaxed">
                      As generations pass, the traditions, battles, and mystical
                      rites of both the Cosmic Capybara clans and the Voidbeast
                      clans will forge new legends and shape the destiny of the
                      universe.
                    </p>
                  </div>

                  <div className="bg-blue-900/40 rounded-xl p-4 border border-blue-500/30 shadow-md">
                    <h3 className="text-xl text-blue-300 font-semibold mb-2">
                      A Prophetic Future
                    </h3>
                    <p className="text-gray-200 leading-relaxed">
                      The prophecy of convergence hints at a time when the dual
                      forces will merge, uniting the cosmos in a harmonious
                      tapestry where light and dark, creation and chaos, become
                      one.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* VIII. CONCLUSION */}
          <div id="conclusion" className="mb-32 relative lore-section">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-amber-900/80 border-2 border-amber-400 flex items-center justify-center relative z-10 shadow-lg shadow-amber-900/50">
                <Sparkles className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 backdrop-blur-sm border border-amber-500/30 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-900/70 to-orange-900/70"></div>

              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 drop-shadow-lg flex items-center gap-3">
                  <Star className="w-8 h-8 text-amber-400" />
                  <span>VIII. CONCLUSION</span>
                </h2>
                <p className="text-gray-200 text-lg leading-relaxed">
                  From the eruption of the Sacred Waters to the eternal dance
                  between radiant capybaras and enigmatic voidbeasts, the
                  universe of Cosmic Capybaras is a saga of creation, conflict,
                  and transcendent balance. In a cosmos where every ripple of
                  light and every shadow of darkness holds meaning, this mythic
                  journey continues to evolve—an epic tapestry of union,
                  transformation, and endless adventure. Every creature, every
                  sacred ritual, and every whispered prophecy plays its part in
                  the grand chronicle of existence—a legacy that will shine (and
                  shadow) for all time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
