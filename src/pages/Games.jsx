import { useState } from "react";
import { IoGameControllerOutline, IoSearchOutline, IoStar } from "react-icons/io5";

export default function Games() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Action", "RPG", "Esports", "Strategy"];

  const games = [
    {
      name: "Cyber Strike: Remastered",
      genre: "Action",
      players: "45.2k Live",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop",
      desc: "Fast-paced cybernetic team shooter in neon landscapes.",
    },
    {
      name: "Shadow Odyssey",
      genre: "RPG",
      players: "28.1k Live",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=400&auto=format&fit=crop",
      desc: "Vast open-world medieval roleplay with multiplayer servers.",
    },
    {
      name: "Apex Arena",
      genre: "Esports",
      players: "68.4k Live",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=400&auto=format&fit=crop",
      desc: "Competitive strategic squad battle royale action.",
    },
    {
      name: "Quantum Paradox",
      genre: "Strategy",
      players: "12.8k Live",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=400&auto=format&fit=crop",
      desc: "Control time-bending tactical space armada defense grids.",
    },
    {
      name: "Valorant Vanguard",
      genre: "Esports",
      players: "89.5k Live",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=400&auto=format&fit=crop",
      desc: "Character-based tactical competitive agent matches.",
    },
    {
      name: "Rune & Blade",
      genre: "RPG",
      players: "19.3k Live",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=400&auto=format&fit=crop",
      desc: "Legendary hack-and-slash tactical dungeon crawler.",
    },
  ];

  const filteredGames = games.filter((game) => {
    const matchesTab = activeTab === "All" || game.genre === activeTab;
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title & Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-wide">Gaming Catalog</h2>
          <p className="text-gray-500 text-xs mt-1">Explore and launch instant matches from the database</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-[320px]">
          <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search game titles or features..."
            className="w-full pl-11 pr-4 py-2.5 bg-white/5 border border-white/5 focus:border-purple-500/50 rounded-xl text-white text-sm transition-all duration-300 outline-none focus:ring-4 focus:ring-purple-500/10 placeholder-gray-600"
          />
        </div>
      </div>

      {/* Categories Tabs */}
      <div className="flex flex-wrap gap-2.5 pb-2 border-b border-white/5">
        {categories.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === tab
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Games Catalog Grid */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game, idx) => (
            <div
              key={idx}
              className="bg-neutral-950 border border-white/5 rounded-2xl overflow-hidden group transition-all duration-300 hover:border-purple-500/30 hover:shadow-xl hover:shadow-purple-500/5 flex flex-col justify-between"
            >
              <div>
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 backdrop-blur-md">
                      {game.genre}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-[#0b0c10]/80 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/5">
                    <IoStar className="text-amber-400 text-xs" />
                    <span className="text-[10px] font-bold text-white">{game.rating}</span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-purple-400 transition-colors duration-300">
                    {game.name}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {game.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex justify-between items-center mt-auto border-t border-white/5 pt-4">
                <span className="text-[10px] text-gray-500 font-medium">{game.players}</span>
                <button className="flex items-center gap-1.5 bg-white/5 hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 border border-white/5 hover:border-transparent text-white px-4 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 group-hover:scale-[1.02] cursor-pointer">
                  <IoGameControllerOutline />
                  <span>Launch</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-neutral-950 border border-white/5 rounded-3xl">
          <IoGameControllerOutline className="text-5xl text-gray-700 mx-auto mb-4 animate-pulse" />
          <h3 className="text-lg font-bold text-white">No Arenas Found</h3>
          <p className="text-gray-500 text-xs mt-1">Try refining your categories or search query terms.</p>
        </div>
      )}
    </div>
  );
}