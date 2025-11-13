import { useState } from "react";
import {
  Shield,
  Users,
  BarChart3,
  Download,
  Filter,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
} from "lucide-react";

export default function BusinessDashboard() {
  const [activeView, setActiveView] = useState("overview");
  const [dateRange, setDateRange] = useState("last7days");

  // Mock business data
  const businessStats = {
    totalUsers: 247,
    threatsBlocked: 1843,
    complianceScore: 94,
    incidentsResolved: 156,
  };

  const threatsByType = [
    { type: "Phishing", count: 847, percentage: 46, color: "#FF4D4D" },
    { type: "Malware", count: 523, percentage: 28, color: "#FFC107" },
    { type: "Adult Content", count: 287, percentage: 16, color: "#9D4EDD" },
    { type: "Suspicious Links", count: 186, percentage: 10, color: "#06D6A0" },
  ];

  const recentIncidents = [
    {
      id: 1,
      user: "john.doe@company.com",
      threat: "Phishing attempt blocked",
      time: "2 minutes ago",
      severity: "high",
      status: "blocked",
    },
    {
      id: 2,
      user: "sarah.wilson@company.com",
      threat: "Malware download prevented",
      time: "15 minutes ago",
      severity: "critical",
      status: "blocked",
    },
    {
      id: 3,
      user: "mike.chen@company.com",
      threat: "Suspicious email link",
      time: "1 hour ago",
      severity: "medium",
      status: "warning",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F3F3] dark:bg-[#0A0A0A]">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E1E1E] border-b border-[#E4E4E4] dark:border-[#333333] p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#206EFF] rounded-xl flex items-center justify-center">
                <Shield size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#2B2B2B] dark:text-white font-sora">
                  SafeSurf AI Business
                </h1>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Enterprise Security Dashboard
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-[#D9D9D9] dark:border-[#404040] rounded-lg bg-white dark:bg-[#262626] text-[#2B2B2B] dark:text-white font-inter"
              >
                <option value="last7days">Last 7 days</option>
                <option value="last30days">Last 30 days</option>
                <option value="last90days">Last 90 days</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#206EFF] hover:bg-[#1E5BCC] text-white rounded-lg font-medium transition-colors duration-200 font-inter">
                <Download size={16} />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              label: "Protected Users",
              value: businessStats.totalUsers,
              icon: Users,
              color: "text-[#206EFF]",
            },
            {
              label: "Threats Blocked",
              value: businessStats.threatsBlocked,
              icon: Shield,
              color: "text-[#30C980]",
            },
            {
              label: "Compliance Score",
              value: `${businessStats.complianceScore}%`,
              icon: CheckCircle,
              color: "text-[#30C980]",
            },
            {
              label: "Incidents Resolved",
              value: businessStats.incidentsResolved,
              icon: TrendingUp,
              color: "text-[#206EFF]",
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E4E4E4] dark:border-[#333333] p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon size={24} className={stat.color} />
                  <TrendingUp size={16} className="text-[#30C980]" />
                </div>
                <div className="text-2xl font-bold text-[#2B2B2B] dark:text-white mb-1 font-sora">
                  {stat.value}
                </div>
                <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Threat Analysis Chart */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E4E4E4] dark:border-[#333333] p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-[#2B2B2B] dark:text-white font-sora">
                Threats by Type
              </h3>
              <button className="text-sm text-[#206EFF] hover:text-[#1E5BCC] font-inter">
                View Details
              </button>
            </div>
            <div className="space-y-4">
              {threatsByType.map((threat, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-[#2B2B2B] dark:text-white font-inter">
                        {threat.type}
                      </span>
                      <span className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                        {threat.count} ({threat.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-[#F0F0F0] dark:bg-[#333333] rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${threat.percentage}%`,
                          backgroundColor: threat.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Incidents */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E4E4E4] dark:border-[#333333] p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-[#2B2B2B] dark:text-white font-sora">
                Recent Incidents
              </h3>
              <button className="flex items-center gap-2 text-sm text-[#206EFF] hover:text-[#1E5BCC] font-inter">
                <Filter size={14} />
                Filter
              </button>
            </div>
            <div className="space-y-4">
              {recentIncidents.map((incident) => (
                <div
                  key={incident.id}
                  className="border border-[#E4E4E4] dark:border-[#404040] rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="font-medium text-[#2B2B2B] dark:text-white text-sm font-inter">
                        {incident.threat}
                      </div>
                      <div className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] mt-1 font-inter">
                        {incident.user}
                      </div>
                    </div>
                    <div
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        incident.severity === "critical"
                          ? "bg-[#FF4D4D]/10 text-[#FF4D4D]"
                          : incident.severity === "high"
                            ? "bg-[#FFC107]/10 text-[#FFC107]"
                            : "bg-[#30C980]/10 text-[#30C980]"
                      } font-inter`}
                    >
                      {incident.severity}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                    <Clock size={12} />
                    {incident.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Tabs for Different Views */}
        <div className="mt-8 bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E4E4E4] dark:border-[#333333] p-6">
          <div className="flex space-x-1 mb-6">
            {[
              { key: "overview", label: "Overview" },
              { key: "users", label: "User Management" },
              { key: "compliance", label: "Compliance" },
              { key: "settings", label: "Settings" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveView(tab.key)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 font-inter ${
                  activeView === tab.key
                    ? "bg-[#206EFF] text-white"
                    : "text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white hover:bg-[#F8F8F8] dark:hover:bg-[#262626]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[300px]">
            {activeView === "overview" && (
              <div className="text-center py-12">
                <BarChart3 size={48} className="text-[#206EFF] mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-[#2B2B2B] dark:text-white mb-2 font-sora">
                  Detailed Analytics
                </h4>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Advanced threat analytics and reporting features for
                  enterprise customers
                </p>
              </div>
            )}

            {activeView === "users" && (
              <div className="text-center py-12">
                <Users size={48} className="text-[#206EFF] mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-[#2B2B2B] dark:text-white mb-2 font-sora">
                  User Management
                </h4>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Manage user roles, permissions, and security policies
                </p>
              </div>
            )}

            {activeView === "compliance" && (
              <div className="text-center py-12">
                <CheckCircle
                  size={48}
                  className="text-[#30C980] mx-auto mb-4"
                />
                <h4 className="text-lg font-semibold text-[#2B2B2B] dark:text-white mb-2 font-sora">
                  Compliance Dashboard
                </h4>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Industry-specific compliance monitoring and reporting
                </p>
              </div>
            )}

            {activeView === "settings" && (
              <div className="text-center py-12">
                <Settings size={48} className="text-[#7F7F7F] mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-[#2B2B2B] dark:text-white mb-2 font-sora">
                  Enterprise Settings
                </h4>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Configure organization-wide security policies and integrations
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
