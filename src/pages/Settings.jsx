import { useState } from "react";
import { IoEyeOutline, IoLockClosedOutline, IoSaveOutline, IoVolumeHighOutline } from "react-icons/io5";

export default function Settings() {
  const [graphicsPreset, setGraphicsPreset] = useState("Ultra");
  const [rayTracing, setRayTracing] = useState(true);
  const [masterVolume, setMasterVolume] = useState(80);
  const [musicVolume, setMusicVolume] = useState(50);
  const [isPrivate, setIsPrivate] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const saveSettings = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-wide">System Settings</h2>
          <p className="text-gray-500 text-xs mt-1">Configure client graphics, volume balances, and account security</p>
        </div>
        <button
          onClick={saveSettings}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-purple-500/25 transition-all duration-300 cursor-pointer active:scale-95"
        >
          <IoSaveOutline className="text-lg" />
          <span>{isSaved ? "Saved!" : "Save Changes"}</span>
        </button>
      </div>

      {/* Main Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Graphics Section */}
        <div className="bg-[#0b0c10] border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <IoEyeOutline className="text-purple-500 text-xl" />
            <h3 className="text-lg font-bold text-white">Graphics & Rendering</h3>
          </div>

          <div className="space-y-5">
            {/* Graphics Preset */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase">Quality Preset</label>
              <select
                value={graphicsPreset}
                onChange={(e) => setGraphicsPreset(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 text-sm text-white focus:border-purple-500/50 outline-none transition-colors"
              >
                <option value="Low" className="bg-neutral-900">Low Performance (Battery Saver)</option>
                <option value="Medium" className="bg-neutral-900">Medium Balance</option>
                <option value="High" className="bg-neutral-900">High Resolution</option>
                <option value="Ultra" className="bg-neutral-900">Ultra Overclock Settings</option>
              </select>
            </div>

            {/* Raytracing Toggle */}
            <div className="flex justify-between items-center py-2.5 border-t border-white/5">
              <div>
                <div className="text-sm font-bold text-white">Realtime Ray-Tracing</div>
                <p className="text-[10px] text-gray-500 mt-0.5">Enables beautiful dynamically cast shadows and reflections.</p>
              </div>
              <button
                onClick={() => setRayTracing(!rayTracing)}
                className={`w-12 h-6.5 rounded-full transition-all duration-300 relative cursor-pointer shrink-0 ${
                  rayTracing ? "bg-purple-600" : "bg-white/10"
                }`}
              >
                <span
                  className={`w-5.5 h-5.5 rounded-full bg-white absolute top-0.5 transition-all duration-300 ${
                    rayTracing ? "left-[22px]" : "left-1"
                  }`}
                ></span>
              </button>
            </div>
          </div>
        </div>

        {/* Audio Section */}
        <div className="bg-[#0b0c10] border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <IoVolumeHighOutline className="text-purple-500 text-xl" />
            <h3 className="text-lg font-bold text-white">Audio Calibration</h3>
          </div>

          <div className="space-y-6">
            {/* Master Volume */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-400 uppercase">Master Volume</span>
                <span className="text-white font-bold">{masterVolume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={masterVolume}
                onChange={(e) => setMasterVolume(parseInt(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
              />
            </div>

            {/* Music Volume */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-400 uppercase">Ambient Music Volume</span>
                <span className="text-white font-bold">{musicVolume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={musicVolume}
                onChange={(e) => setMusicVolume(parseInt(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Account & Privacy Section */}
        <div className="bg-[#0b0c10] border border-white/5 rounded-3xl p-6 space-y-6 md:col-span-2">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <IoLockClosedOutline className="text-purple-500 text-xl" />
            <h3 className="text-lg font-bold text-white">Account Privacy & Security</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/5">
            {/* Privacy */}
            <div className="space-y-4 md:pr-4">
              <div className="flex justify-between items-center py-2.5">
                <div>
                  <div className="text-sm font-bold text-white">Private Gamer Profile</div>
                  <p className="text-[10px] text-gray-500 mt-0.5">Hide stats and active games from search engines.</p>
                </div>
                <button
                  onClick={() => setIsPrivate(!isPrivate)}
                  className={`w-12 h-6.5 rounded-full transition-all duration-300 relative cursor-pointer shrink-0 ${
                    isPrivate ? "bg-purple-600" : "bg-white/10"
                  }`}
                >
                  <span
                    className={`w-5.5 h-5.5 rounded-full bg-white absolute top-0.5 transition-all duration-300 ${
                      isPrivate ? "left-[22px]" : "left-1"
                    }`}
                  ></span>
                </button>
              </div>
            </div>

            {/* Security */}
            <div className="space-y-4 md:pl-8 pt-4 md:pt-0">
              <div className="flex justify-between items-center py-2.5">
                <div>
                  <div className="text-sm font-bold text-white">Two-Factor Authentication</div>
                  <p className="text-[10px] text-gray-500 mt-0.5">Require an authenticator pin to enter lobby server nodes.</p>
                </div>
                <button
                  onClick={() => setTwoFactor(!twoFactor)}
                  className={`w-12 h-6.5 rounded-full transition-all duration-300 relative cursor-pointer shrink-0 ${
                    twoFactor ? "bg-purple-600" : "bg-white/10"
                  }`}
                >
                  <span
                    className={`w-5.5 h-5.5 rounded-full bg-white absolute top-0.5 transition-all duration-300 ${
                      twoFactor ? "left-[22px]" : "left-1"
                    }`}
                  ></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}