import React from 'react';
import { Crown, ArrowRight } from 'lucide-react';

// Import leader images from src/images/Capybara_Kings/
const KingAbyssus = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328057/KingAbyssus_bindpo.png"
const KingAquilonus = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328071/KingAquilonus_aychxb.png"
const KingAurelius = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328103/KingAurelius_k9iooi.png"
const KingOraclum = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328139/KingOraclum_k4ykjb.png"
const KingPyron = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328160/KingPyron_wtwdov.png"
const KingUmbros = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328173/KingUmbros_ea5fs5.png"
const KingVerdantis = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328191/KingVerdantis_fdfqvn.png"
const KingZephyrus = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328213/KingZephyrus_lt2oqa.png"
const KingAstralon = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328089/KingAstralon_hyiz0o.png"
const KingNocturnus = "https://res.cloudinary.com/seyi-codes/image/upload/v1746328113/KingNocturnus_a6tzhx.png"

export const Clans = () => {
  const clans = [
    {
      name: 'River Clan: Keepers of the Sacred Waters',
      leader: 'King Aquilonus, The Great River King',
      description:
        'Born from the sacred moment when the Sacred Waters first awoke the world, the River Clan embodies fluidity and renewal. Their domain of gentle streams and vibrant riverbanks reflects their commitment to guiding change. King Aquilonus, with his calm diplomacy, leads the Riverkin through nurturing channels, ensuring life flows harmoniously.',
      keyPoints: [
        'Thrive along vibrant riverbanks, guiding the flow of life and change',
        'Use hydrokinesis to tame wild rapids and foster renewal',
        'Follow King Aquilonus, whose strategic wisdom navigates crises with serenity',
      ],
      image: KingAquilonus,
    },
    {
      name: 'Deep Clan: Guardians of Forgotten Lore',
      leader: 'King Abyssus, The Sunken Sage',
      description:
        'Emerging from the quiet, hidden corridors of the Shrouded Depths, the Deep Clan preserves the mysteries of the underground. Their subterranean waters hold ancient secrets, and King Abyssus, the scholarly sage, leads with quiet authority, unraveling timeless knowledge through introspection and mystic perception.',
      keyPoints: [
        'Dwell in subterranean depths, safeguarding forgotten lore',
        'Manipulate underground streams with hydro-geomancy to uncover secrets',
        'Guided by King Abyssus, whose calming presence fosters deep wisdom',
      ],
      image: KingAbyssus,
    },
    {
      name: 'Star Clan: Seekers of Celestial Harmony',
      leader: 'King Astralon, The Celestial Herder',
      description:
        'Born under the infinite skies of the Celestial Expanse, the Star Clan aligns with cosmic rhythms. Their starlit plains inspire dreams and scholarship, and King Astralon, touched by starlight, guides the Starborn with gentle wisdom, interpreting celestial patterns to shape their visionary destiny.',
      keyPoints: [
        'Reside in starlit plains, seeking harmony with cosmic cycles',
        'Interpret celestial patterns for prophetic guidance',
        'Follow King Astralon, whose visions inspire creativity and unity',
      ],
      image: KingAstralon,
    },
    {
      name: 'Grove Clan: Stewards of Verdant Life',
      leader: 'King Verdantis, The Emerald Monarch',
      description:
        'From the heart of the Verdant Glades, the Grove Clan nurtures nature’s bounty. Their lush forests and fertile glades reflect their commitment to growth, and King Verdantis, with his benevolent care, transforms desolation into abundance, guiding the Greenwardens to preserve nature’s balance.',
      keyPoints: [
        'Thrive in lush glades, fostering growth and vitality',
        'Stimulate plant growth with flora manipulation to heal the land',
        'Led by King Verdantis, whose stewardship ensures nature’s harmony',
      ],
      image: KingVerdantis,
    },
    {
      name: 'Flame Clan: Forgers of Fiery Destiny',
      leader: 'King Pyron, The Ember Lord',
      description:
        'Rising from volcanic plains and scorched canyons, the Flame Clan confronts fierce elemental forces daily. The Ember Lord harnesses fire’s dual nature—destructive yet transformative—to fortify a culture that respects challenge. Their exhilarating festivals and bold, spicy cuisine demonstrate that trial by flame can kindle passion, resilience, and renewed purpose.',
      keyPoints: [
        'Dwell in rugged volcanic plains where molten lava and searing heat shape daily life',
        'Treat fire’s destructive potential as a catalyst for transformation and innovation',
        'Ruled by the Ember Lord, a fearless tactician who channels the Highlands’ raw elemental power',
      ],
      image: KingPyron,
    },
    {
      name: 'Zephyr Clan: Voices of the Whispering Wind',
      leader: 'King Zephyrus, The Whispering Wind',
      description:
        'In breezy grasslands where rolling hills meet open sky, the Zephyr Clan learns wisdom from every gust. Led by the Whispering Wind, these soft-spoken yet persuasive capybaras settle disputes with empathy, dancing and chanting in synchronicity with the breeze. Their ceremonies celebrate the invisible bonds that connect all living things.',
      keyPoints: [
        'Dwell in windswept meadows where wisdom rides on every breeze',
        'Practice harmonious dispute resolution through empathetic listening',
        'Follow the Whispering Wind’s guidance in celebrating life’s interconnected nature',
      ],
      image: KingZephyrus,
    },
    {
      name: 'Shadow Clan: Masters of the Hidden Veil',
      leader: 'King Umbros, The Phantom Chief',
      description:
        'Perpetually wrapped in twilight’s embrace, the Shadow Clan excels at discovering power in what remains unseen. Secret rituals are performed in hushed, moonlit clearings, and their Phantom Chief’s leadership hinges on subtle influence rather than obvious force. Here, knowledge is gleaned from half-heard echoes and fleeting silhouettes—proof that even the faintest clue can illuminate great truths.',
      keyPoints: [
        'Live in a realm of perpetual twilight, honing a keen awareness of the unseen',
        'Conduct quiet, secret rituals under dusk’s cover, finding knowledge in fleeting hints and echoes',
        'Led by the Phantom Chief, who wields subtle influence to protect the clan’s hidden wisdom',
      ],
      image: KingUmbros,
    },
    {
      name: 'Harvest Clan: Cultivators of Prosperity',
      leader: 'King Aurelius, The Golden Sovereign',
      description:
        'Bathed in fields of golden sunlight and ripe orchards, the Harvest Clan channels nature’s abundance into unrelenting communal spirit. The Golden Sovereign presides over a cycle of sowing and reaping that never feels static—every planted seed symbolizes optimism, and every harvested crop fuels gratitude. Their feasts and festivals are vibrant celebrations of growth, where unity and responsible stewardship of the land go hand in hand.',
      keyPoints: [
        'Reside in lush fields and orchards, celebrating nature’s cyclical generosity',
        'Practice daily gratitude and community feasts that honor each season’s bounty',
        'Governed by the Golden Sovereign, whose benevolence transforms barren lands into thriving habitats',
      ],
      image: KingAurelius,
    },
    {
      name: 'Vision Clan: Keepers of Prophetic Insight',
      leader: 'King Oraclum, The Mystic Seer',
      description:
        'Time flows differently for the Vision Clan in their mist-shrouded territory where dawn and dusk feel nearly seamless. Led by the Mystic Seer, these contemplative capybaras treat every subtle shift in fog or flicker of light as a potential omen. Their days begin with collective introspection and end with solemn ceremonies, weaving individual epiphanies into a tapestry of shared destiny.',
      keyPoints: [
        'Inhabit a misty sanctuary where time feels fluid and revelations arise in subtle signs',
        'Collectively interpret dreams, omens, and hidden messages from the environment',
        'Guided by the Mystic Seer, who deciphers subtle cosmic alignments to steer their destiny',
      ],
      image: KingOraclum,
    },
    {
      name: 'Dusk Clan: Sentinels of Twilight',
      leader: 'King Nocturnus, The Twilight Guardian',
      description:
        'Dwelling at the threshold between daylight and darkness, the Dusk Clan finds strength in life’s transitions, embracing every sunset as a gentle but unflinching call to adapt. Their domain is a mosaic of dim groves and misty moors bathed in pastel light that fades into night, reflecting the clan’s unique balance of reflection and renewal. Guided by the Twilight Guardian, they honor ritual and meditation at dusk—reminders that endings pave the way for fresh beginnings.',
      keyPoints: [
        'Thrive at the boundary of day and night, embracing change as an integral part of life',
        'Conduct dusk meditations and ceremonies that emphasize renewal after every ending',
        'Maintain a poised, introspective culture guided by the Twilight Guardian’s deep wisdom',
      ],
      image: KingNocturnus,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-purple-400 to-indigo-400">
            The Clan Kings of the Cosmic Capybaras
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            In the cosmic tapestry where elemental forces and celestial rhythms converge, the Cosmic Capybaras reign, each clan led by a king whose wisdom and power shape their unique destiny.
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

