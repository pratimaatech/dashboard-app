import { useState } from "react";
import { 
  IoGridOutline, IoPeopleOutline, IoPersonOutline, IoGameController, 
  IoDiceOutline, IoBriefcaseOutline, IoCalendarOutline, IoRefreshOutline,
  IoGitBranchOutline, IoWalletOutline, IoSwapHorizontalOutline, 
  IoAlertCircleOutline, IoTrendingUpOutline, IoSearchOutline, IoAddCircleOutline
} from "react-icons/io5";

export default function ClientManagement() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
 
  const subTabs = [
    { name: "Dashboard", icon: <IoGridOutline /> },
    { name: "Agent Listing", icon: <IoPeopleOutline /> },
    { name: "My Account", icon: <IoPersonOutline /> },
    { name: "Sports Settlement", icon: <IoGameController /> },
    { name: "Casino Settlement", icon: <IoDiceOutline /> },
    { name: "Executives", icon: <IoBriefcaseOutline /> },
  ];

  // Dummy Agent Data
  const agents = [
    { id: "agent001", name: "Agent One", share: "80%", balance: "99,53,175.00", status: "Active", downline: "12 players" },
    { id: "agent002", name: "Agent Two", share: "75%", balance: "12,45,000.00", status: "Active", downline: "8 players" },
    { id: "agent003", name: "Agent Three", share: "85%", balance: "4,50,000.00", status: "Blocked", downline: "0 players" },
    { id: "agent004", name: "Agent Four", share: "70%", balance: "0.00", status: "Active", downline: "2 players" },
  ];

  const filteredAgents = agents.filter(agent => 
    agent.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const overviewCards = [
    {
      id: 1,
      val: "1",
      label: "Staff in Downline",
      sub: "Active now: 1 →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#2563eb]",
      activeClass: "bg-[#111933] border-2 border-[#2563eb] shadow-[0_0_20px_rgba(37,99,235,0.6)] scale-[1.015]",
      iconClass: "bg-blue-600/10 text-blue-500",
      icon: <IoGitBranchOutline />
    },
    {
      id: 2,
      val: "2",
      label: "Players Under You",
      sub: "New today: 0 →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#2563eb]",
      activeClass: "bg-[#111933] border-2 border-[#2563eb] shadow-[0_0_20px_rgba(37,99,235,0.6)] scale-[1.015]",
      iconClass: "bg-blue-600/10 text-blue-400",
      icon: <IoPeopleOutline />
    },
    {
      id: 3,
      val: "99,00,00,000.00",
      label: "Your Balance",
      sub: "Own staff balance: 0.00 →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#eab308]",
      activeClass: "bg-[#111933] border-2 border-[#eab308] shadow-[0_0_20px_rgba(234,179,8,0.6)] scale-[1.015]",
      iconClass: "bg-yellow-500/10 text-yellow-500",
      icon: <IoWalletOutline />
    },
    {
      id: 4,
      val: "99,53,175.00",
      label: "Direct Tree Balance",
      sub: "Credit Limit: 1,00,00,000.00 →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#8b5cf6]",
      activeClass: "bg-[#111933] border-2 border-[#8b5cf6] shadow-[0_0_20px_rgba(139,92,246,0.6)] scale-[1.015]",
      iconClass: "bg-purple-500/10 text-purple-400",
      icon: <IoWalletOutline />
    },
    {
      id: 5,
      val: "1,00,00,000.00",
      label: "Balance Transferred",
      sub: "1 transactions →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#10b981]",
      activeClass: "bg-[#111933] border-2 border-[#10b981] shadow-[0_0_20px_rgba(16,185,129,0.6)] scale-[1.015]",
      iconClass: "bg-emerald-500/10 text-emerald-500",
      icon: <IoSwapHorizontalOutline />
    },
    {
      id: 6,
      val: "0.00",
      label: "Casino CT Settled",
      sub: "Today: 0.00 →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#8b5cf6]",
      activeClass: "bg-[#111933] border-2 border-[#8b5cf6] shadow-[0_0_20px_rgba(139,92,246,0.6)] scale-[1.015]",
      iconClass: "bg-purple-500/10 text-purple-400",
      icon: <IoDiceOutline />
    },
    {
      id: 7,
      val: "0",
      label: "Today's Activity",
      sub: "Balance today: 0.00 →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#eab308]",
      activeClass: "bg-[#111933] border-2 border-[#eab308] shadow-[0_0_20px_rgba(234,179,8,0.6)] scale-[1.015]",
      iconClass: "bg-yellow-500/10 text-yellow-500",
      icon: <IoCalendarOutline />
    },
    {
      id: 8,
      val: "0.00",
      label: "Pending Casino GT",
      sub: "All settled →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#10b981]",
      activeClass: "bg-[#111933] border-2 border-[#10b981] shadow-[0_0_20px_rgba(16,185,129,0.6)] scale-[1.015]",
      iconClass: "bg-emerald-500/10 text-emerald-400",
      icon: <IoTrendingUpOutline />
    },
    {
      id: 9,
      val: "0.00",
      label: "Net Exposure",
      sub: "Live across downline →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#ef4444]",
      activeClass: "bg-[#111933] border-2 border-[#ef4444] shadow-[0_0_20px_rgba(239,68,68,0.6)] scale-[1.015]",
      iconClass: "bg-red-500/10 text-red-500",
      icon: <IoAlertCircleOutline />
    },
    {
      id: 10,
      val: "0",
      label: "New Staff Today",
      sub: "New players today: 0 →",
      bgClass: "bg-[#111933] border border-white/5 border-t-[3px] border-t-[#2563eb]",
      activeClass: "bg-[#111933] border-2 border-[#2563eb] shadow-[0_0_20px_rgba(37,99,235,0.6)] scale-[1.015]",
      iconClass: "bg-blue-500/10 text-blue-500",
      icon: <IoPeopleOutline />
    }
  ];

  return (
    <div className="flex-1 bg-transparent min-h-screen text-white flex flex-col font-sans select-none animate-fade-in">
      {/* Sub-Navigation Tabs Bar */}
      <div className="bg-[#080e1a] border-b border-white/5 px-6 flex items-center gap-6 overflow-x-auto scrollbar-none">
        {subTabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 py-3.5 text-xs font-bold transition-all duration-200 border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === tab.name
                ? "border-blue-600 text-blue-500"
                : "border-transparent text-gray-500 hover:text-gray-300"
            }`}
          >
            {tab.icon}
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Dynamic View Injection */}
      <div className="p-6 space-y-6 flex-1 max-w-[1600px] mx-auto w-full">
        {activeTab === "Dashboard" && (
          <div className="space-y-6">
            {/* Title Bar */}
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">Management Overview</h2>
                <p className="text-[10px] text-gray-500 mt-0.5">Super Admin - SuperAdmin</p>
              </div>

              {/* Date & Refresh */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-[#0c1220] border border-white/5 rounded-xl px-4 py-2 text-xs font-semibold text-gray-400">
                  <IoCalendarOutline className="text-sm text-blue-500" />
                  <span>Mon, May 18</span>
                </div>
                <button className="p-2.5 bg-[#0c1220] border border-white/5 rounded-xl text-gray-400 hover:text-white transition-colors cursor-pointer hover:border-white/10 active:scale-95">
                  <IoRefreshOutline className="text-sm" />
                </button>
              </div>
            </div>

            {/* 10 Stats Cards Rows Grid */}
            <div className="space-y-5">
              {/* Row 1: Cards 1 - 4 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {overviewCards.slice(0, 4).map((card) => (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCard(card.id)}
                    className={`p-4 rounded-2xl flex flex-col justify-between h-[125px] transition-all duration-300 cursor-pointer ${
                      selectedCard === card.id ? card.activeClass : card.bgClass
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${card.iconClass}`}>
                      {card.icon}
                    </div>
                    <div className="mt-2 text-left">
                      <div className="text-xl lg:text-2xl font-black text-white leading-tight">{card.val}</div>
                      <div className="text-[10px] text-gray-400 font-semibold mt-0.5">{card.label}</div>
                      <div className="text-[9px] text-gray-500 mt-1 cursor-pointer hover:text-gray-300">
                        {card.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Row 2: Cards 5 - 7 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {overviewCards.slice(4, 7).map((card) => (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCard(card.id)}
                    className={`p-4 rounded-2xl flex flex-col justify-between h-[125px] transition-all duration-300 cursor-pointer ${
                      selectedCard === card.id ? card.activeClass : card.bgClass
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${card.iconClass}`}>
                      {card.icon}
                    </div>
                    <div className="mt-2 text-left">
                      <div className="text-xl lg:text-2xl font-black text-white leading-tight">{card.val}</div>
                      <div className="text-[10px] text-gray-400 font-semibold mt-0.5">{card.label}</div>
                      <div className="text-[9px] text-gray-500 mt-1 cursor-pointer hover:text-gray-300">
                        {card.sub}
                      </div>
                    </div>
                  </div>
                ))}
                {/* 4th column placeholder */}
                <div className="hidden lg:block"></div>
              </div>

              {/* Row 3: Cards 8 - 10 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {overviewCards.slice(7, 10).map((card) => (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCard(card.id)}
                    className={`p-4 rounded-2xl flex flex-col justify-between h-[125px] transition-all duration-300 cursor-pointer ${
                      selectedCard === card.id ? card.activeClass : card.bgClass
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${card.iconClass}`}>
                      {card.icon}
                    </div>
                    <div className="mt-2 text-left">
                      <div className="text-xl lg:text-2xl font-black text-white leading-tight">{card.val}</div>
                      <div className="text-[10px] text-gray-400 font-semibold mt-0.5">{card.label}</div>
                      <div className="text-[9px] text-gray-500 mt-1 cursor-pointer hover:text-gray-300">
                        {card.sub}
                      </div>
                    </div>
                  </div>
                ))}
                {/* 4th column placeholder */}
                <div className="hidden lg:block"></div>
              </div>
            </div>

            {/* Staff / Player Registrations Graphs (Dotted placeholders exactly as shown in SS1) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Card Graph 1 */}
              <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/5">
                  <IoTrendingUpOutline className="text-blue-500 text-base" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Staff Registrations - Last 7 days</span>
                </div>
                <div className="h-[180px] w-full flex flex-col justify-between py-2 relative border border-white/[0.03] rounded-xl bg-white/[0.005] p-3">
                  {/* Grid Lines */}
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  {/* Empty/No Registrations state text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-gray-600 tracking-widest uppercase">No Staff Registered</span>
                  </div>
                </div>
              </div>

              {/* Card Graph 2 */}
              <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/5">
                  <IoTrendingUpOutline className="text-blue-500 text-base" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Player Registrations - Last 7 days</span>
                </div>
                <div className="h-[180px] w-full flex flex-col justify-between py-2 relative border border-white/[0.03] rounded-xl bg-white/[0.005] p-3">
                  {/* Grid Lines */}
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
                  {/* Empty/No Registrations state text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-gray-600 tracking-widest uppercase">No Players Registered</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Downline distribution and Leaderboards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Downline Role Distribution */}
              <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl flex flex-col justify-between min-h-[160px]">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/5">
                  <IoGitBranchOutline className="text-blue-500 text-base" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Downline Role Distribution</span>
                </div>
                <div className="flex-1 flex items-center justify-center py-4">
                  <span className="text-[10px] font-bold text-gray-600 tracking-widest uppercase">No Distribution Metrics Loaded</span>
                </div>
              </div>

              {/* Top Downline Staff (agent001) */}
              <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl flex flex-col min-h-[160px]">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/5">
                  <IoPeopleOutline className="text-emerald-500 text-base" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Top Downline Staff</span>
                </div>
                <div className="flex-1 overflow-x-auto mt-4">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/5 text-gray-500 pb-2">
                        <th className="pb-2 font-bold uppercase tracking-wider">Agent ID</th>
                        <th className="pb-2 text-right font-bold uppercase tracking-wider">Tree Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-white/5/20 hover:bg-white/[0.01]">
                        <td className="py-2.5 font-bold text-blue-400">agent001</td>
                        <td className="py-2.5 text-right font-black text-white">99,53,175.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Agent Listing" && (
          <div className="space-y-6">
            {/* Header controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0c1220] border border-white/5 p-5 rounded-2xl">
              <div className="relative w-full md:w-[320px]">
                <IoSearchOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-lg" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Agent ID or Name..."
                  className="w-full pl-11 pr-4 py-2 bg-[#090d19] border border-white/5 rounded-xl text-white text-xs outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <button className="flex items-center gap-2 bg-[#1d4ed8] hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer">
                <IoAddCircleOutline className="text-base" />
                <span>Add Agent</span>
              </button>
            </div>

            {/* Agents Table */}
            <div className="bg-[#0c1220] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/[0.01]">
                      <th className="py-4 px-6 font-bold uppercase tracking-wider text-gray-400">Agent ID</th>
                      <th className="py-4 px-6 font-bold uppercase tracking-wider text-gray-400">Gamer Name</th>
                      <th className="py-4 px-6 font-bold uppercase tracking-wider text-gray-400">Downline Share</th>
                      <th className="py-4 px-6 font-bold uppercase tracking-wider text-gray-400">Gamer Balance</th>
                      <th className="py-4 px-6 font-bold uppercase tracking-wider text-gray-400">Active Downline</th>
                      <th className="py-4 px-6 font-bold uppercase tracking-wider text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredAgents.map(agent => (
                      <tr key={agent.id} className="hover:bg-white/[0.01] transition-colors">
                        <td className="py-4.5 px-6 font-bold text-blue-400">{agent.id}</td>
                        <td className="py-4.5 px-6 font-semibold text-gray-300">{agent.name}</td>
                        <td className="py-4.5 px-6 font-semibold text-gray-300">{agent.share}</td>
                        <td className="py-4.5 px-6 font-black text-white">{agent.balance}</td>
                        <td className="py-4.5 px-6 font-semibold text-gray-300">{agent.downline}</td>
                        <td className="py-4.5 px-6">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            agent.status === "Active" 
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                              : "bg-red-500/10 text-red-400 border border-red-500/20"
                          }`}>
                            {agent.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "My Account" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl md:col-span-1 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-black">
                S
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Super Admin</h3>
                <p className="text-xs text-gray-500 mt-1">SuperAdmin@addaplay.com</p>
              </div>
              <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-[10px] font-bold">
                Global Super Admin Privilege
              </span>
            </div>

            <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl md:col-span-2 space-y-6">
              <h3 className="text-sm font-bold text-white border-b border-white/5 pb-3 uppercase tracking-wider">Account Credentials</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Lobby Node Username</div>
                  <div className="text-xs text-white font-bold bg-[#090d19] border border-white/5 p-3 rounded-xl mt-1.5">SuperAdmin</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Access Privileges</div>
                  <div className="text-xs text-white font-bold bg-[#090d19] border border-white/5 p-3 rounded-xl mt-1.5">All Privileges (Read, Write, Edit, Delete)</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {(activeTab === "Sports Settlement" || activeTab === "Casino Settlement") && (
          <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center min-h-[300px] text-center">
            <IoDiceOutline className="text-4xl text-gray-600 mb-3" />
            <h3 className="text-sm font-bold text-white">{activeTab} Sheets</h3>
            <p className="text-xs text-gray-500 mt-1">All downline transactions and sheets are settled up to date.</p>
          </div>
        )}

        {activeTab === "Executives" && (
          <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center min-h-[300px] text-center">
            <IoBriefcaseOutline className="text-4xl text-gray-600 mb-3" />
            <h3 className="text-sm font-bold text-white">Administrative Executives</h3>
            <p className="text-xs text-gray-500 mt-1">Manage sub-admin profiles and tier executive hierarchies.</p>
          </div>
        )}
      </div>
    </div>
  );
}
