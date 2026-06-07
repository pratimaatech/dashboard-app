import { IoNotificationsOutline, IoWallet } from "react-icons/io5";

export default function Header() {
  return (
    <header className="bg-[#080e1a] border-b border-white/5 px-6 py-3 flex justify-between items-center sticky top-0 z-40 font-sans select-none">
      {/* Title */}
      <div className="flex items-center">
        <h1 className="text-sm font-semibold text-white tracking-wide">
          Admin management
        </h1>
      </div>

      {/* Action Items */}
      <div className="flex items-center gap-4">
        {/* Wallet Balance Capsule */}
        <div className="flex items-center gap-2 bg-[#0c1220] border border-amber-500/30 rounded-xl px-4 py-1.5 shadow-md shadow-amber-500/5">
          <IoWallet className="text-amber-500 text-sm" />
          <span className="text-xs font-bold text-amber-400 tracking-wide">
            990,000,000.00
          </span>
        </div>

        {/* Notifications Bell */}
        <button className="p-2 text-gray-400 hover:text-white rounded-lg transition-colors relative cursor-pointer">
          <IoNotificationsOutline className="text-lg" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
        </button>

        {/* Profile Card Capsule */}
        <div className="flex items-center gap-2.5 px-3 py-1 bg-[#0c1220] border border-white/5 rounded-xl">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white font-extrabold text-xs">
            S
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-[10px] font-bold text-white leading-none">Super Admin</div>
            <div className="text-[8px] text-gray-500 mt-0.5">SuperAdmin</div>
          </div>
        </div>
      </div>
    </header>
  );
}