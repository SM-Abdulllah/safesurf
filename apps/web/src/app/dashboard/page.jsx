import { useState } from "react";
import {
  Shield,
  BarChart3,
  FileText,
  Settings,
  Clock,
  AlertTriangle,
  CheckCircle,
  User,
  Crown,
  LogOut,
} from "lucide-react";
import useUser from "@/utils/useUser";
import useAuth from "@/utils/useAuth";

export default function Dashboard() {
  const { data: user, loading: userLoading } = useUser();
  const { signOut } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [protectionMode, setProtectionMode] = useState("safe");

  // Mock data for demonstration
  const threatStats = {
    todayBlocked: 5,
    weeklyBlocked: 23,
    totalBlocked: 156,
  };

  const recentThreats = [
    {
      id: 1,
      type: "phishing",
      icon: "⚠️",
      description: "Phishing attempt blocked on fakebanksite.com",
      time: "2 minutes ago",
      status: "blocked",
    },
    {
      id: 2,
      type: "malware",
      icon: "🛡️",
      description: "Malicious download prevented",
      time: "15 minutes ago",
      status: "blocked",
    },
    {
      id: 3,
      type: "adult",
      icon: "🔞",
      description: "Adult content filtered",
      time: "1 hour ago",
      status: "blocked",
    },
    {
      id: 4,
      type: "suspicious",
      icon: "⚡",
      description: "Suspicious link detected and blocked",
      time: "2 hours ago",
      status: "warning",
    },
  ];

  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] dark:bg-[#0A0A0A] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#206EFF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] dark:bg-[#0A0A0A] flex items-center justify-center p-4">
        <div className="text-center">
          <Shield size={48} className="text-[#206EFF] mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#2B2B2B] dark:text-white mb-2 font-sora">
            Please Sign In
          </h1>
          <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mb-6 font-inter">
            You need to be signed in to access the SafeSurf AI dashboard.
          </p>
          <a
            href="/account/signin"
            className="inline-flex items-center px-6 py-3 bg-[#206EFF] hover:bg-[#1E5BCC] text-white font-semibold rounded-lg transition-colors duration-200 font-inter"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  const renderDashboardContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white dark:bg-[#262626] rounded-2xl border border-[#E4E4E4] dark:border-[#404040] p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#30C980]/10 rounded-full mb-4">
                <Shield size={32} className="text-[#30C980]" />
              </div>
              <h3 className="text-xl font-bold text-[#2B2B2B] dark:text-white mb-2 font-sora">
                You're Protected
              </h3>
              <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mb-4 font-inter">
                {threatStats.todayBlocked} threats blocked today
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#30C980]/10 rounded-full">
                <CheckCircle size={16} className="text-[#30C980]" />
                <span className="text-sm font-medium text-[#30C980] font-inter">
                  Active Protection
                </span>
              </div>
            </div>

            {/* Protection Mode Toggle */}
            <div className="bg-white dark:bg-[#262626] rounded-2xl border border-[#E4E4E4] dark:border-[#404040] p-6">
              <h4 className="text-lg font-semibold text-[#2B2B2B] dark:text-white mb-4 font-sora">
                Protection Mode
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { key: "safe", label: "Safe Mode", desc: "Basic protection" },
                  {
                    key: "strict",
                    label: "Strict Mode",
                    desc: "Enhanced protection",
                  },
                  {
                    key: "parental",
                    label: "Parental Mode",
                    desc: "Family-safe browsing",
                  },
                ].map((mode) => (
                  <button
                    key={mode.key}
                    onClick={() => setProtectionMode(mode.key)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      protectionMode === mode.key
                        ? "border-[#206EFF] bg-[#206EFF]/5"
                        : "border-[#E4E4E4] dark:border-[#404040] hover:border-[#206EFF]/50"
                    }`}
                  >
                    <div className="font-medium text-[#2B2B2B] dark:text-white text-sm font-inter">
                      {mode.label}
                    </div>
                    <div className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] mt-1 font-inter">
                      {mode.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white dark:bg-[#262626] rounded-2xl border border-[#E4E4E4] dark:border-[#404040] p-6">
              <h4 className="text-lg font-semibold text-[#2B2B2B] dark:text-white mb-4 font-sora">
                Protection Stats
              </h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#206EFF] font-sora">
                    {threatStats.todayBlocked}
                  </div>
                  <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    Today
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#206EFF] font-sora">
                    {threatStats.weeklyBlocked}
                  </div>
                  <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    This Week
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#206EFF] font-sora">
                    {threatStats.totalBlocked}
                  </div>
                  <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    Total
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setActiveTab("logs")}
                className="p-4 bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040] hover:border-[#206EFF]/50 transition-all duration-200 text-left"
              >
                <FileText size={20} className="text-[#206EFF] mb-2" />
                <div className="font-medium text-[#2B2B2B] dark:text-white text-sm font-inter">
                  Check Logs
                </div>
                <div className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  View recent activity
                </div>
              </button>
              <button className="p-4 bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040] hover:border-[#206EFF]/50 transition-all duration-200 text-left">
                <Crown size={20} className="text-[#FFC107] mb-2" />
                <div className="font-medium text-[#2B2B2B] dark:text-white text-sm font-inter">
                  Upgrade to Premium
                </div>
                <div className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Unlock all features
                </div>
              </button>
            </div>
          </div>
        );

      case "logs":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#2B2B2B] dark:text-white font-sora">
                Recent Activity
              </h3>
              <button className="text-sm text-[#206EFF] hover:text-[#1E5BCC] font-inter">
                View Full Logs (Premium)
              </button>
            </div>

            <div className="space-y-3">
              {recentThreats.map((threat) => (
                <div
                  key={threat.id}
                  className="bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040] p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-lg">{threat.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[#2B2B2B] dark:text-white text-sm font-inter">
                        {threat.description}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock
                          size={12}
                          className="text-[#7F7F7F] dark:text-[#AAAAAA]"
                        />
                        <span className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                          {threat.time}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        threat.status === "blocked"
                          ? "bg-[#FF4D4D]/10 text-[#FF4D4D]"
                          : "bg-[#FFC107]/10 text-[#FFC107]"
                      } font-inter`}
                    >
                      {threat.status === "blocked" ? "Blocked" : "Warning"}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center p-6 bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040]">
              <Crown size={32} className="text-[#FFC107] mx-auto mb-3" />
              <h4 className="font-semibold text-[#2B2B2B] dark:text-white mb-2 font-sora">
                Upgrade for Full Logs
              </h4>
              <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] mb-4 font-inter">
                Get detailed history, export options, and advanced filtering
              </p>
              <button className="px-4 py-2 bg-[#206EFF] hover:bg-[#1E5BCC] text-white rounded-lg text-sm font-medium transition-colors duration-200 font-inter">
                Upgrade Now
              </button>
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[#2B2B2B] dark:text-white font-sora">
              Settings
            </h3>

            {/* Language Selection */}
            <div className="bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040] p-4">
              <label className="block text-sm font-medium text-[#2B2B2B] dark:text-white mb-2 font-inter">
                Language
              </label>
              <select className="w-full p-3 border border-[#D9D9D9] dark:border-[#404040] rounded-lg bg-white dark:bg-[#1E1E1E] text-[#2B2B2B] dark:text-white font-inter">
                <option>English</option>
                <option>Urdu</option>
                <option>Roman Urdu</option>
              </select>
            </div>

            {/* Voice Alerts Toggle */}
            <div className="bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[#2B2B2B] dark:text-white font-inter">
                    Voice Alerts
                  </div>
                  <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    Audio notifications for threats
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#206EFF]/20 dark:peer-focus:ring-[#206EFF]/40 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#206EFF]"></div>
                </label>
              </div>
            </div>

            {/* Whitelist/Blacklist Management */}
            <div className="bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040] p-4">
              <button className="w-full text-left">
                <div className="font-medium text-[#2B2B2B] dark:text-white font-inter">
                  Manage Whitelist/Blacklist
                </div>
                <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Add or remove trusted/blocked sites
                </div>
              </button>
            </div>

            {/* Account Section */}
            <div className="bg-white dark:bg-[#262626] rounded-xl border border-[#E4E4E4] dark:border-[#404040] p-4">
              <div className="space-y-4">
                <div>
                  <div className="font-medium text-[#2B2B2B] dark:text-white font-inter">
                    Account
                  </div>
                  <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    {user.email}
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 text-[#FF4D4D] hover:text-[#E03E3E] transition-colors duration-200 font-inter"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] dark:bg-[#0A0A0A]">
      {/* Header */}
      <div className="bg-white dark:bg-[#1A1A1A] border-b border-[#E4E4E4] dark:border-[#333333] p-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#206EFF] rounded-lg flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#2B2B2B] dark:text-white font-sora">
                SafeSurf AI
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#30C980] rounded-full"></div>
            <span className="text-sm font-medium text-[#30C980] font-inter">
              Protected
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {/* Tab Navigation */}
        <div className="bg-white dark:bg-[#1A1A1A] border-b border-[#E4E4E4] dark:border-[#333333] p-1">
          <div className="flex">
            {[
              { key: "dashboard", label: "Dashboard", icon: BarChart3 },
              { key: "logs", label: "Logs", icon: FileText },
              { key: "settings", label: "Settings", icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeTab === tab.key
                      ? "bg-[#206EFF] text-white"
                      : "text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white hover:bg-[#F8F8F8] dark:hover:bg-[#262626]"
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-sm font-medium font-inter">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">{renderDashboardContent()}</div>

        {/* Premium CTA Footer */}
        {!user?.isPremium && (
          <div className="p-4 bg-white dark:bg-[#1A1A1A] border-t border-[#E4E4E4] dark:border-[#333333]">
            <div className="max-w-md mx-auto text-center">
              <div className="flex items-center justify-center gap-2 text-[#FFC107] mb-2">
                <Crown size={20} />
                <span className="font-medium font-inter">
                  Premium Features Available
                </span>
              </div>
              <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] mb-3 font-inter">
                Full logs, advanced analytics, and priority support
              </p>
              <button className="w-full py-2 bg-[#206EFF] hover:bg-[#1E5BCC] text-white rounded-lg font-medium transition-colors duration-200 font-inter">
                Upgrade Now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
