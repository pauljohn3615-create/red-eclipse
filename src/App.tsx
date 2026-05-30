import { useState } from "react";

interface Character {
  name: string;
  title: string;
  color: string;
  image: string;
  weapon: string;
  power: string;
  abilities: string[];
  desc: string;
}

export default function RedEclipseWebsite() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const characters = [
    {
      name: "Aryan Vex",
      title: "The Eclipse King",
      color: "from-red-500 to-orange-400",
      image: "/gaming red eclipse 3d sides .PNG",
      weapon: "/aryan-weapon.png",
      power: "Shadow Flare",
      abilities: [
        "Shadow Slash",
        "Eclipse Rage",
        "Dark Flame Burst",
        "Void Teleport",
      ],
      desc: "Harnesses eclipse energy to manipulate shadows and unleash devastating strikes.",
    },

    {
      name: "Elara Viona",
      title: "The Celestial Seraph",
      color: "from-yellow-200 to-white",
      image: "/gaming viona 3d sides .png",
      weapon: "/viona-weapon.png",
      power: "Divine Radiance",
      abilities: [
        "Holy Light",
        "Celestial Wings",
        "Heaven Blade",
        "Radiant Nova",
      ],
      desc: "Channels celestial energy to heal, protect, and purge evil from the world.",
    },

    {
      name: "Kael Drayven",
      title: "The Storm Blade",
      color: "from-blue-500 to-cyan-300",
      image: "/gaming lighting 3d sides.PNG",
      weapon: "/lightning-weapon.png",
      power: "Thunder Velocity",
      abilities: [
        "Lightning Dash",
        "Storm Blade",
        "Thunder Roar",
        "Electric Burst",
      ],
      desc: "Moves like lightning and strikes with unstoppable electric force.",
    },

    {
      name: "Rhea Ignis",
      title: "The Water Queen",
      color: "from-cyan-400 to-blue-500",
      image: "/gaming water 3d sides .png",
      weapon: "/water-weapon.png",
      power: "Ocean Dominion",
      abilities: ["Tidal Wave", "Ocean Prison", "Hydro Spears", "Sea Dragon"],
      desc: "Commands tidal energy and controls the seas with ancient magic.",
    },

    {
      name: "Nyra Selene",
      title: "The Verdant Witch",
      color: "from-green-400 to-emerald-600",
      image: "/gaming witch 3d sides .png",
      weapon: "/witch-weapon.png",
      power: "Nature Wrath",
      abilities: ["Nature Bind", "Forest Curse", "Emerald Bloom", "Life Drain"],
      desc: "Controls nature, growth, decay, and life itself.",
    },

    {
      name: "Zayn Aureus",
      title: "The Void Phantom",
      color: "from-violet-500 to-fuchsia-400",
      image: "/gaming sniper 3d sides.png",
      weapon: "/sniper-weapon.png",
      power: "Voidfire Arsenal",
      abilities: [
        "Void Shot",
        "Phantom Cloak",
        "Dark Barrage",
        "Zero Point Bullet",
      ],
      desc: "Uses unstable void energy fused with futuristic kinetic weaponry.",
    },
  ];

  return (
    <div className="bg-black text-white overflow-x-hidden scroll-smooth min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(120,0,255,0.18),transparent_30%),radial-gradient(circle_at_bottom,rgba(255,0,0,0.15),transparent_30%),radial-gradient(circle_at_center,rgba(0,120,255,0.12),transparent_35%)] pointer-events-none z-0"></div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/40 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">
              <span className="text-red-500">RED</span> ECLIPSE
            </h1>

            <p className="text-xs uppercase tracking-[0.4em] text-gray-500 mt-1">
              Legends Aren't Born. They Eclipse.
            </p>
          </div>

          <nav className="hidden lg:flex gap-10 uppercase tracking-[0.3em] text-xs text-gray-300">
            <a href="#home" className="hover:text-red-400 transition">
              Home
            </a>

            <a href="#characters" className="hover:text-red-400 transition">
              Characters
            </a>

            <a href="#factions" className="hover:text-red-400 transition">
              Factions
            </a>

            <a href="#world" className="hover:text-red-400 transition">
              World
            </a>
          </nav>

          <button className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 transition shadow-[0_0_35px_rgba(255,0,0,0.5)] uppercase tracking-[0.25em] text-xs font-bold">
            Enter Realm
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-6 pt-40 pb-24"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <p className="uppercase tracking-[0.5em] text-red-500 text-xs mb-6">
              Six Souls. One Legacy.
            </p>

            <h2 className="text-6xl md:text-8xl font-black leading-none mb-8">
              THE
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-300 to-violet-500">
                SIX
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mb-10">
              Enter the world of Red Eclipse — a cinematic dark fantasy universe
              where six legendary warriors wield divine, elemental, and void
              powers in the battle for tomorrow.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="px-8 py-4 rounded-full bg-red-600 hover:bg-red-500 transition shadow-[0_0_40px_rgba(255,0,0,0.6)] uppercase tracking-[0.3em] text-xs font-black">
                Play Now
              </button>

              <button className="px-8 py-4 rounded-full border border-white/10 hover:border-violet-500 hover:text-violet-400 transition uppercase tracking-[0.3em] text-xs font-black bg-white/5 backdrop-blur-xl">
                Watch Trailer
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 blur-[140px] rounded-full"></div>

            <img
              src="/gaming final.PNG"
              alt="The Six"
              className="relative z-10 rounded-[2rem] border border-white/10 shadow-[0_0_80px_rgba(255,0,0,0.25)] w-full"
            />
          </div>
        </div>
      </section>

      {/* Character Cards */}
      <section id="characters" className="relative py-28 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <p className="uppercase tracking-[0.5em] text-violet-400 text-xs mb-4">
              Main Legends
            </p>

            <h3 className="text-5xl md:text-6xl font-black">Meet The Six</h3>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
            {characters.map((char, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-3 transition duration-700"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${char.color} opacity-10 group-hover:opacity-20 transition`}
                ></div>

                <img
                  src={char.image}
                  alt={char.name}
                  className="w-full h-[700px] object-cover object-top group-hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

                <div className="absolute bottom-0 left-0 p-8 z-10">
                  <p className="uppercase tracking-[0.4em] text-xs text-gray-300 mb-3">
                    {char.title}
                  </p>

                  <h4 className="text-4xl font-black mb-4">{char.name}</h4>

                  <div
                    className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${char.color} text-black text-xs uppercase tracking-[0.3em] font-black mb-5`}
                  >
                    {char.power}
                  </div>

                  <p className="text-gray-300 leading-relaxed max-w-md mb-6">
                    {char.desc}
                  </p>

                  <button
                    onClick={() => setSelectedCharacter(char)}
                    className="px-6 py-3 rounded-full border border-white/15 hover:border-white transition uppercase tracking-[0.3em] text-xs bg-black/40 backdrop-blur-xl"
                  >
                    Explore Character
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHARACTER POPUP */}
      {selectedCharacter && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto relative bg-[#0d0d0d] border border-white/10 rounded-[3rem] overflow-hidden">
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedCharacter(null)}
              className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-red-600 hover:bg-red-500 text-white text-xl font-black"
            >
              ✕
            </button>

            <div className="grid lg:grid-cols-2 gap-0">
              {/* IMAGE */}
              <div className="relative">
                <img
                  src={selectedCharacter.image}
                  alt={selectedCharacter.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* DETAILS */}
              <div className="p-10 lg:p-14">
                <p className="uppercase tracking-[0.4em] text-red-400 text-xs mb-4">
                  {selectedCharacter.title}
                </p>

                <h2 className="text-6xl font-black mb-8">
                  {selectedCharacter.name}
                </h2>

                <div className="mb-10">
                  <h3 className="text-2xl font-bold mb-4 text-red-400">
                    Main Power
                  </h3>

                  <div className="text-2xl">{selectedCharacter.power}</div>
                </div>

                {/* ABILITIES */}
                <div className="mb-12">
                  <h3 className="text-2xl font-bold mb-6 text-violet-400">
                    Abilities
                  </h3>

                  <div className="grid gap-4">
                    {selectedCharacter.abilities.map((ability: string, index: number) => (
                      <div
                        key={index}
                        className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-lg"
                      >
                        ⚡ {ability}
                      </div>
                    ))}
                  </div>
                </div>

                {/* WEAPON */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-cyan-400">
                    Legendary Weapon
                  </h3>

                  <img
                    src={selectedCharacter.weapon}
                    alt="Weapon"
                    className="w-full rounded-[2rem] border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.08)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Factions */}
      <section id="factions" className="relative py-28 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.5em] text-cyan-400 text-xs mb-4">
              Elemental Powers
            </p>

            <h3 className="text-5xl font-black">Factions Of Eclipse</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Inferno",
                color: "text-red-500",
                glow: "shadow-[0_0_35px_rgba(255,0,0,0.4)]",
              },
              {
                name: "Celestial",
                color: "text-yellow-200",
                glow: "shadow-[0_0_35px_rgba(255,255,200,0.3)]",
              },
              {
                name: "Thunder",
                color: "text-blue-400",
                glow: "shadow-[0_0_35px_rgba(0,100,255,0.4)]",
              },
              {
                name: "Water",
                color: "text-cyan-300",
                glow: "shadow-[0_0_35px_rgba(0,255,255,0.3)]",
              },
              {
                name: "Nature",
                color: "text-green-400",
                glow: "shadow-[0_0_35px_rgba(0,255,100,0.3)]",
              },
              {
                name: "Void",
                color: "text-violet-400",
                glow: "shadow-[0_0_35px_rgba(150,0,255,0.4)]",
              },
            ].map((faction, index) => (
              <div
                key={index}
                className={`rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-10 hover:-translate-y-2 transition duration-500 ${faction.glow}`}
              >
                <h4 className={`text-4xl font-black mb-6 ${faction.color}`}>
                  {faction.name}
                </h4>

                <p className="text-gray-400 leading-relaxed text-lg">
                  Legendary elemental power wielded by the warriors of Red
                  Eclipse.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORLD SECTION */}
      <section id="world" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[0.5em] text-red-400 text-xs mb-6">
              The Eternal War
            </p>

            <h3 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              A World
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-violet-500">
                Between Light & Void
              </span>
            </h3>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Ancient kingdoms collapse as celestial warriors, void phantoms,
              storm kings, and elemental witches fight to decide humanity’s
              fate. Every power comes with sacrifice.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-500 transition shadow-[0_0_40px_rgba(139,92,246,0.6)] uppercase tracking-[0.3em] text-xs font-black">
                Discover Lore
              </button>

              <a
                href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-red-500 hover:bg-red-500 hover:text-black transition uppercase tracking-[0.3em] text-xs font-black shadow-[0_0_35px_rgba(255,0,0,0.35)]"
              >
                Enter World Story
              </a>
            </div>
          </div>

          {/* WORLD IMAGE */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_0_70px_rgba(120,0,255,0.2)] group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>

            <img
              src="/gaming final.PNG"
              alt="World"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />

            {/* PLAY BUTTON */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <a
                href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                target="_blank"
                rel="noopener noreferrer"
                className="w-28 h-28 rounded-full bg-red-600/80 backdrop-blur-xl flex items-center justify-center text-4xl hover:scale-110 transition shadow-[0_0_50px_rgba(255,0,0,0.5)]"
              >
                ▶
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6 z-10">
        <div className="max-w-6xl mx-auto rounded-[3rem] border border-white/10 bg-gradient-to-br from-red-900/20 via-black to-violet-900/20 backdrop-blur-2xl p-16 text-center shadow-[0_0_100px_rgba(255,0,0,0.15)]">
          <p className="uppercase tracking-[0.5em] text-red-400 text-xs mb-6">
            Together We Eclipse
          </p>

          <h3 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Become A
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-violet-500">
              Legend
            </span>
          </h3>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed mb-10">
            Step into the cinematic universe of Red Eclipse and unleash powers
            beyond imagination.
          </p>

          <button className="px-10 py-5 rounded-full bg-red-600 hover:bg-red-500 transition shadow-[0_0_50px_rgba(255,0,0,0.6)] uppercase tracking-[0.35em] text-xs font-black">
            Enter The Realm
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-10 text-center text-gray-500 uppercase tracking-[0.3em] text-xs bg-black/30 backdrop-blur-xl">
        © 2026 RED ECLIPSE — THE SIX
      </footer>
    </div>
  );
}
