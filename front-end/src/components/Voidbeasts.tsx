import React from 'react';
import { Crown, ArrowRight } from 'lucide-react';

// Import leader images
const KingNymbros = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328349/KingNymbros_urxnrh.png";
const KingPyros = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328385/KingPyros_saouy9.png';
const KingScoria = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328401/KingScoria_fuebwh.png';
const KingNoctilux = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328257/KingNoctilux_k0s9yh.png';
const KingUmbriel = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328491/KingUmbriel_vmwjnr.png';
const KingNocturn = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328263/KingNocturn_pvpyqa.png';
const KingTenebris = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328446/KingTenebris_jhto4v.png';
const KingErebus = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328244/KingErebus_dmweav.png';
const KingNocturna = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328263/KingNocturn_pvpyqa.png';
const KingVesper = 'https://res.cloudinary.com/seyi-codes/image/upload/v1746328507/KingVesper_hxmoav.png';

export const Voidbeasts = () => {
  const clans = [
    {
      name: 'The Obsidian Reavers',
      leader: 'King Nocturn, Lord of the Obsidian Reavers',
      description:
        'In the hidden, shadowed groves beneath the lush Verdant Glades, the Obsidian Reavers reign. Their bodies are chiseled from volcanic glass—jet black with a metallic sheen—and their eyes blaze with a crimson glow. King Nocturn, draped in tattered robes that blend with the darkness, is a fierce strategist whose presence evokes the raw, untamed power of decay and rebirth.',
      keyPoints: [
        'Masters of shadow manipulation within the dark undergrowth',
        'Harness the power of decay to fuel transformation and rebirth',
        "Follow King Nocturn's strategic leadership with unwavering loyalty",
      ],
      image: KingNocturn,
    },
    {
      name: 'The Nymbral Syndicate',
      leader: 'King Nymbros, Overlord of the Nymbral Syndicate',
      description:
        'Dwelling in the deep, mist-laden undergrowth, the Nymbral Syndicate moves like phantoms amid ancient trees. Their lean, spectral forms are cloaked in shifting shadows, and their ice-blue eyes cut through the gloom. King Nymbros, leads with calculated subtlety, commanding a quiet force that turns the decay of nature into a weapon of transformation.',
      keyPoints: [
        'Move silently through mist and shadow with phantom-like grace',
        'Transform natural decay into powerful weapons and tools',
        'Serve King Nymbros, whose subtle leadership belies immense power',
      ],
      image: KingNymbros, // Assuming KingNymbros.png is for King Umbros
    },
    {
      name: 'The Infernal Legion',
      leader: 'King Pyros, Conqueror of the Infernal Legion',
      description:
        'Born from the fury of volcanic vents in the Ember Highlands’ scorched expanse, the Infernal Legion is a force of searing intensity. Their ashen, ember-touched skin glows faintly with internal heat, and their eyes burn a fierce orange. King Pyros, towering and formidable with a crown of smoldering spires, channels the destructive energy of fire to transform devastation into raw power.',
      keyPoints: [
        'Harness volcanic energy and destructive fire as weapons',
        'Thrive in environments of extreme heat and devastation',
        'Follow King Pyros, whose crown of smoldering spires symbolizes their fiery might',
      ],
      image: KingPyros,
    },
    {
      name: 'The Cinder Covenant',
      leader: 'King Scoria, Sovereign of the Cinder Covenant',
      description:
        'In the quieter fringes of the Ember Highlands, where flames have softened to a spectral glow, the Cinder Covenant holds sway. Their bodies are skeletal, with skin resembling cooled lava and eyes that shimmer like molten silver. King Scoria, an imposing figure with a voice like the crackle of dying embers, wields the power of residual heat to both preserve and transform.',
      keyPoints: [
        'Manipulate residual heat and dying embers with precision',
        'Preserve ancient knowledge in crystallized volcanic glass',
        'Serve King Scoria, whose voice carries the power of cooling magma',
      ],
      image: KingScoria,
    },
    {
      name: 'The Nebular Nocturnes',
      leader: 'King Noctilux, The Nebular Custodian',
      description:
        'High in the celestial void where starlight battles darkness, the Nebular Nocturnes emerge. Their forms are slender and ethereal, with skin in deep violet and midnight blue, as if carved from the fabric of space. Their eyes glow softly with luminescent hues, and King Noctilux—regal and enigmatic—guides his people with a quiet, otherworldly wisdom, drawing on the mysteries of the cosmos.',
      keyPoints: [
        'Channel the raw energy of starlight and cosmic forces',
        'Navigate the boundaries between light and void',
        "Follow King Noctilux's guidance through celestial mysteries",
      ],
      image: KingNoctilux,
    },
    {
      name: 'The Eclipse Enclave',
      leader: 'King Umbriel, Sovereign of the Eclipse Enclave',
      description:
        'In the shadowed corridors of the Celestial Expanse, the Eclipse Enclave dwells in perpetual darkness. Their smooth, obsidian-like skin absorbs light, while their sharply defined features and molten silver eyes project an aura of cold power. King Umbriel, whose presence is as commanding as a celestial black hole, rules with unwavering resolve, ensuring that the secrets of the night remain hidden.',
      keyPoints: [
        'Absorb and manipulate light to maintain perpetual darkness',
        'Guard celestial secrets with unyielding resolve',
        'Serve King Umbriel, whose authority mirrors a cosmic void',
      ],
      image: KingUmbriel,
    },
    {
      name: 'The Abyssal Covenant',
      leader: 'King Tenebris, Lord of the Abyssal Covenant',
      description:
        'Far below the surface in the Shrouded Depths, the Abyssal Covenant thrives in an eternal twilight. Their elongated, gaunt forms are cloaked in deep charcoal, with subtle indigo streaks that evoke the midnight abyss. King Tenebris, a stoic and enigmatic figure with eyes that glow softly in amethyst, leads with a calm authority, channeling the power of the underground void.',
      keyPoints: [
        'Harness the power of the underground void and twilight',
        'Thrive in the eternal darkness of the Shrouded Depths',
        'Follow King Tenebris, whose calm leadership conceals immense power',
      ],
      image: KingTenebris,
    },
    {
      name: 'The Obscura Order',
      leader: 'King Erebus, Master of the Obscura Order',
      description:
        'Within the labyrinthine caverns of the Shrouded Depths, the Obscura Order weaves a tapestry of secrets and forbidden knowledge. Their nearly spectral forms are draped in swirling mists, and faint, luminescent markings trace their sinuous contours. King Erebus, with a visage carved from shadow and eyes that flicker with hidden fire, rules with a quiet, persuasive authority, guiding his kin in the pursuit of ancient mysteries.',
      keyPoints: [
        'Pursue forbidden knowledge hidden in the Shrouded Depths',
        'Manipulate mists and shadows to conceal their actions',
        'Serve King Erebus, whose persuasive authority drives their quest',
      ],
      image: KingErebus,
    },
    {
      name: 'The Duskborne Dominion',
      leader: 'King Nocturna, Sovereign of the Duskborne Dominion',
      description:
        'In the liminal space of the Twilight Highlands, where the line between day and night blurs, the Duskborne Dominion reigns. Their skin transitions from deep obsidian to a soft, smoky gray, and their eyes reflect the last glimmers of twilight. King Nocturna, an imposing figure of solemn dignity, leads with a vision forged in the balance of light and dark, embodying the transformative power of the dusk.',
      keyPoints: [
        'Embody the balance between light and dark in the Twilight Highlands',
        'Harness the transformative power of dusk for strength',
        'Follow King Nocturna, whose vision unites opposing forces',
      ],
      image: KingNocturna,
    },
    {
      name: 'The Umbral Ascendants',
      leader: 'King Vesper, Overlord of the Umbral Ascendants',
      description:
        'In the deepest recesses of the Twilight Highlands, the Umbral Ascendants emerge as titans of shadow. Their monumental forms are etched in shifting patterns of dark silver and deep void, with eyes burning with intense, enigmatic light. King Vesper, whose formidable presence commands both awe and fear, guides his people on a relentless quest to harness the potent energies of the encroaching night.',
      keyPoints: [
        'Command the potent energies of the encroaching night',
        'Wield monumental forms to dominate the Twilight Highlands',
        'Serve King Vesper, whose awe-inspiring presence drives their quest',
      ],
      image: KingVesper,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-purple-400 to-indigo-400">
            The Shadowed Legion: Voidbeast Clans
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            In the depths of the universe, where the Sacred Waters birthed light, a counterforce emerged from the void—a dark, relentless energy that would shape the destiny of the cosmos.
          </p>
        </div>

        {/* Clans Grid */}
        <div className="space-y-24">
          {clans.map((clan) => (
            <div key={clan.name} className="relative">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden">
                <div className="p-8 md:p-12 flex flex-col md:flex-row gap-8">
                  {/* Image Section */}
                  <div className="flex-shrink-0">
                    <img
                      src={clan.image}
                      alt={`${clan.name} depiction`}
                      className="w-full md:w-64 h-64 object-contain rounded-lg"
                    />
                  </div>
                  {/* Content Section */}
                  <div className="flex-1">
                    <div className="mb-4">
                      <h2 className="text-2xl font-bold text-white">{clan.name}</h2>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Crown className="w-4 h-4" />
                        <span>{clan.leader}</span>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-6">{clan.description}</p>

                    <div className="space-y-3">
                      {clan.keyPoints.map((point, i) => (
                        <div key={i} className="flex items-start gap-2 text-gray-300">
                          <ArrowRight className="w-5 h-5 mt-0.5 flex-shrink-0 text-gray-400" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

