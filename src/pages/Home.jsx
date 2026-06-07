import { 
  IoGridOutline, IoStatsChartOutline, IoAlertCircleOutline, IoTrendingUpOutline, 
  IoServerOutline, IoShieldCheckmarkOutline, IoTimeOutline, IoReaderOutline
} from "react-icons/io5";

export default function Home() {
  const stats = [
    {
      title: "System Performance",
      value: "99.98%",
      change: "All systems operational",
      icon: <IoServerOutline className="text-xl text-blue-500" />,
    },
    {
      title: "Active Logins",
      value: "1,245",
      change: "Active admin nodes: 4",
      icon: <IoStatsChartOutline className="text-xl text-emerald-500" />,
    },
    {
      title: "Security Integrity",
      value: "SECURE",
      change: "SSL & firewall fully active",
      icon: <IoShieldCheckmarkOutline className="text-xl text-purple-500" />,
    },
    {
      title: "Turnover Transferred",
      value: "1,00,00,000.00",
      change: "1 transaction completed",
      icon: <IoTrendingUpOutline className="text-xl text-yellow-500" />,
    },
  ];

  const recentLogs = [
    {
      action: "Admin Login Success",
      details: "SuperAdmin successfully logged in from client node 1.",
      time: "Just now",
      status: "Info",
    },
    {
      action: "Balance Settled",
      details: "Transferred 1,00,00,000.00 credit to downline agent001.",
      time: "2 hours ago",
      status: "Success",
    },
    {
      action: "Backup Completed",
      details: "Daily downline system database backup executed cleanly.",
      time: "4 hours ago",
      status: "Info",
    },
  ];

  return (
    <div className="flex-1 bg-transparent min-h-screen text-white p-6 space-y-6 font-sans select-none animate-fade-in">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">Main Admin Dashboard</h2>
        <p className="text-[10px] text-gray-500 mt-0.5">Super Admin - Global Portal Status Center</p>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-[#0c1220] border border-white/5 rounded-xl p-5 flex items-center justify-between transition-all duration-200 hover:scale-[1.01]"
          >
            <div className="space-y-1 text-left">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">{stat.title}</span>
              <div className="text-xl font-black text-white">{stat.value}</div>
              <span className="text-[9px] text-gray-600 block">{stat.change}</span>
            </div>
            <div className="p-2.5 bg-white/[0.02] border border-white/5 rounded-xl">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Server Operations */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 pb-2">
            <IoStatsChartOutline className="text-blue-500 text-lg" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Node System Health</h3>
          </div>

          <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl space-y-4">
            <div className="h-[200px] w-full flex flex-col justify-between py-2 relative border border-white/[0.03] rounded-xl bg-white/[0.005] p-3">
              {/* Grid Lines */}
              <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
              <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
              <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
              <div className="border-b border-dashed border-white/[0.04] w-full h-[1px]"></div>
              {/* Healthy state label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] font-bold text-emerald-400 tracking-widest uppercase bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  All Systems Operating Normally
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Operational Logs */}
        <div className="bg-[#0c1220] border border-white/5 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <IoTimeOutline className="text-blue-500 text-lg" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Portal Logs</h3>
          </div>

          <div className="space-y-4 text-left">
            {recentLogs.map((log, idx) => (
              <div key={idx} className="flex gap-3 items-start border-b border-white/5/20 pb-4 last:border-b-0 last:pb-0">
                <div className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                  log.status === "Success" ? "bg-emerald-500 animate-pulse" : "bg-blue-500"
                }`}></div>
                <div>
                  <div className="text-xs text-white font-bold">{log.action}</div>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
                    {log.details}
                  </p>
                  <span className="text-[9px] text-gray-600 block mt-1">{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}