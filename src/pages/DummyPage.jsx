import { useLocation } from "react-router-dom";
import { IoReaderOutline } from "react-icons/io5";

export default function DummyPage() {
  const location = useLocation();
  
  // Format pathname like "/dashboard/user-kyc" to "User KYC"
  const getPageTitle = () => {
    const parts = location.pathname.split("/");
    const lastPart = parts[parts.length - 1] || "Dashboard";
    return lastPart
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const title = getPageTitle();

  return (
    <div className="flex-1 bg-transparent min-h-screen text-white p-6 space-y-6 font-sans select-none animate-fade-in">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">{title} Panel</h2>
        <p className="text-[10px] text-gray-500 mt-0.5">Super Admin - Mapped under dynamic node context</p>
      </div>

      {/* Stats Summary Block */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#0c1220] border border-white/5 p-4 rounded-xl">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Actions</div>
          <div className="text-xl font-black text-white mt-1">1,245</div>
          <div className="text-[9px] text-gray-600 mt-1">Processed today: 12</div>
        </div>
        <div className="bg-[#0c1220] border border-white/5 p-4 rounded-xl">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Status Node</div>
          <div className="text-xl font-black text-emerald-400 mt-1">OPERATIONAL</div>
          <div className="text-[9px] text-gray-600 mt-1">Sync status: OK</div>
        </div>
        <div className="bg-[#0c1220] border border-white/5 p-4 rounded-xl">
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Pending Tasks</div>
          <div className="text-xl font-black text-white mt-1">0</div>
          <div className="text-[9px] text-gray-600 mt-1">No pending actions</div>
        </div>
      </div>

      {/* Main Content Area Table */}
      <div className="bg-[#0c1220] border border-white/5 p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/5">
          <IoReaderOutline className="text-blue-500 text-base" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">{title} Data Sheets</span>
        </div>
        
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-gray-500 pb-2">
                <th className="pb-2 font-bold uppercase tracking-wider">Timestamp</th>
                <th className="pb-2 font-bold uppercase tracking-wider">Node ID</th>
                <th className="pb-2 font-bold uppercase tracking-wider">Operation Details</th>
                <th className="pb-2 text-right font-bold uppercase tracking-wider">Log Reference</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/5/20 hover:bg-white/[0.01]">
                <td className="py-3 text-gray-400">2026-05-18 19:40:00</td>
                <td className="py-3 font-bold text-blue-400">NODE_VAL_992</td>
                <td className="py-3 text-gray-300">Simulated system health check pass.</td>
                <td className="py-3 text-right font-semibold text-gray-400">REF_A90</td>
              </tr>
              <tr className="border-b border-white/5/20 hover:bg-white/[0.01]">
                <td className="py-3 text-gray-400">2026-05-18 18:22:15</td>
                <td className="py-3 font-bold text-blue-400">NODE_VAL_914</td>
                <td className="py-3 text-gray-300">Routine clearing of temp transactions files.</td>
                <td className="py-3 text-right font-semibold text-gray-400">REF_B18</td>
              </tr>
              <tr className="border-b border-white/5/20 hover:bg-white/[0.01]">
                <td className="py-3 text-gray-400">2026-05-18 17:05:00</td>
                <td className="py-3 font-bold text-blue-400">NODE_VAL_881</td>
                <td className="py-3 text-gray-300">Synchronized downline branch parameters.</td>
                <td className="py-3 text-right font-semibold text-gray-400">REF_C22</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
