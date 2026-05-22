import { useState } from 'react';

export default function NexoraGamingPlatform() {
  const [search, setSearch] = useState('');
  const games = [
    {
      title: 'GTA V',
      image:
        'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1200&auto=format&fit=crop',
      category: 'Open World',
      players: '1.2M Players',
      size: '95GB',
    },
    {
      title: 'Cyberpunk 2077',
      image:
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
      category: 'Sci‑Fi RPG',
      players: '840K Players',
      size: '70GB',
    },
    {
      title: 'Valorant',
      image:
        'https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=1200&auto=format&fit=crop',
      category: 'FPS',
      players: '2.4M Players',
      size: '35GB',
    },
    {
      title: 'Forza Horizon 5',
      image:
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
      category: 'Racing',
      players: '910K Players',
      size: '120GB',
    },
    {
      title: 'Red Dead Redemption 2',
      image:
        'https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=1200&auto=format&fit=crop',
      category: 'Adventure',
      players: '780K Players',
      size: '110GB',
    },
    {
      title: 'Resident Evil 4',
      image:
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
      category: 'Horror',
      players: '500K Players',
      size: '67GB',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-red-900/20 blur-3xl" />

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-md bg-white/5">
        <div>
          <h1 className="text-3xl font-black tracking-widest text-purple-400">
            NEXORA
          </h1>
          <p className="text-xs text-gray-400">NEXT GEN GAMING PLATFORM</p>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-semibold text-gray-300">
          <a href="#" className="hover:text-purple-400 transition">Discover</a>
          <a href="#" className="hover:text-purple-400 transition">Home</a>
          <a href="#games" className="hover:text-purple-400 transition">Games</a>
          <a href="#trending" className="hover:text-purple-400 transition">Trending</a>
          <a href="#store" className="hover:text-purple-400 transition">Store</a>
          <a href="#community" className="hover:text-purple-400 transition">Community</a>
        </nav>

        <div className="hidden lg:flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 py-2 w-[260px] mr-6">
          <input
            type="text"
            placeholder="Search games..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-sm w-full text-white placeholder:text-gray-500"
          />
        </div>

        <div className="flex gap-3">
          <button className="px-5 py-2 rounded-xl border border-white/20 hover:bg-white/10 transition">
            Login
          </button>
          <button className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 transition shadow-lg shadow-purple-500/40">
            Register
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-8 py-24 md:px-20 flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2 text-sm text-purple-300 mb-6">
            🔥 #1 AAA Gaming Experience
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            ENTER THE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              FUTURE OF GAMING
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-xl">
            Download AAA games, explore trending titles, join the community,
            and experience a next‑generation gaming platform inspired by Steam,
            Epic Games, and futuristic neon UI design.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 transition font-bold text-lg shadow-2xl shadow-purple-500/40">
              Download Launcher
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition font-bold text-lg">
              Browse Games
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <h3 className="text-3xl font-black text-purple-400">500+</h3>
              <p className="text-gray-400 text-sm">Games Available</p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-pink-400">1M+</h3>
              <p className="text-gray-400 text-sm">Gamers Joined</p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-red-400">24/7</h3>
              <p className="text-gray-400 text-sm">Server Support</p>
            </div>
          </div>
        </div>

        {/* Hero Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-purple-600 blur-3xl opacity-30 rounded-full" />

          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] overflow-hidden shadow-2xl w-[350px] md:w-[450px]">
            <img
              src="https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1400&auto=format&fit=crop"
              alt="gaming"
              className="h-[300px] w-full object-cover"
            />

            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black">CYBER ARENA</h3>
                  <p className="text-gray-400">Premium Gaming Experience</p>
                </div>

                <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  Online
                </div>
              </div>

              <button className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-lg hover:opacity-90 transition">
                PLAY NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="relative z-10 px-8 md:px-20 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-black">TRENDING GAMES</h2>
            <p className="text-gray-400 mt-2">
              Explore the hottest games on the platform.
            </p>
          </div>

          <button className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300 shadow-2xl"
            >
              <div className="overflow-hidden">
                <img
                  src={game.image}
                  alt={game.title}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">
                    {game.category}
                  </span>

                  <span className="text-yellow-400">★ 4.9</span>
                </div>

                <h3 className="mt-4 text-2xl font-black">{game.title}</h3>

                <div className="mt-3 flex items-center justify-between text-sm text-gray-400">
                  <span>{game.players}</span>
                  <span>{game.size}</span>
                </div>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 transition font-bold">
                    Download
                  </button>

                  <button className="px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
                    ❤
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Download Launcher Section */}
      <section className="relative z-10 px-8 md:px-20 py-20">
        <div className="rounded-[40px] border border-white/10 bg-gradient-to-r from-purple-900/30 to-pink-900/20 overflow-hidden p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-black leading-tight">
              DOWNLOAD THE
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                NEXORA LAUNCHER
              </span>
            </h2>

            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Install games faster, manage your library, sync cloud saves, and
              get AI-powered recommendations with the official Nexora desktop launcher.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 transition font-bold text-lg shadow-xl shadow-purple-500/40">
                Windows Download
              </button>

              <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition font-bold text-lg">
                Mac Version
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 w-full max-w-xl">
            {[
              '⚡ Ultra Fast Servers',
              '☁ Cloud Sync',
              '🎮 Auto Updates',
              '🔒 Secure Downloads',
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
              >
                <h3 className="text-xl font-bold">{item}</h3>
                <p className="mt-3 text-sm text-gray-400">
                  Premium desktop experience built for gamers.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admin Dashboard Preview */}
      <section className="relative z-10 px-8 md:px-20 py-16">
        <div className="mb-12">
          <h2 className="text-5xl font-black">ADMIN CONTROL CENTER</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Manage games, users, downloads, analytics, and revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {[
            '👥 Total Users',
            '💰 Revenue Analytics',
            '📥 Download Traffic',
            '🎮 Game Management',
          ].map((card, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-pink-500/40 transition"
            >
              <h3 className="text-2xl font-bold">{card}</h3>
              <div className="mt-6 h-28 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-white/5" />
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-8 md:px-20 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black">PLATFORM FEATURES</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Built for modern gamers and real digital game distribution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            '⚡ Fast Downloads',
            '🎮 Game Launcher',
            '🧠 AI Recommendations',
            '👥 Gaming Community',
            '🛒 Premium Store',
            '☁ Cloud Saves',
            '🏆 Achievements',
            '📱 Mobile Friendly',
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-purple-500/40 transition"
            >
              <h3 className="text-2xl font-bold">{feature}</h3>
              <p className="mt-4 text-gray-400 text-sm leading-relaxed">
                Premium futuristic gaming experience with modern UI and smooth
                performance.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-md px-8 md:px-20 py-10 mt-16">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <h2 className="text-3xl font-black text-purple-400">NEXORA</h2>
            <p className="text-gray-400 mt-3 max-w-md">
              Next generation gaming platform built for real gamers. Download,
              explore, and dominate.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <div>
              <h3 className="font-bold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Games</li>
                <li>Store</li>
                <li>Launcher</li>
                <li>Community</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Privacy</li>
                <li>Terms</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-gray-500 text-sm">
          © 2026 Nexora Gaming Platform — All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
