import { NavLink, useNavigate } from "react-router-dom";
import { 
  IoGridOutline, IoPeopleOutline, IoDocumentTextOutline, IoCardOutline, 
  IoWalletOutline, IoTicketOutline, IoBarChartOutline, IoBriefcaseOutline, 
  IoGitMergeOutline, IoJournalOutline, IoStatsChartOutline, IoCalendarOutline, 
  IoShieldCheckmarkOutline, IoStarOutline, IoArrowDownCircleOutline, 
  IoArrowUpCircleOutline, IoReaderOutline, IoLogOutOutline, IoChevronDownOutline 
} from "react-icons/io5";

export default function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("login");
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between w-full px-3 py-2 rounded-lg transition-all duration-200 text-xs font-semibold ${
      isActive
        ? "bg-[#1d4ed8] text-white shadow-lg shadow-blue-500/20"
        : "text-gray-400 hover:text-white hover:bg-white/5"
    }`;

  const renderLink = (to, icon, label) => (
    <NavLink to={to} className={linkClass}>
      <div className="flex items-center gap-3">
        {icon}
        <span>{label}</span>
      </div>
    </NavLink>
  );

  return (
    <div className="w-[240px] bg-[#080e1a] border-r border-white/5 text-white flex flex-col h-screen shrink-0 overflow-hidden font-sans select-none">
      {/* Brand Header */}
      <div className="px-5 py-4.5 border-b border-white/5 flex items-center">
        <span className="text-[17px] font-bold tracking-tight text-white">
          Addaplay
        </span>
      </div>

      {/* Super Admin Profile card */}
      <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3 bg-white/[0.01]">
        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center shrink-0 text-white font-extrabold text-sm tracking-wide shadow-inner">
          S
        </div>
        <div className="overflow-hidden">
          <div className="text-xs font-bold text-white truncate leading-tight">Super Admin</div>
          <div className="text-[10px] text-gray-500 truncate mt-0.5">SuperAdmin</div>
        </div>
      </div>

      {/* Scrollable Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 scrollbar-thin scrollbar-thumb-white/5 scrollbar-track-transparent">
        {/* MAIN */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-3 mb-1">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Main</span>
            <IoChevronDownOutline className="text-[9px] text-gray-600" />
          </div>
          {renderLink("/dashboard/home", <IoGridOutline className="text-sm shrink-0" />, "Dashboard")}
          {renderLink("/dashboard/users", <IoPeopleOutline className="text-sm shrink-0" />, "Users")}
          {renderLink("/dashboard/user-reports", <IoDocumentTextOutline className="text-sm shrink-0" />, "User Reports")}
          {renderLink("/dashboard/user-kyc", <IoCardOutline className="text-sm shrink-0" />, "User KYC")}
          {renderLink("/dashboard/wallet", <IoWalletOutline className="text-sm shrink-0" />, "Wallet")}
          {renderLink("/dashboard/redeem-codes", <IoTicketOutline className="text-sm shrink-0" />, "Redeem Codes")}
          {renderLink("/dashboard/turnover-report", <IoBarChartOutline className="text-sm shrink-0" />, "Turnover Report")}
        </div>

        {/* ADMIN */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-3 mb-1">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Admin</span>
            <IoChevronDownOutline className="text-[9px] text-gray-600" />
          </div>
          {renderLink("/dashboard/client-management", <IoBriefcaseOutline className="text-sm shrink-0" />, "Client Management")}
          {renderLink("/dashboard/percentage-hierarchy", <IoGitMergeOutline className="text-sm shrink-0" />, "Percentage Hierarchy")}
        </div>

        {/* HISTORY */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-3 mb-1">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">History</span>
            <IoChevronDownOutline className="text-[9px] text-gray-600" />
          </div>
          {renderLink("/dashboard/bet-history", <IoJournalOutline className="text-sm shrink-0" />, "Bet History")}
        </div>

        {/* SPORTS EXCHANGE */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-3 mb-1">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Sports Exchange</span>
            <IoChevronDownOutline className="text-[9px] text-gray-600" />
          </div>
          {renderLink("/dashboard/sports-dashboard", <IoStatsChartOutline className="text-sm shrink-0" />, "Sports Dashboard")}
          {renderLink("/dashboard/sports-betting", <IoCalendarOutline className="text-sm shrink-0" />, "Sports Betting")}
          {renderLink("/dashboard/market-settlement", <IoShieldCheckmarkOutline className="text-sm shrink-0" />, "Market Settlement")}
          {renderLink("/dashboard/fancy-settlement", <IoStarOutline className="text-sm shrink-0" />, "Fancy Settlement")}
        </div>

        {/* TRANSACTIONS */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-3 mb-1">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Transactions</span>
            <IoChevronDownOutline className="text-[9px] text-gray-600" />
          </div>
          {renderLink("/dashboard/deposit", <IoArrowDownCircleOutline className="text-sm shrink-0" />, "Deposit")}
          {renderLink("/dashboard/withdraw", <IoArrowUpCircleOutline className="text-sm shrink-0" />, "Withdraw")}
          {renderLink("/dashboard/account-statement", <IoReaderOutline className="text-sm shrink-0" />, "Account Statement")}
        </div>
      </div>

      {/* Log Out at the bottom */}
      <div className="p-4 border-t border-white/5 bg-[#050912]">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 text-xs font-semibold cursor-pointer active:scale-95"
        >
          <IoLogOutOutline className="text-base" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}