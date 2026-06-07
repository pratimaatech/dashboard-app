import { useState } from "react";
import { IoPeopleOutline, IoSearchOutline, IoTrophy } from "react-icons/io5";

export default function Players() {
  const [searchQuery, setSearchQuery] = useState("");

  const leaderboard = [
    {
      rank: 1,
      name: "ApexPredator",
      level: 99,
      game: "Cyber Strike: Remastered",
      winRate: "78.4%",
      status: "Online",
      avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=150&auto=format&fit=crop",
    },
    {
      rank: 2,
      name: "ShadowStriker",
      level: 84,
      game: "Shadow Odyssey",
      winRate: "72.1%",
      status: "In-Game",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop",
    },
    {
      rank: 3,
      name: "ValkyriePrime",
      level: 81,
      game: "Apex Arena",
      winRate: "69.8%",
      status: "Online",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    },
    {
      rank: 4,
      name: "TacticalGamer",
      level: 76,
      game: "Quantum Paradox",
      winRate: "64.5%",
      status: "Offline",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=150&auto=format&fit=crop",
    },
    {
      rank: 5,
      name: "RuneKnight",
      level: 68,
      game: "Rune & Blade",
      winRate: "59.2%",
      status: "In-Game",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    },
  ];

  const filteredPlayers = leaderboard.filter((player) =>
    player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    player.game.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return <IoTrophy className="text-xl text-amber-400" />;
      case 2:
        return <IoTrophy className="text-xl text-slate-300" />;
      case 3:
        return <IoTrophy className="text-xl text-amber-700" />;
      default:
        return <span className="text-gray-500 font-bold pl-1.5">{rank}</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Online":
        return (
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold w-max">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            Online
          </span>
        );
      case "In-Game":
        return (
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold w-max">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></span>
            In-Game
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-gray-500 text-[10px] font-bold w-max">
            <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
            Offline
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-wide">Elite Leaderboards</h2>
          <p className="text-gray-500 text-xs mt-1">Real-time status and match win-rates of high-tier global players</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-[320px]">
          <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search GamerTags or main games..."
            className="w-full pl-11 pr-4 py-2.5 bg-white/5 border border-white/5 focus:border-purple-500/50 rounded-xl text-white text-sm transition-all duration-300 outline-none focus:ring-4 focus:ring-purple-500/10 placeholder-gray-600"
          />
        </div>
      </div>

      {/* Leaderboard Table Container */}
      <div className="bg-[#0b0c10] border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01]">
                <th className="py-4.5 px-6 text-[10px] font-extrabold text-purple-400 tracking-widest uppercase">Rank</th>
                <th className="py-4.5 px-6 text-[10px] font-extrabold text-purple-400 tracking-widest uppercase">Player</th>
                <th className="py-4.5 px-6 text-[10px] font-extrabold text-purple-400 tracking-widest uppercase">Tier Level</th>
                <th className="py-4.5 px-6 text-[10px] font-extrabold text-purple-400 tracking-widest uppercase">Main Arena</th>
                <th className="py-4.5 px-6 text-[10px] font-extrabold text-purple-400 tracking-widest uppercase">Win Rate</th>
                <th className="py-4.5 px-6 text-[10px] font-extrabold text-purple-400 tracking-widest uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPlayers.length > 0 ? (
                filteredPlayers.map((player) => (
                  <tr
                    key={player.rank}
                    className="hover:bg-white/[0.01] transition-colors duration-200"
                  >
                    <td className="py-4 px-6">{getRankBadge(player.rank)}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={player.avatar}
                          alt={player.name}
                          className="w-10 h-10 rounded-xl object-cover ring-2 ring-purple-500/20"
                        />
                        <div>
                          <div className="text-sm font-bold text-white leading-tight">{player.name}</div>
                          <div className="text-[10px] text-gray-500">Global Elite ID</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-purple-500/10 border border-purple-500/20 text-purple-400 px-3 py-1 rounded-lg text-xs font-extrabold">
                        Lv. {player.level}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-300 font-semibold">{player.game}</td>
                    <td className="py-4 px-6 text-sm font-black text-white">{player.winRate}</td>
                    <td className="py-4 px-6">{getStatusBadge(player.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-16 text-center">
                    <IoPeopleOutline className="text-4xl text-gray-700 mx-auto mb-3" />
                    <div className="text-sm font-bold text-white">No Players Found</div>
                    <p className="text-gray-500 text-xs mt-0.5">Try searching for alternative gamer tag keywords.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}